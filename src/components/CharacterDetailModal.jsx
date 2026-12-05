import { resolveCharacterImageSources } from '../utils/supabaseCharacters'
import { BackLink, Card, CardTitle, EmptyNote, Portrait, Row, RowList, Stat, Tag } from './account/ui'

const LIFETIME_STATS = [
  ['Battles', 'battles_played'],
  ['Won', 'battles_won'],
  ['Survived', 'battles_survived'],
  ['Kills', 'total_kills'],
  ['Hero kills', 'total_hero_kills'],
  ['Deaths', 'total_deaths'],
  ['Wounds dealt', 'total_wounds_dealt'],
  ['Wounds taken', 'total_wounds_taken'],
  ['Might spent', 'total_might_spent'],
]

function powerMeta(power) {
  return [power.power_type, power.required_roll ? `${power.required_roll}+` : null, power.range_value ? `${power.range_value}"` : null]
    .filter(Boolean)
    .join(' · ')
}

// One model, laid out like the model sheet in the app: portrait, name, points and tags, the stat line,
// then a card each for weapons, wargear, magical powers and lifetime record.
export default function CharacterDetailModal({ character, imageUrls, onBack = null }) {
  if (!character) return null

  const raw = character.raw ?? {}
  const lifetimeStats = character.lifetimeStats ?? {}
  const sources = resolveCharacterImageSources(character, imageUrls)
  const weapons = character.weapons ?? []
  const wargearRows = character.wargearRows ?? []
  const powers = character.powers ?? []
  const hasRecord = LIFETIME_STATS.some(([, key]) => (lifetimeStats[key] ?? 0) > 0)

  const stats = [
    ['F', character.fight],
    ['S', character.strength],
    ['D', character.defence],
    ['A', character.attack],
    ['W', character.wounds],
    ['C', character.courage],
  ]
  const heroStats = [
    ['M', character.might],
    ['W', character.will],
    ['F', character.fate],
  ]

  return (
    <div className="space-y-4">
      {onBack && <BackLink onClick={onBack}>Models</BackLink>}

      <Card className="p-5">
        <div className="flex items-center gap-4">
          <Portrait key={sources.join('|')} sources={sources} alt="" size="h-20 w-20" />
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-display text-3xl leading-tight">{character.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-sm text-[#6f6552]">{character.pointsLabel}</span>
              {character.isHero && <Tag tone="gold">HERO</Tag>}
              {character.isTerrifying && <Tag tone="red">TERROR</Tag>}
              {character.hasMount && <Tag>MOUNTED</Tag>}
              {character.faction?.name && <Tag>{character.faction.name}</Tag>}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#e3dccb] pt-4">
          {stats.map(([label, value], index) => (
            <Stat key={`${label}-${index}`} label={label} value={value} />
          ))}
          {character.isHero && (
            <>
              <span className="h-8 w-px bg-[#e3dccb]" />
              {heroStats.map(([label, value], index) => (
                <Stat key={`hero-${label}-${index}`} label={label} value={value} />
              ))}
            </>
          )}
        </div>

        {raw.description && <p className="mt-4 leading-relaxed text-[#4a4336]">{raw.description}</p>}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="pb-2">
          <CardTitle>Weapons</CardTitle>
          {weapons.length ? (
            <RowList>
              {weapons.map((weapon, index) => (
                <Row key={weapon.id || `${weapon.name}-${index}`} title={weapon.name} body={weapon.description || null} />
              ))}
            </RowList>
          ) : (
            <EmptyNote>None</EmptyNote>
          )}
        </Card>

        <Card className="pb-2">
          <CardTitle>Wargear</CardTitle>
          {wargearRows.length ? (
            <RowList>
              {wargearRows.map((item) => (
                <Row key={item.id} title={item.name} body={item.description || null} />
              ))}
            </RowList>
          ) : (
            <EmptyNote>None</EmptyNote>
          )}
        </Card>
      </div>

      {powers.length > 0 && (
        <Card className="pb-2">
          <CardTitle>Magical powers</CardTitle>
          <RowList>
            {powers.map((power) => (
              <Row key={power.id} title={power.name} meta={powerMeta(power) || null} body={power.description || null} />
            ))}
          </RowList>
        </Card>
      )}

      <Card className="pb-5">
        <CardTitle>Record</CardTitle>
        {hasRecord ? (
          <div className="mt-4 grid grid-cols-3 gap-y-4 px-5">
            {LIFETIME_STATS.map(([label, key]) => (
              <Stat key={key} label={label} value={lifetimeStats[key] ?? 0} />
            ))}
          </div>
        ) : (
          <p className="px-5 pt-3 text-sm text-[#8a7d63]">No battles recorded yet</p>
        )}
      </Card>
    </div>
  )
}
