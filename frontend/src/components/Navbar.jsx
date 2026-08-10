import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { items } = useCart()
  const navigate = useNavigate()
  const cartCount = items.reduce((n, i) => n + i.quantity, 0)

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 32px', borderBottom: '1px solid var(--border)',
      background: 'var(--panel)',
    }}>
      <Link to="/" className="font-syne" style={{ fontSize: 20, fontWeight: 700 }}>
        Shop<span style={{ color: 'var(--accent-lt)' }}>Ease</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <Link to="/cart" style={{ color: 'var(--text)', fontSize: 14 }}>
          Cart {cartCount > 0 && `(${cartCount})`}
        </Link>

        {user ? (
          <>
            <Link to="/orders" style={{ color: 'var(--text)', fontSize: 14 }}>Orders</Link>
            <span style={{ color: 'var(--muted)', fontSize: 13 }}>Hi, {user.name}</span>
            <button className="btn-outline" onClick={() => { logout(); navigate('/') }}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn-primary" style={{ display: 'inline-block' }}>Sign In</Link>
        )}
      </div>
    </nav>
  )
}
