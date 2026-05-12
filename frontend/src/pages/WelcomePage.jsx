import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

const CARD_SHADOW =
  'rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0.06) 0px 0px 0px 1px, rgba(0,0,0,0.06) 0px 1px 1px -0.5px, rgba(0,0,0,0.06) 0px 3px 3px -1.5px, rgba(0,0,0,0.06) 0px 6px 6px -3px, rgba(0,0,0,0.06) 0px 12px 12px -6px, rgba(0,0,0,0.06) 0px 24px 24px -12px'

export default function WelcomePage() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const username = sessionStorage.getItem('username') || 'User'

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-[#111827] px-6 py-4 flex items-center justify-between">
        <span className="text-white text-lg font-semibold tracking-tight">
          FlowOps
        </span>
        <button
          onClick={handleLogout}
          className="text-sm text-white/80 border border-white/20 rounded-full px-4 py-[6px] hover:bg-white/10 active:bg-white/20 transition-colors"
          style={{ letterSpacing: '0.35px' }}
        >
          Sign out
        </button>
      </header>

      {/* Main content */}
      <main
        className="flex-1 flex items-center justify-center px-4"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255,237,213,0.3) 0%, transparent 70%), #ffffff',
        }}
      >
        <div className="w-full max-w-sm">
          <div
            className="bg-white/90 backdrop-blur-md rounded-[32px] p-8"
            style={{ boxShadow: CARD_SHADOW }}
          >
            <div className="flex flex-col items-center text-center gap-4">
              {/* Avatar placeholder */}
              <div className="w-16 h-16 rounded-full bg-[#E0E7FF] flex items-center justify-center">
                <span className="text-2xl font-semibold text-[#111827]">
                  {username.charAt(0).toUpperCase()}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[#111827] tracking-tight">
                  Welcome back!
                </h2>
                <p className="mt-1 text-sm font-light text-[#6B7280]">
                  Signed in as
                </p>
                <p className="mt-1 text-base font-medium text-[#111827]">
                  {username}
                </p>
              </div>

              <div className="w-full pt-4 border-t border-[#E5E7EB]">
                <p className="text-xs font-light text-[#6B7280]">
                  Your session is active. Use the sign out button in the header
                  when you are done.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
