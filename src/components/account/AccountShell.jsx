import SiteNav from '../SiteNav'

// The frame for the sign-in pages: the site's top bar, a short heading, and one light card.
// "eyebrow" and "icon" are accepted so existing pages keep working, but are no longer shown.
export default function AccountShell({ title, intro, children, session, stacked = false }) {
  return (
    <div className="min-h-screen bg-[#0c1411] font-body text-[#f3ecdc]">
      <SiteNav session={session} />
      <main className={`mx-auto px-5 py-12 ${stacked ? 'max-w-3xl' : 'max-w-xl'}`}>
        <h1 className="font-display text-4xl text-[#f3ecdc]">{title}</h1>
        {intro && <p className="mt-3 leading-relaxed text-[#cfc6b2]">{intro}</p>}
        <div className="mt-8 rounded-xl border border-[#d3cbb8] bg-[#faf7f0] p-6 text-[#191713] sm:p-8">{children}</div>
      </main>
    </div>
  )
}
