import { Database, ShieldAlert, Sparkles, UserCircle2 } from 'lucide-react'
import CharacterTable from './CharacterTable'
import AccountShell from './account/AccountShell'
import { useBackupData } from '../hooks/useBackupData'

export default function AccountPage({ session }) {
  const backupState = useBackupData(session)

  return (
    <AccountShell
      eyebrow="BATTLEASSISTANT ACCOUNT"
      title={session?.user ? 'Your account' : 'Website account'}
      intro={
        session?.user
          ? 'Review your BattleAssistant login and browse the latest character backup recovered from the cloud.'
          : 'Sign in to view your website account and synced cloud backup.'
      }
      icon={<UserCircle2 size={14} />}
      session={session}
      stacked
    >
      {session?.user ? (
        <div className="space-y-6">
          <div className="rounded-[22px] border border-[#c8ae62]/35 bg-[#fff7e7] px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8e6b33]">Signed in</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight text-[#18140d]">{session.user.email}</div>
            <p className="mt-2 text-sm leading-6 text-[#655a3c]">
              This is the same Supabase account used by the BattleAssistant mobile app.
            </p>
          </div>

          <div className="rounded-[26px] border border-[#7e6632]/55 bg-[radial-gradient(circle_at_20%_15%,rgba(25,61,43,0.24),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(49,37,18,0.22),transparent_26%),linear-gradient(180deg,rgba(12,28,21,0.98),rgba(8,21,16,0.98))] p-5 shadow-[0_28px_70px_-40px_rgba(0,0,0,0.72)] md:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#d4b56f]">
              <Database size={14} />
              Cloud backup
            </div>

            {backupState.status === 'loading' && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#8f7238]/55 bg-[linear-gradient(180deg,rgba(12,35,25,0.9),rgba(10,29,21,0.9))] px-4 py-4 text-sm text-[#d9c795]">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-[#d7bb75]" />
                <div>Fetching your latest cloud backup from S3...</div>
              </div>
            )}

            {backupState.status === 'error' && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#9c5f4e]/45 bg-[linear-gradient(180deg,rgba(65,29,22,0.92),rgba(48,21,17,0.92))] px-4 py-4 text-sm text-[#f0d6cb]">
                <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#8d4a35]" />
                <div>{backupState.error}</div>
              </div>
            )}

            {backupState.status === 'ready' && (
              <div className="mt-4 space-y-5">
                <div className="rounded-2xl border border-[#8f7238]/55 bg-[linear-gradient(180deg,rgba(12,35,25,0.9),rgba(10,29,21,0.9))] px-4 py-4 text-sm text-[#d9c795]">
                  {backupState.source === 'cache'
                    ? 'Showing your cached backup first so the account page opens quickly.'
                    : 'Your cloud save has been fetched using the authenticated backup API and presigned S3 download URL.'}{' '}
                  Characters found: {backupState.characters.length}.
                  {backupState.isRefreshing && (
                    <span className="ml-2 text-[#c6daaa]">Refreshing in the background.</span>
                  )}
                  {backupState.imageStatus === 'loading' && (
                    <span className="ml-2 text-[#c6daaa]">Portraits are still loading and will appear as they arrive.</span>
                  )}
                  {backupState.imageStatus === 'error' && (
                    <span className="ml-2 text-[#e0b5a5]">Portrait fetch hit a temporary problem, so placeholders are being used where needed.</span>
                  )}
                </div>

                <CharacterTable characters={backupState.characters} imageUrls={backupState.imageUrls} />
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#c8ae62]/35 bg-[#fff7e7] px-5 py-5 text-sm leading-6 text-[#655a3c]">
          Sign in to view your stored backup and account details.
        </div>
      )}
    </AccountShell>
  )
}
