import {
  BookOpen,
  Castle,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Crown,
  Crosshair,
  Flame,
  LifeBuoy,
  Lock,
  MessagesSquare,
  PlayCircle,
  RefreshCw,
  Shield,
  Swords,
  Trophy,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import appIcon from '../assets/appicon.png'
import accountPerformanceIcon from '../assets/account-performance-icon.png'
import accountTrackingBg from '../assets/account-tracking-bg.png'
import armyManagementScreen from '../assets/army-management-screen.png'
import buildArmyStep from '../assets/build-army-step.png'
import characterStatsIcon from '../assets/character-stats-icon.png'
import combatInterfaceVideo from '../assets/combat-interface-demo.MOV'
import connectedGamesScreen from '../assets/connected-games-screen.png'
import characterBuilderVideo from '../assets/character-builder-demo.mov'
import gameSetupVideo from '../assets/game-setup-demo.MOV'
import leaderboardBg from '../assets/contineu_game.png'
import leaderboardAccessBg from '../assets/leaderboard-access-bg.png'
import leaderboardIcon from '../assets/leaderboard-icon.png'
import lifetimeStatsBg from '../assets/lifetime-stats-bg.png'
import magicPowerBlindingLight from '../assets/magic-power-blinding-light.png'
import magicPowerImmobiliseTransfix from '../assets/magic-power-immobilise-transfix.png'
import magicPowerRestoreWill from '../assets/magic-power-restore-will.png'
import magicPowerSorcerousBlast from '../assets/magic-power-sorcerous-blast.png'
import pdfRosterScreen from '../assets/pdf-roster-screen.jpg'
import factionsRowIcon from '../assets/factions-row-icon.png'
import footerCtaBg from '../assets/footer-cta-bg.png'
import headerPlayBg from '../assets/header-play-bg.png'
import heroBanner from '../assets/herBA.png'
import magicRowIcon from '../assets/magic-row-icon.png'
import macIphoneImage from '../assets/mac_iphone.png'
import modelsRowIcon from '../assets/models-row-icon.png'
import playGameStep from '../assets/play-game-step.png'
import playDigitalRosterMode from '../assets/play-digital-roster-mode.png'
import playMultiDeviceMode from '../assets/play-multi-device-mode.png'
import playRosterMode from '../assets/play-roster-mode.png'
import playSingleDeviceMode from '../assets/play-single-device-mode.png'
import assistedPlayCard from '../assets/assisted-play-card.png'
import lifetimeStatsCard from '../assets/lifetime-stats-card.png'
import rulesEngineCard from '../assets/rules-engine-card.png'
import rulesEngineDiagram from '../assets/rules-engine-diagram.png'
import trackLegacyStep from '../assets/track-legacy-step.png'
import weaponCrossbow from '../assets/weapon-crossbow.png'
import weaponHammer from '../assets/weapon-hammer.png'
import weaponStaff from '../assets/weapon-staff.png'
import weaponSword from '../assets/weapon-sword.png'
import wargearRowIcon from '../assets/wargear-row-icon.png'
import wargearHeavyArmour from '../assets/wargear-heavy-armour.png'
import { fetchKillCategoryLeaderboard, fetchLeaderboard } from '../services/leaderboardApi'
import { navigateTo, ROUTES } from './account/accountFlow'
import SiteNav from './SiteNav'

const toolCards = [
  {
    title: 'Rules Engine',
    copy: 'Keep games moving with guided phases, enforced modifiers, and fewer missed interactions at the table.',
    image: rulesEngineCard,
  },
  {
    title: 'Assisted Play',
    copy: 'Let the app handle the admin so players can focus on decisions, dice, and the flow of the battle.',
    image: assistedPlayCard,
  },
  {
    title: 'Lifetime Stats',
    copy: 'Turn every match into long-term progress with persistent stats, campaign history, and leaderboards.',
    image: lifetimeStatsCard,
  },
]

const journeySteps = [
  {
    key: 'build',
    number: '1',
    title: 'Build Your Army',
    copy: 'Create or import models, choose wargear, and assemble a force that is ready for the table.',
    image: buildArmyStep,
  },
  {
    key: 'play',
    number: '2',
    title: 'Play Your Game',
    copy: 'Use assisted tools or classic tracking to run battles smoothly without losing the feel of tabletop play.',
    image: playGameStep,
  },
  {
    key: 'track',
    number: '3',
    title: 'Track Your Legacy',
    copy: 'See results, grow your heroes, and build a lasting record of every campaign and rivalry.',
    image: trackLegacyStep,
  },
]

const gameModeCards = [
  {
    title: 'Printed Roster Mode',
    copy: 'Bring printed PDFs to the table while Battle Assistant tracks the game around them.',
    icon: BookOpen,
    image: playRosterMode,
  },
  {
    title: 'Digital Roster Mode',
    copy: 'Edit army fields live during the game without losing the structure of your list.',
    icon: Shield,
    image: playDigitalRosterMode,
  },
  {
    title: 'Assisted Single Device',
    copy: 'Run account holder plus guest on one device with the rules engine guiding the action.',
    icon: Users,
    image: playSingleDeviceMode,
  },
  {
    title: 'Assisted Two Devices',
    copy: 'Connect two players across separate devices for a cleaner shared game flow.',
    icon: Cloud,
    image: playMultiDeviceMode,
  },
]

const rulesEngineItems = [
  'Guides players through every phase of the round.',
  'Supports digital dice rolling or manual input when using real dice.',
  'Handles charges, magic powers, and ongoing effects.',
  'Resolves ranged attacks and applies the correct modifiers.',
  'Resolves melee attacks and applies the correct modifiers.',
  'Supports heroic acts along with might, will, and fate usage.',
  'Keeps an in-game army view available so you can inspect opponent details.',
]

const creationCards = [
  {
    key: 'models',
    title: 'Models',
    copy: 'Build a reusable model library so new armies are faster to assemble and easier to maintain.',
    image: modelsRowIcon,
  },
  {
    key: 'factions',
    title: 'Factions & Armies',
    copy: 'Organise your collections into factions and battle-ready army lists without spreadsheet chaos.',
    image: factionsRowIcon,
  },
  {
    key: 'wargear',
    title: 'Wargear & Weapons',
    copy: 'Configure weapons and wargear with modifiers, bonuses, and special rules that feed directly into play.',
    image: wargearRowIcon,
  },
  {
    key: 'magic',
    title: 'Magic',
    copy: 'Use a fully customizable magic system with 10 core spells that plug straight into the rules engine.',
    image: magicRowIcon,
  },
]

const statsCards = [
  {
    title: 'Character Lifetime Stats',
    copy: "Track kills, hero kills, deaths, might used, will used, fate used, and heroes defeated across a character's full career.",
    image: lifetimeStatsBg,
    icon: characterStatsIcon,
  },
  {
    title: 'Account Performance Tracking',
    copy: 'See games played, wins and losses, characters killed, characters defeated, and your most-used character at account level.',
    image: accountTrackingBg,
    icon: accountPerformanceIcon,
  },
  {
    title: 'Leaderboard Access',
    copy: 'Compare your results on public boards for wins, streaks, total kills, and specialist categories across the community.',
    image: leaderboardAccessBg,
    icon: leaderboardIcon,
  },
]

const showcaseCards = [
  {
    title: 'Army Management',
    copy: 'Browse your available units, search quickly, and build a roster from a focused command view.',
    mediaType: 'image',
    media: armyManagementScreen,
  },
  {
    title: 'Character Builder',
    copy: 'Fine-tune stats, traits, and profile details in a dedicated builder designed for quick edits.',
    mediaType: 'video',
    media: characterBuilderVideo,
  },
  {
    title: 'Combat Interface',
    copy: 'Demonstrate live combat flow with an in-app view built for fast turns, clear actions, and readable status.',
    mediaType: 'video',
    media: combatInterfaceVideo,
  },
  {
    title: 'Game Setup',
    copy: 'Show players how quickly a new game comes together, from setup flow through the opening steps.',
    mediaType: 'video',
    media: gameSetupVideo,
  },
  {
    title: 'Two-Device Play',
    copy: 'Set up a connected match across two phones, join the same lobby, and start playing from separate devices in seconds.',
    mediaType: 'image',
    media: connectedGamesScreen,
  },
  {
    title: 'Generate Printable PDF Rosters',
    copy: 'Generate clean PDF roster sheets from your armies so they are ready to print and bring to the table.',
    mediaType: 'image',
    media: pdfRosterScreen,
  },
  {
    title: 'Configurable Magic Powers',
    copy: 'Browse the core power set in one place, with configurable spell details and a smoother way to review each power.',
    mediaType: 'carousel',
    carouselKey: 'magic',
  },
  {
    title: 'Configurable Core Weapons',
    copy: 'Review fully configurable core weapons in one view, then flick through the set with the same smooth guided flow.',
    mediaType: 'carousel',
    carouselKey: 'weapons',
  },
  {
    title: 'Configurable Core Wargear',
    copy: 'Set up core wargear with configurable modifiers, making bonuses and adjustments easy to manage in one place.',
    mediaType: 'image',
    media: wargearHeavyArmour,
  },
]

const magicPowerSlides = [
  {
    title: 'Blinding Light',
    image: magicPowerBlindingLight,
  },
  {
    title: 'Sorcerous Blast',
    image: magicPowerSorcerousBlast,
  },
  {
    title: 'Restore Will',
    image: magicPowerRestoreWill,
  },
  {
    title: 'Immobilise / Transfix',
    image: magicPowerImmobiliseTransfix,
  },
]

const weaponSlides = [
  {
    title: 'Crossbow',
    image: weaponCrossbow,
  },
  {
    title: 'Hammer',
    image: weaponHammer,
  },
  {
    title: 'Sword',
    image: weaponSword,
  },
  {
    title: 'Staff',
    image: weaponStaff,
  },
]

const showcaseCarousels = {
  magic: magicPowerSlides,
  weapons: weaponSlides,
}

const creationFeatureMedia = {
  models: [
    {
      title: 'Army Management',
      mediaType: 'image',
      media: armyManagementScreen,
    },
    {
      title: 'Character Builder',
      mediaType: 'video',
      media: characterBuilderVideo,
    },
    {
      title: 'Game Setup',
      mediaType: 'video',
      media: gameSetupVideo,
    },
  ],
  factions: [
    {
      title: 'Army Management',
      mediaType: 'image',
      media: armyManagementScreen,
    },
    {
      title: 'Two-Device Play',
      mediaType: 'image',
      media: connectedGamesScreen,
    },
    {
      title: 'Printable PDF Rosters',
      mediaType: 'image',
      media: pdfRosterScreen,
    },
  ],
  wargear: [
    {
      title: 'Sword',
      mediaType: 'image',
      media: weaponSword,
    },
    {
      title: 'Hammer',
      mediaType: 'image',
      media: weaponHammer,
    },
    {
      title: 'Crossbow',
      mediaType: 'image',
      media: weaponCrossbow,
    },
    {
      title: 'Staff',
      mediaType: 'image',
      media: weaponStaff,
    },
    {
      title: 'Heavy Armour',
      mediaType: 'image',
      media: wargearHeavyArmour,
    },
  ],
  magic: magicPowerSlides.map((slide) => ({
    title: slide.title,
    mediaType: 'image',
    media: slide.image,
  })),
}

const journeyFeatureMedia = {
  build: [
    {
      title: 'Army Management',
      mediaType: 'image',
      media: armyManagementScreen,
    },
    {
      title: 'Character Builder',
      mediaType: 'video',
      media: characterBuilderVideo,
    },
    {
      title: 'Printable PDF Rosters',
      mediaType: 'image',
      media: pdfRosterScreen,
    },
  ],
  play: [
    {
      title: 'Combat Interface',
      mediaType: 'video',
      media: combatInterfaceVideo,
    },
    {
      title: 'Game Setup',
      mediaType: 'video',
      media: gameSetupVideo,
    },
    {
      title: 'Two-Device Play',
      mediaType: 'image',
      media: connectedGamesScreen,
    },
  ],
  track: [
    {
      title: 'Character Lifetime Stats',
      mediaType: 'image',
      media: lifetimeStatsBg,
    },
    {
      title: 'Account Performance Tracking',
      mediaType: 'image',
      media: accountTrackingBg,
    },
    {
      title: 'Leaderboard Access',
      mediaType: 'image',
      media: leaderboardAccessBg,
    },
  ],
}

const trustItems = [
  {
    title: 'Secure & Private',
    copy: 'Your data is encrypted and your account stays protected.',
    icon: Lock,
  },
  {
    title: 'Regular Updates',
    copy: 'New improvements and content can roll out through the same web experience.',
    icon: RefreshCw,
  },
  {
    title: 'Community Driven',
    copy: 'Built around the flow tabletop players actually need during play.',
    icon: MessagesSquare,
  },
  {
    title: 'Expert Support',
    copy: 'Account recovery and support paths are available when you need them.',
    icon: LifeBuoy,
  },
]

const LEADERBOARD_VIEWS = [
  { key: 'overall', label: 'Top Commanders', kind: 'overall' },
  { key: 'hobbit', label: 'Most Hobbits Killed', kind: 'category', categoryKey: 'species:hobbit' },
  { key: 'orc', label: 'Most Orcs Killed', kind: 'category', categoryKey: 'species:orc' },
  { key: 'elf', label: 'Most Elves Killed', kind: 'category', categoryKey: 'species:elf' },
  { key: 'dwarf', label: 'Most Dwarves Killed', kind: 'category', categoryKey: 'species:dwarf' },
  { key: 'uruk_hai', label: 'Most Uruk-hai Killed', kind: 'category', categoryKey: 'species:uruk-hai' },
  { key: 'man', label: 'Most Men Killed', kind: 'category', categoryKey: 'species:man' },
  { key: 'troll', label: 'Most Trolls Killed', kind: 'category', categoryKey: 'species:troll' },
  { key: 'warg', label: 'Most Wargs Killed', kind: 'category', categoryKey: 'species:warg' },
  { key: 'ent', label: 'Most Ents Killed', kind: 'category', categoryKey: 'species:ent' },
  { key: 'eagle', label: 'Most Eagles Killed', kind: 'category', categoryKey: 'species:eagle' },
  { key: 'hero_type', label: 'Most Heroes Killed', kind: 'category', categoryKey: 'type:hero' },
]

function HeroDevices() {
  return (
    <div className="relative mx-auto w-full max-w-[56rem] min-h-[360px] sm:min-h-[460px] lg:min-h-[640px]">
      <img
        src={macIphoneImage}
        alt="Battle Assistant shown on Mac and iPhone devices"
        className="absolute bottom-[-2%] right-[-4%] w-[114%] max-w-none object-contain drop-shadow-[0_46px_80px_rgba(0,0,0,0.88)] sm:bottom-[-3%] sm:right-[-6%] sm:w-[118%] lg:bottom-[-4%] lg:right-[-10%] lg:w-[122%]"
        draggable={false}
      />
    </div>
  )
}

function LeaderboardRow({ entry, rank, view }) {
  const accent =
    rank === 0
      ? 'from-[#f2d28c] to-[#bc8a3d]'
      : rank === 1
        ? 'from-[#ddd7cb] to-[#8a8377]'
        : rank === 2
          ? 'from-[#d5a66d] to-[#8a5b31]'
          : 'from-[#9eb184] to-[#4b5c42]'

  return (
    <div className="grid gap-4 rounded-[1.35rem] border border-[#735733] bg-[linear-gradient(180deg,rgba(15,23,22,0.98),rgba(9,15,15,0.98))] px-4 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className={`grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-gradient-to-br ${accent} text-lg font-bold text-[#181109]`}>
            {entry.avatar_url ? (
              <img src={entry.avatar_url} alt="" className="h-full w-full object-cover" draggable={false} />
            ) : (
              rank + 1
            )}
          </div>
          <div className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border border-[#6d532d] bg-[#14110c] text-[11px] font-bold text-[#f0d58b]">
            {rank + 1}
          </div>
        </div>
        <div>
          <div className="text-lg font-semibold text-[#f1e4c4]">{entry.display_name || entry.username}</div>
          <div className="mt-1 text-xs uppercase tracking-[0.18em] text-[#b89358]">@{entry.username}</div>
        </div>
      </div>

      {view.kind === 'overall' ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#9f947c]">Wins</div>
            <div className="mt-1 text-xl font-semibold text-[#f1d28b]">{entry.battles_won ?? 0}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#9f947c]">Games</div>
            <div className="mt-1 text-xl font-semibold text-[#e8e0cb]">{entry.battles_played ?? 0}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#9f947c]">Win Rate</div>
            <div className="mt-1 text-xl font-semibold text-[#9fd394]">{entry.win_rate ?? 0}%</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#9f947c]">Streak</div>
            <div className="mt-1 text-xl font-semibold text-[#e4a06d]">{entry.longest_win_streak ?? 0}</div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#9f947c]">Category</div>
            <div className="mt-1 text-xl font-semibold text-[#f1d28b]">{entry.category_name || view.label}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#9f947c]">Kill Count</div>
            <div className="mt-1 text-xl font-semibold text-[#e8e0cb]">{entry.total_kills ?? 0}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#9f947c]">Board</div>
            <div className="mt-1 text-xl font-semibold text-[#9fd394]">Specialist</div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-5 text-sm text-[#cfc3aa]">
        <div className="flex items-center gap-2">
          <Swords size={16} className="text-[#d1af6d]" />
          {entry.total_kills ?? entry.category_total_kills ?? 0} kills
        </div>
      </div>
    </div>
  )
}

export default function HomePage({ session }) {
  const [activeLeaderboardView, setActiveLeaderboardView] = useState('overall')
  const [leaderboardState, setLeaderboardState] = useState({})
  const [activeCarouselSlides, setActiveCarouselSlides] = useState({
    magic: 0,
    weapons: 0,
  })
  const [activeCreationFeature, setActiveCreationFeature] = useState(creationCards[0].key)
  const journeyRailRef = useRef(null)
  const creationRailRef = useRef(null)
  const journeyRailDragRef = useRef({
    isPointerDown: false,
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    pointerId: null,
  })
  const creationRailDragRef = useRef({
    isPointerDown: false,
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    pointerId: null,
  })

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveCarouselSlides((current) => ({
        magic: (current.magic + 1) % magicPowerSlides.length,
        weapons: (current.weapons + 1) % weaponSlides.length,
      }))
    }, 4500)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadLeaderboard(viewKey) {
      const view = LEADERBOARD_VIEWS.find((item) => item.key === viewKey) || LEADERBOARD_VIEWS[0]

      setLeaderboardState((current) => ({
        ...current,
        [view.key]: {
          status: 'loading',
          rows: current[view.key]?.rows ?? [],
          error: '',
        },
      }))

      try {
        const rows =
          view.kind === 'overall'
            ? await fetchLeaderboard(10)
            : await fetchKillCategoryLeaderboard(view.categoryKey, 10)

        if (!cancelled) {
          setLeaderboardState((current) => ({
            ...current,
            [view.key]: {
              status: 'ready',
              rows,
              error: '',
            },
          }))
        }
      } catch (error) {
        if (!cancelled) {
          setLeaderboardState((current) => ({
            ...current,
            [view.key]: {
              status: 'error',
              rows: [],
              error: error.message || 'Leaderboard could not be loaded.',
            },
          }))
        }
      }
    }

    loadLeaderboard(activeLeaderboardView)

    return () => {
      cancelled = true
    }
  }, [activeLeaderboardView])

  const currentLeaderboard = leaderboardState[activeLeaderboardView] ?? {
    status: 'loading',
    rows: [],
    error: '',
  }

  function showPreviousCarouselSlide(carouselKey) {
    const slides = showcaseCarousels[carouselKey]
    setActiveCarouselSlides((current) => ({
      ...current,
      [carouselKey]: (current[carouselKey] - 1 + slides.length) % slides.length,
    }))
  }

  function showNextCarouselSlide(carouselKey) {
    const slides = showcaseCarousels[carouselKey]
    setActiveCarouselSlides((current) => ({
      ...current,
      [carouselKey]: (current[carouselKey] + 1) % slides.length,
    }))
  }

  function setCarouselSlide(carouselKey, index) {
    setActiveCarouselSlides((current) => ({
      ...current,
      [carouselKey]: index,
    }))
  }

  function handleCreationRailPointerDown(event) {
    const rail = creationRailRef.current
    if (!rail) {
      return
    }

    event.preventDefault()

    creationRailDragRef.current = {
      isPointerDown: true,
      isDragging: false,
      startX: event.clientX,
      scrollLeft: rail.scrollLeft,
      pointerId: event.pointerId,
    }

    rail.setPointerCapture(event.pointerId)
  }

  function handleCreationRailPointerMove(event) {
    const rail = creationRailRef.current
    const dragState = creationRailDragRef.current

    if (!rail || !dragState.isPointerDown) {
      return
    }

    const deltaX = event.clientX - dragState.startX

    if (Math.abs(deltaX) > 4) {
      dragState.isDragging = true
    }

    rail.scrollLeft = dragState.scrollLeft - deltaX
  }

  function handleCreationRailPointerUp(event) {
    const rail = creationRailRef.current
    const dragState = creationRailDragRef.current

    if (rail && dragState.pointerId !== null) {
      rail.releasePointerCapture(dragState.pointerId)
    }

    creationRailDragRef.current = {
      isPointerDown: false,
      isDragging: false,
      startX: 0,
      scrollLeft: 0,
      pointerId: null,
    }
  }

  function handleJourneyRailPointerDown(event) {
    const rail = journeyRailRef.current
    if (!rail) {
      return
    }

    event.preventDefault()

    journeyRailDragRef.current = {
      isPointerDown: true,
      isDragging: false,
      startX: event.clientX,
      scrollLeft: rail.scrollLeft,
      pointerId: event.pointerId,
    }

    rail.setPointerCapture(event.pointerId)
  }

  function handleJourneyRailPointerMove(event) {
    const rail = journeyRailRef.current
    const dragState = journeyRailDragRef.current

    if (!rail || !dragState.isPointerDown) {
      return
    }

    const deltaX = event.clientX - dragState.startX

    if (Math.abs(deltaX) > 4) {
      dragState.isDragging = true
    }

    rail.scrollLeft = dragState.scrollLeft - deltaX
  }

  function handleJourneyRailPointerUp() {
    const rail = journeyRailRef.current
    const dragState = journeyRailDragRef.current

    if (rail && dragState.pointerId !== null) {
      rail.releasePointerCapture(dragState.pointerId)
    }

    journeyRailDragRef.current = {
      isPointerDown: false,
      isDragging: false,
      startX: 0,
      scrollLeft: 0,
      pointerId: null,
    }
  }

  const activeCreationCard = creationCards.find((card) => card.key === activeCreationFeature) || creationCards[0]
  const activeCreationMedia = creationFeatureMedia[activeCreationFeature] || []
  const playJourneyStep = journeySteps.find((step) => step.key === 'play') || journeySteps[1]
  const playJourneyMedia = journeyFeatureMedia.play || []

  return (
    <div className="min-h-screen bg-[#07100f] text-[#f2ead8]">
      <SiteNav session={session} />

      <main className="overflow-hidden">
        <section className="relative isolate">
          <img
            src={heroBanner}
            alt="Middle-earth themed Battle Assistant hero artwork"
            className="absolute inset-0 h-full w-full object-cover object-center"
            draggable={false}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,9,10,0.96)_0%,rgba(5,10,11,0.84)_38%,rgba(5,10,11,0.48)_68%,rgba(5,10,11,0.72)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_26%_22%,rgba(235,197,126,0.18),transparent_20%),linear-gradient(180deg,rgba(7,12,13,0.3),rgba(7,12,13,0.9))]" />

          <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-8 lg:px-8 lg:py-16">
            <div className="max-w-xl lg:pb-16">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#bf9b59]/35 bg-black/20 px-4 py-2 text-[11px] uppercase tracking-[0.34em] text-[#d8b470] backdrop-blur-sm">
                <img src={appIcon} alt="Battle Assistant app icon" className="h-8 w-8 rounded-full border border-[#bf9b59]/40" />
                Battle Assistant
              </div>

              <h1 className="mt-8 max-w-xl font-serif text-5xl leading-[0.95] tracking-[0.03em] text-[#f3e7cf] sm:text-6xl lg:text-[5.4rem]">
                Learn faster, play cleaner, and keep every battle organised
              </h1>

              <p className="mt-6 max-w-2xl text-xl leading-9 text-[#f0e5cf]/90 sm:text-2xl sm:leading-10">
                Battle Assistant streamlines tabletop play with a rules-guided experience that handles the admin,
                tracking, and roster management around every game.
              </p>

              <div className="mt-7 space-y-3 text-sm text-[#d8d0be] sm:max-w-lg">
                {[
                  'Perfect for newer players who want help learning phases, actions, modifiers, and game flow.',
                  'Build and manage models, factions, armies, weapons, wargear, and core magic powers in one place.',
                  'Play with printed rosters, digital rosters, assisted single-device, or assisted two-device modes.',
                  'Track hero careers, account performance, and leaderboard standings across every game you play.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#bf9b59]/45 bg-[#193324]/40 text-[#d8b470]">
                      <ChevronRight size={12} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo(ROUTES.LOGIN)}
                  className="inline-flex items-center justify-center rounded-xl bg-[linear-gradient(180deg,#e2bd74,#b98739)] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#181109] shadow-[0_22px_55px_-30px_rgba(226,189,116,0.75)] transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  Create your account
                </button>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#bf9b59]/45 bg-black/18 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#eddcb4] backdrop-blur-sm transition hover:bg-black/28"
                >
                  <PlayCircle size={16} />
                  Explore features
                </a>
              </div>
            </div>

            <div className="lg:pl-2">
              <HeroDevices />
            </div>
          </div>
        </section>

        <section id="features" className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="p-1 sm:p-2">
            <div className="text-center">
              <div className="text-sm uppercase tracking-[0.3em] text-[#c8a15b]">Why Battle Assistant?</div>
              <div className="mt-3 font-serif text-4xl uppercase tracking-[0.05em] text-[#f2e3bf]">All the tools you need. In one place.</div>
              <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-[#c9bfac]">
                Everything is built around one goal: less admin during games, better preparation beforehand, and more meaningful history afterward.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {toolCards.map((tool) => {
                const Icon = tool.icon
                return (
                  <div
                    key={tool.title}
                    className="rounded-[1.4rem] border border-[#775a31] bg-[linear-gradient(180deg,rgba(17,26,25,0.98),rgba(10,17,16,0.98))] p-5 text-center"
                  >
                    {tool.image ? (
                      <img
                        src={tool.image}
                        alt={tool.title}
                        className="mx-auto h-36 w-auto object-contain"
                        draggable={false}
                      />
                    ) : (
                      <div className="mx-auto inline-flex h-36 w-full max-w-[10rem] items-center justify-center rounded-[1.2rem] border border-[#876739] bg-[radial-gradient(circle_at_30%_30%,rgba(112,157,92,0.15),rgba(28,42,29,0.05))] text-[#d8b470]">
                        <Icon size={48} />
                      </div>
                    )}
                    <div className="mt-4 font-serif text-2xl uppercase tracking-[0.05em] text-[#e7c07b]">{tool.title}</div>
                    <p className="mt-3 text-sm leading-7 text-[#cbc2b1]">{tool.copy}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
          <div className="py-3 sm:py-5">
            <div className="text-center">
              <div className="text-sm uppercase tracking-[0.3em] text-[#c8a15b]">How It Works</div>
            </div>

            <div className="mt-8 grid gap-5 xl:grid-cols-3">
              {journeySteps.map((step, index) => (
                <div key={step.title} className="relative">
                  {index < journeySteps.length - 1 && (
                    <div className="pointer-events-none absolute -right-7 top-1/2 z-10 hidden -translate-y-1/2 xl:flex">
                      <div className="text-6xl leading-none text-[#b88d47] drop-shadow-[0_4px_10px_rgba(0,0,0,0.75)]">
                        ›
                      </div>
                    </div>
                  )}

                  <article className="relative block aspect-[0.95] w-full overflow-hidden rounded-[1.8rem] border border-[#775a31] text-left shadow-[0_28px_70px_-45px_rgba(0,0,0,0.9)]">
                    <img
                      src={step.image}
                      alt=""
                      aria-hidden
                      className="absolute inset-0 h-full w-full object-cover"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,10,0.28),rgba(6,10,10,0.38),rgba(6,10,10,0.78),rgba(5,8,8,0.94))]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(227,188,109,0.12),transparent_32%)]" />

                    <div className="absolute left-1/2 top-6 z-10 -translate-x-1/2">
                      <div className="grid h-16 w-16 place-items-center rounded-full border border-[#a37b3b] bg-[radial-gradient(circle_at_30%_30%,rgba(19,30,31,0.98),rgba(8,13,14,0.98))] font-serif text-4xl text-[#e2bf79] shadow-[0_12px_30px_-16px_rgba(0,0,0,0.9)]">
                        {step.number}
                      </div>
                    </div>

                    <div className="relative flex h-full flex-col items-center px-6 pb-7 pt-28 text-center sm:px-7 sm:pb-8">
                      <h3 className="max-w-[16rem] font-serif text-[2rem] uppercase tracking-[0.05em] text-[#e7c07b] sm:text-[2.15rem]">
                        {step.title}
                      </h3>
                      <p className="mt-4 max-w-[22rem] text-base leading-7 text-[#ded3be] sm:text-lg sm:leading-8">
                        {step.copy}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="font-serif text-3xl uppercase tracking-[0.05em] text-[#e7c07b]">
                    {playJourneyStep.title}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-[#c9bfac]">
                    Drag through the live gameplay screens and supporting tools for this part of the journey.
                  </p>
                </div>
                <div className="text-xs uppercase tracking-[0.22em] text-[#a98853]">
                  Drag left or right
                </div>
              </div>

              <div
                ref={journeyRailRef}
                onPointerDown={handleJourneyRailPointerDown}
                onPointerMove={handleJourneyRailPointerMove}
                onPointerUp={handleJourneyRailPointerUp}
                onPointerCancel={handleJourneyRailPointerUp}
                className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 pr-4 select-none scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [touch-action:pan-y] [&::-webkit-scrollbar]:hidden"
              >
                {playJourneyMedia.map((item) => (
                  <div
                    key={`play-${item.title}`}
                    className="w-[85vw] max-w-[28rem] min-w-[20rem] snap-start shrink-0 select-none sm:w-[28rem]"
                  >
                    <div className="px-2 pb-4 pt-1 text-center">
                      <div className="font-serif text-2xl uppercase tracking-[0.05em] text-[#e7c07b]">
                        {item.title}
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-[1.3rem] bg-transparent">
                      {item.mediaType === 'video' ? (
                        <video
                          src={item.media}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="pointer-events-none max-h-[34rem] w-full object-contain"
                        />
                      ) : (
                        <img
                          src={item.media}
                          alt={item.title}
                          className="pointer-events-none max-h-[34rem] w-full object-contain"
                          draggable={false}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#6c5330] bg-[radial-gradient(circle_at_78%_14%,rgba(189,148,74,0.12),transparent_22%),linear-gradient(180deg,rgba(9,17,17,0.98),rgba(6,12,13,0.98))] p-6 shadow-[0_28px_70px_-45px_rgba(0,0,0,0.9)] sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(230,189,112,0.08),transparent_16%),linear-gradient(90deg,rgba(6,11,12,0.96),rgba(6,11,12,0.76),rgba(6,11,12,0.46))]" />

            <div className="relative">
              <div className="relative overflow-hidden rounded-[1.6rem]">
                <img
                  src={headerPlayBg}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,11,12,0.94),rgba(6,11,12,0.72),rgba(6,11,12,0.3))]" />
                <div className="relative grid gap-8 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#c8a15b]">
                      <span>Game Modes</span>
                      <span className="h-px w-10 bg-[#9f7a40]" />
                    </div>
                    <div className="mt-4 font-serif text-5xl leading-[0.94] tracking-[0.04em] text-[#f2e3bf] sm:text-6xl">
                      Play the way your table prefers
                    </div>
                    <div className="mt-6 h-px w-full max-w-[26rem] bg-[linear-gradient(90deg,#9f7a40,rgba(159,122,64,0.2))]" />
                    <p className="mt-6 max-w-xl text-lg leading-9 text-[#d6cab1]">
                      Choose the level of support that fits your group, from classic printed sheets to fully assisted connected play.
                    </p>
                  </div>

                  <div className="hidden min-h-[16rem] lg:block" />
                </div>
              </div>

              <div className="mt-10 grid gap-5 lg:grid-cols-2">
                {gameModeCards.map((mode) => {
                  const Icon = mode.icon
                  return (
                    <div
                      key={mode.title}
                      className="relative rounded-[1.45rem] border border-[#7a5d33] bg-[linear-gradient(180deg,rgba(12,18,18,0.96),rgba(9,14,15,0.96))] shadow-[0_24px_55px_-38px_rgba(0,0,0,0.85)]"
                    >
                      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
                        <div className="grid h-18 w-18 place-items-center rounded-full border border-[#a37b3b] bg-[radial-gradient(circle_at_30%_30%,rgba(19,30,31,0.98),rgba(8,13,14,0.98))] text-[#e2bf79] shadow-[0_12px_30px_-16px_rgba(0,0,0,0.9)]">
                          <Icon size={28} />
                        </div>
                      </div>

                      <div className="relative overflow-hidden rounded-t-[1.45rem]">
                        <img
                          src={mode.image}
                          alt={mode.title}
                          className="aspect-[16/10] w-full object-cover"
                          draggable={false}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,8,0.12),rgba(4,7,8,0.58))]" />
                      </div>

                      <div className="px-6 pb-6 pt-7 text-center">
                        <div className="font-serif text-2xl uppercase tracking-[0.05em] text-[#e7c07b] sm:text-3xl">
                          {mode.title}
                        </div>
                        <p className="mx-auto mt-4 max-w-md text-base leading-8 text-[#cbc2b1]">{mode.copy}</p>
                        <div className="mx-auto mt-5 h-px w-28 bg-[linear-gradient(90deg,rgba(159,122,64,0.06),#9f7a40,rgba(159,122,64,0.06))]" />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mx-auto mt-8 max-w-4xl rounded-[1.4rem] border border-[#7a5d33] bg-[linear-gradient(180deg,rgba(12,18,18,0.92),rgba(9,14,15,0.92))] px-6 py-5">
                <div className="text-center">
                  <div className="font-serif text-2xl uppercase tracking-[0.06em] text-[#e7c07b]">Built for game night</div>
                  <p className="mt-2 text-base leading-8 text-[#cbc2b1]">
                    Whether you&apos;re keeping it classic or going fully digital, Battle Assistant adapts to your table.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_72%_46%,rgba(199,155,78,0.16),transparent_28%),linear-gradient(180deg,rgba(7,14,15,0.98),rgba(6,12,13,0.98))] px-6 py-8 shadow-[0_28px_70px_-45px_rgba(0,0,0,0.9)] sm:px-8 sm:py-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(235,197,126,0.08),transparent_20%),linear-gradient(90deg,rgba(6,12,13,0.88),rgba(6,12,13,0.36),rgba(6,12,13,0.64))]" />

            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center">
              <div className="max-w-xl">
                <div className="text-sm uppercase tracking-[0.3em] text-[#c8a15b]">Built On A Powerful.</div>
                <div className="mt-3 font-serif text-5xl leading-[0.96] tracking-[0.04em] text-[#f2e3bf] sm:text-6xl">
                  Rules Engine
                </div>
                <p className="mt-5 max-w-lg text-base leading-8 text-[#c9bfac]">
                  Battle Assistant is powered by a custom rules engine that streamlines tabletop play, making the game
                  easier to learn, easier to run, and much harder to get wrong.
                </p>

                <div className="mt-8 space-y-5">
                  {rulesEngineItems.map((item) => (
                    <div key={item} className="flex items-start gap-4">
                      <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#8d6836] bg-black/18 text-[#d8b470]">
                        <ChevronRight size={16} />
                      </span>
                      <span className="text-base leading-8 text-[#e0d5bf]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center lg:justify-end">
                <img
                  src={rulesEngineDiagram}
                  alt="Battle Assistant rules engine diagram"
                  className="w-full max-w-[56rem] object-contain"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="bg-[linear-gradient(180deg,rgba(9,17,17,0.98),rgba(6,12,13,0.98))] px-6 py-8 sm:px-8 sm:py-10">
            <div className="text-center">
              <div className="text-sm uppercase tracking-[0.3em] text-[#c8a15b]">Endless Possibilities</div>
              <div className="mt-3 font-serif text-4xl uppercase tracking-[0.05em] text-[#f2e3bf] sm:text-5xl">
                Create. Customize. Conquer.
              </div>
              <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-[#c9bfac]">
                Build your collection once, then reuse it across new armies, game modes, campaigns, and future updates.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {creationCards.map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveCreationFeature(card.key)}
                  className={`rounded-[1.35rem] border px-5 py-6 text-center transition ${
                    activeCreationFeature === card.key
                      ? 'border-[#c79b4e] bg-[linear-gradient(180deg,rgba(18,28,27,0.98),rgba(10,17,17,0.98))] shadow-[0_20px_50px_-28px_rgba(199,155,78,0.45)]'
                      : 'border-[#755830] bg-[linear-gradient(180deg,rgba(14,22,22,0.98),rgba(9,15,15,0.98))] hover:border-[#94703b] hover:bg-[linear-gradient(180deg,rgba(16,25,24,0.98),rgba(10,17,17,0.98))]'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="mx-auto h-32 w-auto object-contain"
                    draggable={false}
                  />
                  <div className="mt-4 font-serif text-2xl uppercase tracking-[0.06em] text-[#e7c07b]">{card.title}</div>
                  <p className="mt-2 text-sm leading-7 text-[#cbc2b1]">{card.copy}</p>
                </button>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="font-serif text-3xl uppercase tracking-[0.05em] text-[#e7c07b]">
                    {activeCreationCard.title}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-[#c9bfac]">
                    Drag across the gallery to explore the screens and tools behind this part of the product.
                  </p>
                </div>
                <div className="text-xs uppercase tracking-[0.22em] text-[#a98853]">
                  Drag left or right
                </div>
              </div>

              <div
                ref={creationRailRef}
                onPointerDown={handleCreationRailPointerDown}
                onPointerMove={handleCreationRailPointerMove}
                onPointerUp={handleCreationRailPointerUp}
                onPointerCancel={handleCreationRailPointerUp}
                className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 pr-4 select-none scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [touch-action:pan-y] [&::-webkit-scrollbar]:hidden"
              >
                {activeCreationMedia.map((item) => (
                  <div
                    key={`${activeCreationFeature}-${item.title}`}
                    className="w-[85vw] max-w-[28rem] min-w-[20rem] snap-start shrink-0 select-none sm:w-[28rem]"
                  >
                    <div className="px-2 pb-4 pt-1 text-center">
                      <div className="font-serif text-2xl uppercase tracking-[0.05em] text-[#e7c07b]">
                        {item.title}
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-[1.3rem] bg-transparent">
                      {item.mediaType === 'video' ? (
                        <video
                          src={item.media}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="pointer-events-none max-h-[34rem] w-full object-contain"
                        />
                      ) : (
                        <img
                          src={item.media}
                          alt={item.title}
                          className="pointer-events-none max-h-[34rem] w-full object-contain"
                          draggable={false}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="bg-[linear-gradient(180deg,rgba(9,17,17,0.98),rgba(6,12,13,0.98))] p-6 sm:p-8">
            <div className="text-center">
              <div className="text-sm uppercase tracking-[0.3em] text-[#c8a15b]">Stats That Matter</div>
              <div className="mt-3 font-serif text-4xl uppercase tracking-[0.05em] text-[#f2e3bf]">Track careers, account performance, and results</div>
              <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-[#c9bfac]">
                Every game adds value beyond the table, with persistent hero records, account-level performance, and proof of progress over time.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {statsCards.map((card) => (
                <article
                  key={card.title}
                  className="relative overflow-hidden rounded-[2rem] border border-[#6c5330] bg-[linear-gradient(180deg,rgba(10,17,17,0.96),rgba(6,11,12,0.96))] shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]"
                >
                  <img
                    src={card.image}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,10,0.28),rgba(5,9,9,0.4),rgba(5,8,8,0.78),rgba(5,8,8,0.9))]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(230,190,113,0.14),transparent_30%)]" />

                  <div className="relative flex min-h-[36rem] flex-col items-center px-6 pb-8 pt-10 text-center sm:px-8">
                    <img
                      src={card.icon}
                      alt=""
                      aria-hidden
                      className="h-24 w-24 object-contain"
                      draggable={false}
                    />
                    <h3 className="mt-6 font-serif text-[2rem] uppercase leading-[1.05] tracking-[0.03em] text-[#eac67f]">
                      {card.title}
                    </h3>
                    <div className="mt-4 h-px w-24 bg-[linear-gradient(90deg,transparent,rgba(214,173,92,0.85),transparent)]" />
                    <p className="mt-6 max-w-[18rem] text-lg leading-9 text-[#efe3c8]">
                      {card.copy}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="leaderboard" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#6c5330] shadow-[0_28px_70px_-45px_rgba(0,0,0,0.9)]">
            <img
              src={leaderboardBg}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,12,0.74),rgba(6,10,10,0.9),rgba(5,8,8,0.94))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_14%,rgba(235,197,126,0.2),transparent_24%),linear-gradient(90deg,rgba(5,8,8,0.84),rgba(5,8,8,0.36),rgba(5,8,8,0.8))]" />

            <div className="relative p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="text-sm uppercase tracking-[0.3em] text-[#c8a15b]">Leaderboards</div>
                <div className="mt-3 font-serif text-4xl uppercase tracking-[0.05em] text-[#f2e3bf]">See who is rising through the ranks</div>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c9bfac]">
                  Compare wins, streaks, total kills, and specialist boards to turn campaign history into something competitive and memorable.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.2rem] border border-[#745632] bg-[linear-gradient(180deg,rgba(16,25,24,0.98),rgba(9,15,15,0.98))] px-4 py-4">
                  <div className="flex items-center gap-2 text-[#e0b96f]">
                    <Trophy size={17} />
                    <span className="text-[11px] uppercase tracking-[0.18em]">Win Focused</span>
                  </div>
                  <div className="mt-3 text-sm leading-6 text-[#cdc3b1]">Reward consistent victories, not just one-off results.</div>
                </div>
                <div className="rounded-[1.2rem] border border-[#745632] bg-[linear-gradient(180deg,rgba(16,25,24,0.98),rgba(9,15,15,0.98))] px-4 py-4">
                  <div className="flex items-center gap-2 text-[#e0b96f]">
                    <Flame size={17} />
                    <span className="text-[11px] uppercase tracking-[0.18em]">Hot Streaks</span>
                  </div>
                  <div className="mt-3 text-sm leading-6 text-[#cdc3b1]">Highlight players who can sustain momentum across multiple battles.</div>
                </div>
                <div className="rounded-[1.2rem] border border-[#745632] bg-[linear-gradient(180deg,rgba(16,25,24,0.98),rgba(9,15,15,0.98))] px-4 py-4">
                  <div className="flex items-center gap-2 text-[#e0b96f]">
                    <Crown size={17} />
                    <span className="text-[11px] uppercase tracking-[0.18em]">Public Standings</span>
                  </div>
                  <div className="mt-3 text-sm leading-6 text-[#cdc3b1]">Give players a shared destination to measure progress and rivalry.</div>
                </div>
              </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {LEADERBOARD_VIEWS.map((view) => (
                  <button
                    key={view.key}
                    type="button"
                    onClick={() => setActiveLeaderboardView(view.key)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em] backdrop-blur-sm transition ${
                      activeLeaderboardView === view.key
                        ? 'border-[#d6ad5c] bg-[linear-gradient(180deg,#d8b65c,#bd9141)] text-[#181109]'
                        : 'border-[#745632] bg-black/28 text-[#ecdab3] hover:bg-black/38'
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                {currentLeaderboard.status === 'loading' && (
                  <div className="rounded-[1.35rem] border border-[#735733] bg-[linear-gradient(180deg,rgba(15,23,22,0.94),rgba(9,15,15,0.94))] px-5 py-6 text-sm text-[#cfc3aa] backdrop-blur-[2px]">
                    Loading leaderboard...
                  </div>
                )}

                {currentLeaderboard.status === 'error' && (
                  <div className="rounded-[1.35rem] border border-[#735733] bg-[linear-gradient(180deg,rgba(15,23,22,0.94),rgba(9,15,15,0.94))] px-5 py-6 text-sm text-[#d9b4a8] backdrop-blur-[2px]">
                    {currentLeaderboard.error}
                  </div>
                )}

                {currentLeaderboard.status === 'ready' && currentLeaderboard.rows.length === 0 && (
                  <div className="rounded-[1.35rem] border border-[#735733] bg-[linear-gradient(180deg,rgba(15,23,22,0.94),rgba(9,15,15,0.94))] px-5 py-6 text-sm text-[#cfc3aa] backdrop-blur-[2px]">
                    No leaderboard entries yet for this board.
                  </div>
                )}

                {currentLeaderboard.rows.map((entry, index) => (
                  <LeaderboardRow key={entry.user_id} entry={entry} rank={index} view={LEADERBOARD_VIEWS.find((item) => item.key === activeLeaderboardView) || LEADERBOARD_VIEWS[0]} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 rounded-[1.6rem] border border-[#61492b] bg-[linear-gradient(180deg,rgba(8,14,15,0.98),rgba(6,11,12,0.98))] p-5 sm:grid-cols-2 xl:grid-cols-4">
            {trustItems.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-4 rounded-[1.1rem] px-2 py-3">
                  <div className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#8b6838] bg-black/20 text-[#d9b470]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="font-semibold uppercase tracking-[0.08em] text-[#e7c07b]">{item.title}</div>
                    <p className="mt-1 text-sm leading-6 text-[#cbc2b1]">{item.copy}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <footer id="support" className="mx-auto max-w-7xl px-4 pt-2 sm:px-6 lg:px-8">
          <div className="overflow-hidden bg-[linear-gradient(180deg,rgba(8,14,15,0.98),rgba(6,11,12,0.98))]">
            <div className="relative overflow-hidden border-b border-[#4b3923]">
              <img
                src={footerCtaBg}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,12,0.58),rgba(8,12,12,0.34),rgba(8,12,12,0.72))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(225,185,106,0.22),transparent_16%),linear-gradient(90deg,rgba(6,10,10,0.76),rgba(6,10,10,0.16),rgba(6,10,10,0.76))]" />

              <div className="relative flex flex-col items-center px-6 py-10 text-center sm:px-8">
                <div className="font-serif text-3xl uppercase tracking-[0.05em] text-[#f1dfb8] sm:text-4xl">
                  Ready to lead your army?
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#d8ccb5] sm:text-base">
                  Join thousands of players using Battle Assistant to build armies, run games, and track every campaign.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo(ROUTES.LOGIN)}
                    className="rounded-xl bg-[linear-gradient(180deg,#e2bd74,#b98739)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#181109] transition hover:brightness-105"
                  >
                    Get started free
                  </button>
                  <a
                    href="#features"
                    className="rounded-xl border border-[#b9914e]/45 bg-black/18 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#ecdab3] backdrop-blur-sm transition hover:bg-black/28"
                  >
                    Explore features
                  </a>
                </div>

                <div className="mt-3 text-xs text-[#b9ab8f]">No credit card required.</div>
              </div>
            </div>

            <div className="flex flex-col gap-5 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <img src={appIcon} alt="Battle Assistant app icon" className="h-11 w-11 rounded-full border border-[#8c6d3c]/45" />
              <div>
                <div className="font-serif text-2xl uppercase tracking-[0.06em] text-[#f1e1bc]">Battle Assistant</div>
                <div className="text-xs uppercase tracking-[0.28em] text-[#b99657]">Middle-earth strategy</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#c7bda9]">
              <a href="#features" className="transition hover:text-[#edd9ad]">
                Features
              </a>
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.LOGIN)}
                className="text-left transition hover:text-[#edd9ad]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.PASSWORD_RESET)}
                className="text-left transition hover:text-[#edd9ad]"
              >
                Support
              </button>
            </div>

            <div className="text-sm text-[#998d78]">© 2026 Battle Assistant. All rights reserved.</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
