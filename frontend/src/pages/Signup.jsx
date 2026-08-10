import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { signup } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) { setError('Please fill in all fields.'); return }
    try {
      await signup(name, email, password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.detail || 'Signup failed.')
    }
  }

  return (
    <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <form onSubmit={handleSubmit} className="panel" style={{ padding: '48px 44px 40px', width: '100%', maxWidth: 420 }}>
        <h1 className="font-syne" style={{ fontSize: 26, marginBottom: 6 }}>Create account</h1>
        <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 32 }}>Join ShopEase in seconds.</p>

        {error && (
          <div style={{
            background: 'rgba(255,94,114,0.1)', border: '1px solid rgba(255,94,114,0.3)',
            color: 'var(--danger)', fontSize: 13, borderRadius: 8, padding: '10px 14px', marginBottom: 18,
          }}>{error}</div>
        )}

        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 7, textTransform: 'uppercase' }}>Name</label>
          <input className="input-field" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 7, textTransform: 'uppercase' }}>Email</label>
          <input type="email" className="input-field" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 7, textTransform: 'uppercase' }}>Password</label>
          <input type="password" className="input-field" value={password} onChange={e => setPassword(e.target.value)} />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Create Account</button>

        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'var(--muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent-lt)', fontWeight: 500 }}>Sign in</Link>
        </div>
      </form>
    </div>
  )
}
