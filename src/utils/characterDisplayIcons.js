const iconModules = import.meta.glob('../assets/dice_exact/*_normal.png', {
  eager: true,
  import: 'default',
})

const iconMap = Object.fromEntries(
  Object.entries(iconModules).map(([path, src]) => {
    const fileName = path.split('/').pop() || ''
    return [fileName.replace('_normal.png', ''), src]
  }),
)

function normalize(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
}

function iconSrc(key) {
  return iconMap[key] || null
}

function pushIcon(items, seen, key, label) {
  const src = iconSrc(key)
  if (!src || seen.has(key)) return

  seen.add(key)
  items.push({ key, label, src })
}

function matchesAny(value, phrases) {
  return phrases.some((phrase) => value.includes(phrase))
}

const NAME_ICON_RULES = [
  [['heavy armour', 'heavy armor'], 'heavy_armour', 'Heavy armour'],
  [['armour', 'armor'], 'armour', 'Armour'],
  [['crossbow'], 'crossbow', 'Crossbow'],
  [['two handed sword', 'two handed', 'two-handed sword', 'great sword'], 'sword', 'Two-handed sword'],
  [['sword'], 'sword', 'Sword'],
  [['axe'], 'axe', 'Axe'],
  [['dagger', 'knife'], 'dagger', 'Dagger'],
  [['pike'], 'pike', 'Pike'],
  [['spear', 'lance'], 'spear', 'Spear'],
  [['mace', 'morning star', 'morningstar'], 'mace', 'Mace'],
  [['hammer'], 'hammer', 'Hammer'],
  [['bow', 'longbow', 'shortbow'], 'bow', 'Bow'],
  [['staff'], 'staff', 'Staff'],
  [['shield'], 'shied', 'Shield'],
  [['cloak'], 'cloak', 'Cloak'],
  [['ring'], 'item', 'Ring'],
  [['item', 'relic', 'artefact', 'artifact'], 'item', 'Item'],
]

const POWER_ICON_RULES = [
  [['blinding light'], 'blinding_light', 'Blinding Light'],
  [['compel'], 'compel', 'Compel'],
  [['transfix'], 'transfix', 'Transfix'],
  [['sap will'], 'sap_will', 'Sap Will'],
  [['drain courage'], 'drain_courage', 'Drain Courage'],
  [['restore will'], 'restore_will', 'Restore Will'],
  [['destroy wargear'], 'destroy_wargear', 'Destroy Wargear'],
  [['sorcerous blast'], 'sorcerous_blast', 'Sorcerous Blast'],
  [['direct damage', 'black dart'], 'direct_damage', 'Direct Damage'],
  [['terrifying aura', 'harbinger of evil'], 'terrifying_aura', 'Terrifying Aura'],
  [['immobilise', 'immobilize'], 'transfix', 'Immobilise'],
]

function mapNameToIcon(value, rules) {
  const normalized = normalize(value)
  if (!normalized) return null

  for (const [phrases, key, label] of rules) {
    if (matchesAny(normalized, phrases)) {
      return { key, label }
    }
  }

  return null
}

export function getCharacterDisplayIcons(character) {
  const items = []
  const seen = new Set()

  if (character?.isHero) pushIcon(items, seen, 'hero', 'Hero')
  if (character?.hasMount) pushIcon(items, seen, 'mount', 'Mount')
  if (character?.isTerrifying) pushIcon(items, seen, 'terrifying', 'Terrifying')

  ;(character?.wargearRows ?? []).forEach((item) => {
    const match = mapNameToIcon(item?.name, NAME_ICON_RULES)
    if (match) pushIcon(items, seen, match.key, match.label)
  })

  ;(character?.weapons ?? []).forEach((item) => {
    const match = mapNameToIcon(item?.name || item?.weapon_type || item?.combat_weapon_type, NAME_ICON_RULES)
    if (match) pushIcon(items, seen, match.key, match.label)
  })

  ;(character?.wargear ?? []).forEach((name) => {
    const match = mapNameToIcon(name, NAME_ICON_RULES)
    if (match) pushIcon(items, seen, match.key, match.label)
  })

  ;(character?.powers ?? []).forEach((power) => {
    const match =
      mapNameToIcon(power?.engine_key, POWER_ICON_RULES) ||
      mapNameToIcon(power?.name, POWER_ICON_RULES) ||
      mapNameToIcon(power?.power_type, POWER_ICON_RULES)

    if (match) pushIcon(items, seen, match.key, match.label)
  })

  if (character?.isRanged && !seen.has('bow') && !seen.has('crossbow')) {
    pushIcon(items, seen, 'bow', 'Ranged')
  }

  if (character?.isMelee && !seen.has('sword') && !seen.has('axe') && !seen.has('spear') && !seen.has('dagger')) {
    pushIcon(items, seen, 'sword', 'Melee')
  }

  return items
}

export function getFilterIcons() {
  return [
    { key: 'all', label: 'All', src: null },
    { key: 'mount', label: 'Mounted', src: iconSrc('mount') },
    { key: 'ranged', label: 'Ranged', src: iconSrc('bow') },
    { key: 'melee', label: 'Melee', src: iconSrc('sword') },
    { key: 'hero', label: 'Hero', src: iconSrc('hero') },
    { key: 'terrifying', label: 'Terrifying', src: iconSrc('terrifying') },
  ]
}
