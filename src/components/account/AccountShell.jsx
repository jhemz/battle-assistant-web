import appIcon from '../../assets/appicon.png'
import SiteNav from '../SiteNav'

export default function AccountShell({
  eyebrow,
  title,
  intro,
  icon,
  children,
  session,
  stacked = false,
}) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#07100c_0%,#0f1c15_26%,#16241b_100%)] text-stone-100">
      <SiteNav session={session} />
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,210,150,0.14),transparent_24%),radial-gradient(circle_at_80%_25%,rgba(39,72,53,0.22),transparent_26%),linear-gradient(180deg,rgba(4,9,7,0.2),rgba(4,9,7,0.7))]" />
        <img
          src={appIcon}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover opacity-14 blur-sm"
        />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(4,10,7,0.98)_0%,rgba(5,12,8,0.92)_46%,rgba(6,12,9,0.72)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ead296] to-transparent opacity-70" />

        <div
          className={
            stacked
              ? 'relative mx-auto max-w-6xl px-4 py-12 sm:px-6'
              : 'relative mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12'
          }
        >
          <div className={stacked ? 'max-w-3xl' : 'lg:col-span-5'}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a25b]/45 bg-[linear-gradient(180deg,rgba(18,31,23,0.92),rgba(9,17,13,0.92))] px-4 py-2 text-[11px] font-semibold tracking-[0.24em] text-[#ead296] shadow-[0_18px_44px_-28px_rgba(0,0,0,0.8)]">
              {icon}
              {eyebrow}
            </div>

            <div className="mt-8 w-fit rounded-3xl border border-[#c5a25b]/35 bg-[linear-gradient(180deg,rgba(16,26,20,0.9),rgba(9,15,12,0.9))] p-4 shadow-[0_26px_72px_-38px_rgba(234,210,150,0.7)]">
              <img
                src={appIcon}
                alt="BattleAssistant icon"
                className="h-24 w-24 rounded-2xl object-cover sm:h-28 sm:w-28"
                draggable={false}
              />
            </div>

            <h1 className="mt-7 max-w-xl text-balance font-serif text-4xl tracking-tight text-[#f8f1df] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-7 text-stone-200/84 sm:text-lg">
              {intro}
            </p>

            <div className="mt-8 max-w-md border-l-2 border-[#c5a25b] pl-4 text-sm leading-6 text-stone-200/78">
              Use the account link once, then head back to BattleAssistant when this page says you are done.
            </div>
          </div>

          <div className={stacked ? 'mt-8' : 'lg:col-span-7'}>
            <div
              className={
                stacked
                  ? 'rounded-[30px] border border-[#c5a25b]/28 bg-[linear-gradient(180deg,rgba(246,239,222,0.99),rgba(231,220,191,0.97))] p-6 text-[#18140d] shadow-[0_40px_100px_-50px_rgba(0,0,0,1)] sm:p-8'
                  : 'mx-auto max-w-xl rounded-[30px] border border-[#c5a25b]/28 bg-[linear-gradient(180deg,rgba(246,239,222,0.99),rgba(231,220,191,0.97))] p-6 text-[#18140d] shadow-[0_40px_100px_-50px_rgba(0,0,0,1)] sm:p-8'
              }
            >
              {children}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
