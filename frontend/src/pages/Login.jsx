import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Please fill in both fields.'); return }

    try {
      await login(email, password)
      setSuccess(true)
      setTimeout(() => navigate('/'), 1200)
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid email or password.')
    }
  }

  return (
    <div style={{
      minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div className="panel" style={{
        position: 'relative', padding: '48px 44px 40px', width: '100%', maxWidth: 420,
        boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
          <div style={{
            width: 36, height: 36, background: 'var(--accent)', borderRadius: 10,
            display: 'grid', placeItems: 'center',
          }}>
            <svg viewBox="0 0 20 20" width={18} height={18} fill="#fff">
              <path d="M3 2h14l-1.5 9H4.5L3 2zM7 17a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"/>
            </svg>
          </div>
          <span className="font-syne" style={{ fontSize: 20, fontWeight: 700 }}>ShopEase</span>
        </div>

        {success ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '24px 0', textAlign: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%', background: 'rgba(74,222,128,0.12)',
              border: '2px solid var(--success)', display: 'grid', placeItems: 'center',
            }}>
              <svg viewBox="0 0 24 24" width={28} height={28} stroke="var(--success)" fill="none" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div className="font-syne" style={{ fontSize: 20 }}>Welcome back!</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>Redirecting…</div>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            <h1 className="font-syne" style={{ fontSize: 26, marginBottom: 6 }}>Sign in</h1>
            <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 32 }}>
              Access your orders, wishlist & more.
            </p>

            {error && (
              <div style={{
                background: 'rgba(255,94,114,0.1)', border: '1px solid rgba(255,94,114,0.3)',
                color: 'var(--danger)', fontSize: 13, borderRadius: 8, padding: '10px 14px', marginBottom: 18,
              }}>{error}</div>
            )}

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email</label>
              <input type="email" className="input-field" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPwd ? 'text' : 'password'} className="input-field" placeholder="••••••••"
                  value={password} onChange={e => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShowPwd(!showPwd)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)',
                }}>{showPwd ? 'Hide' : 'Show'}</button>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 8 }}>
              Sign In
            </button>

            <div style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'var(--muted)' }}>
              Don't have an account? <Link to="/signup" style={{ color: 'var(--accent-lt)', fontWeight: 500 }}>Create one</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
