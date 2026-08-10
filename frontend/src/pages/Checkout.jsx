import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../api/axios.js'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  async function handlePay() {
    setError('')
    if (!address.trim()) { setError('Please enter a delivery address.'); return }
    setProcessing(true)

    try {
      // 1. Ask backend to create a Razorpay order
      const orderPayload = {
        items: items.map(i => ({
          product_id: i.id, name: i.name, price: i.price, quantity: i.quantity,
        })),
        amount: total,
      }
      const { data } = await api.post('/payment/create-order', orderPayload)

      // 2. Open Razorpay checkout modal
      const options = {
        key: data.key_id,
        amount: data.amount,
        currency: data.currency,
        name: 'ShopEase',
        description: 'Order payment',
        order_id: data.razorpay_order_id,
        handler: async function (response) {
          try {
            await api.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              order_id: data.order_id,
            })
            clearCart()
            navigate('/orders')
          } catch {
            setError('Payment verification failed. Contact support if money was deducted.')
          }
        },
        prefill: { name: user?.name, email: user?.email },
        theme: { color: '#6c63ff' },
        modal: { ondismiss: () => setProcessing(false) },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not start payment.')
      setProcessing(false)
    }
  }

  if (items.length === 0) {
    return <p style={{ padding: 32, color: 'var(--muted)' }}>Your cart is empty.</p>
  }

  return (
    <div style={{ padding: 32, maxWidth: 500, margin: '0 auto' }}>
      <h1 className="font-syne" style={{ fontSize: 26, marginBottom: 24 }}>Checkout</h1>

      <div className="panel" style={{ padding: 20, marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase' }}>
          Delivery Address
        </label>
        <textarea rows={3} className="input-field" value={address}
          onChange={e => setAddress(e.target.value)}
          placeholder="House no, street, city, pincode" />
      </div>

      <div className="panel" style={{ padding: 20, marginBottom: 20 }}>
        {items.map(i => (
          <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
            <span>{i.name} × {i.quantity}</span>
            <span>₹{(i.price * i.quantity).toFixed(2)}</span>
          </div>
        ))}
        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
      </div>

      {error && (
        <div style={{
          background: 'rgba(255,94,114,0.1)', border: '1px solid rgba(255,94,114,0.3)',
          color: 'var(--danger)', fontSize: 13, borderRadius: 8, padding: '10px 14px', marginBottom: 18,
        }}>{error}</div>
      )}

      <button className="btn-primary" style={{ width: '100%' }} disabled={processing} onClick={handlePay}>
        {processing ? 'Processing…' : `Pay ₹${total.toFixed(2)}`}
      </button>
    </div>
  )
}
