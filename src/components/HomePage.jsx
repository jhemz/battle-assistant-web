import { ArrowRight, Database, ShieldAlert, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import heroImg from '../assets/herBA.png'
import { navigateTo, ROUTES } from './account/accountFlow'
import CharacterTable from './CharacterTable'
import { fetchBackupData, fetchCharacterImageList } from '../services/backupApi'
import SiteNav from './SiteNav'
import { buildImageUrlMap, extractCharacters } from '../utils/characters'

export default function HomePage({ session }) {
  const [backupState, setBackupState] = useState({
    status: session?.user ? 'loading' : 'idle',
    data: null,
    imageItems: [],
    error: '',
  })

  useEffect(() => {
    let cancelled = false

    async function loadBackup() {
      if (!session?.user) {
        setBackupState({
          status: 'idle',
          data: null,
          imageItems: [],
          error: '',
        })
        return
      }

      setBackupState({
        status: 'loading',
        data: null,
        imageItems: [],
        error: '',
      })

      try {
        const [data, imageItems] = await Promise.all([
          fetchBackupData(),
          fetchCharacterImageList().catch(() => []),
        ])

        if (!cancelled) {
          setBackupState({
            status: 'ready',
            data,
            imageItems,
            error: '',
          })
        }
      } catch (error) {
        if (!cancelled) {
          setBackupState({
            status: 'error',
            data: null,
            imageItems: [],
            error: error.message || 'Cloud backup could not be loaded.',
          })
        }
      }
    }

    loadBackup()

    return () => {
      cancelled = true
    }
  }, [session])

  const characters = backupState.data ? extractCharacters(backupState.data) : []
  const imageUrls = buildImageUrlMap(backupState.imageItems)

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#08100d_0%,#101b14_24%,#e4d8be_84%,#f4ecda_100%)] text-stone-900">
      <SiteNav session={session} />
      <main className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(234,210,150,0.14),transparent_20%),radial-gradient(circle_at_80%_24%,rgba(31,56,43,0.22),transparent_25%),linear-gradient(180deg,rgba(6,12,9,0.18),rgba(6,12,9,0))]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(180deg,transparent,rgba(244,236,218,0.88))]" />
        <section className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl flex-col justify-center gap-14 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:gap-18">
          <div className="max-w-2xl lg:py-6">
            <div className="inline-flex items-center rounded-full border border-[#c5a25b]/30 bg-[linear-gradient(180deg,rgba(18,31,23,0.94),rgba(10,18,13,0.94))] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#e5cd8f] shadow-[0_18px_45px_-28px_rgba(0,0,0,0.7)]">
              BattleAssistant Web
            </div>
            <h1 className="mt-7 max-w-2xl text-balance font-serif text-5xl leading-[0.92] tracking-tight text-[#f8f1df] sm:text-6xl lg:text-7xl">
              Muster your account on the web.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-200/86">
              BattleAssistant now carries its Supabase account system onto the website, with the same login, confirmation, and password reset flow as the mobile app.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.LOGIN)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(180deg,#ecd492,#bb9450)] px-5 py-3 text-sm font-semibold text-[#18140d] shadow-[0_18px_42px_-22px_rgba(234,210,150,0.95)] transition hover:translate-y-[-1px] hover:brightness-105"
              >
                Enter the camp
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.PASSWORD_RESET)}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#c5a25b]/30 bg-white/8 px-5 py-3 text-sm font-semibold text-stone-100 backdrop-blur-sm transition hover:border-[#ead296]/40 hover:bg-white/12"
              >
                Recover your password
              </button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                ['Shared login', 'Same Supabase account as the app'],
                ['Secure recovery', 'Email confirmation and reset links'],
                ['Browser session', 'Stay signed in on the web'],
              ].map(([title, copy]) => (
                <div
                  key={title}
                  className="rounded-[22px] border border-[#c5a25b]/20 bg-[linear-gradient(180deg,rgba(17,28,21,0.76),rgba(11,19,14,0.76))] p-4 text-stone-100 shadow-[0_18px_45px_-32px_rgba(0,0,0,0.8)] backdrop-blur-sm"
                >
                  <div className="text-sm font-semibold text-[#ead296]">{title}</div>
                  <p className="mt-2 text-sm leading-6 text-stone-300/82">{copy}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[26px] border border-[#c5a25b]/22 bg-[linear-gradient(180deg,rgba(246,239,222,0.98),rgba(232,220,190,0.96))] p-5 shadow-[0_28px_70px_-40px_rgba(0,0,0,0.55)]">
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7f652e]">Live routes</div>
              <div className="mt-3 grid gap-2 font-mono text-sm text-[#54472b] sm:grid-cols-3">
                <div>/account/login</div>
                <div>/account/reset-password</div>
                <div>/account/confirmed</div>
              </div>
            </div>
          </div>

          <div className="w-full max-w-2xl">
            <div className="relative overflow-hidden rounded-[34px] border border-[#c5a25b]/28 bg-[linear-gradient(180deg,rgba(14,24,18,0.98),rgba(7,13,10,0.98))] p-3 shadow-[0_40px_110px_-50px_rgba(0,0,0,0.95)]">
              <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#ead296] to-transparent opacity-80" />
              <div className="absolute -left-16 top-10 h-40 w-40 rounded-full bg-[#c5a25b]/10 blur-3xl" />
              <div className="absolute -right-16 bottom-8 h-48 w-48 rounded-full bg-[#28513f]/18 blur-3xl" />
              <img
                src={heroImg}
                alt="BattleAssistant preview artwork"
                className="h-[460px] w-full rounded-[26px] object-cover object-center"
                draggable={false}
              />
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="rounded-[30px] border border-[#7e6632]/55 bg-[radial-gradient(circle_at_20%_15%,rgba(25,61,43,0.24),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(49,37,18,0.22),transparent_26%),linear-gradient(180deg,rgba(12,28,21,0.98),rgba(8,21,16,0.98))] p-5 shadow-[0_28px_70px_-40px_rgba(0,0,0,0.72)] md:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#d4b56f]">
              <Database size={14} />
              Cloud backup
            </div>

            {!session?.user && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#8f7238]/55 bg-[linear-gradient(180deg,rgba(12,35,25,0.9),rgba(10,29,21,0.9))] px-4 py-4 text-sm text-[#d9c795]">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-[#d7bb75]" />
                <div>Log in and the website will fetch your `data` backup from the S3 presigned download flow automatically.</div>
              </div>
            )}

            {session?.user && backupState.status === 'loading' && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#8f7238]/55 bg-[linear-gradient(180deg,rgba(12,35,25,0.9),rgba(10,29,21,0.9))] px-4 py-4 text-sm text-[#d9c795]">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-[#d7bb75]" />
                <div>Fetching your latest cloud backup from S3...</div>
              </div>
            )}

            {session?.user && backupState.status === 'error' && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#9c5f4e]/45 bg-[linear-gradient(180deg,rgba(65,29,22,0.92),rgba(48,21,17,0.92))] px-4 py-4 text-sm text-[#f0d6cb]">
                <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#8d4a35]" />
                <div>{backupState.error}</div>
              </div>
            )}

            {session?.user && backupState.status === 'ready' && (
              <div className="mt-4 space-y-5">
                <div className="rounded-2xl border border-[#8f7238]/55 bg-[linear-gradient(180deg,rgba(12,35,25,0.9),rgba(10,29,21,0.9))] px-4 py-4 text-sm text-[#d9c795]">
                  Your cloud save has been fetched using the authenticated backup API and presigned S3 download URL. Characters found: {characters.length}.
                </div>

                <CharacterTable characters={characters} imageUrls={imageUrls} />
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
