import { BowArrow, Crown, Shield, Skull, Swords, X } from 'lucide-react'
import appIcon from '../assets/appicon.png'

const CORE_STATS = [
  ['Move', 'movement'],
  ['Fight', 'fight'],
  ['Shoot', 'required_to_hit'],
  ['Strength', 'strength'],
  ['Defence', 'defence'],
  ['Attack', 'attack'],
  ['Wounds', 'wounds'],
  ['Courage', 'courage'],
  ['Might', 'might'],
  ['Will', 'will'],
  ['Fate', 'fate'],
]

const LIFETIME_STATS = [
  ['Battles', 'battles_played'],
  ['Survived', 'battles_survived'],
  ['Won', 'battles_won'],
  ['Kills', 'total_kills'],
  ['Hero kills', 'total_hero_kills'],
  ['Deaths', 'total_deaths'],
  ['Wounds dealt', 'total_wounds_dealt'],
  ['Wounds taken', 'total_wounds_taken'],
  ['Might spent', 'total_might_spent'],
]

function DetailSection({ title, children }) {
  return (
    <section className="rounded-[22px] border border-[#8f7238]/45 bg-[linear-gradient(180deg,rgba(16,36,26,0.92),rgba(10,24,18,0.94))] p-4">
      <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d6b56e]">{title}</div>
      <div className="mt-3">{children}</div>
    </section>
  )
}

function EmptyText({ children = 'Nothing recorded yet.' }) {
  return <p className="text-sm leading-6 text-[#d7caac]/72">{children}</p>
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-[#8f7238]/55 bg-[rgba(31,22,12,0.56)] px-3 py-1.5 text-xs font-medium text-[#e2c684]">
      {children}
    </span>
  )
}

export default function CharacterDetailModal({ character, onClose }) {
  if (!character) return null

  const raw = character.raw ?? {}
  const imageUrl = character.imageUrl || appIcon
  const lifetimeStats = character.lifetimeStats ?? {}

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/72 px-4 py-8 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[#9b7d3d]/60 bg-[linear-gradient(180deg,#0e2118,#08130f)] text-[#f3e6c8] shadow-[0_40px_120px_-46px_rgba(0,0,0,1)]">
        <div className="relative border-b border-[#8f7238]/45 p-5 sm:p-7">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8f7238]/50 bg-black/20 text-[#ead296] transition hover:bg-black/35"
            aria-label="Close character details"
          >
            <X size={18} />
          </button>

          <div className="grid gap-5 pr-12 sm:grid-cols-[104px_minmax(0,1fr)] sm:items-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-[#8e6b33]/75 bg-white p-[4px] shadow-[0_20px_50px_-26px_rgba(0,0,0,0.8)]">
              <img
                src={imageUrl}
                alt={character.name}
                className="h-full w-full rounded-full object-cover"
                draggable={false}
              />
            </div>

            <div>
              <div className="flex flex-wrap gap-2">
                {character.isHero && <Pill>Hero</Pill>}
                {character.hasMount && <Pill>Mount</Pill>}
                {character.isRanged && <Pill>Ranged</Pill>}
                {character.isMelee && <Pill>Melee</Pill>}
                {character.isTerrifying && <Pill>Terrifying</Pill>}
              </div>
              <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#e3c47d]">{character.name}</h2>
              <p className="mt-2 text-sm leading-6 text-[#d9c99e]/82">{character.subtitle}</p>
              {raw.description && (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-[#eadfbd]/78">{raw.description}</p>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:p-7 lg:grid-cols-12">
          <DetailSection title="Profile">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {CORE_STATS.map(([label, key]) => (
                <div
                  key={key}
                  className="rounded-2xl border border-[#8f7238]/45 bg-black/15 px-3 py-3 text-center"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#bfa365]">{label}</div>
                  <div className="mt-1 text-xl font-semibold text-[#f0e3be]">
                    {key === 'fight' ? character.fight : raw[key] ?? '-'}
                  </div>
                </div>
              ))}
            </div>
          </DetailSection>

          <div className="lg:col-span-7">
            <DetailSection title="Lifetime stats">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {LIFETIME_STATS.map(([label, key]) => (
                  <div
                    key={key}
                    className="rounded-2xl border border-[#8f7238]/40 bg-black/12 px-3 py-3"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#bfa365]">{label}</div>
                    <div className="mt-1 text-2xl font-semibold text-[#f0e3be]">{lifetimeStats[key] ?? 0}</div>
                  </div>
                ))}
              </div>
            </DetailSection>
          </div>

          <div className="lg:col-span-5">
            <DetailSection title="Faction and status">
              <div className="space-y-3 text-sm leading-6 text-[#eadfbd]/82">
                <p>
                  <span className="text-[#d6b56e]">Faction:</span> {character.faction?.name ?? 'No faction'}
                </p>
                <p>
                  <span className="text-[#d6b56e]">Species:</span> {raw.species || 'Not recorded'}
                </p>
                <p>
                  <span className="text-[#d6b56e]">Available:</span> {raw.is_available ? 'Yes' : 'No'}
                </p>
                <p>
                  <span className="text-[#d6b56e]">Disabled:</span> {raw.disabled ? 'Yes' : 'No'}
                </p>
              </div>
            </DetailSection>
          </div>

          <div className="lg:col-span-4">
            <DetailSection title="Wargear">
              {character.wargearRows.length ? (
                <div className="flex flex-wrap gap-2">
                  {character.wargearRows.map((item) => (
                    <Pill key={item.id}>{item.name}</Pill>
                  ))}
                </div>
              ) : (
                <EmptyText />
              )}
            </DetailSection>
          </div>

          <div className="lg:col-span-4">
            <DetailSection title="Weapons">
              {character.weapons.length || character.wargear.length ? (
                <div className="flex flex-wrap gap-2">
                  {[...new Set([...character.weapons.map((weapon) => weapon.name), ...character.wargear])].map((name) => (
                    <Pill key={name}>{name}</Pill>
                  ))}
                </div>
              ) : (
                <EmptyText />
              )}
            </DetailSection>
          </div>

          <div className="lg:col-span-4">
            <DetailSection title="Powers">
              {character.powers.length ? (
                <div className="space-y-3">
                  {character.powers.map((power) => (
                    <div key={power.id} className="rounded-2xl border border-[#8f7238]/35 bg-black/12 p-3">
                      <div className="font-semibold text-[#ead296]">{power.name}</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.18em] text-[#bfa365]">
                        {power.power_type}
                        {power.required_roll ? ` • ${power.required_roll}+` : ''}
                        {power.range_value ? ` • ${power.range_value}"` : ''}
                      </div>
                      {power.description && <p className="mt-2 text-sm leading-6 text-[#d7caac]/78">{power.description}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyText />
              )}
            </DetailSection>
          </div>

          <div className="lg:col-span-6">
            <DetailSection title="Army usage">
              {character.armyUnits.length ? (
                <div className="space-y-2 text-sm text-[#eadfbd]/82">
                  {character.armyUnits.map((unit) => (
                    <div key={unit.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#8f7238]/35 bg-black/12 px-3 py-2">
                      <span>{unit.is_leader ? 'Leader' : 'Unit'}</span>
                      <span className="text-[#d6b56e]">Qty {unit.quantity}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyText>This character is not currently assigned to an army.</EmptyText>
              )}
            </DetailSection>
          </div>

          <div className="lg:col-span-6">
            <DetailSection title="Battle usage">
              {character.battleParticipants.length ? (
                <div className="grid grid-cols-2 gap-2 text-sm text-[#eadfbd]/82 sm:grid-cols-4">
                  <div className="rounded-2xl border border-[#8f7238]/35 bg-black/12 p-3">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#bfa365]">Entries</div>
                    <div className="mt-1 text-2xl font-semibold text-[#f0e3be]">{character.battleParticipants.length}</div>
                  </div>
                  <div className="rounded-2xl border border-[#8f7238]/35 bg-black/12 p-3">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#bfa365]">Kills</div>
                    <div className="mt-1 text-2xl font-semibold text-[#f0e3be]">
                      {character.battleParticipants.reduce((sum, item) => sum + (item.kills ?? 0), 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#8f7238]/35 bg-black/12 p-3">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#bfa365]">Wounds</div>
                    <div className="mt-1 text-2xl font-semibold text-[#f0e3be]">
                      {character.battleParticipants.reduce((sum, item) => sum + (item.wounds_dealt ?? 0), 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#8f7238]/35 bg-black/12 p-3">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#bfa365]">Defeats</div>
                    <div className="mt-1 text-2xl font-semibold text-[#f0e3be]">
                      {character.battleParticipants.filter((item) => item.was_defeated).length}
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyText>No battle records for this character yet.</EmptyText>
              )}
            </DetailSection>
          </div>

          <div className="lg:col-span-12">
            <DetailSection title="Recent battle events">
              {character.battleEvents.length ? (
                <div className="space-y-2">
                  {character.battleEvents.slice(0, 8).map((event) => (
                    <div key={event.id} className="rounded-2xl border border-[#8f7238]/35 bg-black/12 px-3 py-2 text-sm text-[#eadfbd]/82">
                      <span className="font-semibold text-[#ead296]">{event.event_type}</span>
                      {event.phase && <span className="ml-2 text-[#bfa365]">{event.phase}</span>}
                      {event.turn_number !== null && event.turn_number !== undefined && (
                        <span className="ml-2 text-[#bfa365]">Turn {event.turn_number}</span>
                      )}
                      {event.value_integer !== null && event.value_integer !== undefined && (
                        <span className="ml-2 text-[#f0e3be]">Value {event.value_integer}</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyText>No recorded battle events for this character yet.</EmptyText>
              )}
            </DetailSection>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[#8f7238]/35 px-5 py-4 text-[#d6b56e] sm:px-7">
          {character.isHero && <Crown size={18} />}
          {character.isRanged && <BowArrow size={18} />}
          {character.isMelee && <Swords size={18} />}
          {character.hasMount && <Shield size={18} />}
          {character.isTerrifying && <Skull size={18} />}
        </div>
      </div>
    </div>
  )
}
