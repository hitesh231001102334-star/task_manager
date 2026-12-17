import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/contexts'

export function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to={from} replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError('Enter both username and password to continue.')
      return
    }
    login(username)
    navigate(from, { replace: true })
  }

  function handleDemoLogin() {
    login('Student')
    navigate(from, { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <span className="brand-mark" aria-hidden="true">
            TM
          </span>
          <div>
            <h1>Task Manager</h1>
            <p>Sign in to manage your academic and personal tasks.</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert">{error}</div>}

          <div className="form-field">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name"
              autoFocus
            />
          </div>

          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <div className="login-actions">
            <button type="submit" className="btn btn-primary btn-full">
              Sign in
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={handleDemoLogin}
            >
              Continue as Guest
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
