import { useEffect, useState } from 'react'
import { ArrowRight, Eye, EyeOff, KeyRound, Mail, UserCircle2 } from 'lucide-react'
import AccountShell from './account/AccountShell'
import {
  completeOAuthSignInFromUrl,
  loginWithPassword,
  navigateTo,
  ROUTES,
  signUpWithPassword,
  supabase,
} from './account/accountFlow'
import StatusMessage from './account/StatusMessage'

function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

export default function LoginPage({ session }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isBusy, setIsBusy] = useState(false)
  const [message, setMessage] = useState({
    kind: 'note',
    text: 'Sign in with the same BattleAssistant account you use in the app.',
  })

  useEffect(() => {
    if (session?.user) {
      navigateTo(ROUTES.ACCOUNT)
    }
  }, [session])

  useEffect(() => {
    let isMounted = true

    async function finishSocialSignIn() {
      const hasAuthParams =
        window.location.search.includes('code=') ||
        window.location.search.includes('error=') ||
        window.location.hash.includes('access_token=') ||
        window.location.hash.includes('error=')

      if (!hasAuthParams) return

      setIsBusy(true)
      setMessage({ kind: 'loading', text: 'Finishing secure sign-in...' })

      const { data, error } = await completeOAuthSignInFromUrl()

      if (!isMounted) return

      setIsBusy(false)

      if (error) {
        setMessage({
          kind: 'error',
          text: error.message || 'Social sign-in failed. Please try again.',
        })
        return
      }

      if (data?.session) {
        navigateTo(ROUTES.ACCOUNT)
      }
    }

    finishSocialSignIn()

    return () => {
      isMounted = false
    }
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!supabase) {
      setMessage({
        kind: 'error',
        text: 'Supabase is not configured for this site yet. Add your public URL and publishable key to .env.local.',
      })
      return
    }

    if (!email.includes('@')) {
      setMessage({
        kind: 'error',
        text:
          mode === 'login'
            ? 'Please enter the email address linked to your BattleAssistant account.'
            : 'Please enter a valid email address for your new account.',
      })
      return
    }

    if (!password) {
      setMessage({
        kind: 'error',
        text: mode === 'login' ? 'Enter your password to continue.' : 'Choose a password to continue.',
      })
      return
    }

    if (mode === 'create') {
      if (!username.trim()) {
        setMessage({
          kind: 'error',
          text: 'Choose a username for your account.',
        })
        return
      }

      if (password.length < 8) {
        setMessage({
          kind: 'error',
          text: 'Use at least 8 characters for your password.',
        })
        return
      }

      if (password !== confirmPassword) {
        setMessage({
          kind: 'error',
          text: 'Those passwords do not match yet.',
        })
        return
      }
    }

    setIsBusy(true)
    setMessage({
      kind: 'loading',
      text: mode === 'login' ? 'Signing you in...' : 'Creating your account...',
    })

    const { data, error } =
      mode === 'login'
        ? await loginWithPassword(email, password)
        : await signUpWithPassword(username, email, password)

    setIsBusy(false)

    if (error) {
      setMessage({
        kind: 'error',
        text:
          error.message ||
          (mode === 'login'
            ? 'Sign-in failed. Please check your details and try again.'
            : 'Account creation failed. Please check your details and try again.'),
      })
      return
    }

    setPassword('')
    setConfirmPassword('')

    if (mode === 'create') {
      if (data?.session) {
        navigateTo(ROUTES.ACCOUNT)
        return
      }

      setMessage({
        kind: 'success',
        text: 'Account created. Check your email to confirm your account before signing in.',
      })
      return
    }

    navigateTo(ROUTES.ACCOUNT)
  }

  const inputClasses =
    'mt-2 w-full rounded-2xl border border-[#c8ae62]/35 bg-[#fffaf0] px-4 py-3 text-base text-[#18140d] outline-none transition placeholder:text-[#9a8d68] focus:border-[#c8ae62] focus:ring-2 focus:ring-[#c8ae62]/30 disabled:cursor-not-allowed disabled:opacity-60'

  if (session?.user) {
    return (
      <AccountShell
        eyebrow="BATTLEASSISTANT ACCOUNT"
        title="You are already signed in"
        intro="This browser session is active, so you can keep using the site with the same BattleAssistant account as your mobile app."
        icon={<UserCircle2 size={14} />}
        session={session}
      >
        <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[#c8ae62]/45 bg-[#0c1710]">
          <UserCircle2 size={30} className="text-[#e8d89a]" />
        </div>

        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#18140d]">Signed in as {session.user.email}</h2>
        <p className="mt-3 text-sm leading-7 text-[#655a3c]">
          If you have the mobile app open too, both experiences can use the same Supabase account. You can head back to the site home from here.
        </p>

        <div className="mt-6">
          <StatusMessage kind="success">Your web session is active and ready to use.</StatusMessage>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => navigateTo(ROUTES.HOME)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#c8ae62] px-5 py-3 text-sm font-semibold text-[#18140d] transition hover:bg-[#e2ca7c]"
          >
            Back to site
            <ArrowRight size={16} />
          </button>
        </div>
      </AccountShell>
    )
  }

  return (
    <AccountShell
      eyebrow="BATTLEASSISTANT ACCOUNT"
      title={mode === 'login' ? 'Log in to the website' : 'Create your account'}
      intro={
        mode === 'login'
          ? 'Use the same email address and password you use in the BattleAssistant mobile app.'
          : 'Create a BattleAssistant account for the app and website using the same Supabase user system.'
      }
      icon={<KeyRound size={14} />}
      session={session}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#c8ae62]/45 bg-[#0c1710]">
          <Mail size={22} className="text-[#e8d89a]" />
        </div>
        <div>
          <div className="text-lg font-semibold text-[#18140d]">
            {mode === 'login' ? 'Website login' : 'Create an account'}
          </div>
          <p className="text-sm text-[#655a3c]">
            {mode === 'login'
              ? 'Supabase email and password sign-in.'
              : 'This uses the same account system as the mobile app.'}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-[#c8ae62]/25 bg-[#eadfbd]/45 p-2">
        <button
          type="button"
          onClick={() => {
            setMode('login')
            setMessage({
              kind: 'note',
              text: 'Sign in with the same BattleAssistant account you use in the app.',
            })
          }}
          className={cx(
            'rounded-xl px-4 py-3 text-sm font-semibold transition',
            mode === 'login'
              ? 'bg-[#18140d] text-[#f6efde] shadow-sm'
              : 'text-[#5e5032] hover:bg-[#f6efde]/75',
          )}
        >
          Log in
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('create')
            setMessage({
              kind: 'note',
              text: 'Create an account, then confirm your email if Supabase requires it.',
            })
          }}
          className={cx(
            'rounded-xl px-4 py-3 text-sm font-semibold transition',
            mode === 'create'
              ? 'bg-[#18140d] text-[#f6efde] shadow-sm'
              : 'text-[#5e5032] hover:bg-[#f6efde]/75',
          )}
        >
          Create account
        </button>
      </div>

      <div className="mt-6">
        <StatusMessage kind={message.kind}>{message.text}</StatusMessage>
      </div>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        {mode === 'create' && (
          <label className="block text-sm font-medium text-[#18140d]">
            Username
            <input
              className={inputClasses}
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              placeholder="Your commander name"
              disabled={isBusy}
            />
          </label>
        )}

        <label className="block text-sm font-medium text-[#18140d]">
          Email address
          <input
            className={inputClasses}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            disabled={isBusy}
          />
        </label>

        <label className="block text-sm font-medium text-[#18140d]">
          Password
          <div className="relative">
            <input
              className={cx(inputClasses, 'pr-12')}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder={mode === 'login' ? 'Your password' : 'At least 8 characters'}
              disabled={isBusy}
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

        {mode === 'create' && (
          <label className="block text-sm font-medium text-[#18140d]">
            Confirm password
            <input
              className={inputClasses}
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              placeholder="Type it again"
              disabled={isBusy}
            />
          </label>
        )}

        {mode === 'login' && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigateTo(ROUTES.PASSWORD_RESET)}
              className="text-sm font-medium text-[#6f5f2b] underline decoration-[#c8ae62] underline-offset-4 hover:text-[#4c4018]"
            >
              Forgot password?
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={isBusy}
          className={cx(
            'inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition',
            isBusy
              ? 'cursor-not-allowed bg-[#d9cfb3] text-[#7d7357]'
              : 'bg-[#c8ae62] text-[#18140d] hover:bg-[#e2ca7c] active:bg-[#a98d3f]',
          )}
        >
          {isBusy
            ? mode === 'login'
              ? 'Signing in...'
              : 'Creating account...'
            : mode === 'login'
              ? 'Log in'
              : 'Create account'}
          <ArrowRight size={16} />
        </button>
      </form>
    </AccountShell>
  )
}
