import { ArrowRight, Layers3, ScrollText, Shield, Swords } from 'lucide-react'
import heroImg from '../assets/herBA.png'
import { navigateTo, ROUTES } from './account/accountFlow'
import SiteNav from './SiteNav'

export default function HomePage({ session }) {
  const brochureFeatures = [
    {
      title: 'Model profiles',
      copy: 'Browse core stats, hero resources, and battle-ready details quickly.',
      icon: 'swords',
    },
    {
      title: 'Roster support',
      copy: 'Keep points and loadouts organised without digging through notes.',
      icon: 'scroll',
    },
    {
      title: 'Account recovery',
      copy: 'Email confirmation, sign-in, and password reset are now available on the web too.',
      icon: 'shield',
    },
  ]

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
           
Build and manage your army.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-200/86">
             Build armies, track heroes and wargear, and keep your Middle-earth Strategy sessions moving with a cleaner companion experience.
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
                ['Fast army reference', 'Check profiles, points, and key stats quickly at the table.'],
                ['Account sync', 'Use the same BattleAssistant login across mobile and web.'],
                ['Cloud-ready', 'Open your latest saved roster from the account page.'],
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
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[30px] border border-[#7e6632]/55 bg-[radial-gradient(circle_at_20%_15%,rgba(25,61,43,0.24),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(49,37,18,0.22),transparent_26%),linear-gradient(180deg,rgba(12,28,21,0.98),rgba(8,21,16,0.98))] p-6 shadow-[0_28px_70px_-40px_rgba(0,0,0,0.72)] md:p-7">
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d4b56f]">Why use it</div>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#f6ead0]">Built for quick reference during play</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {brochureFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-[22px] border border-[#8f7238]/45 bg-[linear-gradient(180deg,rgba(17,37,27,0.82),rgba(12,27,20,0.86))] p-4 text-[#e7d6aa]"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8f7238]/45 bg-black/15 text-[#d9be78]">
                      {feature.icon === 'swords' && <Swords size={18} />}
                      {feature.icon === 'scroll' && <ScrollText size={18} />}
                      {feature.icon === 'shield' && <Shield size={18} />}
                    </div>
                    <div className="mt-4 text-lg font-semibold text-[#f1ddb0]">{feature.title}</div>
                    <p className="mt-2 text-sm leading-6 text-[#d7caac]/82">{feature.copy}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-[#7e6632]/55 bg-[linear-gradient(180deg,rgba(18,26,20,0.98),rgba(10,17,13,0.98))] p-6 shadow-[0_28px_70px_-40px_rgba(0,0,0,0.72)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#d4b56f]">
                <Layers3 size={14} />
                Screenshots
              </div>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#f6ead0]">Gameplay previews next</h2>
              <p className="mt-3 text-sm leading-6 text-[#d7caac]/82">
                This homepage is now the brochure side of the site. We can drop in real app screenshots here next for army building, browsing models, and in-game flow.
              </p>

              <div className="mt-6 grid gap-3">
                {[1, 2, 3].map((panel) => (
                  <div
                    key={panel}
                    className="rounded-[24px] border border-dashed border-[#9f8347]/45 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-4"
                  >
                    <div className="aspect-[16/9] rounded-[18px] border border-[#8f7238]/35 bg-[radial-gradient(circle_at_20%_20%,rgba(201,168,98,0.12),transparent_20%),linear-gradient(180deg,rgba(18,27,22,0.98),rgba(8,13,11,0.98))]" />
                    <div className="mt-3 text-sm font-semibold text-[#ead296]">Screenshot slot {panel}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[#bca069]">Ready for real app capture</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
