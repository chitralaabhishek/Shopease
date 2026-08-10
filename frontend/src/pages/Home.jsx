import { useEffect, useState } from 'react'
import api from '../api/axios.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/products/')
      .then(res => setProducts(res.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ padding: '32px' }}>
      <h1 className="font-syne" style={{ fontSize: 28, marginBottom: 24 }}>Shop the collection</h1>

      {loading ? (
        <p style={{ color: 'var(--muted)' }}>Loading products…</p>
      ) : products.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>
          No products yet — add some via <code>POST /products/</code> on the backend.
        </p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
