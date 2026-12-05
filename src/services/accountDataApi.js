import { supabase } from '../components/account/accountFlow'

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured for this site yet.')
  }

  return supabase
}

function formatSupabaseError(table, error) {
  const code = error?.code ? ` [${error.code}]` : ''
  const details = error?.details ? ` Details: ${error.details}` : ''
  const hint = error?.hint ? ` Hint: ${error.hint}` : ''

  return `${table} could not be loaded${code}: ${error?.message || 'Unknown Supabase error.'}${details}${hint}`
}

async function readTable(table, queryBuilder) {
  const client = requireSupabase()
  const query = queryBuilder(client.from(table))
  const { data, error } = await query

  if (error) {
    console.error(`Supabase read failed for ${table}`, error)
    throw new Error(formatSupabaseError(table, error))
  }

  return data ?? []
}

async function readMaybeSingle(table, queryBuilder) {
  const client = requireSupabase()
  const { data, error } = await queryBuilder(client.from(table)).maybeSingle()

  if (error) {
    console.error(`Supabase read failed for ${table}`, error)
    throw new Error(formatSupabaseError(table, error))
  }

  return data ?? null
}

function byId(rows) {
  return new Map((rows ?? []).map((row) => [row.id, row]))
}

function groupBy(rows, key) {
  const groups = new Map()

  ;(rows ?? []).forEach((row) => {
    const value = row?.[key]
    if (!value) return

    if (!groups.has(value)) {
      groups.set(value, [])
    }

    groups.get(value).push(row)
  })

  return groups
}

function decorateArmies(armies, armyCharacters) {
  const charactersByArmyId = groupBy(armyCharacters, 'army_id')

  return (armies ?? []).map((army) => {
    const linkedCharacters = charactersByArmyId.get(army.id) ?? []

    return {
      ...army,
      points_limit: linkedCharacters.reduce((sum, item) => sum + (item.points ?? 0), 0),
      unit_count: linkedCharacters.length,
    }
  })
}

function decorateBattles(games, gameArmies, gameCharacters) {
  const armiesByGameId = groupBy(gameArmies, 'game_id')
  const charactersByGameId = groupBy(gameCharacters, 'game_id')

  return (games ?? []).map((game) => {
    const sides = armiesByGameId.get(game.id) ?? []
    const participants = charactersByGameId.get(game.id) ?? []

    return {
      ...game,
      scenario_name: game.name,
      ruleset_version: game.mode,
      notes: game.description,
      side_count: sides.length,
      participant_count: participants.length,
    }
  })
}

function mapArmyUnits(armyCharacters, armies) {
  const armiesById = byId(armies)

  return (armyCharacters ?? []).map((character) => {
    const army = armiesById.get(character.army_id)
    const notes = [
      army?.name,
      character.team ? `Team ${character.team}` : null,
      character.use_mount ? 'Mounted in roster' : null,
    ].filter(Boolean)

    return {
      ...character,
      character_id: character.base_character_id,
      quantity: 1,
      is_leader: Boolean(character.is_hero),
      notes: notes.join(' • '),
      army_name: army?.name ?? null,
    }
  })
}

function mapBattleSides(gameArmies, battles) {
  const battlesById = byId(battles)

  return (gameArmies ?? []).map((army) => ({
    ...army,
    battle_id: army.game_id,
    battle_name: battlesById.get(army.game_id)?.name ?? null,
  }))
}

function mapBattleParticipants(gameCharacters, battles, gameArmies) {
  const battlesById = byId(battles)
  const gameArmiesById = byId(gameArmies)

  return (gameCharacters ?? []).map((character) => {
    const battle = battlesById.get(character.game_id)
    const gameArmy = gameArmiesById.get(character.game_army_id)

    return {
      ...character,
      battle_id: character.game_id,
      character_id: character.base_character_id,
      character_name: character.name,
      battle_name: battle?.name ?? null,
      side_name: gameArmy?.name ?? null,
      points: character.points ?? 0,
      kills: 0,
      was_defeated: Boolean(character.defeated),
    }
  })
}

export function attachAccountIndexes(data) {
  const factions = data?.factions ?? []
  const characterLifetimeStats = data?.characterLifetimeStats ?? []
  const powers = data?.powers ?? []
  const wargear = data?.wargear ?? []
  const weapons = data?.weapons ?? []
  const armyUnits = data?.armyUnits ?? []
  const battleParticipants = data?.battleParticipants ?? []
  const gameArmies = data?.gameArmies ?? []
  const gameCharacters = data?.gameCharacters ?? []

  return {
    ...data,
    indexes: {
      factionsById: byId(factions),
      characterStatsById: new Map(characterLifetimeStats.map((stat) => [stat.character_id, stat])),
      powersByCharacterId: groupBy(powers, 'character_id'),
      wargearByCharacterId: groupBy(wargear, 'character_id'),
      weaponsByCharacterId: groupBy(weapons, 'character_id'),
      armyUnitsByArmyId: groupBy(armyUnits, 'army_id'),
      armyUnitsByCharacterId: groupBy(armyUnits, 'character_id'),
      battleParticipantsByCharacterId: groupBy(battleParticipants, 'character_id'),
      gameArmiesByGameId: groupBy(gameArmies, 'game_id'),
      gameCharactersByGameId: groupBy(gameCharacters, 'game_id'),
      gameCharactersByArmyId: groupBy(gameCharacters, 'game_army_id'),
    },
  }
}

export async function fetchAccountData(userId) {
  if (!userId) {
    throw new Error('Please log in before loading account data.')
  }

  const [
    profile,
    userStats,
    factions,
    characters,
    armies,
    games,
    characterLifetimeStats,
  ] = await Promise.all([
    readMaybeSingle('profiles', (table) => table.select('*').eq('id', userId)),
    readMaybeSingle('user_stats', (table) => table.select('*').eq('user_id', userId)),
    readTable('user_factions', (table) => table.select('*').eq('user_id', userId).order('name')),
    readTable('user_characters', (table) => table.select('*').eq('user_id', userId).order('name')),
    readTable('user_armies', (table) => table.select('*').eq('user_id', userId).order('name')),
    readTable('user_games', (table) => table.select('*').eq('user_id', userId).order('updated_at', { ascending: false })),
    readTable('character_lifetime_stats', (table) => table.select('*').eq('user_id', userId)),
  ])

  const characterIds = characters.map((character) => character.id)
  const armyIds = armies.map((army) => army.id)
  const gameIds = games.map((game) => game.id)

  const [
    powers,
    wargear,
    weapons,
    rawArmyCharacters,
    rawGameArmies,
    rawGameCharacters,
  ] = await Promise.all([
    characterIds.length
      ? readTable('character_powers', (table) => table.select('*').in('character_id', characterIds).order('name'))
      : [],
    characterIds.length
      ? readTable('character_wargear', (table) => table.select('*').in('character_id', characterIds).order('name'))
      : [],
    characterIds.length
      ? readTable('character_weapons', (table) => table.select('*').in('character_id', characterIds).order('name'))
      : [],
    armyIds.length
      ? readTable('army_characters', (table) => table.select('*').in('army_id', armyIds).order('created_at'))
      : [],
    gameIds.length
      ? readTable('game_armies', (table) => table.select('*').in('game_id', gameIds).order('created_at'))
      : [],
    gameIds.length
      ? readTable('game_characters', (table) => table.select('*').in('game_id', gameIds).order('created_at'))
      : [],
  ])

  const decoratedArmies = decorateArmies(armies, rawArmyCharacters)
  const battles = decorateBattles(games, rawGameArmies, rawGameCharacters)
  const armyUnits = mapArmyUnits(rawArmyCharacters, decoratedArmies)
  const battleSides = mapBattleSides(rawGameArmies, battles)
  const battleParticipants = mapBattleParticipants(rawGameCharacters, battles, rawGameArmies)
  const battleEvents = []

  return attachAccountIndexes({
    profile,
    userStats,
    factions,
    characters,
    armies: decoratedArmies,
    battles,
    games,
    characterLifetimeStats,
    powers,
    wargear,
    weapons,
    armyUnits,
    battleSides,
    battleParticipants,
    battleEvents,
    armyCharacters: rawArmyCharacters,
    gameArmies: rawGameArmies,
    gameCharacters: rawGameCharacters,
  })
}
