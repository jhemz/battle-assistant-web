import {
  CheckCircle2,
  Crown,
  Droplet,
  Edit3,
  ExternalLink,
  Heart,
  MoreHorizontal,
  Shield,
  ShieldCheck,
  Skull,
  Sparkles,
  Swords,
  Timer,
  Trash2,
  X,
  XCircle,
} from 'lucide-react'
import { createElement } from 'react'
import appIcon from '../assets/appicon.png'
import armiesBg from '../assets/armies_background.png'
import baseModelsHeader from '../assets/base-models-header.png'
import battlesBg from '../assets/battles.png'

const LIFETIME_STATS = [
  ['Battles', 'battles_played', Swords],
  ['Survived', 'battles_survived', ShieldCheck],
  ['Won', 'battles_won', Crown],
  ['Kills', 'total_kills', Skull],
  ['Hero Kills', 'total_hero_kills', Shield],
  ['Deaths', 'total_deaths', GraveIcon],
  ['Wounds Dealt', 'total_wounds_dealt', Droplet],
  ['Wounds Taken', 'total_wounds_taken', Heart],
  ['Might Spent', 'total_might_spent', Sparkles],
]

function GraveIcon(props) {
  return <Shield {...props} />
}

function Section({ title, children, className = '', bg = false, bgImage = null }) {
  return (
    <section
      className={`relative overflow-hidden rounded-[22px] border border-[#5c4c28] bg-[linear-gradient(180deg,rgba(8,24,18,0.96),rgba(5,16,13,0.96))] p-5 ${className}`}
    >
      {bg && (
        <>
          <img src={bgImage || baseModelsHeader} alt="" className="absolute inset-0 h-full w-full object-cover opacity-100" draggable={false} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,12,10,0.42),rgba(4,12,10,0.82))]" />
        </>
      )}
      <div className="relative">
        <div className="text-xs font-semibold uppercase tracking-[0.32em] text-[#dfc477]">{title}</div>
        <div className="mt-4">{children}</div>
      </div>
    </section>
  )
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-[#6a582f] bg-black/22 px-4 py-2 text-sm text-[#e3ca83]">
      {children}
    </span>
  )
}

function Empty({ children = 'Nothing recorded yet.' }) {
  return <p className="text-sm leading-7 text-[#d7caac]/78">{children}</p>
}

function ActionButton({ icon: IconComponent, children }) {
  return (
    <button
      type="button"
      className="grid h-[82px] min-w-[88px] place-items-center rounded-[14px] border border-[#354235] bg-black/14 px-4 text-[#e5cc83] transition hover:border-[#8f7238] hover:bg-black/24"
    >
      {createElement(IconComponent, { size: 23 })}
      <span className="text-sm">{children}</span>
    </button>
  )
}

function ProfileMetric({ icon: IconComponent, label, value }) {
  return (
    <div className="flex items-center gap-4">
      {createElement(IconComponent, { size: 20, className: 'text-[#c8a85e]' })}
      <div>
        <div className="text-sm text-[#bfae86]">{label}</div>
        <div className="font-serif text-2xl text-[#f3ead0]">{value ?? 0}</div>
      </div>
    </div>
  )
}

function StatusLine({ icon: IconComponent, label, value, tone = 'text-[#d6b56e]' }) {
  return (
    <div className="flex items-start gap-3">
      {createElement(IconComponent, { size: 25, className: tone })}
      <div>
        <div className="text-sm text-[#c0ae83]">{label}</div>
        <div className="text-base text-[#f3ead0]">{value}</div>
      </div>
    </div>
  )
}

function StatTile({ label, value, icon: IconComponent }) {
  return (
    <div className="rounded-[12px] border border-[#334032] bg-[linear-gradient(180deg,rgba(6,18,15,0.88),rgba(3,10,9,0.9))] p-4">
      <div className="flex items-center gap-4">
        {createElement(IconComponent, { size: 32, className: 'text-[#c7a65b]' })}
        <div>
          <div className="text-sm font-semibold text-[#d7bf78]">{label}</div>
          <div className="mt-1 font-serif text-3xl text-[#f3ead0]">{value ?? 0}</div>
        </div>
      </div>
    </div>
  )
}

function MiniItem({ image, icon: IconComponent, title }) {
  return (
    <div className="flex items-center gap-3 rounded-[12px] border border-[#4d4022] bg-black/14 px-4 py-3">
      <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full border border-[#6a582f] bg-black/25">
        {image ? (
          <img src={image} alt="" className="h-full w-full object-cover" draggable={false} />
        ) : (
          createElement(IconComponent, { size: 26, className: 'text-[#d6b56e]' })
        )}
      </span>
      <span className="text-sm font-semibold text-[#e5cc83]">{title}</span>
    </div>
  )
}

function formatDate(value) {
  if (!value) return 'Not recorded'
  return new Date(value).toLocaleDateString()
}

export default function CharacterDetailModal({ character, onClose }) {
  if (!character) return null

  const raw = character.raw ?? {}
  const imageUrl = character.imageUrl || appIcon
  const lifetimeStats = character.lifetimeStats ?? {}
  const worth = raw.points ?? 0
  const might = raw.might ?? character.might ?? 0

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/78 px-4 py-8 backdrop-blur-sm">
      <div className="mx-auto max-w-[1320px] rounded-[30px] border border-[#6b5528] bg-[radial-gradient(circle_at_12%_8%,rgba(21,48,35,0.66),transparent_24%),linear-gradient(180deg,#071711,#03100d)] p-8 text-[#f0e4c6] shadow-[0_50px_150px_-58px_rgba(0,0,0,1)]">
        <header className="relative border-b border-[#526a42] pb-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-0 top-0 grid h-12 w-12 place-items-center rounded-full border border-[#5c4c28] bg-black/16 text-[#e5cc83] transition hover:bg-black/28"
            aria-label="Close character details"
          >
            <X size={20} />
          </button>

          <div className="grid gap-6 pr-14 lg:grid-cols-[190px_minmax(0,1fr)_420px] lg:items-center">
            <div className="relative h-44 w-44">
              <div className="h-44 w-44 overflow-hidden rounded-full border-[4px] border-[#8f7238] bg-black p-1 shadow-[0_0_0_8px_rgba(143,114,56,0.15)]">
                <img src={imageUrl} alt={character.name} className="h-full w-full rounded-full object-cover" draggable={false} />
              </div>
              <div className="absolute -bottom-3 left-1/2 grid h-16 w-14 -translate-x-1/2 place-items-center rounded-b-[18px] border border-[#8f7238] bg-[linear-gradient(180deg,#153c2b,#07130f)]">
                <Crown size={26} className="text-[#d8bc6f]" />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap gap-3">
                {character.isHero && <Pill>Hero</Pill>}
                {character.isMelee && <Pill>Melee</Pill>}
                {character.isRanged && <Pill>Ranged</Pill>}
                {character.hasMount && <Pill>Mount</Pill>}
              </div>
              <h2 className="mt-6 font-serif text-6xl font-semibold leading-none tracking-tight text-[#f4ecd3]">{character.name}</h2>
              <p className="mt-4 text-lg text-[#d8cba8]">{character.subtitle}</p>
            </div>

            <div className="grid grid-cols-4 gap-3">
              <ActionButton icon={Edit3}>Edit</ActionButton>
              <ActionButton icon={Shield}>Duplicate</ActionButton>
              <ActionButton icon={ExternalLink}>Share</ActionButton>
              <ActionButton icon={MoreHorizontal}>More</ActionButton>
            </div>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)_320px]">
          <Section title="Profile">
            <div className="space-y-10 py-6">
              <ProfileMetric icon={Sparkles} label="Might" value={might} />
              <ProfileMetric icon={Crown} label="Worth" value={worth} />
            </div>
          </Section>

          <Section title="Lifetime Stats">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {LIFETIME_STATS.map(([label, key, Icon]) => (
                <StatTile key={key} label={label} value={lifetimeStats[key] ?? 0} icon={Icon} />
              ))}
            </div>
          </Section>

          <div className="space-y-4">
            <Section title="Faction & Status">
              <div className="space-y-5">
                <StatusLine icon={FlagIcon} label="Faction" value={character.faction?.name ?? 'No faction'} />
                <StatusLine icon={Skull} label="Species" value={raw.species || 'Not recorded'} />
                <StatusLine icon={CheckCircle2} label="Available" value={raw.is_available ? 'Yes' : 'No'} tone="text-emerald-500" />
                <StatusLine icon={XCircle} label="Disabled" value={raw.disabled ? 'Yes' : 'No'} tone="text-red-500" />
              </div>
            </Section>

            <Section title="Wargear">
              {character.wargearRows.length ? (
                <div className="space-y-3">
                  {character.wargearRows.map((item) => (
                    <MiniItem key={item.id} icon={Shield} title={item.name} />
                  ))}
                </div>
              ) : (
                <Empty />
              )}
            </Section>
          </div>

          <Section title="Weapons" className="lg:col-span-2">
            {character.weapons.length || character.wargear.length ? (
              <div className="flex flex-wrap gap-3">
                {[...new Set([...character.weapons.map((weapon) => weapon.name), ...character.wargear])].map((name) => (
                  <MiniItem key={name} icon={Swords} title={name} />
                ))}
              </div>
            ) : (
              <Empty />
            )}
          </Section>

          <Section title="Powers">
            {character.powers.length ? (
              <div className="space-y-3">
                {character.powers.map((power) => (
                  <div key={power.id} className="rounded-[12px] border border-[#4d4022] bg-black/14 p-4">
                    <div className="font-semibold text-[#e5cc83]">{power.name}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.18em] text-[#bfa365]">
                      {power.power_type}
                      {power.required_roll ? ` • ${power.required_roll}+` : ''}
                      {power.range_value ? ` • ${power.range_value}"` : ''}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Empty />
            )}
          </Section>

          <Section title="Army Usage" className="lg:col-span-2" bg bgImage={armiesBg}>
            {character.armyUnits.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {character.armyUnits.map((unit) => (
                  <div key={unit.id} className="rounded-[12px] border border-[#4d4022] bg-black/22 p-4">
                    <div className="text-[#e5cc83]">{unit.is_leader ? 'Leader' : 'Unit'}</div>
                    <div className="mt-1 text-sm text-[#cfc4a5]">Quantity {unit.quantity}</div>
                  </div>
                ))}
              </div>
            ) : (
              <Empty>This character is not currently assigned to an army.</Empty>
            )}
          </Section>

          <Section title="Battle Usage" bg bgImage={battlesBg}>
            {character.battleParticipants.length ? (
              <div className="grid grid-cols-2 gap-3">
                <StatTile label="Entries" value={character.battleParticipants.length} icon={Swords} />
                <StatTile label="Kills" value={character.battleParticipants.reduce((sum, item) => sum + (item.kills ?? 0), 0)} icon={Skull} />
              </div>
            ) : (
              <Empty>No battle records for this character yet.</Empty>
            )}
          </Section>

          <Section title="Recent Battle Events" className="lg:col-span-3">
            {character.battleEvents.length ? (
              <div className="space-y-2">
                {character.battleEvents.slice(0, 8).map((event) => (
                  <div key={event.id} className="flex flex-wrap items-center gap-3 rounded-[12px] border border-[#4d4022] bg-black/14 px-4 py-3 text-sm">
                    <Timer size={18} className="text-[#d8bc6f]" />
                    <span className="font-semibold text-[#e5cc83]">{event.event_type}</span>
                    {event.phase && <span className="text-[#bfa365]">{event.phase}</span>}
                    {event.turn_number !== null && event.turn_number !== undefined && <span className="text-[#bfa365]">Turn {event.turn_number}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-5">
                <Timer size={32} className="text-[#d8bc6f]" />
                <Empty>No recorded battle events for this character yet.</Empty>
              </div>
            )}
          </Section>
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-[#a99d78]">
          <div className="flex items-center gap-5">
            <Crown size={22} className="text-[#d8bc6f]" />
            <span>Created {formatDate(raw.created_at)}</span>
            <span className="h-5 w-px bg-[#46563e]" />
            <span>Last updated {formatDate(raw.updated_at)}</span>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-3 rounded-[10px] border border-red-700/60 bg-red-950/16 px-5 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-950/26"
          >
            <Trash2 size={18} />
            Archive Character
          </button>
        </footer>
      </div>
    </div>
  )
}

function FlagIcon(props) {
  return <Shield {...props} />
}
