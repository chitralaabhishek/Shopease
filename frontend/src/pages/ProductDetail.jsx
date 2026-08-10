import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data))
  }, [id])

  if (!product) return <p style={{ padding: 32, color: 'var(--muted)' }}>Loading…</p>

  return (
    <div style={{ padding: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, maxWidth: 900, margin: '0 auto' }}>
      <img src={product.image_url} alt={product.name} style={{ width: '100%', borderRadius: 16 }} />
      <div>
        <h1 className="font-syne" style={{ fontSize: 26 }}>{product.name}</h1>
        <p style={{ color: 'var(--accent-lt)', fontSize: 22, fontWeight: 700, margin: '12px 0' }}>₹{product.price}</p>
        <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>{product.description}</p>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 20 }}>
          <input type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value))}
            className="input-field" style={{ width: 70 }} />
          <button className="btn-primary" onClick={() => { addToCart(product, qty); setAdded(true) }}>
            Add to Cart
          </button>
        </div>

        {added && <p style={{ color: 'var(--success)', fontSize: 13 }}>Added to cart ✓</p>}
      </div>
    </div>
  )
}
