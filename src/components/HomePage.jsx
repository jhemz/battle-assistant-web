import { ChevronDown, Crosshair, Sparkles, Swords } from 'lucide-react'
import { useEffect, useState } from 'react'
import buildArt from '../assets/home/build.webp'
import heroArt from '../assets/home/hero.webp'
import playArt from '../assets/home/play.webp'
import trackArt from '../assets/home/track.webp'
import { fetchKillCategoryLeaderboard, fetchLeaderboard } from '../services/leaderboardApi'
import { navigateTo, ROUTES } from './account/accountFlow'
import SiteNav from './SiteNav'

// The look follows the app: a dark frame with artwork, and light cards holding the content.
// Titles use the display face, which has no punctuation, so they are written without any.

const steps = [
  {
    title: 'Build your army',
    copy: 'Add your models, give them weapons and wargear, and gather them into armies.',
    art: buildArt,
  },
  {
    title: 'Play your game',
    copy: 'Pick who shoots, fights or casts. The app asks for the dice and applies the rules.',
    art: playArt,
  },
  {
    title: 'Track your legacy',
    copy: 'Every battle adds to your record, your heroes and the leaderboards.',
    art: trackArt,
  },
]

const battleSteps = [
  { icon: Crosshair, title: 'Shoot', copy: 'To hit, in the way and to wound, in order.' },
  { icon: Swords, title: 'Fight', copy: 'Duels, strikes, Might and Fate, without the rulebook.' },
  { icon: Sparkles, title: 'Magic', copy: 'Cast, resist and apply the effect.' },
]

const LEADERBOARD_VIEWS = [
  { key: 'overall', label: 'Top commanders', kind: 'overall' },
  { key: 'hero_type', label: 'Most heroes killed', kind: 'category', categoryKey: 'type:hero' },
  { key: 'orc', label: 'Most orcs killed', kind: 'category', categoryKey: 'species:orc' },
  { key: 'uruk_hai', label: 'Most Uruk-hai killed', kind: 'category', categoryKey: 'species:uruk-hai' },
  { key: 'man', label: 'Most men killed', kind: 'category', categoryKey: 'species:man' },
  { key: 'elf', label: 'Most elves killed', kind: 'category', categoryKey: 'species:elf' },
  { key: 'dwarf', label: 'Most dwarves killed', kind: 'category', categoryKey: 'species:dwarf' },
  { key: 'hobbit', label: 'Most hobbits killed', kind: 'category', categoryKey: 'species:hobbit' },
  { key: 'troll', label: 'Most trolls killed', kind: 'category', categoryKey: 'species:troll' },
  { key: 'warg', label: 'Most wargs killed', kind: 'category', categoryKey: 'species:warg' },
  { key: 'ent', label: 'Most ents killed', kind: 'category', categoryKey: 'species:ent' },
  { key: 'eagle', label: 'Most eagles killed', kind: 'category', categoryKey: 'species:eagle' },
]

function Card({ className = '', children }) {
  return (
    <div className={`rounded-xl border border-[#d3cbb8] bg-[#faf7f0] text-[#191713] ${className}`}>{children}</div>
  )
}

function SectionTitle({ children }) {
  return <h2 className="font-display text-3xl text-[#f3ecdc] sm:text-4xl">{children}</h2>
}

function LeaderboardRow({ entry, rank, view }) {
  const name = entry.display_name || entry.username

  return (
    <li className="flex items-center gap-4 border-t border-[#e3dccb] px-5 py-3 first:border-t-0">
      <span className="w-6 text-center text-sm text-[#8a7d63]">{rank + 1}</span>
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#191713] font-display text-sm text-[#EDB55A]">
        {entry.avatar_url ? (
          <img src={entry.avatar_url} alt="" className="h-full w-full object-cover" draggable={false} />
        ) : (
          (name || '?').slice(0, 1)
        )}
      </span>
      <span className="min-w-0 flex-1 truncate font-display text-lg">{name}</span>

      {view.kind === 'overall' ? (
        <>
          <Stat label="Wins" value={entry.battles_won ?? 0} />
          <Stat label="Games" value={entry.battles_played ?? 0} className="hidden sm:block" />
          <Stat label="Win rate" value={`${entry.win_rate ?? 0}%`} className="hidden sm:block" />
        </>
      ) : (
        <Stat label="Kills" value={entry.total_kills ?? entry.category_total_kills ?? 0} />
      )}
    </li>
  )
}

function Stat({ label, value, className = '' }) {
  return (
    <span className={`w-16 text-right ${className}`}>
      <span className="block text-lg font-semibold leading-tight">{value}</span>
      <span className="block text-[11px] text-[#8a7d63]">{label}</span>
    </span>
  )
}

export default function HomePage({ session }) {
  const [activeView, setActiveView] = useState('overall')
  const [boards, setBoards] = useState({})

  useEffect(() => {
    let cancelled = false
    const view = LEADERBOARD_VIEWS.find((item) => item.key === activeView) || LEADERBOARD_VIEWS[0]

    async function load() {
      setBoards((current) => ({
        ...current,
        [view.key]: { status: 'loading', rows: current[view.key]?.rows ?? [], error: '' },
      }))

      try {
        const rows =
          view.kind === 'overall'
            ? await fetchLeaderboard(10)
            : await fetchKillCategoryLeaderboard(view.categoryKey, 10)

        if (!cancelled) {
          setBoards((current) => ({ ...current, [view.key]: { status: 'ready', rows, error: '' } }))
        }
      } catch (error) {
        if (!cancelled) {
          setBoards((current) => ({
            ...current,
            [view.key]: { status: 'error', rows: [], error: error.message || 'The leaderboard could not be loaded.' },
          }))
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [activeView])

  const view = LEADERBOARD_VIEWS.find((item) => item.key === activeView) || LEADERBOARD_VIEWS[0]
  const board = boards[activeView] ?? { status: 'loading', rows: [], error: '' }
  const signedIn = Boolean(session?.user)

  return (
    <div className="min-h-screen bg-[#0c1411] font-body text-[#f3ecdc]">
      <SiteNav session={session} />

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-display text-5xl leading-[1.05] text-[#f3ecdc] sm:text-6xl">
              Less admin
              <span className="block text-[#EDB55A]">More adventure</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#cfc6b2]">
              A companion for tabletop fantasy battles. It keeps your armies, guides each phase and remembers the
              rules, so you can get on with the game.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo(signedIn ? ROUTES.ACCOUNT : ROUTES.LOGIN)}
                className="rounded-full bg-[#EDB55A] px-7 py-3 font-semibold text-[#191713] transition hover:bg-[#f3c675]"
              >
                {signedIn ? 'Open your account' : 'Create your account'}
              </button>
              <a href="#features" className="text-[#cfc6b2] underline-offset-4 transition hover:text-[#EDB55A] hover:underline">
                See what it does
              </a>
            </div>
          </div>

          <img
            src={heroArt}
            alt="Battle Assistant"
            className="w-full rounded-2xl border border-[#EDB55A]/25"
            draggable={false}
          />
        </section>

        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12">
          <SectionTitle>How it works</SectionTitle>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={step.title} className="overflow-hidden">
                <div className="h-56 overflow-hidden bg-[#070b0a]">
                  <img src={step.art} alt="" className="h-56 w-full object-cover object-bottom" draggable={false} />
                </div>
                <div className="p-6">
                  <div className="text-sm text-[#8a7d63]">Step {index + 1}</div>
                  <h3 className="mt-1 font-display text-2xl text-[#7b180f]">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#4a4336]">{step.copy}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12">
          <SectionTitle>At the table</SectionTitle>
          <Card className="mt-8">
            <ul className="grid divide-y divide-[#e3dccb] md:grid-cols-3 md:divide-x md:divide-y-0">
              {battleSteps.map((item) => (
                <li key={item.title} className="flex items-start gap-4 p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#191713] text-[#EDB55A]">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-[#7b180f]">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-[#4a4336]">{item.copy}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <p className="mt-4 text-sm text-[#8a7d63]">Roll in the app or use your own dice. Play on one phone or two.</p>
        </section>

        <section id="leaderboard" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle>Leaderboards</SectionTitle>
            <label className="relative">
              <span className="sr-only">Choose a leaderboard</span>
              <select
                value={activeView}
                onChange={(event) => setActiveView(event.target.value)}
                className="appearance-none rounded-full border border-[#EDB55A]/40 bg-transparent py-2 pl-5 pr-10 text-sm text-[#f3ecdc]"
              >
                {LEADERBOARD_VIEWS.map((item) => (
                  <option key={item.key} value={item.key} className="text-[#191713]">
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#EDB55A]" />
            </label>
          </div>

          <Card className="mt-8">
            {board.status === 'error' && <p className="px-5 py-8 text-center text-[#7b180f]">{board.error}</p>}
            {board.status === 'loading' && board.rows.length === 0 && (
              <p className="px-5 py-8 text-center text-[#8a7d63]">Loading</p>
            )}
            {board.status === 'ready' && board.rows.length === 0 && (
              <p className="px-5 py-8 text-center text-[#8a7d63]">No one is on this board yet</p>
            )}
            {board.rows.length > 0 && (
              <ol>
                {board.rows.map((entry, index) => (
                  <LeaderboardRow key={entry.user_id} entry={entry} rank={index} view={view} />
                ))}
              </ol>
            )}
          </Card>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pb-10 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#EDB55A]/15 pt-6 text-sm text-[#8a7d63]">
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/support" className="transition hover:text-[#EDB55A]">
              Support
            </a>
            <a href="/privacy" className="transition hover:text-[#EDB55A]">
              Privacy
            </a>
            <button
              type="button"
              onClick={() => navigateTo(ROUTES.PASSWORD_RESET)}
              className="transition hover:text-[#EDB55A]"
            >
              Reset password
            </button>
          </nav>
          <div>© 2026 Stonepine Software</div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#6f6552]">
          Battle Assistant is an unofficial, fan-made companion. It is not affiliated with or endorsed by any rights
          holder.
        </p>
      </footer>
    </div>
  )
}
