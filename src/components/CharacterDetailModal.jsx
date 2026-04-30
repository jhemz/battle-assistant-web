import {
  ArrowLeft,
  CheckCircle2,
  Crown,
  Droplet,
  Heart,
  Shield,
  ShieldCheck,
  Skull,
  Sparkles,
  Swords,
  Timer,
  XCircle,
} from 'lucide-react'
import { createElement, useState } from 'react'
import appIcon from '../assets/appicon.png'
import armiesBg from '../assets/armies_background.png'
import baseModelsHeader from '../assets/base-models-header.png'
import battlesBg from '../assets/battles.png'
import { resolveCharacterImageSources } from '../utils/supabaseCharacters'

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

function CharacterPortrait({ sources, alt }) {
  const [sourceIndex, setSourceIndex] = useState(0)
  const currentSrc = sources?.[sourceIndex] || appIcon

  function handleError() {
    if (!sources?.length) return
    if (sourceIndex >= sources.length - 1) {
      setSourceIndex(sources.length)
      return
    }
    setSourceIndex((value) => value + 1)
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className="h-full w-full rounded-full object-cover"
      draggable={false}
      onError={handleError}
    />
  )
}

function Section({ title, children, className = '', bgImage = null }) {
  return (
    <section
      className={`relative overflow-hidden rounded-[22px] border border-[#5c4c28] bg-[linear-gradient(180deg,rgba(14,11,9,0.97),rgba(8,7,6,0.98))] p-5 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.95)] ${className}`}
    >
      {bgImage && (
        <>
          <img src={bgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-38" draggable={false} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,9,8,0.72),rgba(8,7,6,0.92))]" />
        </>
      )}
      <div className="relative">
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#dfc477]">{title}</div>
        <div className="mt-4">{children}</div>
      </div>
    </section>
  )
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-[#6a582f] bg-black/24 px-4 py-2 text-sm text-[#e3ca83]">
      {children}
    </span>
  )
}

function Empty({ children = 'Nothing recorded yet.' }) {
  return <p className="text-sm leading-7 text-[#d7caac]/78">{children}</p>
}

function ProfileMetric({ icon: IconComponent, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-[14px] border border-[#473b22] bg-black/20 px-4 py-4">
      {createElement(IconComponent, { size: 22, className: 'text-[#c8a85e]' })}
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
      {createElement(IconComponent, { size: 22, className: tone })}
      <div>
        <div className="text-sm text-[#c0ae83]">{label}</div>
        <div className="text-base text-[#f3ead0]">{value}</div>
      </div>
    </div>
  )
}

function StatTile({ label, value, icon: IconComponent }) {
  return (
    <div className="rounded-[12px] border border-[#4a3d24] bg-[linear-gradient(180deg,rgba(19,15,12,0.94),rgba(11,9,8,0.96))] p-4">
      <div className="flex items-center gap-4">
        {createElement(IconComponent, { size: 28, className: 'text-[#c7a65b]' })}
        <div>
          <div className="text-sm font-semibold text-[#d7bf78]">{label}</div>
          <div className="mt-1 font-serif text-3xl text-[#f3ead0]">{value ?? 0}</div>
        </div>
      </div>
    </div>
  )
}

function MiniItem({ icon: IconComponent, title }) {
  return (
    <div className="flex items-center gap-3 rounded-[12px] border border-[#4d4022] bg-black/16 px-4 py-3">
      <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full border border-[#6a582f] bg-black/25">
        {createElement(IconComponent, { size: 24, className: 'text-[#d6b56e]' })}
      </span>
      <span className="text-sm font-semibold text-[#e5cc83]">{title}</span>
    </div>
  )
}

function formatDate(value) {
  if (!value) return 'Not recorded'
  return new Date(value).toLocaleDateString()
}

export default function CharacterDetailModal({ character, imageUrls, onBack = null }) {
  if (!character) return null

  const raw = character.raw ?? {}
  const lifetimeStats = character.lifetimeStats ?? {}
  const worth = raw.points ?? 0
  const might = raw.might ?? character.might ?? 0
  const portraitSources = resolveCharacterImageSources(character, imageUrls)

  return (
    <div className="space-y-5">
      <Section title="Base Model Detail" bgImage={baseModelsHeader}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#806b38] bg-black/24 px-4 py-3 text-sm font-semibold text-[#e9d38b] transition hover:bg-black/35 xl:hidden"
              >
                <ArrowLeft size={16} />
                Back to base models
              </button>
            )}
            <div className="text-xs uppercase tracking-[0.2em] text-[#d6b56e]">View only</div>
          </div>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-center">
          <div className="relative mx-auto h-44 w-44 lg:mx-0">
            <div className="h-44 w-44 overflow-hidden rounded-full border-[4px] border-[#8f7238] bg-black p-1 shadow-[0_0_0_8px_rgba(143,114,56,0.15)]">
              <CharacterPortrait sources={portraitSources} alt={character.name} />
            </div>
            <div className="absolute -bottom-3 left-1/2 grid h-16 w-14 -translate-x-1/2 place-items-center rounded-b-[18px] border border-[#8f7238] bg-[linear-gradient(180deg,#3c2b18,#17100b)]">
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
            <h2 className="mt-6 font-serif text-4xl font-semibold leading-none tracking-tight text-[#f4ecd3] sm:text-5xl lg:text-6xl">
              {character.name}
            </h2>
            <p className="mt-4 text-base text-[#d8cba8] sm:text-lg">{character.subtitle}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <ProfileMetric icon={Sparkles} label="Might" value={might} />
              <ProfileMetric icon={Crown} label="Worth" value={worth} />
              <ProfileMetric icon={Swords} label="Game Entries" value={character.battleParticipants.length} />
            </div>
          </div>
        </div>
      </Section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)]">
        <Section title="Lifetime Stats">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {LIFETIME_STATS.map(([label, key, Icon]) => (
              <StatTile key={key} label={label} value={lifetimeStats[key] ?? 0} icon={Icon} />
            ))}
          </div>
        </Section>

        <Section title="Faction & Status">
          <div className="space-y-5">
            <StatusLine icon={FlagIcon} label="Faction" value={character.faction?.name ?? 'No faction'} />
            <StatusLine icon={Skull} label="Species" value={raw.species || 'Not recorded'} />
            <StatusLine icon={CheckCircle2} label="Available" value={raw.is_available ? 'Yes' : 'No'} tone="text-[#89d17f]" />
            <StatusLine icon={XCircle} label="Disabled" value={raw.disabled ? 'Yes' : 'No'} tone="text-[#d48d7f]" />
          </div>
        </Section>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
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

        <Section title="Weapons">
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
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Section title="Powers">
          {character.powers.length ? (
            <div className="space-y-3">
              {character.powers.map((power) => (
                <div key={power.id} className="rounded-[12px] border border-[#4d4022] bg-black/16 p-4">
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

        <Section title="Game Usage" bgImage={battlesBg}>
          {character.battleParticipants.length ? (
            <div className="grid grid-cols-2 gap-3">
              <StatTile label="Entries" value={character.battleParticipants.length} icon={Swords} />
              <StatTile
                label="Kills"
                value={character.battleParticipants.reduce((sum, item) => sum + (item.kills ?? 0), 0)}
                icon={Skull}
              />
            </div>
          ) : (
            <Empty>No game records for this character yet.</Empty>
          )}
        </Section>
      </div>

      <Section title="Army Usage" bgImage={armiesBg}>
        {character.armyUnits.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {character.armyUnits.map((unit) => (
              <div key={unit.id} className="rounded-[12px] border border-[#4d4022] bg-black/22 p-4">
                <div className="text-[#e5cc83]">{unit.army_name || (unit.is_leader ? 'Leader role' : 'Army entry')}</div>
                <div className="mt-1 text-sm text-[#cfc4a5]">
                  {[`${unit.points ?? 0} pts`, unit.team ? `Team ${unit.team}` : null, unit.use_mount ? 'Mounted' : null]
                    .filter(Boolean)
                    .join(' • ')}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Empty>This character is not currently assigned to an army.</Empty>
        )}
      </Section>

      <Section title="Recent Game Activity">
        {character.battleEvents.length ? (
          <div className="space-y-2">
            {character.battleEvents.slice(0, 8).map((event) => (
              <div key={event.id} className="flex flex-wrap items-center gap-3 rounded-[12px] border border-[#4d4022] bg-black/16 px-4 py-3 text-sm">
                <Timer size={18} className="text-[#d8bc6f]" />
                <span className="font-semibold text-[#e5cc83]">{event.event_type}</span>
                {event.phase && <span className="text-[#bfa365]">{event.phase}</span>}
                {event.turn_number !== null && event.turn_number !== undefined && (
                  <span className="text-[#bfa365]">Turn {event.turn_number}</span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-5">
            <Timer size={32} className="text-[#d8bc6f]" />
            <Empty>No recorded game events for this character yet.</Empty>
          </div>
        )}
      </Section>

      <div className="rounded-[18px] border border-[#4b3d24] bg-[linear-gradient(180deg,rgba(15,12,10,0.96),rgba(9,8,7,0.98))] px-5 py-4 text-sm text-[#a99d78]">
        <div className="flex flex-wrap items-center gap-4">
          <Crown size={18} className="text-[#d8bc6f]" />
          <span>Created {formatDate(raw.created_at)}</span>
          <span className="hidden h-5 w-px bg-[#46563e] sm:block" />
          <span>Last updated {formatDate(raw.updated_at)}</span>
        </div>
      </div>
    </div>
  )
}

function FlagIcon(props) {
  return <Shield {...props} />
}
