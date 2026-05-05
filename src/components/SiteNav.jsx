import { LogIn, LogOut, UserCircle2 } from 'lucide-react'
import appIcon from '../assets/appicon.png'
import { navigateTo, ROUTES, signOut } from './account/accountFlow'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Leaderboards', href: '#leaderboard' },
  { label: 'Support', href: '#support' },
]

export default function SiteNav({ session }) {
  const avatarUrl = session?.user?.user_metadata?.avatar_url || ''

  async function handleSignOut() {
    await signOut()
    navigateTo(ROUTES.HOME)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#7a5d35]/18 bg-[linear-gradient(180deg,rgba(7,11,12,0.92),rgba(7,11,12,0.72))] text-stone-100 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigateTo(ROUTES.HOME)}
          className="inline-flex items-center gap-3 rounded-2xl px-1 py-1 text-left transition hover:bg-white/5"
        >
          <img
            src={appIcon}
            alt="Battle Assistant app icon"
            className="h-11 w-11 rounded-full border border-[#b48d4d]/45 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.9)]"
          />
          <div>
            <div className="font-serif text-2xl uppercase tracking-[0.05em] text-[#f0e1bc]">Battle Assistant</div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-[#b89358]">Middle-earth Strategy</div>
          </div>
        </button>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm uppercase tracking-[0.12em] text-[#d6c9ad] transition hover:text-[#eddaa9]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {session?.user ? (
            <>
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.ACCOUNT)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#a98547]/30 bg-black/15 px-3 py-2 text-sm text-[#efe3c4] transition hover:bg-black/25"
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt=""
                    className="h-5 w-5 rounded-full object-cover"
                    draggable={false}
                  />
                ) : (
                  <UserCircle2 size={16} className="text-[#d6b271]" />
                )}
                <span className="hidden sm:inline">Account</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 rounded-xl border border-[#a98547]/36 bg-[linear-gradient(180deg,rgba(22,29,28,0.92),rgba(11,15,15,0.92))] px-4 py-2.5 text-sm font-semibold text-[#efe3c4] transition hover:border-[#c8a15b]/45 hover:bg-[linear-gradient(180deg,rgba(28,37,35,0.96),rgba(14,18,18,0.96))]"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.LOGIN)}
                className="hidden rounded-xl border border-[#a98547]/36 bg-black/18 px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.08em] text-[#efe3c4] transition hover:bg-black/30 sm:inline-flex"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => navigateTo(ROUTES.LOGIN)}
                className="inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(180deg,#e2bd74,#b98739)] px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.08em] text-[#181109] shadow-[0_18px_40px_-28px_rgba(226,189,116,0.75)] transition hover:brightness-105"
              >
                <LogIn size={16} />
                Sign up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
