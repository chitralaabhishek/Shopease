import { useCart } from '../context/CartContext.jsx'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="panel" style={{
      display: 'flex', alignItems: 'center', gap: 16, padding: 14, marginBottom: 12,
    }}>
      <img src={item.image_url} alt={item.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{item.name}</div>
        <div style={{ color: 'var(--muted)', fontSize: 13 }}>₹{item.price} each</div>
      </div>
      <input
        type="number" min="1" value={item.quantity}
        onChange={e => updateQuantity(item.id, Number(e.target.value))}
        className="input-field" style={{ width: 60, padding: 8 }}
      />
      <div style={{ width: 80, textAlign: 'right', fontWeight: 600 }}>
        ₹{(item.price * item.quantity).toFixed(2)}
      </div>
      <button className="btn-outline" onClick={() => removeFromCart(item.id)}>Remove</button>
    </div>
  )
}
