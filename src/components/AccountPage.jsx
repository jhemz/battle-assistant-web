import {
  Bell,
  BookOpen,
  ChevronDown,
  Cloud,
  Crown,
  Database,
  Flame,
  Flag,
  Gamepad2,
  HelpCircle,
  History,
  Home,
  Library,
  Menu,
  ScrollText,
  Settings,
  Shield,
  ShieldAlert,
  Sparkles,
  Swords,
  Trophy,
  UserCircle2,
  Users,
  WandSparkles,
  X,
} from 'lucide-react'
import { createElement } from 'react'
import { useState } from 'react'
import appIcon from '../assets/appicon.png'
import armiesBg from '../assets/armies_background.png'
import battlesBg from '../assets/battles.png'
import defeatedIcon from '../assets/dice_exact/defeated.png'
import appStoreBadge from '../assets/download-on-the-app-store.svg'
import CharacterDetailModal from './CharacterDetailModal'
import CharacterTable from './CharacterTable'
import AccountShell from './account/AccountShell'
import { navigateTo, ROUTES, signOut } from './account/accountFlow'
import { useAccountData } from '../hooks/useAccountData'
import { resolveEntityImageSources } from '../utils/supabaseCharacters'

const COMMAND_STATS = [
  ['Games played', 'battles_played', Swords, 'from-emerald-950/80 to-emerald-900/20'],
  ['Games won', 'battles_won', Trophy, 'from-yellow-950/70 to-yellow-900/10'],
  ['Games lost', 'battles_lost', Flag, 'from-red-950/60 to-red-900/10'],
  ['Total kills', 'total_kills', SkullIcon, 'from-indigo-950/60 to-indigo-900/10'],
  ['Total deaths', 'total_deaths', GraveIcon, 'from-stone-950/80 to-stone-900/20'],
  ['Best streak', 'longest_win_streak', Flame, 'from-orange-950/60 to-orange-900/10'],
]

const COLLECTION_TILES = [
  ['Base Models', 'characters', UserCircle2, 'characters'],
  ['Armies', 'armies', Users, 'armies'],
  ['Factions', 'factions', Flag, 'factions'],
  ['Army Characters', 'armyUnits', Shield, 'armies'],
  ['Game Armies', 'battleSides', Swords, 'battles'],
  ['Powers', 'powers', WandSparkles, 'powers'],
  ['Wargear', 'wargear', ScrollText, 'wargear'],
  ['Weapons', 'weapons', Swords, 'wargear'],
]

const SIDEBAR_ITEMS = [
  ['home', 'Home', Home],
  ['dashboard', 'Dashboard', BookOpen],
  ['characters', 'Base Models', UserCircle2],
  ['armies', 'Armies', Users],
  ['factions', 'Factions', Flag],
  ['battles', 'Games', Swords],
  ['battle-history', 'Game History', History],
  ['powers', 'Powers & Magic', WandSparkles],
  ['wargear', 'Wargear', ScrollText],
  ['media', 'Media Library', Library],
  ['account-sync', 'Account & Sync', Cloud],
  ['settings', 'Settings', Settings],
]

function SkullIcon(props) {
  return <Crown {...props} />
}

function GraveIcon(props) {
  return <Shield {...props} />
}

function formatDate(value, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!value) return 'Not yet'
  return new Date(value).toLocaleDateString(undefined, options)
}

function formatTime(value) {
  if (!value) return ''
  return new Date(value).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
}

function formatPercent(value) {
  if (!Number.isFinite(value)) return '0%'
  return `${Math.round(value)}%`
}

function phaseLabel(value) {
  const labels = ['Priority', 'Move', 'Shoot', 'Fight', 'End']
  return labels[value] || `Phase ${value ?? 0}`
}

function DashboardPanel({ children, className = '' }) {
  return (
    <section
      className={`rounded-[22px] border border-[#394335] bg-[linear-gradient(180deg,rgba(8,18,15,0.94),rgba(5,12,10,0.96))] shadow-[0_28px_70px_-48px_rgba(0,0,0,0.95)] ${className}`}
    >
      {children}
    </section>
  )
}

function PanelTitle({ icon: IconComponent, children }) {
  return (
    <div className="flex items-center gap-3 border-b border-[#27332a] px-5 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#ddc47f]">
      {createElement(IconComponent, { size: 17, className: 'text-[#d5ad52]' })}
      {children}
    </div>
  )
}

function CommandStatCard({ label, value, icon: IconComponent, tone }) {
  return (
    <div className={`relative overflow-hidden rounded-[14px] border border-[#3e4937] bg-gradient-to-br ${tone} p-5`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ead89d]">{label}</div>
          <div className="mt-4 font-serif text-4xl font-semibold text-[#f4ebd0]">{value ?? 0}</div>
        </div>
        {createElement(IconComponent, { size: 36, className: 'text-[#d6ba68]/70' })}
      </div>
      <div className="absolute bottom-0 right-0 h-px w-24 bg-gradient-to-r from-transparent to-[#c39a44]" />
    </div>
  )
}

function CollectionTile({ label, value, icon: IconComponent }) {
  return (
    <div className="rounded-[12px] border border-[#313a30] bg-[linear-gradient(180deg,rgba(12,24,20,0.86),rgba(7,15,13,0.92))] p-4">
      <div className="flex items-center gap-4">
        {createElement(IconComponent, { size: 30, className: 'text-[#88a977]' })}
        <div>
          <div className="text-sm text-[#ead89d]">{label}</div>
          <div className="font-serif text-3xl text-[#f3ecd4]">{value ?? 0}</div>
        </div>
      </div>
    </div>
  )
}

function ActivityRow({ icon: IconComponent, title, time }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#243027] px-5 py-4 last:border-b-0">
      <div className="flex items-center gap-3">
        {createElement(IconComponent, { size: 22, className: 'text-[#d5ad52]' })}
        <div className="text-sm text-[#efe6c8]">{title}</div>
      </div>
      <div className="shrink-0 text-xs text-[#a89d80]">{time}</div>
    </div>
  )
}

function TopActionButton({ icon: IconComponent, children, primary = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        primary
          ? 'inline-flex w-full items-center justify-center gap-3 rounded-[10px] bg-[linear-gradient(180deg,#d8b65c,#bd9141)] px-5 py-3 text-sm font-semibold text-[#15120b] transition hover:brightness-105'
          : 'inline-flex w-full items-center justify-center gap-3 rounded-[10px] border border-[#806b38] bg-black/22 px-5 py-3 text-sm font-semibold text-[#e9d38b] transition hover:bg-black/35'
      }
    >
      {createElement(IconComponent, { size: 17 })}
      {children}
    </button>
  )
}

function EmptyPanel({ title, children }) {
  return (
    <DashboardPanel className="p-6">
      <div className="font-serif text-2xl text-[#f3e6c8]">{title}</div>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#cfc4a5]">{children}</p>
    </DashboardPanel>
  )
}

function SimpleRecordList({ title, icon, rows, renderRow, empty = 'Nothing recorded yet.' }) {
  return (
    <DashboardPanel>
      <PanelTitle icon={icon}>{title}</PanelTitle>
      <div className="space-y-3 p-5">
        {rows?.length ? (
          rows.map(renderRow)
        ) : (
          <p className="text-sm text-[#cfc4a5]">{empty}</p>
        )}
      </div>
    </DashboardPanel>
  )
}

function RecordCard({ title, meta, body }) {
  return (
    <div className="rounded-[14px] border border-[#313a30] bg-[linear-gradient(180deg,rgba(12,24,20,0.86),rgba(7,15,13,0.92))] p-4">
      <div className="text-lg font-semibold text-[#f3e6c8]">{title}</div>
      {meta && <div className="mt-1 text-xs uppercase tracking-[0.16em] text-[#d6b56e]">{meta}</div>}
      {body && <p className="mt-3 text-sm leading-6 text-[#cfc4a5]">{body}</p>}
    </div>
  )
}

function ImageRecordCard({ title, meta, body, image }) {
  return (
    <div className="relative overflow-hidden rounded-[14px] border border-[#313a30] p-4">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-100" draggable={false} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,8,0.76),rgba(4,10,8,0.62),rgba(4,10,8,0.82))]" />
      <div className="relative">
        <div className="text-lg font-semibold text-[#f3e6c8]">{title}</div>
        {meta && <div className="mt-1 text-xs uppercase tracking-[0.16em] text-[#d6b56e]">{meta}</div>}
        {body && <p className="mt-3 text-sm leading-6 text-[#cfc4a5]">{body}</p>}
      </div>
    </div>
  )
}

function SummaryPill({ label, value, tone = 'text-[#f3ecd4]' }) {
  return (
    <div className="rounded-[12px] border border-[#313a30] bg-[linear-gradient(180deg,rgba(12,24,20,0.86),rgba(7,15,13,0.92))] px-4 py-3">
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6b56e]">{label}</div>
      <div className={`mt-2 font-serif text-3xl ${tone}`}>{value}</div>
    </div>
  )
}

function Portrait({ sources, alt }) {
  const [index, setIndex] = useState(0)
  const src = sources?.[index] || appIcon

  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full rounded-full object-cover"
      draggable={false}
      onError={() => {
        if (!sources?.length) return
        if (index < sources.length - 1) {
          setIndex(index + 1)
        } else {
          setIndex(sources.length)
        }
      }}
    />
  )
}

export default function AccountPage({ session }) {
  const accountState = useAccountData(session)
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const [selectedArmyId, setSelectedArmyId] = useState(null)
  const [selectedGameId, setSelectedGameId] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const data = accountState.data
  const userStats = data?.userStats ?? {}
  const profile = data?.profile
  const avatarUrl = profile?.avatar_url || session?.user?.user_metadata?.avatar_url || ''
  const displayName = profile?.display_name || profile?.username || session?.user?.email?.split('@')[0] || 'commander'
  const lastSync = data?.profile?.updated_at || data?.profile?.last_backup_at || data?.profile?.last_logged_in_at
  const collectionCounts = Object.fromEntries(
    COLLECTION_TILES.map(([, key]) => [key, data?.[key]?.length ?? 0]),
  )

  async function handleSignOut() {
    await signOut()
    navigateTo(ROUTES.HOME)
  }

  function handleSidebarAction(id) {
    setMobileNavOpen(false)
    setSelectedCharacter(null)
    setSelectedArmyId(null)
    setSelectedGameId(null)

    if (id === 'home') {
      navigateTo(ROUTES.HOME)
      return
    }

    setActiveTab(id)
  }

  function renderCharacterPage(title = 'Base Models') {
    const detailCharacter = selectedCharacter || accountState.characters[0] || null

    return (
      <div className="space-y-5">
        <DashboardPanel className="p-5">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ddc47f]">{title}</div>
          <p className="mt-2 text-sm text-[#cfc4a5]">
            Browse your base models, then drill into one to inspect stats, powers, wargear, army usage, and game history.
          </p>
        </DashboardPanel>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(380px,0.85fr)] xl:items-stretch">
          <div className={selectedCharacter ? 'hidden xl:block' : ''}>
            <CharacterTable
              characters={accountState.characters}
              imageUrls={accountState.imageUrls}
              onCharacterSelect={setSelectedCharacter}
              selectedCharacterId={detailCharacter?.id ?? null}
              fillHeight
            />
          </div>

          <div className={selectedCharacter ? 'block' : 'hidden xl:block'}>
            {detailCharacter ? (
              <CharacterDetailModal
                character={detailCharacter}
                imageUrls={accountState.imageUrls}
                onBack={() => setSelectedCharacter(null)}
              />
            ) : (
              <EmptyPanel title="Base Model Detail">
                Select a character to inspect its full profile.
              </EmptyPanel>
            )}
          </div>
        </div>
      </div>
    )
  }

  function openGame(gameId) {
    setSelectedGameId(gameId)
  }

  function openArmy(armyId) {
    setSelectedArmyId(armyId)
  }

  function renderArmyDetail() {
    const indexes = data?.indexes
    const armies = data?.armies ?? []
    const army = armies.find((item) => item.id === selectedArmyId) || armies[0]

    if (!army) {
      return (
        <EmptyPanel title="Army Detail">
          Select an army to inspect its roster and points breakdown.
        </EmptyPanel>
      )
    }

    const units = [...(indexes?.armyUnitsByArmyId?.get(army.id) ?? [])].sort((a, b) => a.name.localeCompare(b.name))
    const totalCount = units.length
    const totalPoints = units.reduce((sum, unit) => sum + (unit.points ?? 0), 0)
    const heroes = units.filter((unit) => unit.is_hero).length
    const warriors = totalCount - heroes
    const mounted = units.filter((unit) => unit.use_mount || unit.is_mount).length

    return (
      <div className="space-y-5">
        <DashboardPanel className="relative overflow-hidden">
          <img src={armiesBg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-100" draggable={false} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,8,0.88),rgba(4,10,8,0.74),rgba(4,10,8,0.82))]" />
          <div className="relative p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ddc47f]">Army Detail</div>
                <div className="mt-3 font-serif text-4xl text-[#f4ecd3]">{army.name || 'Untitled army'}</div>
                <div className="mt-3 text-sm uppercase tracking-[0.18em] text-[#d6b56e]">
                  {[army.is_goodies ? 'Good side' : 'Bad side', formatDate(army.created_at), formatTime(army.updated_at)].filter(Boolean).join(' • ')}
                </div>
                {army.description && <p className="mt-4 max-w-3xl text-sm leading-6 text-[#cfc4a5]">{army.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => setSelectedArmyId(null)}
                className="rounded-[10px] border border-[#806b38] bg-black/22 px-4 py-3 text-sm font-semibold text-[#e9d38b] transition hover:bg-black/35"
              >
                Back to armies
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryPill label="Models" value={totalCount} />
              <SummaryPill label="Points" value={totalPoints} />
              <SummaryPill label="Heroes" value={heroes} />
              <SummaryPill label="Warriors" value={warriors} />
            </div>
          </div>
        </DashboardPanel>

        <DashboardPanel className="p-5">
          <PanelTitle icon={Users}>Roster Summary</PanelTitle>
          <div className="grid gap-3 pt-5 sm:grid-cols-2 xl:grid-cols-4">
            <RecordCard title="Mounted Models" body={mounted ? `${mounted} mounted model${mounted === 1 ? '' : 's'}.` : 'No mounted models recorded.'} />
            <RecordCard title="Leaders" body={heroes ? `${heroes} hero model${heroes === 1 ? '' : 's'} in this roster.` : 'No heroes recorded.'} />
            <RecordCard title="Availability" body={units.some((unit) => unit.is_available === false) ? 'Some models are marked unavailable.' : 'All listed models are currently available.'} />
            <RecordCard title="Roster Source" body={army.base_army_id ? 'Built from a base army template.' : 'Custom roster.'} />
          </div>
        </DashboardPanel>

        <SimpleRecordList
          title="Army Characters"
          icon={Shield}
          rows={units}
          empty="No army characters yet."
          renderRow={(unit) => (
            <ImageRecordCard
              key={unit.id}
              title={unit.name || (unit.is_leader ? 'Leader character' : 'Army character')}
              meta={[`${unit.points ?? 0} pts`, unit.is_hero ? 'Hero' : 'Warrior', unit.use_mount ? 'Mounted' : null].filter(Boolean).join(' • ')}
              body={unit.notes || unit.description || 'No notes recorded.'}
              image={armiesBg}
            />
          )}
        />
      </div>
    )
  }

  function renderGameDetail() {
    const indexes = data?.indexes
    const games = data?.battles ?? []
    const game = games.find((item) => item.id === selectedGameId) || games[0]

    if (!game) {
      return (
        <EmptyPanel title="Game Detail">
          Select a game to inspect its teams, remaining strength, and defeated models.
        </EmptyPanel>
      )
    }

    const gameArmies = indexes?.gameArmiesByGameId?.get(game.id) ?? []
    const charactersByArmyId = indexes?.gameCharactersByArmyId ?? new Map()
    const totalCharacters = gameArmies.reduce((sum, army) => sum + (charactersByArmyId.get(army.id)?.length ?? 0), 0)
    const totalDefeated = gameArmies.reduce(
      (sum, army) => sum + (charactersByArmyId.get(army.id)?.filter((item) => item.defeated).length ?? 0),
      0,
    )

    const armyCards = [...gameArmies]
      .sort((a, b) => (a.team_slot ?? 0) - (b.team_slot ?? 0))
      .map((army) => {
        const characters = [...(charactersByArmyId.get(army.id) ?? [])].sort((a, b) => a.name.localeCompare(b.name))
        const totalCount = characters.length
        const defeatedCount = characters.filter((item) => item.defeated).length
        const activeCount = totalCount - defeatedCount
        const totalPoints = characters.reduce((sum, item) => sum + (item.points ?? 0), 0)
        const activePoints = characters
          .filter((item) => !item.defeated)
          .reduce((sum, item) => sum + (item.points ?? 0), 0)
        const percentageLeft = totalPoints > 0 ? (activePoints / totalPoints) * 100 : activeCount > 0 ? 100 : 0

        return {
          army,
          characters,
          totalCount,
          defeatedCount,
          activeCount,
          totalPoints,
          activePoints,
          percentageLeft,
        }
      })

    return (
      <div className="space-y-5">
        <DashboardPanel className="relative overflow-hidden">
          <img src={battlesBg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-100" draggable={false} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,8,0.88),rgba(4,10,8,0.74),rgba(4,10,8,0.82))]" />
          <div className="relative p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ddc47f]">Game Detail</div>
                <div className="mt-3 font-serif text-4xl text-[#f4ecd3]">{game.name || 'Untitled game'}</div>
                <div className="mt-3 text-sm uppercase tracking-[0.18em] text-[#d6b56e]">
                  {[game.mode || 'Mode', formatDate(game.created_at), formatTime(game.updated_at)].filter(Boolean).join(' • ')}
                </div>
                {game.description && <p className="mt-4 max-w-3xl text-sm leading-6 text-[#cfc4a5]">{game.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => setSelectedGameId(null)}
                className="rounded-[10px] border border-[#806b38] bg-black/22 px-4 py-3 text-sm font-semibold text-[#e9d38b] transition hover:bg-black/35"
              >
                Back to games
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <SummaryPill label="Turn" value={game.turn_number ?? 1} />
              <SummaryPill label="Phase" value={phaseLabel(game.phase)} />
              <SummaryPill label="Started" value={game.is_started ? 'Yes' : 'No'} />
              <SummaryPill label="Models" value={totalCharacters} />
              <SummaryPill label="Defeated" value={totalDefeated} tone="text-[#e5a198]" />
            </div>
          </div>
        </DashboardPanel>

        <DashboardPanel className="p-5">
          <PanelTitle icon={BookOpen}>Game State</PanelTitle>
          <div className="grid gap-3 pt-5 sm:grid-cols-2 xl:grid-cols-4">
            <RecordCard title="Priority" body={game.priority_decided ? (game.goodie_has_priority ? 'Good side has priority.' : 'Bad side has priority.') : 'Priority has not been decided yet.'} />
            <RecordCard title="Current Turn" body={game.is_goodies_turn ? 'Good side is currently taking its turn.' : 'Bad side is currently taking its turn.'} />
            <RecordCard title="Team Presence" body={`Player 1 ${game.player1_present ? 'present' : 'absent'} • Player 2 ${game.player2_present ? 'present' : 'absent'}`} />
            <RecordCard title="Players" body={[game.player1_user_name, game.player2_user_name].filter(Boolean).join(' vs ') || 'No player names recorded.'} />
          </div>
        </DashboardPanel>

        <div className="grid gap-5 xl:grid-cols-2">
          {armyCards.map(({ army, characters, totalCount, defeatedCount, activeCount, totalPoints, activePoints, percentageLeft }) => (
            <DashboardPanel key={army.id} className="overflow-hidden">
              <div className="border-b border-[#27332a] px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d6b56e]">Team {army.team_slot}</div>
                    <div className="mt-1 font-serif text-3xl text-[#f4ecd3]">{army.name || `Team ${army.team_slot}`}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs uppercase tracking-[0.18em] text-[#a89d80]">Army Left</div>
                    <div className="font-serif text-3xl text-[#f0d58b]">{formatPercent(percentageLeft)}</div>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-4">
                  <SummaryPill label="Active" value={activeCount} tone="text-[#a9e3a0]" />
                  <SummaryPill label="Defeated" value={defeatedCount} tone="text-[#e5a198]" />
                  <SummaryPill label="Points Left" value={activePoints} />
                  <SummaryPill label="Total Points" value={totalPoints} />
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full border border-[#4f4427] bg-black/30">
                  <div className="h-full bg-[linear-gradient(90deg,#d8b65c,#8e6e33)]" style={{ width: `${Math.max(0, Math.min(100, percentageLeft))}%` }} />
                </div>
                <div className="mt-2 text-xs text-[#a89d80]">{activeCount} of {totalCount} models still in play</div>
              </div>

              <div className="space-y-3 p-5">
                {characters.length ? (
                  characters.map((character) => {
                    const sources = resolveEntityImageSources(character, accountState.imageUrls)

                    return (
                      <div key={character.id} className="flex items-center gap-4 rounded-[14px] border border-[#313a30] bg-[linear-gradient(180deg,rgba(12,24,20,0.86),rgba(7,15,13,0.92))] p-4">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#a87a31] bg-white p-[2px]">
                          <Portrait sources={sources} alt={character.name} />
                          {character.defeated && (
                            <img
                              src={defeatedIcon}
                              alt="Defeated"
                              className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full border border-[#6f552b] bg-black/70"
                              draggable={false}
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-lg font-semibold text-[#f3e6c8]">{character.name}</div>
                          <div className="mt-1 text-xs uppercase tracking-[0.16em] text-[#d6b56e]">
                            {[`${character.points ?? 0} pts`, character.is_hero ? 'Hero' : 'Warrior', character.use_mount ? 'Mounted' : null]
                              .filter(Boolean)
                              .join(' • ')}
                          </div>
                          <div className="mt-2 text-sm text-[#cfc4a5]">
                            {character.defeated
                              ? 'Defeated'
                              : `${character.current_wounds_taken ?? 0} wounds taken • ${character.might ?? 0}M ${character.will ?? 0}W ${character.fate ?? 0}F`}
                          </div>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <p className="text-sm text-[#cfc4a5]">No game characters recorded for this team yet.</p>
                )}
              </div>
            </DashboardPanel>
          ))}
        </div>
      </div>
    )
  }

  function renderActiveTab() {
    if (accountState.status !== 'ready') return null

    switch (activeTab) {
      case 'characters':
        return renderCharacterPage('Base Models')
      case 'armies':
        return selectedArmyId
          ? renderArmyDetail()
          : (
            <SimpleRecordList
              title="Armies"
              icon={Users}
              rows={data?.armies ?? []}
              empty="No armies yet."
              renderRow={(army) => (
                <button key={army.id} type="button" onClick={() => openArmy(army.id)} className="block w-full text-left">
                  <ImageRecordCard
                    title={army.name}
                    meta={`${army.points_limit ?? 'Open'} pts`}
                    body={army.description || 'Tap to view this army roster.'}
                    image={armiesBg}
                  />
                </button>
              )}
            />
          )
      case 'factions':
        return (
          <SimpleRecordList
            title="Factions"
            icon={Flag}
            rows={data?.factions ?? []}
            empty="No factions yet."
            renderRow={(faction) => (
              <RecordCard
                key={faction.id}
                title={faction.name}
                meta={faction.alignment || 'No alignment'}
                body={faction.description || 'No description recorded.'}
              />
            )}
          />
        )
      case 'battles':
      case 'battle-history':
        return selectedGameId
          ? renderGameDetail()
          : (
            <div className="space-y-5">
              <SimpleRecordList
                title={activeTab === 'battle-history' ? 'Game History' : 'Games'}
                icon={Swords}
                rows={data?.battles ?? []}
                empty="No games yet."
                renderRow={(battle) => (
                  <button key={battle.id} type="button" onClick={() => openGame(battle.id)} className="block w-full text-left">
                    <RecordCard
                      title={battle.name || battle.scenario_name || 'Untitled game'}
                      meta={`${battle.ruleset_version || 'Mode'} • ${formatDate(battle.created_at)}`}
                      body={battle.notes || 'Tap to view full game details.'}
                    />
                  </button>
                )}
              />
            </div>
          )
      case 'powers':
        return (
          <SimpleRecordList
            title="Powers & Magic"
            icon={WandSparkles}
            rows={data?.powers ?? []}
            empty="No powers yet."
            renderRow={(power) => (
              <RecordCard
                key={power.id}
                title={power.name}
                meta={`${power.power_type}${power.required_roll ? ` • ${power.required_roll}+` : ''}`}
                body={power.description || 'No description recorded.'}
              />
            )}
          />
        )
      case 'wargear':
        return (
          <div className="space-y-5">
            <SimpleRecordList
              title="Wargear"
              icon={ScrollText}
              rows={data?.wargear ?? []}
              empty="No wargear yet."
              renderRow={(item) => (
                <RecordCard key={item.id} title={item.name} body={item.description || 'No description recorded.'} />
              )}
            />
            <SimpleRecordList
              title="Weapons"
              icon={Swords}
              rows={data?.weapons ?? []}
              empty="No weapons yet."
              renderRow={(weapon) => (
                <RecordCard key={weapon.id} title={weapon.name} body={weapon.description || 'No description recorded.'} />
              )}
            />
          </div>
        )
      case 'media':
        return (
          <EmptyPanel title="Media Library">
            Character portraits are currently shown from the `image_url` fields on your Supabase character records. A fuller media browser can sit here next.
          </EmptyPanel>
        )
      case 'account-sync':
        return (
          <SimpleRecordList
            title="Account & Sync"
            icon={Cloud}
            rows={[
              { id: 'email', title: 'Email', value: session.user.email },
              { id: 'profile', title: 'Profile', value: profile?.display_name || profile?.username || 'Loaded' },
              { id: 'last-login', title: 'Last login', value: formatDate(profile?.last_logged_in_at) },
              { id: 'last-backup', title: 'Last backup', value: formatDate(profile?.last_backup_at) },
            ]}
            renderRow={(row) => <RecordCard key={row.id} title={row.title} body={row.value} />}
          />
        )
      case 'settings':
        return (
          <EmptyPanel title="Settings">
            Account settings can live here next. For now, use the profile menu in the top-right to sign out.
          </EmptyPanel>
        )
      default:
        return renderDashboard()
    }
  }

  function renderDashboard() {
    return (
      <>
        <DashboardPanel className="mt-5 p-5">
          <PanelTitle icon={BarChartIcon}>Command Overview</PanelTitle>
          <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
            {COMMAND_STATS.map(([label, key, Icon, tone]) => (
              <CommandStatCard key={key} label={label} value={userStats?.[key]} icon={Icon} tone={tone} />
            ))}
          </div>
        </DashboardPanel>

        <div className="mt-5 grid gap-5 2xl:grid-cols-[1.15fr_0.8fr_0.95fr]">
          <DashboardPanel>
            <PanelTitle icon={Library}>Your Collection</PanelTitle>
            <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
              {COLLECTION_TILES.map(([label, key, Icon, tab]) => (
                <button key={`${label}-${key}`} type="button" onClick={() => setActiveTab(tab)} className="text-left">
                  <CollectionTile label={label} value={collectionCounts[key]} icon={Icon} />
                </button>
              ))}
            </div>
            <div className="px-5 pb-5">
              <button type="button" onClick={() => setActiveTab('characters')} className="w-full rounded-[10px] border border-[#3b4538] bg-black/18 px-4 py-3 text-sm text-[#efd68c]">
                Browse all collections →
              </button>
            </div>
          </DashboardPanel>

          <DashboardPanel>
            <PanelTitle icon={History}>Recent Activity</PanelTitle>
            <ActivityRow icon={Home} title="Account signed in" time={formatTime(profile?.last_logged_in_at) || 'Now'} />
            <ActivityRow icon={Cloud} title="Supabase data loaded" time={accountState.source === 'cache' ? 'Cached' : 'Now'} />
            <ActivityRow icon={Database} title="Account linked" time={formatDate(profile?.created_at, { day: 'numeric', month: 'short' })} />
            <ActivityRow icon={Swords} title={(data?.battles ?? []).length ? 'Game records available' : 'No games yet'} time="" />
            <div className="p-5">
              <button type="button" onClick={() => setActiveTab('battle-history')} className="w-full rounded-[10px] border border-[#3b4538] bg-black/18 px-4 py-3 text-sm text-[#efd68c]">
                View all activity →
              </button>
            </div>
          </DashboardPanel>

          <DashboardPanel className="relative overflow-hidden">
            <img
              src={battlesBg}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center opacity-100"
              draggable={false}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,7,6,0.18),rgba(3,7,6,0.28),rgba(3,7,6,0.5))]" />
            <div className="relative flex items-center gap-3 border-b border-[#27332a]/90 px-5 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#ddc47f]">
              <Swords size={17} className="text-[#d5ad52]" />
              Recent Games
            </div>
            <div className="relative grid min-h-[280px] place-items-center p-6 text-center">
              {(data?.battles ?? []).length ? (
                <div className="w-full space-y-3">
                  {data.battles.slice(0, 4).map((battle) => (
                    <button
                      key={battle.id}
                      type="button"
                      onClick={() => openGame(battle.id)}
                      className="w-full rounded-[12px] border border-[#3b4538] bg-black/18 px-4 py-3 text-left backdrop-blur-[1px]"
                    >
                      <div className="text-[#f3e6c8]">{battle.name || battle.scenario_name || 'Untitled game'}</div>
                      <div className="mt-1 text-xs text-[#a89d80]">{formatDate(battle.created_at)}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div>
                  <div className="font-serif text-2xl text-[#f3e6c8]">No games yet</div>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#cfc4a5]">Once you start a game in the app, it will appear here.</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('battles')}
                    className="mt-5 rounded-[10px] border border-emerald-800 bg-emerald-950/38 px-5 py-3 text-sm text-[#ead89d]"
                  >
                    View Games
                  </button>
                </div>
              )}
            </div>
          </DashboardPanel>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <DashboardPanel className="p-5">
            <div className="flex gap-4">
              <Cloud size={34} className="text-emerald-500" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ddc47f]">Account & Sync</div>
                <p className="mt-3 text-sm leading-6 text-[#d8cba8]">Your Supabase data is ready across your devices.</p>
              </div>
            </div>
            <button type="button" onClick={() => setActiveTab('account-sync')} className="mt-5 w-full rounded-[10px] border border-[#3b4538] bg-black/18 px-4 py-3 text-sm text-[#efd68c]">Manage Account & Sync</button>
          </DashboardPanel>

          <DashboardPanel className="p-5">
            <div className="flex gap-4">
              <Settings size={34} className="text-[#9fa8a3]" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ddc47f]">Account Settings</div>
                <p className="mt-3 text-sm leading-6 text-[#d8cba8]">Update account details, preferences and security.</p>
              </div>
            </div>
            <button type="button" onClick={() => setActiveTab('settings')} className="mt-5 w-full rounded-[10px] border border-[#3b4538] bg-black/18 px-4 py-3 text-sm text-[#efd68c]">Manage Account</button>
          </DashboardPanel>

          <DashboardPanel className="p-5">
            <div className="flex gap-4">
              <HelpCircle size={34} className="text-[#9fa8a3]" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ddc47f]">Need Help?</div>
                <p className="mt-3 text-sm leading-6 text-[#d8cba8]">Visit support for guides, FAQs and troubleshooting.</p>
              </div>
            </div>
            <button type="button" onClick={() => navigateTo(ROUTES.HOME)} className="mt-5 w-full rounded-[10px] border border-[#3b4538] bg-black/18 px-4 py-3 text-sm text-[#efd68c]">Visit Help Centre</button>
          </DashboardPanel>
        </div>
      </>
    )
  }

  if (!session?.user) {
    return (
      <AccountShell
        eyebrow="BATTLEASSISTANT ACCOUNT"
        title="Website account"
        intro="Sign in to view your website account and Supabase profile data."
        icon={<UserCircle2 size={14} />}
        session={session}
        stacked
      >
        <div className="rounded-2xl border border-[#c8ae62]/35 bg-[#fff7e7] px-5 py-5 text-sm leading-6 text-[#655a3c]">
          Sign in to view your account dashboard.
        </div>
      </AccountShell>
    )
  }

  return (
    <div className="min-h-screen bg-[#010504] text-[#efe6c8]">
      <div className="fixed inset-y-0 left-0 z-40 hidden w-[286px] border-r border-[#7b642e]/70 bg-[linear-gradient(180deg,#07110d,#020605)] px-5 py-6 xl:block">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-[14px] border border-[#af8e42] bg-black/35">
            <img src={appIcon} alt="" className="h-12 w-12 rounded-lg object-cover" draggable={false} />
          </div>
          <div>
            <div className="font-serif text-2xl font-semibold uppercase tracking-[0.12em] text-[#f2e8c9]">Battle</div>
            <div className="font-serif text-2xl font-semibold uppercase tracking-[0.12em] text-[#f2e8c9]">Assistant</div>
            <div className="mt-2 text-xs uppercase tracking-[0.24em] text-[#c7b273]">Middle-earth Strategy</div>
          </div>
        </div>

        <nav className="mt-8 space-y-1">
          {SIDEBAR_ITEMS.map(([id, label, IconComponent]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSidebarAction(id)}
              className={`flex w-full items-center gap-4 rounded-[10px] px-4 py-3 text-left text-[15px] transition ${
                activeTab === id
                  ? 'border border-[#6f5b2c] bg-[linear-gradient(180deg,rgba(62,57,28,0.58),rgba(21,29,18,0.9))] text-[#f1d36e]'
                  : 'text-[#d4c9ab] hover:bg-white/[0.04] hover:text-[#f1d36e]'
              }`}
            >
              {createElement(IconComponent, { size: 21 })}
              {label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-5 right-5 rounded-[14px] border border-[#5a4d29] bg-[linear-gradient(180deg,rgba(15,27,21,0.95),rgba(5,12,10,0.98))] p-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0e2b8]">Battle Assistant Mobile App</div>
          <p className="mt-3 text-sm leading-6 text-[#d8cba8]">Take your armies and battles anywhere.</p>
          <div className="mt-4 grid gap-2">
            <a
              href="#"
              aria-label="Download Battle Assistant on the App Store"
              className="inline-flex rounded-lg transition hover:brightness-110"
            >
              <img
                src={appStoreBadge}
                alt="Download on the App Store"
                className="h-10 w-auto"
                draggable={false}
              />
            </a>
            <div className="rounded-lg border border-[#6d5b32] bg-black/30 px-3 py-2 text-xs text-[#ead89d]">Get it on Google Play</div>
          </div>
        </div>
      </div>

      {mobileNavOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 xl:hidden"
          />
          <div className="fixed inset-y-0 left-0 z-50 w-[88vw] max-w-[320px] overflow-y-auto border-r border-[#7b642e]/70 bg-[linear-gradient(180deg,#07110d,#020605)] px-5 py-5 shadow-[0_0_0_1px_rgba(0,0,0,0.3),0_28px_80px_-30px_rgba(0,0,0,1)] xl:hidden">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-[14px] border border-[#af8e42] bg-black/35">
                  <img src={appIcon} alt="" className="h-10 w-10 rounded-lg object-cover" draggable={false} />
                </div>
                <div>
                  <div className="font-serif text-xl font-semibold uppercase tracking-[0.12em] text-[#f2e8c9]">Battle Assistant</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#c7b273]">Middle-earth Strategy</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4e4127] bg-black/25 text-[#efd68c]"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mt-6 space-y-1">
              {SIDEBAR_ITEMS.map(([id, label, IconComponent]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSidebarAction(id)}
                  className={`flex w-full items-center gap-4 rounded-[10px] px-4 py-3 text-left text-[15px] transition ${
                    activeTab === id
                      ? 'border border-[#6f5b2c] bg-[linear-gradient(180deg,rgba(62,57,28,0.58),rgba(21,29,18,0.9))] text-[#f1d36e]'
                      : 'text-[#d4c9ab] hover:bg-white/[0.04] hover:text-[#f1d36e]'
                  }`}
                >
                  {createElement(IconComponent, { size: 20 })}
                  {label}
                </button>
              ))}
            </nav>

            <div className="mt-6 rounded-[14px] border border-[#5a4d29] bg-[linear-gradient(180deg,rgba(15,27,21,0.95),rgba(5,12,10,0.98))] p-4">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0e2b8]">Battle Assistant Mobile App</div>
              <p className="mt-3 text-sm leading-6 text-[#d8cba8]">Take your armies and battles anywhere.</p>
              <div className="mt-4 grid gap-2">
                <a
                  href="#"
                  aria-label="Download Battle Assistant on the App Store"
                  className="inline-flex rounded-lg transition hover:brightness-110"
                >
                  <img
                    src={appStoreBadge}
                    alt="Download on the App Store"
                    className="h-10 w-auto"
                    draggable={false}
                  />
                </a>
                <div className="rounded-lg border border-[#6d5b32] bg-black/30 px-3 py-2 text-xs text-[#ead89d]">Get it on Google Play</div>
              </div>
            </div>
          </div>
        </>
      )}

      <main className="min-h-screen xl:pl-[286px]">
        <header className="sticky top-0 z-30 border-b border-[#1c241f] bg-black/80 backdrop-blur">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 xl:px-7">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#4e4127] bg-black/25 text-[#efd68c] xl:hidden"
                aria-label="Open navigation"
              >
                <Menu size={18} />
              </button>
              <div className="xl:hidden">
                <div className="font-serif text-base uppercase tracking-[0.14em] text-[#f2e8c9] sm:text-lg">Battle Assistant</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#b7a16c]">Account</div>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-3 text-sm text-[#c9bea0] sm:gap-4">
              <div className="hidden items-center gap-2 lg:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Last sync: {lastSync ? `${formatDate(lastSync, { day: 'numeric', month: 'short' })}, ${formatTime(lastSync)}` : 'Not synced'}
              </div>
              <div className="hidden h-8 w-px bg-[#242d27] sm:block" />
              <Bell size={18} className="hidden text-[#d6b56e] sm:block" />
              <div className="hidden h-8 w-px bg-[#242d27] sm:block" />
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((value) => !value)}
                  className="inline-flex items-center gap-2 rounded-full text-[#f2e8c9] transition hover:text-[#efd68c] sm:gap-3"
                  aria-expanded={profileMenuOpen}
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[#af8e42] bg-[linear-gradient(180deg,#173428,#07110d)] sm:h-10 sm:w-10">
                    <img
                      src={avatarUrl || appIcon}
                      alt=""
                      className="h-7 w-7 rounded-full object-cover sm:h-8 sm:w-8"
                      draggable={false}
                    />
                  </span>
                  <span className="hidden max-w-[140px] truncate sm:inline">{displayName}</span>
                  <ChevronDown size={16} />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 top-12 w-64 rounded-[14px] border border-[#4f4427] bg-[linear-gradient(180deg,#091611,#030807)] p-3 shadow-[0_24px_80px_-36px_rgba(0,0,0,1)]">
                    <div className="border-b border-[#283229] px-3 pb-3">
                      <div className="text-sm font-semibold text-[#f3e6c8]">{displayName}</div>
                      <div className="mt-1 truncate text-xs text-[#a89d80]">{session.user.email}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false)
                        setActiveTab('account-sync')
                      }}
                      className="mt-2 block w-full rounded-lg px-3 py-2 text-left text-sm text-[#ead89d] hover:bg-white/[0.05]"
                    >
                      Account details
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="block w-full rounded-lg px-3 py-2 text-left text-sm text-[#f0b8a8] hover:bg-white/[0.05]"
                    >
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="px-4 py-4 sm:px-5 xl:px-7">
          <div className="mb-4 xl:hidden">
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {SIDEBAR_ITEMS.slice(0, 7).map(([id, label, IconComponent]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSidebarAction(id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    activeTab === id
                      ? 'border-[#7a6332] bg-[linear-gradient(180deg,rgba(62,57,28,0.58),rgba(21,29,18,0.9))] text-[#f1d36e]'
                      : 'border-[#384032] bg-black/20 text-[#d4c9ab]'
                  }`}
                >
                  {createElement(IconComponent, { size: 14 })}
                  {label}
                </button>
              ))}
            </div>
          </div>

          <section className="relative overflow-hidden rounded-[22px] border border-[#2e3b34] bg-[#08120f] p-5 shadow-[0_30px_80px_-46px_rgba(0,0,0,0.95)] sm:p-6 lg:p-8">
            <img
              src={armiesBg}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover object-center opacity-100"
              draggable={false}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,8,0.92)_0%,rgba(6,13,11,0.68)_44%,rgba(6,13,11,0.18)_100%)]" />
            <div className="relative grid gap-6 lg:grid-cols-[160px_minmax(0,1fr)_230px] lg:items-center">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-[#af8e42] bg-[radial-gradient(circle,#163d2e,#06100c)] p-3 shadow-[0_0_0_8px_rgba(175,142,66,0.12)] sm:h-28 sm:w-28 lg:mx-0 lg:h-36 lg:w-36 lg:p-4">
                <img
                  src={avatarUrl || appIcon}
                  alt=""
                  className="h-full w-full rounded-full object-cover"
                  draggable={false}
                />
              </div>
              <div>
                <div className="text-sm text-[#ead89d] sm:text-base">Welcome back,</div>
                <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#f4ecd3] sm:text-4xl lg:text-5xl">{displayName}</h1>
                <p className="mt-1 break-all text-sm text-[#e1d6b9] sm:text-base lg:text-lg">{session.user.email}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-700/55 bg-emerald-950/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#a7e7a0]">
                  <Database size={13} />
                  Supabase Account
                </div>
                <p className="mt-3 text-sm text-[#e2d6b5]">Account linked with Battle Assistant mobile app</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[10px] border border-[#303a31] bg-black/22 px-4 py-3">
                    <div className="text-xs text-[#9d947f]">Last login</div>
                    <div className="mt-1 text-sm text-[#f2e8c9]">{formatDate(profile?.last_logged_in_at)}</div>
                  </div>
                  <div className="rounded-[10px] border border-[#303a31] bg-black/22 px-4 py-3">
                    <div className="text-xs text-[#9d947f]">Last backup</div>
                    <div className="mt-1 text-sm text-[#f2e8c9]">{formatDate(profile?.last_backup_at)}</div>
                  </div>
                  <div className="rounded-[10px] border border-[#303a31] bg-black/22 px-4 py-3">
                    <div className="text-xs text-[#9d947f]">Status</div>
                    <div className="mt-1 text-sm text-emerald-400">Up to date</div>
                  </div>
                </div>
              </div>
              <div className="relative grid gap-3 sm:grid-cols-2 lg:block">
                <TopActionButton icon={Cloud} primary onClick={() => setActiveTab('account-sync')}>Manage Account & Sync</TopActionButton>
                <TopActionButton icon={Gamepad2} onClick={() => navigateTo(ROUTES.HOME)}>Open Mobile App</TopActionButton>
              </div>
            </div>
          </section>

          {accountState.status === 'loading' && (
            <DashboardPanel className="mt-5 p-5">
              <div className="flex items-center gap-3 text-[#d9c795]">
                <Sparkles size={18} className="text-[#d7bb75]" />
                Fetching your profile, characters, armies, games, and stats from Supabase...
              </div>
            </DashboardPanel>
          )}

          {accountState.status === 'error' && (
            <DashboardPanel className="mt-5 p-5">
              <div className="flex items-center gap-3 text-[#f0d6cb]">
                <ShieldAlert size={18} className="text-[#8d4a35]" />
                {accountState.error}
              </div>
            </DashboardPanel>
          )}

          {accountState.status === 'ready' && <div className="mt-5">{renderActiveTab()}</div>}
        </div>
      </main>
    </div>
  )
}

function BarChartIcon(props) {
  return <BookOpen {...props} />
}
