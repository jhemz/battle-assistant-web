import { supabase } from '../components/account/accountFlow'

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured for this site yet.')
  }

  return supabase
}

async function readTable(table, queryBuilder) {
  const client = requireSupabase()
  const query = queryBuilder(client.from(table))
  const { data, error } = await query

  if (error) {
    throw new Error(`${table} could not be loaded: ${error.message}`)
  }

  return data ?? []
}

async function readMaybeSingle(table, queryBuilder) {
  const client = requireSupabase()
  const { data, error } = await queryBuilder(client.from(table)).maybeSingle()

  if (error) {
    throw new Error(`${table} could not be loaded: ${error.message}`)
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

export function attachAccountIndexes(data) {
  const factions = data?.factions ?? []
  const characterLifetimeStats = data?.characterLifetimeStats ?? []
  const powers = data?.powers ?? []
  const wargear = data?.wargear ?? []
  const weapons = data?.weapons ?? []
  const armyUnits = data?.armyUnits ?? []
  const battleParticipants = data?.battleParticipants ?? []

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
    battles,
    characterLifetimeStats,
  ] = await Promise.all([
    readMaybeSingle('profiles', (table) => table.select('*').eq('id', userId)),
    readMaybeSingle('user_stats', (table) => table.select('*').eq('user_id', userId)),
    readTable('user_factions', (table) => table.select('*').eq('user_id', userId).order('name')),
    readTable('user_characters', (table) => table.select('*').eq('user_id', userId).order('name')),
    readTable('armies', (table) => table.select('*').eq('user_id', userId).order('name')),
    readTable('battles', (table) => table.select('*').eq('created_by_user_id', userId).order('created_at', { ascending: false })),
    readTable('character_lifetime_stats', (table) => table.select('*').eq('user_id', userId)),
  ])

  const characterIds = characters.map((character) => character.id)
  const armyIds = armies.map((army) => army.id)
  const battleIds = battles.map((battle) => battle.id)

  const [
    powers,
    wargear,
    weapons,
    armyUnits,
    battleSides,
    battleParticipants,
    battleEvents,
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
      ? readTable('army_units', (table) => table.select('*').in('army_id', armyIds).order('created_at'))
      : [],
    battleIds.length
      ? readTable('battle_sides', (table) => table.select('*').in('battle_id', battleIds).order('created_at'))
      : [],
    battleIds.length
      ? readTable('battle_participants', (table) => table.select('*').in('battle_id', battleIds).order('created_at'))
      : [],
    battleIds.length
      ? readTable('battle_events', (table) => table.select('*').in('battle_id', battleIds).order('created_at', { ascending: false }))
      : [],
  ])

  return attachAccountIndexes({
    profile,
    userStats,
    factions,
    characters,
    armies,
    battles,
    characterLifetimeStats,
    powers,
    wargear,
    weapons,
    armyUnits,
    battleSides,
    battleParticipants,
    battleEvents,
  })
}
