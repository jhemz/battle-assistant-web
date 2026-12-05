import { LogOut } from 'lucide-react'
import appIcon from '../assets/home/icon.webp'
import UserAvatar from './account/UserAvatar'
import { navigateTo, ROUTES, signOut } from './account/accountFlow'

// Plain links, so they work from every page of the site.
const navLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'Leaderboards', href: '/#leaderboard' },
  { label: 'Support', href: '/support' },
]

export default function SiteNav({ session }) {
  async function handleSignOut() {
    await signOut()
    navigateTo(ROUTES.HOME)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#EDB55A]/15 bg-[#0c1411]/90 font-body text-[#f3ecdc] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <button
          type="button"
          onClick={() => navigateTo(ROUTES.HOME)}
          className="inline-flex items-center gap-3 text-left"
        >
          <img src={appIcon} alt="" className="h-9 w-9 rounded-full border border-[#EDB55A]/40" />
          <span className="font-display text-xl text-[#f3ecdc]">Battle Assistant</span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm text-[#cfc6b2] transition hover:text-[#EDB55A]">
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
                className="inline-flex items-center gap-2 rounded-full border border-[#EDB55A]/30 px-3 py-2 text-sm text-[#f3ecdc] transition hover:border-[#EDB55A]/60"
              >
                <span className="block h-5 w-5 overflow-hidden rounded-full border border-[#EDB55A]/40">
                  <UserAvatar
                    userId={session.user.id}
                    fallbackSrc={appIcon}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </span>
                <span className="hidden sm:inline">Account</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-[#cfc6b2] transition hover:text-[#EDB55A]"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => navigateTo(ROUTES.LOGIN)}
              className="rounded-full bg-[#EDB55A] px-5 py-2 text-sm font-semibold text-[#191713] transition hover:bg-[#f3c675]"
            >
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
