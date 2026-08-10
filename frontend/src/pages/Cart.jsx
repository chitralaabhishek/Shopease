import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import CartItem from '../components/CartItem.jsx'

export default function Cart() {
  const { items, total } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  function goToCheckout() {
    if (!user) { navigate('/login'); return }
    navigate('/checkout')
  }

  return (
    <div style={{ padding: 32, maxWidth: 700, margin: '0 auto' }}>
      <h1 className="font-syne" style={{ fontSize: 26, marginBottom: 24 }}>Your Cart</h1>

      {items.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>Your cart is empty. <Link to="/" style={{ color: 'var(--accent-lt)' }}>Browse products</Link></p>
      ) : (
        <>
          {items.map(item => <CartItem key={item.id} item={item} />)}

          <div className="panel" style={{ padding: 20, marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>Total: ₹{total.toFixed(2)}</span>
            <button className="btn-primary" onClick={goToCheckout}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  )
}
