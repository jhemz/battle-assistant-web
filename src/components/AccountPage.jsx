import { useState } from 'react'
import fallbackIcon from '../assets/home/icon.webp'
import defeatedIcon from '../assets/dice_exact/defeated.png'
import { useAccountData } from '../hooks/useAccountData'
import { resolveEntityImageSources } from '../utils/supabaseCharacters'
import CharacterDetailModal from './CharacterDetailModal'
import CharacterTable from './CharacterTable'
import SiteNav from './SiteNav'
import AccountShell from './account/AccountShell'
import UserAvatar from './account/UserAvatar'
import { navigateTo, ROUTES, signOut } from './account/accountFlow'
import { BackLink, Card, CardTitle, EmptyNote, Portrait, Row, RowList, Stat, Tag } from './account/ui'

// The signed-in area. One page with a row of tabs; each tab is a light card or two, as in the app.

const TABS = [
  ['overview', 'Overview'],
  ['characters', 'Models'],
  ['armies', 'Armies'],
  ['battles', 'Games'],
  ['factions', 'Factions'],
  ['powers', 'Magic'],
  ['wargear', 'Wargear'],
  ['account', 'Account'],
]

const RECORD_STATS = [
  ['Games', 'battles_played'],
  ['Won', 'battles_won'],
  ['Lost', 'battles_lost'],
  ['Kills', 'total_kills'],
  ['Deaths', 'total_deaths'],
  ['Best streak', 'longest_win_streak'],
]

const COLLECTION = [
  ['Models', 'characters', 'characters'],
  ['Armies', 'armies', 'armies'],
  ['Games', 'battles', 'battles'],
  ['Factions', 'factions', 'factions'],
  ['Powers', 'powers', 'powers'],
  ['Wargear', 'wargear', 'wargear'],
  ['Weapons', 'weapons', 'wargear'],
]

function formatDate(value) {
  if (!value) return 'Not yet'
  return new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

function phaseLabel(value) {
  const labels = ['Priority', 'Move', 'Shoot', 'Fight', 'End']
  return labels[value] || `Phase ${value ?? 0}`
}

function unitMeta(unit) {
  return [`${unit.points ?? 0} pts`, unit.use_mount ? 'Mounted' : null].filter(Boolean).join(' · ')
}

export default function AccountPage({ session }) {
  const accountState = useAccountData(session)
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const [selectedArmyId, setSelectedArmyId] = useState(null)
  const [selectedGameId, setSelectedGameId] = useState(null)

  if (!session?.user) {
    return (
      <AccountShell title="Your account" intro="Log in to see your models, armies and games." session={session} stacked>
        <button
          type="button"
          onClick={() => navigateTo(ROUTES.LOGIN)}
          className="rounded-full bg-[#EDB55A] px-6 py-2.5 font-semibold text-[#191713] transition hover:bg-[#f3c675]"
        >
          Log in
        </button>
      </AccountShell>
    )
  }

  const data = accountState.data
  const profile = data?.profile
  const userStats = data?.userStats ?? {}
  const displayName = profile?.display_name || profile?.username || session.user.email?.split('@')[0] || 'Commander'

  function openTab(id) {
    setSelectedCharacter(null)
    setSelectedArmyId(null)
    setSelectedGameId(null)
    setActiveTab(id)
  }

  async function handleSignOut() {
    await signOut()
    navigateTo(ROUTES.HOME)
  }

  function renderOverview() {
    const games = data?.battles ?? []

    return (
      <div className="space-y-4">
        <Card className="pb-5">
          <CardTitle>Record</CardTitle>
          <div className="mt-4 grid grid-cols-3 gap-y-4 px-5 sm:grid-cols-6">
            {RECORD_STATS.map(([label, key]) => (
              <Stat key={key} label={label} value={userStats?.[key] ?? 0} />
            ))}
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="pb-2">
            <CardTitle>Collection</CardTitle>
            <RowList>
              {COLLECTION.map(([label, key, tab]) => (
                <Row
                  key={label}
                  title={label}
                  onClick={() => openTab(tab)}
                  right={<span className="text-lg font-semibold">{data?.[key]?.length ?? 0}</span>}
                />
              ))}
            </RowList>
          </Card>

          <Card className="pb-2">
            <CardTitle>Recent games</CardTitle>
            {games.length ? (
              <RowList>
                {games.slice(0, 5).map((game) => (
                  <Row
                    key={game.id}
                    title={game.name || 'Untitled game'}
                    meta={`Turn ${game.turn_number ?? 1} · ${formatDate(game.created_at)}`}
                    onClick={() => {
                      openTab('battles')
                      setSelectedGameId(game.id)
                    }}
                  />
                ))}
              </RowList>
            ) : (
              <EmptyNote>Start a game in the app and it will appear here.</EmptyNote>
            )}
          </Card>
        </div>
      </div>
    )
  }

  function renderModels() {
    if (selectedCharacter) {
      return (
        <CharacterDetailModal
          character={selectedCharacter}
          imageUrls={accountState.imageUrls}
          onBack={() => setSelectedCharacter(null)}
        />
      )
    }

    return (
      <CharacterTable
        characters={accountState.characters}
        imageUrls={accountState.imageUrls}
        onCharacterSelect={setSelectedCharacter}
      />
    )
  }

  function renderArmies() {
    const armies = data?.armies ?? []
    const army = armies.find((item) => item.id === selectedArmyId)

    if (!army) {
      return (
        <Card className="pb-2">
          <CardTitle>Armies</CardTitle>
          {armies.length ? (
            <RowList>
              {armies.map((item) => {
                const units = data?.indexes?.armyUnitsByArmyId?.get(item.id) ?? []
                const points = units.reduce((sum, unit) => sum + (unit.points ?? 0), 0)

                return (
                  <Row
                    key={item.id}
                    title={item.name || 'Untitled army'}
                    meta={`${units.length} models · ${points} pts`}
                    onClick={() => setSelectedArmyId(item.id)}
                  />
                )
              })}
            </RowList>
          ) : (
            <EmptyNote>No armies yet.</EmptyNote>
          )}
        </Card>
      )
    }

    const units = [...(data?.indexes?.armyUnitsByArmyId?.get(army.id) ?? [])].sort((a, b) =>
      (a.name || '').localeCompare(b.name || ''),
    )
    const heroes = units.filter((unit) => unit.is_hero).length
    const points = units.reduce((sum, unit) => sum + (unit.points ?? 0), 0)

    return (
      <div className="space-y-4">
        <BackLink onClick={() => setSelectedArmyId(null)}>Armies</BackLink>
        <Card className="p-5">
          <h1 className="font-display text-3xl leading-tight">{army.name || 'Untitled army'}</h1>
          <div className="mt-4 grid grid-cols-4 border-t border-[#e3dccb] pt-4">
            <Stat label="Models" value={units.length} />
            <Stat label="Points" value={points} />
            <Stat label="Heroes" value={heroes} />
            <Stat label="Warriors" value={units.length - heroes} />
          </div>
        </Card>
        <Card className="pb-2">
          <CardTitle>Models</CardTitle>
          {units.length ? (
            <RowList>
              {units.map((unit) => (
                <Row
                  key={unit.id}
                  left={<Portrait sources={resolveEntityImageSources(unit, accountState.imageUrls)} />}
                  title={unit.name || 'Model'}
                  meta={unitMeta(unit)}
                  right={unit.is_hero ? <Tag tone="gold">HERO</Tag> : null}
                />
              ))}
            </RowList>
          ) : (
            <EmptyNote>This army has no models yet.</EmptyNote>
          )}
        </Card>
      </div>
    )
  }

  function renderGames() {
    const games = data?.battles ?? []
    const game = games.find((item) => item.id === selectedGameId)

    if (!game) {
      return (
        <Card className="pb-2">
          <CardTitle>Games</CardTitle>
          {games.length ? (
            <RowList>
              {games.map((item) => (
                <Row
                  key={item.id}
                  title={item.name || 'Untitled game'}
                  meta={`Turn ${item.turn_number ?? 1} · ${formatDate(item.created_at)}`}
                  onClick={() => setSelectedGameId(item.id)}
                />
              ))}
            </RowList>
          ) : (
            <EmptyNote>No games yet.</EmptyNote>
          )}
        </Card>
      )
    }

    const sides = [...(data?.indexes?.gameArmiesByGameId?.get(game.id) ?? [])].sort(
      (a, b) => (a.team_slot ?? 0) - (b.team_slot ?? 0),
    )
    const charactersByArmyId = data?.indexes?.gameCharactersByArmyId ?? new Map()

    return (
      <div className="space-y-4">
        <BackLink onClick={() => setSelectedGameId(null)}>Games</BackLink>
        <Card className="p-5">
          <h1 className="font-display text-3xl leading-tight">{game.name || 'Untitled game'}</h1>
          <div className="mt-1 text-sm text-[#8a7d63]">{formatDate(game.created_at)}</div>
          <div className="mt-4 grid grid-cols-3 border-t border-[#e3dccb] pt-4">
            <Stat label="Turn" value={game.turn_number ?? 1} />
            <Stat label="Phase" value={phaseLabel(game.phase)} />
            <Stat label="Started" value={game.is_started ? 'Yes' : 'No'} />
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {sides.map((side) => {
            const models = [...(charactersByArmyId.get(side.id) ?? [])].sort((a, b) =>
              (a.name || '').localeCompare(b.name || ''),
            )
            const standing = models.filter((model) => !model.defeated).length

            return (
              <Card key={side.id} className="pb-2">
                <CardTitle
                  action={
                    <span className="text-sm text-[#6f6552]">
                      {standing} of {models.length} standing
                    </span>
                  }
                >
                  {side.name || `Team ${side.team_slot}`}
                </CardTitle>
                {models.length ? (
                  <RowList>
                    {models.map((model) => (
                      <Row
                        key={model.id}
                        left={
                          <span className={`relative ${model.defeated ? 'opacity-50' : ''}`}>
                            <Portrait sources={resolveEntityImageSources(model, accountState.imageUrls)} />
                            {model.defeated && (
                              <img src={defeatedIcon} alt="" className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full" />
                            )}
                          </span>
                        }
                        title={<span className={model.defeated ? 'text-[#8a7d63]' : ''}>{model.name}</span>}
                        meta={
                          model.defeated
                            ? null
                            : `${model.current_wounds_taken ?? 0} wounds taken${
                                model.is_hero ? ` · ${model.might ?? 0}M ${model.will ?? 0}W ${model.fate ?? 0}F` : ''
                              }`
                        }
                        right={model.defeated ? <Tag tone="red">SLAIN</Tag> : model.is_hero ? <Tag tone="gold">HERO</Tag> : null}
                      />
                    ))}
                  </RowList>
                ) : (
                  <EmptyNote>No models recorded for this side.</EmptyNote>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  function renderSimpleList(title, rows, describe, empty) {
    return (
      <Card className="pb-2">
        <CardTitle>{title}</CardTitle>
        {rows?.length ? (
          <RowList>
            {rows.map((item) => {
              const { meta = null, body = null } = describe(item)
              return <Row key={item.id} title={item.name} meta={meta} body={body} />
            })}
          </RowList>
        ) : (
          <EmptyNote>{empty}</EmptyNote>
        )}
      </Card>
    )
  }

  function renderAccount() {
    const rows = [
      ['Email', session.user.email],
      ['Name', displayName],
      ['Last login', formatDate(profile?.last_logged_in_at)],
      ['Last backup', formatDate(profile?.last_backup_at)],
    ]

    return (
      <div className="space-y-4">
        <Card className="pb-2">
          <CardTitle>Account</CardTitle>
          <ul className="mt-2 divide-y divide-[#e3dccb]">
            {rows.map(([label, value]) => (
              <li key={label} className="flex items-center justify-between gap-4 px-5 py-3">
                <span className="text-sm text-[#8a7d63]">{label}</span>
                <span className="truncate">{value}</span>
              </li>
            ))}
          </ul>
        </Card>
        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-full border border-[#EDB55A]/40 px-6 py-2.5 text-[#f3ecdc] transition hover:border-[#EDB55A]"
          >
            Sign out
          </button>
          <a href="/support" className="text-sm text-[#cfc6b2] transition hover:text-[#EDB55A]">
            Support
          </a>
          <a href="/privacy" className="text-sm text-[#cfc6b2] transition hover:text-[#EDB55A]">
            Privacy
          </a>
        </div>
      </div>
    )
  }

  function renderTab() {
    switch (activeTab) {
      case 'characters':
        return renderModels()
      case 'armies':
        return renderArmies()
      case 'battles':
        return renderGames()
      case 'factions':
        return renderSimpleList('Factions', data?.factions, (item) => ({ body: item.description || null }), 'No factions yet.')
      case 'powers':
        return renderSimpleList(
          'Magical powers',
          data?.powers,
          (item) => ({
            meta: [item.power_type, item.required_roll ? `${item.required_roll}+` : null].filter(Boolean).join(' · ') || null,
            body: item.description || null,
          }),
          'No powers yet.',
        )
      case 'wargear':
        return (
          <div className="grid gap-4 md:grid-cols-2">
            {renderSimpleList('Weapons', data?.weapons, (item) => ({ body: item.description || null }), 'No weapons yet.')}
            {renderSimpleList('Wargear', data?.wargear, (item) => ({ body: item.description || null }), 'No wargear yet.')}
          </div>
        )
      case 'account':
        return renderAccount()
      default:
        return renderOverview()
    }
  }

  return (
    <div className="min-h-screen bg-[#0c1411] font-body text-[#f3ecdc]">
      <SiteNav session={session} />

      <main className="mx-auto max-w-5xl px-5 py-8">
        <div className="flex items-center gap-4">
          <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#EDB55A]/50">
            <UserAvatar
              userId={session.user.id}
              alt=""
              fallbackSrc={fallbackIcon}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </span>
          <div className="min-w-0">
            <h1 className="truncate font-display text-3xl text-[#f3ecdc]">{displayName}</h1>
            <div className="truncate text-sm text-[#8a7d63]">{session.user.email}</div>
          </div>
        </div>

        <nav className="mt-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => openTab(id)}
              aria-pressed={activeTab === id}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${
                activeTab === id
                  ? 'border-[#EDB55A] bg-[#EDB55A] font-semibold text-[#191713]'
                  : 'border-[#EDB55A]/30 text-[#cfc6b2] hover:border-[#EDB55A]/60'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="mt-6">
          {accountState.status === 'loading' && <p className="text-[#8a7d63]">Loading your account</p>}
          {accountState.status === 'error' && (
            <Card>
              <p className="px-5 py-6 text-[#7b180f]">{accountState.error}</p>
            </Card>
          )}
          {accountState.status === 'ready' && renderTab()}
        </div>
      </main>
    </div>
  )
}
