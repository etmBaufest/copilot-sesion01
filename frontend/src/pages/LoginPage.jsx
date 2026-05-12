import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

const CARD_SHADOW =
  'rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0.06) 0px 0px 0px 1px, rgba(0,0,0,0.06) 0px 1px 1px -0.5px, rgba(0,0,0,0.06) 0px 3px 3px -1.5px, rgba(0,0,0,0.06) 0px 6px 6px -3px, rgba(0,0,0,0.06) 0px 12px 12px -6px, rgba(0,0,0,0.06) 0px 24px 24px -12px'

export default function LoginPage() {
  const { token, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (token) {
    return <Navigate to="/welcome" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(username, password)
      navigate('/welcome', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-white"
      style={{
        background:
          'radial-gradient(circle at center, rgba(255,237,213,0.3) 0%, transparent 70%), #ffffff',
      }}
    >
      <div className="w-full max-w-sm px-4">
        <div
          className="bg-white/90 backdrop-blur-md p-8 rounded-[32px]"
          style={{ boxShadow: CARD_SHADOW }}
        >
          {/* Logo / App name */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold text-[#111827] tracking-tight">
              FlowOps
            </h1>
            <p className="mt-1 text-sm font-light text-[#6B7280]">
              Surgical precision for your workflows
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label
                htmlFor="username"
                className="block text-sm font-medium text-[#111827]"
                style={{ letterSpacing: '0.35px' }}
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5E7EB] rounded-[4px] text-sm text-[#111827] bg-white placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#111827]/20 focus:border-[#111827] transition-colors"
                placeholder="Enter your username"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[#111827]"
                style={{ letterSpacing: '0.35px' }}
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5E7EB] rounded-[4px] text-sm text-[#111827] bg-white placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#111827]/20 focus:border-[#111827] transition-colors"
                placeholder="Enter your password"
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 font-light">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#111827] text-white text-sm font-medium rounded-full py-[10px] mt-2 hover:bg-[#1f2937] active:bg-[#374151] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ letterSpacing: '0.35px' }}
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
