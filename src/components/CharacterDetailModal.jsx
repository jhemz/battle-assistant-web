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

function FlagIcon(props) {
  return <Shield {...props} />
}

function CharacterPortrait({ sources, alt, className = 'rounded-[16px]' }) {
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
      className={`h-full w-full object-cover ${className}`}
      draggable={false}
      onError={handleError}
    />
  )
}

function Frame({ title, children, className = '', bgImage = null }) {
  return (
    <section
      className={`relative overflow-hidden rounded-[10px] border border-[#372f21] bg-[linear-gradient(180deg,rgba(11,14,12,0.97),rgba(5,7,6,0.99))] shadow-[0_24px_60px_-42px_rgba(0,0,0,0.95)] ${className}`}
    >
      {bgImage && (
        <>
          <img src={bgImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" draggable={false} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,7,0.68),rgba(5,7,6,0.94))]" />
        </>
      )}
      <div className="relative border-b border-[#2f281d] px-5 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#e3c879]">
        {title}
      </div>
      <div className="relative p-5">{children}</div>
    </section>
  )
}

function Tag({ children }) {
  return (
    <span className="rounded-[8px] border border-[#4f4329] bg-black/24 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#d8bc6f]">
      {children}
    </span>
  )
}

function Empty({ children = 'Nothing recorded yet.' }) {
  return <p className="text-sm leading-7 text-[#d7caac]/78">{children}</p>
}

function StatTile({ label, value }) {
  return (
    <div className="grid min-h-[82px] place-items-center rounded-[8px] border border-[#3e3525] bg-[linear-gradient(180deg,rgba(13,16,14,0.94),rgba(6,8,7,0.98))] px-3 py-3 text-center">
      <div className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#c79c4b]">{label}</div>
      <div className="mt-2 font-serif text-2xl font-semibold text-[#f2e6c7]">{value ?? '-'}</div>
    </div>
  )
}

function ProfileMetric({ icon: IconComponent, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-[8px] border border-[#3e3525] bg-black/18 px-4 py-3">
      {createElement(IconComponent, { size: 19, className: 'text-[#c8a85e]' })}
      <div>
        <div className="text-xs uppercase tracking-[0.14em] text-[#a99d78]">{label}</div>
        <div className="mt-1 font-serif text-xl text-[#f3ead0]">{value ?? 0}</div>
      </div>
    </div>
  )
}

function StatusLine({ icon: IconComponent, label, value, tone = 'text-[#d6b56e]' }) {
  return (
    <div className="flex items-start gap-3">
      {createElement(IconComponent, { size: 18, className: tone })}
      <div>
        <div className="text-xs uppercase tracking-[0.14em] text-[#a99d78]">{label}</div>
        <div className="mt-1 text-sm text-[#f3ead0]">{value}</div>
      </div>
    </div>
  )
}

function MiniItem({ icon: IconComponent, title, body = null }) {
  return (
    <div className="flex items-center gap-3 rounded-[8px] border border-[#3b3323] bg-black/16 px-4 py-3">
      <span className="grid h-10 w-10 place-items-center rounded-[8px] border border-[#584827] bg-black/25">
        {createElement(IconComponent, { size: 20, className: 'text-[#d6b56e]' })}
      </span>
      <span>
        <span className="block text-sm font-semibold text-[#e5cc83]">{title}</span>
        {body && <span className="mt-1 block text-xs leading-5 text-[#bfb392]">{body}</span>}
      </span>
    </div>
  )
}

function formatDate(value) {
  if (!value) return 'Not recorded'
  return new Date(value).toLocaleDateString()
}

function compactPoints(label) {
  return String(label || '0 pts').replace(' pts', '')
}

export default function CharacterDetailModal({ character, imageUrls, onBack = null }) {
  if (!character) return null

  const raw = character.raw ?? {}
  const lifetimeStats = character.lifetimeStats ?? {}
  const worth = raw.points ?? compactPoints(character.pointsLabel)
  const might = raw.might ?? character.might ?? 0
  const portraitSources = resolveCharacterImageSources(character, imageUrls)
  const keywords = [
    character.isHero ? 'Hero' : 'Warrior',
    character.faction?.name,
    raw.species,
    character.isMelee && 'Melee',
    character.isRanged && 'Ranged',
    character.hasMount && 'Mounted',
    character.isTerrifying && 'Terrifying',
  ].filter(Boolean)
  const stats = [
    ['M', raw.move ?? raw.movement ?? '-'],
    ['F', character.fight],
    ['S', raw.shoot ?? raw.shoot_value ?? (character.isRanged ? raw.required_to_hit ?? '-' : '-')],
    ['W', character.wounds],
    ['D', character.defence],
    ['A', character.attack],
    ['Ld', character.courage],
    ['Cost', worth],
  ]
  const uniqueWeapons = [...new Set([...character.weapons.map((weapon) => weapon.name), ...character.wargear])]
  const gameKills = character.battleParticipants.reduce((sum, item) => sum + (item.kills ?? 0), 0)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#d8bc6f]">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mr-2 inline-flex items-center gap-2 rounded-[8px] border border-[#4e4028] bg-black/24 px-3 py-2 text-[#e9d38b] transition hover:border-[#9d7937]"
          >
            <ArrowLeft size={15} />
            Base Models
          </button>
        )}
        <span>Base Models</span>
        <span className="text-[#6f5b31]">/</span>
        <span className="text-[#f0dec0]">{character.name}</span>
      </div>

      <section className="relative overflow-hidden rounded-[12px] border border-[#3b3424] bg-[linear-gradient(180deg,rgba(9,13,11,0.98),rgba(4,7,6,0.99))] shadow-[0_34px_90px_-54px_rgba(0,0,0,0.98)]">
        <img src={baseModelsHeader} alt="" className="absolute inset-0 h-full w-full object-cover opacity-18" draggable={false} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_27%_24%,rgba(199,156,75,0.14),transparent_28%),linear-gradient(90deg,rgba(4,7,6,0.94),rgba(4,7,6,0.8),rgba(4,7,6,0.96))]" />

        <div className="relative grid gap-6 p-5 lg:grid-cols-[minmax(260px,0.72fr)_minmax(0,1.12fr)_minmax(260px,0.68fr)] lg:p-7">
          <div className="space-y-4">
            <div className="relative mx-auto aspect-[4/5] max-h-[430px] max-w-[340px] overflow-hidden rounded-[12px] border border-[#5a4727] bg-[radial-gradient(circle_at_center,rgba(213,188,119,0.1),transparent_52%),#050706] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:mx-0">
              <CharacterPortrait sources={portraitSources} alt={character.name} />
              <div className="pointer-events-none absolute inset-2 rounded-[16px] bg-[linear-gradient(180deg,transparent_58%,rgba(0,0,0,0.34))]" />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center py-2">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d8bc6f]">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#765c2e] bg-black/28">
                <Crown size={17} />
              </span>
              {character.isHero ? 'Hero' : 'Base Model'}
            </div>
            <h2 className="mt-4 font-serif text-4xl font-semibold uppercase leading-none tracking-[0.12em] text-[#f4ecd3] sm:text-5xl xl:text-6xl">
              {character.name}
            </h2>
            <p className="mt-3 text-base leading-7 text-[#d8cba8]">{character.subtitle}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {keywords.slice(0, 6).map((keyword) => (
                <Tag key={keyword}>{keyword}</Tag>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {stats.map(([label, value]) => (
                <StatTile key={label} label={label} value={value} />
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <ProfileMetric icon={Sparkles} label="Might" value={might} />
              <ProfileMetric icon={Crown} label="Worth" value={worth} />
              <ProfileMetric icon={Swords} label="Entries" value={character.battleParticipants.length} />
            </div>
          </div>

          <aside className="rounded-[12px] border border-[#3b3323] bg-[linear-gradient(180deg,rgba(8,12,10,0.72),rgba(3,6,5,0.88))] p-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e3c879]">Keywords</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {keywords.length ? keywords.map((keyword) => <Tag key={keyword}>{keyword}</Tag>) : <Empty>No keywords recorded.</Empty>}
              </div>
            </div>

            <div className="my-5 h-px bg-[#30291e]" />

            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e3c879]">Wargear</div>
              <div className="mt-4 space-y-3">
                {character.wargearRows.slice(0, 4).map((item) => (
                  <MiniItem key={item.id} icon={Shield} title={item.name} />
                ))}
                {!character.wargearRows.length && uniqueWeapons.slice(0, 4).map((name) => (
                  <MiniItem key={name} icon={Swords} title={name} />
                ))}
                {!character.wargearRows.length && !uniqueWeapons.length && <Empty />}
              </div>
            </div>

            <div className="my-5 h-px bg-[#30291e]" />

            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e3c879]">Status</div>
              <div className="mt-4 space-y-4">
                <StatusLine icon={FlagIcon} label="Faction" value={character.faction?.name ?? 'No faction'} />
                <StatusLine icon={CheckCircle2} label="Available" value={raw.is_available ? 'Yes' : 'No'} tone="text-[#89d17f]" />
                <StatusLine icon={XCircle} label="Disabled" value={raw.disabled ? 'Yes' : 'No'} tone="text-[#d48d7f]" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="flex gap-8 overflow-x-auto border-b border-[#332c1f] px-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#8f846a]">
        {['Profile', 'Abilities', 'Wargear', 'Usage', 'History'].map((tab, index) => (
          <div key={tab} className={`shrink-0 border-b px-1 pb-4 ${index === 0 ? 'border-[#c99b45] text-[#f1dfb2]' : 'border-transparent'}`}>
            {tab}
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <Frame title="Profile Summary">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-[8px] text-center">
              <thead>
                <tr className="border border-[#3b3323] bg-black/22 text-[0.65rem] uppercase tracking-[0.18em] text-[#c79c4b]">
                  {stats.map(([label]) => <th key={label} className="px-3 py-3 font-semibold">{label}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr className="border border-[#3b3323] text-lg text-[#f2e6c7]">
                  {stats.map(([label, value]) => <td key={label} className="border-l border-[#2f281d] px-3 py-4">{value ?? '-'}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </Frame>

        <Frame title="Faction" bgImage={armiesBg}>
          <MiniItem icon={FlagIcon} title={character.faction?.name ?? 'No faction'} body={raw.species || 'No species recorded'} />
        </Frame>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Frame title="Abilities">
          {character.powers.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {character.powers.map((power) => (
                <MiniItem
                  key={power.id}
                  icon={Sparkles}
                  title={power.name}
                  body={[
                    power.power_type,
                    power.required_roll ? `${power.required_roll}+` : null,
                    power.range_value ? `${power.range_value}"` : null,
                  ].filter(Boolean).join(' / ')}
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <MiniItem icon={Crown} title={character.isHero ? 'Heroic presence' : 'Battlefield role'} body={character.subtitle || 'Base model profile'} />
              <MiniItem icon={Shield} title="Recorded profile" body="Stats and equipment are synced from your account data." />
            </div>
          )}
        </Frame>

        <Frame title="Weapons & Wargear">
          {uniqueWeapons.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {uniqueWeapons.map((name) => (
                <MiniItem key={name} icon={Swords} title={name} />
              ))}
            </div>
          ) : (
            <Empty />
          )}
        </Frame>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Frame title="Lifetime Stats">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {LIFETIME_STATS.map(([label, key, Icon]) => (
              <ProfileMetric key={key} icon={Icon} label={label} value={lifetimeStats[key] ?? 0} />
            ))}
          </div>
        </Frame>

        <Frame title="Game Usage" bgImage={battlesBg}>
          {character.battleParticipants.length ? (
            <div className="grid grid-cols-2 gap-3">
              <ProfileMetric label="Entries" value={character.battleParticipants.length} icon={Swords} />
              <ProfileMetric label="Kills" value={gameKills} icon={Skull} />
            </div>
          ) : (
            <Empty>No game records for this character yet.</Empty>
          )}
        </Frame>
      </div>

      <Frame title="Army Usage" bgImage={armiesBg}>
        {character.armyUnits.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {character.armyUnits.map((unit) => (
              <MiniItem
                key={unit.id}
                icon={Shield}
                title={unit.army_name || (unit.is_leader ? 'Leader role' : 'Army entry')}
                body={[`${unit.points ?? 0} pts`, unit.team ? `Team ${unit.team}` : null, unit.use_mount ? 'Mounted' : null].filter(Boolean).join(' / ')}
              />
            ))}
          </div>
        ) : (
          <Empty>This character is not currently assigned to an army.</Empty>
        )}
      </Frame>

      <Frame title="Recent Game Activity">
        {character.battleEvents.length ? (
          <div className="space-y-2">
            {character.battleEvents.slice(0, 8).map((event) => (
              <div key={event.id} className="flex flex-wrap items-center gap-3 rounded-[8px] border border-[#3b3323] bg-black/16 px-4 py-3 text-sm">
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
      </Frame>

      <div className="rounded-[10px] border border-[#332c1f] bg-[linear-gradient(180deg,rgba(9,12,10,0.96),rgba(5,7,6,0.98))] px-5 py-4 text-sm text-[#a99d78]">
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
