import { createClient } from '@supabase/supabase-js'

export const ROUTES = {
  HOME: 'home',
  LOGIN: 'login',
  ACCOUNT: 'account',
  PASSWORD_RESET: 'reset-password',
  ACCOUNT_CONFIRMED: 'account-confirmed',
}

const PATH_ROUTES = {
  '/': ROUTES.HOME,
  '/account/login': ROUTES.LOGIN,
  '/account': ROUTES.ACCOUNT,
  '/account/reset-password': ROUTES.PASSWORD_RESET,
  '/account/confirmed': ROUTES.ACCOUNT_CONFIRMED,
}

const HASH_ROUTES = {
  home: ROUTES.HOME,
  login: ROUTES.LOGIN,
  'account/login': ROUTES.LOGIN,
  account: ROUTES.ACCOUNT,
  reset: ROUTES.PASSWORD_RESET,
  'reset-password': ROUTES.PASSWORD_RESET,
  reset_password: ROUTES.PASSWORD_RESET,
  'account/reset-password': ROUTES.PASSWORD_RESET,
  'password-reset': ROUTES.PASSWORD_RESET,
  password_reset: ROUTES.PASSWORD_RESET,
  'password/reset': ROUTES.PASSWORD_RESET,
  confirm: ROUTES.ACCOUNT_CONFIRMED,
  confirmation: ROUTES.ACCOUNT_CONFIRMED,
  'account-confirmed': ROUTES.ACCOUNT_CONFIRMED,
  account_confirmed: ROUTES.ACCOUNT_CONFIRMED,
  'account/confirmed': ROUTES.ACCOUNT_CONFIRMED,
  confirmed: ROUTES.ACCOUNT_CONFIRMED,
}

function getRouteTypeFromParams(value) {
  const candidates = []
  const queryStart = value.indexOf('?')
  const hashStart = value.indexOf('#')

  candidates.push(value)

  if (queryStart >= 0) {
    const queryEnd = hashStart >= 0 && hashStart > queryStart ? hashStart : undefined
    candidates.push(value.slice(queryStart + 1, queryEnd))
  }

  if (hashStart >= 0) {
    candidates.push(value.slice(hashStart + 1))
  }

  for (const candidate of candidates) {
    const type = new URLSearchParams(candidate).get('type')
    if (type) return type
  }

  return null
}

function getHashRoute() {
  const raw = window.location.hash || ''
  const cleaned = raw.replace(/^#\/?/, '')
  const path = cleaned.split(/[?#]/)[0].trim().toLowerCase()
  const type = getRouteTypeFromParams(cleaned)

  if (type === 'recovery') return ROUTES.PASSWORD_RESET
  if (type === 'signup' || type === 'email_change') return ROUTES.ACCOUNT_CONFIRMED

  return HASH_ROUTES[path] || ROUTES.HOME
}

export function getCurrentRoute() {
  const searchType = new URLSearchParams(window.location.search).get('type')

  if (searchType === 'recovery') return ROUTES.PASSWORD_RESET
  if (searchType === 'signup' || searchType === 'email_change') {
    return ROUTES.ACCOUNT_CONFIRMED
  }

  if (window.location.hash) {
    const hashRoute = getHashRoute()
    if (hashRoute !== ROUTES.HOME || /^#\/?home(?:[?#]|$)?/i.test(window.location.hash)) {
      return hashRoute
    }
  }

  const pathname = window.location.pathname.replace(/\/$/, '') || '/'
  return PATH_ROUTES[pathname] || getHashRoute()
}

export function readAuthParams() {
  const params = new URLSearchParams(window.location.search)
  const rawHash = window.location.hash.replace(/^#/, '')

  if (rawHash) {
    const hashParamSources = []

    if (rawHash.startsWith('/')) {
      const queryStart = rawHash.indexOf('?')
      const tokenStart = rawHash.indexOf('#')

      if (queryStart >= 0) {
        const queryEnd = tokenStart >= 0 && tokenStart > queryStart ? tokenStart : undefined
        hashParamSources.push(rawHash.slice(queryStart + 1, queryEnd))
      }

      if (tokenStart >= 0) {
        hashParamSources.push(rawHash.slice(tokenStart + 1))
      }
    } else {
      hashParamSources.push(rawHash)
    }

    hashParamSources.forEach((source) => {
      const hashParams = new URLSearchParams(source)
      hashParams.forEach((value, key) => params.set(key, value))
    })
  }

  return {
    accessToken: params.get('access_token'),
    refreshToken: params.get('refresh_token'),
    code: params.get('code'),
    error: params.get('error'),
    errorDescription: params.get('error_description'),
    type: params.get('type'),
  }
}

export function clearAuthParamsFromUrl(route = ROUTES.PASSWORD_RESET) {
  const pathname = window.location.pathname || '/'
  const normalizedPathname = pathname.replace(/\/$/, '') || '/'

  if (PATH_ROUTES[normalizedPathname] === route) {
    window.history.replaceState(null, '', pathname)
    return
  }

  window.history.replaceState(null, '', `${pathname}#/${route}`)
}

export function navigateTo(route) {
  const path =
    route === ROUTES.LOGIN
      ? '/account/login'
      : route === ROUTES.ACCOUNT
        ? '/account'
      : route === ROUTES.PASSWORD_RESET
      ? '/account/reset-password'
      : route === ROUTES.ACCOUNT_CONFIRMED
        ? '/account/confirmed'
        : '/'

  window.history.pushState(null, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

// Only the address of the Supabase project is wanted here, for example https://abc.supabase.co.
// A value pasted with a path on the end (such as /rest/v1/) makes every sign-in fail with
// "Invalid path specified in request URL", so anything after the host is dropped.
function projectAddress(value) {
  const text = (value || '').trim()
  if (!text) return ''
  try {
    return new URL(text).origin
  } catch {
    return text.replace(/\/+$/, '')
  }
}

const supabaseUrl = projectAddress(import.meta.env.VITE_SUPABASE_URL)
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY
const emailConfirmRedirectUrl = import.meta.env.VITE_SUPABASE_EMAIL_CONFIRM_REDIRECT_URL
const oauthRedirectUrl = import.meta.env.VITE_SUPABASE_OAUTH_REDIRECT_URL

export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: false,
          persistSession: true,
        },
      })
    : null

export async function getSession() {
  if (!supabase) return null

  const {
    data: { session },
  } = await supabase.auth.getSession()

  return session
}

export function onAuthStateChange(callback) {
  if (!supabase) return { data: { subscription: { unsubscribe() {} } } }
  return supabase.auth.onAuthStateChange((_event, session) => callback(session))
}

export async function loginWithPassword(email, password) {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured for this site yet.') }
  }

  return supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  })
}

function getOAuthRedirectUrl() {
  if (oauthRedirectUrl) return oauthRedirectUrl
  return `${window.location.origin}/account/login`
}

export async function loginWithOAuth(provider) {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured for this site yet.') }
  }

  return supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: getOAuthRedirectUrl(),
    },
  })
}

export async function completeOAuthSignInFromUrl() {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured for this site yet.') }
  }

  const auth = readAuthParams()

  if (auth.error || auth.errorDescription) {
    clearAuthParamsFromUrl(ROUTES.LOGIN)
    return {
      data: null,
      error: new Error(auth.errorDescription || auth.error || 'Social sign-in failed. Please try again.'),
    }
  }

  if (auth.code) {
    const result = await supabase.auth.exchangeCodeForSession(auth.code)
    clearAuthParamsFromUrl(ROUTES.LOGIN)
    return result
  }

  if (auth.accessToken && auth.refreshToken) {
    const result = await supabase.auth.setSession({
      access_token: auth.accessToken,
      refresh_token: auth.refreshToken,
    })
    clearAuthParamsFromUrl(ROUTES.LOGIN)
    return result
  }

  return { data: null, error: null }
}

function getEmailConfirmationRedirectUrl() {
  if (emailConfirmRedirectUrl) return emailConfirmRedirectUrl
  return `${window.location.origin}/account/confirmed`
}

export async function signUpWithPassword(username, email, password) {
  if (!supabase) {
    return { data: null, error: new Error('Supabase is not configured for this site yet.') }
  }

  const cleanUsername = username.trim()

  return supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      emailRedirectTo: getEmailConfirmationRedirectUrl(),
      data: {
        username: cleanUsername,
        display_name: cleanUsername,
      },
    },
  })
}

export async function signOut() {
  if (!supabase) return { error: null }
  return supabase.auth.signOut()
}
