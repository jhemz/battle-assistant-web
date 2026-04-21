import { useEffect, useState } from 'react'
import { ArrowRight, Eye, EyeOff, KeyRound, LockKeyhole } from 'lucide-react'
import AccountShell from './account/AccountShell'
import { clearAuthParamsFromUrl, readAuthParams, supabase } from './account/accountFlow'
import StatusMessage from './account/StatusMessage'

function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

export default function PasswordResetPage({ session }) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [isBusy, setIsBusy] = useState(false)
  const [message, setMessage] = useState({
    kind: 'loading',
    text: 'Checking your reset link...',
  })

  useEffect(() => {
    let cancelled = false

    async function prepareSession() {
      if (!supabase) {
        setMessage({
          kind: 'error',
          text: 'Supabase is not configured for this site yet. Add the public URL and publishable key to your Vite environment variables.',
        })
        return
      }

      const auth = readAuthParams()
      if (auth.error || auth.errorDescription) {
        setMessage({
          kind: 'error',
          text:
            auth.errorDescription ||
            'The reset link could not be used. Please request a new one from the app.',
        })
        return
      }

      try {
        if (auth.code) {
          const { error } = await supabase.auth.exchangeCodeForSession(auth.code)
          if (error) throw error
          clearAuthParamsFromUrl()
        } else if (auth.accessToken && auth.refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: auth.accessToken,
            refresh_token: auth.refreshToken,
          })
          if (error) throw error
          clearAuthParamsFromUrl()
        } else {
          const {
            data: { session },
          } = await supabase.auth.getSession()

          if (!session) {
            setMessage({
              kind: 'error',
              text: 'This reset link is missing its secure token. Open the latest password reset email, or request a new link from BattleAssistant.',
            })
            return
          }
        }

        if (!cancelled) {
          setIsReady(true)
          setMessage({
            kind: 'note',
            text: 'Choose a new password for your BattleAssistant account.',
          })
        }
      } catch (error) {
        if (!cancelled) {
          setMessage({
            kind: 'error',
            text: error.message || 'The reset link has expired. Please request a new one.',
          })
        }
      }
    }

    prepareSession()
    return () => {
      cancelled = true
    }
  }, [])

  async function submitPassword(event) {
    event.preventDefault()

    if (!supabase) {
      setMessage({
        kind: 'error',
        text: 'Supabase is not configured for this site yet.',
      })
      return
    }

    if (password.length < 8) {
      setMessage({ kind: 'error', text: 'Use at least 8 characters for your new password.' })
      return
    }

    if (password !== confirmPassword) {
      setMessage({ kind: 'error', text: 'Those passwords do not match yet.' })
      return
    }

    setIsBusy(true)
    setMessage({ kind: 'loading', text: 'Updating your password...' })

    const { error } = await supabase.auth.updateUser({ password })

    setIsBusy(false)

    if (error) {
      setMessage({
        kind: 'error',
        text: error.message || 'Your password could not be updated. Please request a new link.',
      })
      return
    }

    setPassword('')
    setConfirmPassword('')
    setIsReady(false)
    setMessage({
      kind: 'success',
      text: 'Your password has been reset. Return to BattleAssistant and sign in with the new password.',
    })
  }

  const inputClasses =
    'mt-2 w-full rounded-2xl border border-[#c8ae62]/35 bg-[#fffaf0] px-4 py-3 text-base text-[#18140d] outline-none transition placeholder:text-[#9a8d68] focus:border-[#c8ae62] focus:ring-2 focus:ring-[#c8ae62]/30 disabled:cursor-not-allowed disabled:opacity-60'

  return (
    <AccountShell
      eyebrow="BATTLEASSISTANT ACCOUNT"
      title="Reset your password"
      intro="Set a fresh password, then return to the app and sign in again."
      icon={<KeyRound size={14} />}
      session={session}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#c8ae62]/45 bg-[#0c1710]">
          <LockKeyhole size={22} className="text-[#e8d89a]" />
        </div>
        <div>
          <div className="text-lg font-semibold text-[#18140d]">New password</div>
          <p className="text-sm text-[#655a3c]">Use something private and memorable.</p>
        </div>
      </div>

      <div className="mt-6">
        <StatusMessage kind={message.kind}>{message.text}</StatusMessage>
      </div>

      <form className="mt-6 space-y-5" onSubmit={submitPassword}>
        <label className="block text-sm font-medium text-[#18140d]">
          Password
          <div className="relative">
            <input
              className={cx(inputClasses, 'pr-12')}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              disabled={!isReady || isBusy}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-[#655a3c] transition hover:bg-[#eadfbd]"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>

        <label className="block text-sm font-medium text-[#18140d]">
          Confirm password
          <input
            className={inputClasses}
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            autoComplete="new-password"
            placeholder="Type it again"
            disabled={!isReady || isBusy}
          />
        </label>

        <button
          type="submit"
          disabled={!isReady || isBusy}
          className={cx(
            'inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition',
            !isReady || isBusy
              ? 'cursor-not-allowed bg-[#d9cfb3] text-[#7d7357]'
              : 'bg-[#c8ae62] text-[#18140d] hover:bg-[#e2ca7c] active:bg-[#a98d3f]',
          )}
        >
          {isBusy ? 'Updating...' : 'Reset password'}
          <ArrowRight size={16} />
        </button>
      </form>
    </AccountShell>
  )
}
