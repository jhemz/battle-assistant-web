import { LogIn, LogOut, Shield, UserCircle2 } from 'lucide-react'
import { navigateTo, ROUTES, signOut } from './account/accountFlow'

export default function SiteNav({ session }) {
  async function handleSignOut() {
    await signOut()
    navigateTo(ROUTES.HOME)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#c5a25b]/20 bg-[linear-gradient(180deg,rgba(6,12,9,0.96),rgba(10,20,15,0.88))] text-stone-100 shadow-[0_20px_50px_-36px_rgba(0,0,0,0.85)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => navigateTo(ROUTES.HOME)}
          className="inline-flex items-center gap-3 rounded-2xl px-2 py-1 text-left transition hover:bg-white/5"
        >
          <div className="grid h-10 w-10 place-items-center rounded-2xl border border-[#c5a25b]/35 bg-[linear-gradient(180deg,rgba(18,30,22,0.95),rgba(8,14,11,0.95))] text-[#ead296] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <Shield size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.08em] text-stone-50">BattleAssistant</div>
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#d2ba7c]">Middle-earth Strategy</div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {session?.user ? (
            <>
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.ACCOUNT)}
                className="hidden items-center gap-2 rounded-2xl border border-[#c5a25b]/20 bg-white/[0.04] px-3 py-2 text-sm text-stone-200 transition hover:border-[#ead296]/35 hover:bg-white/[0.08] sm:inline-flex"
              >
                <UserCircle2 size={16} className="text-[#ead296]" />
                <span>{session.user.email}</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#c5a25b]/35 bg-[linear-gradient(180deg,rgba(25,35,29,0.92),rgba(10,16,12,0.92))] px-4 py-2 text-sm font-semibold text-stone-100 transition hover:border-[#ead296]/45 hover:bg-[linear-gradient(180deg,rgba(32,46,37,0.94),rgba(14,22,17,0.94))]"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => navigateTo(ROUTES.LOGIN)}
              className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(180deg,#ecd492,#bb9450)] px-4 py-2 text-sm font-semibold text-[#18140d] shadow-[0_14px_30px_-18px_rgba(234,210,150,0.8)] transition hover:brightness-105"
            >
              <LogIn size={16} />
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
