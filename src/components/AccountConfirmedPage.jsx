import { CheckCircle2, Home, Mail } from 'lucide-react'
import AccountShell from './account/AccountShell'
import { navigateTo, ROUTES } from './account/accountFlow'
import StatusMessage from './account/StatusMessage'

export default function AccountConfirmedPage({ session }) {
  return (
    <AccountShell
      eyebrow="BATTLEASSISTANT ACCOUNT"
      title="Account confirmed"
      intro="Your email address is confirmed. You can return to BattleAssistant and continue setting up your account."
      icon={<CheckCircle2 size={14} />}
      session={session}
    >
      <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[#c8ae62]/45 bg-[#0c1710]">
        <CheckCircle2 size={30} className="text-[#e8d89a]" />
      </div>

      <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#18140d]">You are good to go.</h2>
      <p className="mt-3 text-sm leading-7 text-[#655a3c]">
        Open BattleAssistant on your device and sign in with the account you just confirmed. If the app is already
        open, refresh the account screen.
      </p>

      <div className="mt-6">
        <StatusMessage kind="success">
          Confirmation complete. This browser tab can be closed when you are ready.
        </StatusMessage>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigateTo(ROUTES.HOME)}
          className="inline-flex items-center gap-2 rounded-2xl border border-[#c8ae62]/35 bg-[#fffaf0] px-5 py-3 text-sm font-semibold text-[#18140d] transition hover:bg-[#eadfbd]"
        >
          <Home size={16} />
          Back to site
        </button>
        <a
          href="mailto:jamesfemarshall@stonepinesoftware.com?subject=BattleAssistant%20account%20help"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#c8ae62] px-5 py-3 text-sm font-semibold text-[#18140d] transition hover:bg-[#e2ca7c]"
        >
          <Mail size={16} />
          Need help?
        </a>
      </div>
    </AccountShell>
  )
}
