import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="panel" style={{
      display: 'block', overflow: 'hidden', transition: 'transform 0.15s',
    }}>
      <img src={product.image_url} alt={product.name}
        style={{ width: '100%', height: 180, objectFit: 'cover' }} />
      <div style={{ padding: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{product.name}</div>
        <div style={{ color: 'var(--accent-lt)', fontWeight: 700, marginTop: 6 }}>
          ₹{product.price}
        </div>
      </div>
    </Link>
  )
}
