import { useEffect, useState } from 'react'
import './App.css'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')
const welcomeUrl = import.meta.env.VITE_WELCOME_URL || 'http://localhost:5173/'

const googleMark = (
  <svg className="google-icon" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 4)" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 38.06 46.98 31.9 46.98 24.55Z" />
    <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.95 23.95 0 0 0 0 21.56l7.98-6.19Z" transform="translate(0 4)" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.9 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" transform="translate(0 -4)" />
  </svg>
)

function App() {
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [googleState, setGoogleState] = useState(() => {
    const result = new URLSearchParams(window.location.search).get('google')
    if (result === 'success') return 'checking'
    if (result === 'cancelled') return 'cancelled'
    if (result === 'unavailable') return 'unavailable'
    if (result) return 'error'
    return 'idle'
  })
  const [user, setUser] = useState(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const result = params.get('google')
    if (result) {
      window.history.replaceState({}, document.title, window.location.pathname)
    }

    if (result === 'success') {
      window.location.replace(welcomeUrl)
      return
    }

    if (result) {
      return
    }

    const controller = new AbortController()

    fetch(`${apiBaseUrl}/api/customer/me`, {
      credentials: 'include',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (response.status === 401) return null
        if (!response.ok) throw new Error('Could not confirm your Google sign-in.')
        return response.json()
      })
      .then((profile) => {
        if (profile) {
          if (result === 'success') {
            window.location.replace(welcomeUrl)
            return
          }
          setUser(profile)
          setGoogleState('signed-in')
        }
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setGoogleState('error')
      })

    return () => controller.abort()
  }, [])

  const handleGoogleSignIn = () => {
    setIsRedirecting(true)
    window.location.assign(`${apiBaseUrl}/auth/google/redirect`)
  }

  const message = {
    cancelled: 'Google sign-in was cancelled. You can try again whenever you are ready.',
    error: 'We could not complete Google sign-in. Please try again.',
    checking: 'Finishing your sign-in…',
    unavailable: 'Google sign-in is temporarily unavailable. Please try again in a moment.',
  }[googleState]

  return (
    <main className="account-page">
      <header className="site-header">
        <a className="site-logo" href="/" aria-label="Kalaw Travel home">Kalaw Travel</a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="/explore">Explore</a>
          <a href="/destinations">Destinations</a>
          <a href="/stays">Stays</a>
          <a href="/experiences">Experiences</a>
          <a href="/dining">Dining</a>
          <a href="/rentals">Rentals</a>
          <a href="/real-estate">Real Estate</a>
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Language options">
            <span className="language-active">EN</span>
            <span className="language-divider">/</span>
            <span lang="my">မြန်မာ</span>
          </div>
          <a className="header-sign-in" href="#account-card">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="6" r="3" />
              <path d="M4.5 17v-1.5a5.5 5.5 0 0 1 11 0V17Z" />
            </svg>
            <span>Sign In</span>
          </a>
        </div>
      </header>

      <section className="account-main" id="account-card">
        <div className="account-card">
          <p className="account-eyebrow">KALAW TRAVEL ACCOUNT</p>
          {googleState === 'signed-in' ? (
            <div className="signed-in-state" role="status">
              <h1>Welcome Back</h1>
              <p className="account-description">
                You’re signed in with Google{user?.email ? ` as ${user.email}` : ''}.
              </p>
              <a className="primary-button account-home-button" href="/">Explore Kalaw</a>
            </div>
          ) : (
            <>
              <h1>Welcome Back</h1>
              <p className="account-description">
                Save favorite places, manage booking requests, or list highland properties.
              </p>

              <div className="tab-content">
                <p className="account-prompt">Sign in to your Kalaw Travel account securely with Google.</p>
                <button
                  type="button"
                  className="primary-button google-button"
                  onClick={handleGoogleSignIn}
                  disabled={isRedirecting || googleState === 'checking'}
                >
                  {googleMark}
                  <span>{isRedirecting ? 'Connecting to Google…' : 'Continue with Google'}</span>
                </button>
                {message && (
                  <p className={`auth-message ${googleState === 'error' ? 'auth-error' : ''}`} role="status">
                    {message}
                  </p>
                )}
                <p className="secure-note">Your account is protected by Google sign-in.</p>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
