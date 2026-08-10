import { useEffect, useState } from 'react'
import api from '../api/axios.js'

export default function OrderHistory() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/orders/')
      .then(res => setOrders(res.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [])

  const statusColor = { paid: 'var(--success)', created: 'var(--muted)', failed: 'var(--danger)' }

  return (
    <div style={{ padding: 32, maxWidth: 700, margin: '0 auto' }}>
      <h1 className="font-syne" style={{ fontSize: 26, marginBottom: 24 }}>Order History</h1>

      {loading ? (
        <p style={{ color: 'var(--muted)' }}>Loading…</p>
      ) : orders.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No orders yet.</p>
      ) : (
        orders.map(o => (
          <div key={o._id} className="panel" style={{ padding: 18, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>Order #{o._id.slice(-8)}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: statusColor[o.status] || 'var(--text)' }}>
                {o.status.toUpperCase()}
              </span>
            </div>
            {o.items.map((it, idx) => (
              <div key={idx} style={{ fontSize: 14, display: 'flex', justifyContent: 'space-between' }}>
                <span>{it.name} × {it.quantity}</span>
                <span>₹{(it.price * it.quantity).toFixed(2)}</span>
              </div>
            ))}
            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '10px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
              <span>Total</span>
              <span>₹{o.total_amount.toFixed(2)}</span>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
