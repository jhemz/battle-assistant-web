function toSlug(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9_.-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function numericPair(primary, secondary) {
  if (primary === null || primary === undefined) return '-'
  if (!secondary || secondary === primary) return String(primary)
  return `${primary}/${secondary}`
}

function weaponFlags(character) {
  return [
    character.has_axe && 'Axe',
    character.has_sword && 'Sword',
    character.has_two_handed_sword && 'Two-handed sword',
    character.has_spear && 'Spear',
    character.has_dagger && 'Dagger',
    character.has_bow && 'Bow',
  ].filter(Boolean)
}

export function normalizeSupabaseCharacters(accountData) {
  const indexes = accountData?.indexes
  const factionsById = indexes?.factionsById ?? new Map()
  const statsById = indexes?.characterStatsById ?? new Map()
  const powersByCharacterId = indexes?.powersByCharacterId ?? new Map()
  const wargearByCharacterId = indexes?.wargearByCharacterId ?? new Map()
  const weaponsByCharacterId = indexes?.weaponsByCharacterId ?? new Map()
  const armyUnitsByCharacterId = indexes?.armyUnitsByCharacterId ?? new Map()
  const battleParticipantsByCharacterId = indexes?.battleParticipantsByCharacterId ?? new Map()

  return (accountData?.characters ?? []).map((character) => {
    const faction = character.faction_id ? factionsById.get(character.faction_id) : null
    const wargear = wargearByCharacterId.get(character.id) ?? []
    const weapons = weaponsByCharacterId.get(character.id) ?? []
    const powers = powersByCharacterId.get(character.id) ?? []
    const lifetimeStats = statsById.get(character.id) ?? null
    const armyUnits = armyUnitsByCharacterId.get(character.id) ?? []
    const battleParticipants = battleParticipantsByCharacterId.get(character.id) ?? []
    const battleParticipantIds = new Set(battleParticipants.map((participant) => participant.id))
    const battleEvents = (accountData?.battleEvents ?? []).filter((event) => (
      battleParticipantIds.has(event.source_participant_id) || battleParticipantIds.has(event.target_participant_id)
    ))
    const directWargear = [
      ...weaponFlags(character),
      ...weapons.map((weapon) => weapon.name),
      ...wargear.map((item) => item.name),
    ].filter(Boolean)

    return {
      id: character.id,
      name: character.name,
      nameSlug: toSlug(character.name),
      pointsLabel: `${character.points ?? 0} pts`,
      subtitle: [faction?.name, character.species, character.is_hero ? 'Hero' : 'Warrior'].filter(Boolean).join(' • '),
      fight: numericPair(character.fight, character.fight_alt),
      strength: numericPair(character.strength),
      defence: numericPair(character.defence),
      attack: numericPair(character.attack),
      wounds: numericPair(character.wounds),
      courage: numericPair(character.courage),
      might: numericPair(character.might),
      will: numericPair(character.will),
      fate: numericPair(character.fate),
      isHero: Boolean(character.is_hero),
      hasMount: Boolean(character.is_mount),
      isRanged: Boolean(character.has_bow || character.range_value > 0 || character.required_to_hit > 0),
      isMelee: Boolean(character.has_axe || character.has_sword || character.has_two_handed_sword || character.has_spear || character.has_dagger || weapons.length),
      isTerrifying: Boolean(character.is_always_terrifying),
      wargear: [...new Set(directWargear)],
      imageUrl: character.image_url,
      raw: character,
      faction,
      powers,
      weapons,
      wargearRows: wargear,
      lifetimeStats,
      armyUnits,
      battleParticipants,
      battleEvents,
    }
  })
}

export function buildSupabaseImageUrlMap(characters) {
  const map = new Map()

  ;(characters ?? []).forEach((character) => {
    if (!character.imageUrl) return
    map.set(character.id, character.imageUrl)
    map.set(character.nameSlug, character.imageUrl)
  })

  return map
}
