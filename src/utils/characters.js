function asArray(value) {
  return Array.isArray(value) ? value : []
}

function baseName(value) {
  return String(value || '')
    .split(/[?#]/)[0]
    .split('/')
    .pop()
    ?.trim() || ''
}

function withoutExtension(value) {
  return value.replace(/\.[a-z0-9]+$/i, '')
}

function firstString(object, keys) {
  for (const key of keys) {
    const value = object?.[key]
    if (typeof value === 'string' && value.trim()) {
      return value.trim()
    }
  }

  return ''
}

function valueFrom(object, keys) {
  for (const key of keys) {
    if (object?.[key] !== undefined && object?.[key] !== null && object?.[key] !== '') {
      return object[key]
    }
  }

  return null
}

function numericPair(primary, secondary) {
  if (primary === null && secondary === null) return null
  if (secondary === null || secondary === undefined || secondary === '' || secondary === primary) {
    return String(primary)
  }

  return `${primary}/${secondary}`
}

function pointsLabel(character) {
  const points = valueFrom(character, ['Points', 'points'])
  const totalPoints = valueFrom(character, ['TotalPoints', 'totalPoints'])

  if (points !== null && totalPoints !== null && String(points) !== String(totalPoints)) {
    return `${points}-${totalPoints} pts`
  }

  if (totalPoints !== null) return `${totalPoints} pts`
  if (points !== null) return `${points} pts`
  return 'Uncosted'
}

function toSlug(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9_.-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function extractWargear(character) {
  const direct = valueFrom(character, ['AllWargear', 'Wargear', 'wargear', 'Weapons', 'weapons'])
  if (Array.isArray(direct)) {
    return direct
      .map((item) => {
        if (typeof item === 'string') return item
        if (typeof item === 'object') {
          return valueFrom(item, ['Name', 'name', 'Title', 'title'])
        }
        return null
      })
      .filter(Boolean)
  }

  return []
}

function looksLikeCharacter(object) {
  if (!object || typeof object !== 'object' || Array.isArray(object)) return false
  const name = valueFrom(object, ['Name', 'name'])
  if (!name || typeof name !== 'string') return false

  const score = [
    valueFrom(object, ['Fight', 'fight', 'FightText', 'fightText']),
    valueFrom(object, ['Strength', 'strength', 'StrengthText', 'strengthText']),
    valueFrom(object, ['Defence', 'defence', 'Defense', 'defense', 'DefenceText', 'defenceText']),
    valueFrom(object, ['Attack', 'attack', 'AttackText', 'attackText']),
    valueFrom(object, ['Wounds', 'wounds', 'WoundsText', 'woundsText']),
    valueFrom(object, ['Courage', 'courage', 'CourageText', 'courageText']),
  ].filter((value) => value !== null).length

  return score >= 3
}

function normalizeCharacter(character) {
  const name = valueFrom(character, ['Name', 'name']) || 'Unnamed character'
  const id = String(valueFrom(character, ['Id', 'id', 'CharacterId', 'characterId']) || name)

  const army = valueFrom(character, ['ArmyName', 'armyName', 'Faction', 'faction', 'ListName', 'listName'])
  const heroTier = valueFrom(character, ['HeroicTier', 'heroicTier', 'HeroTier', 'heroTier'])
  const subtitleParts = [army, heroTier].filter(Boolean)

  return {
    id,
    name,
    nameSlug: toSlug(name),
    pointsLabel: pointsLabel(character),
    subtitle: subtitleParts.length ? subtitleParts.join(' • ') : 'Recovered from cloud backup',
    fight: numericPair(
      valueFrom(character, ['FightText', 'fightText', 'Fight', 'fight']),
      valueFrom(character, ['FightText_2', 'fightText2', 'Fight2', 'fight2']),
    ),
    strength: numericPair(
      valueFrom(character, ['StrengthText', 'strengthText', 'Strength', 'strength']),
      valueFrom(character, ['StrengthText_2', 'strengthText2', 'Strength2', 'strength2', 'StrengthBonus', 'strengthBonus']),
    ),
    defence: numericPair(
      valueFrom(character, ['DefenceText', 'defenceText', 'DefenseText', 'defenseText', 'Defence', 'defence', 'Defense', 'defense']),
      valueFrom(character, ['DefenceText_2', 'defenceText2', 'DefenseText_2', 'defenseText2', 'DefenceBonus', 'defenceBonus', 'DefenseBonus', 'defenseBonus']),
    ),
    attack: numericPair(
      valueFrom(character, ['AttackText', 'attackText', 'Attack', 'attack']),
      valueFrom(character, ['AttackText_2', 'attackText2', 'Attack2', 'attack2']),
    ),
    wounds: numericPair(
      valueFrom(character, ['WoundsText', 'woundsText', 'Wounds', 'wounds']),
      valueFrom(character, ['WoundsText_2', 'woundsText2', 'Wounds2', 'wounds2']),
    ),
    courage: numericPair(
      valueFrom(character, ['CourageText', 'courageText', 'Courage', 'courage']),
      valueFrom(character, ['CourageText_2', 'courageText2', 'Courage2', 'courage2']),
    ),
    might: numericPair(
      valueFrom(character, ['MighttText', 'mightText', 'Might', 'might']),
      valueFrom(character, ['MighttText_2', 'mightText2', 'Might2', 'might2']),
    ),
    will: numericPair(
      valueFrom(character, ['WillText', 'willText', 'Will', 'will']),
      valueFrom(character, ['WillText_2', 'willText2', 'Will2', 'will2', 'FreeWillRemaining', 'freeWillRemaining']),
    ),
    fate: numericPair(
      valueFrom(character, ['FateText', 'fateText', 'Fate', 'fate']),
      valueFrom(character, ['FateText_2', 'fateText2', 'Fate2', 'fate2']),
    ),
    isHero: Boolean(valueFrom(character, ['IsHero', 'isHero'])),
    hasMount: Boolean(valueFrom(character, ['HasMount', 'hasMount', 'UseMount', 'useMount'])),
    isRanged: Boolean(valueFrom(character, ['IsRanged', 'isRanged'])),
    isMelee: Boolean(valueFrom(character, ['IsMelee', 'isMelee'])),
    isTerrifying: Boolean(valueFrom(character, ['IsAlwaysTerrifying', 'isAlwaysTerrifying'])),
    wargear: extractWargear(character),
  }
}

function walk(value, matches) {
  if (!value || typeof value !== 'object') return

  if (Array.isArray(value)) {
    value.forEach((item) => walk(item, matches))
    return
  }

  if (looksLikeCharacter(value)) {
    matches.push(value)
  }

  Object.values(value).forEach((child) => walk(child, matches))
}

export function extractCharacters(backupData) {
  const found = []
  walk(backupData, found)

  const unique = new Map()
  found.forEach((character) => {
    const normalized = normalizeCharacter(character)
    const key = normalized.id || normalized.name
    if (!unique.has(key)) {
      unique.set(key, normalized)
    }
  })

  return Array.from(unique.values()).sort((a, b) => a.name.localeCompare(b.name))
}

export function buildImageUrlMap(items) {
  const map = new Map()

  asArray(items).forEach((item) => {
    const imageUrl = firstString(item, [
      'url',
      'signedUrl',
      'signed_url',
      'href',
      'downloadUrl',
      'download_url',
      'presignedUrl',
      'presigned_url',
      'publicUrl',
      'public_url',
    ])
    if (!imageUrl) return

    const rawName = firstString(item, [
      'name',
      'key',
      'path',
      'fileName',
      'file_name',
      'filename',
      'objectKey',
      'object_key',
      'url',
    ])
    const shortName = baseName(rawName)
    const shortNameWithoutExt = withoutExtension(shortName)
    const keys = [rawName, toSlug(rawName), shortName, toSlug(shortName), shortNameWithoutExt, toSlug(shortNameWithoutExt)]
    keys.forEach((key) => {
      if (key) map.set(key, imageUrl)
    })
  })

  return map
}
