import { useEffect, useState } from 'react'
import AccountPage from './components/AccountPage'
import AccountConfirmedPage from './components/AccountConfirmedPage'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import PasswordResetPage from './components/PasswordResetPage'
import { getCurrentRoute, getSession, onAuthStateChange, ROUTES } from './components/account/accountFlow'

export default function App() {
  const [route, setRoute] = useState(() => getCurrentRoute())
  const [session, setSession] = useState(null)

  useEffect(() => {
    function onRouteChange() {
      setRoute(getCurrentRoute())
    }

    async function loadSession() {
      const nextSession = await getSession()
      setSession(nextSession)
    }

    onRouteChange()
    loadSession()
    window.addEventListener('hashchange', onRouteChange)
    window.addEventListener('popstate', onRouteChange)
    const {
      data: { subscription },
    } = onAuthStateChange((nextSession) => {
      setSession(nextSession)
    })

    return () => {
      window.removeEventListener('hashchange', onRouteChange)
      window.removeEventListener('popstate', onRouteChange)
      subscription.unsubscribe()
    }
  }, [])

  if (route === ROUTES.LOGIN) {
    return <LoginPage session={session} />
  }

  if (route === ROUTES.ACCOUNT) {
    return <AccountPage session={session} />
  }

  if (route === ROUTES.PASSWORD_RESET) {
    return <PasswordResetPage session={session} />
  }

  if (route === ROUTES.ACCOUNT_CONFIRMED) {
    return <AccountConfirmedPage session={session} />
  }

  return <HomePage session={session} />
}
