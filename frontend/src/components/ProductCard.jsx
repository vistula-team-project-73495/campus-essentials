import { ArrowUpRight, PackageCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const FALLBACK = '/fallback.svg'

export function ProductImage({ src, alt, className = '' }) {
  return <img className={className} src={src || FALLBACK} alt={alt} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK }} />
}

export function formatPrice(value) {
  return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(Number(value || 0))
}

export default function ProductCard({ product, source = 'LOCAL' }) {
  const isPartner = source === 'PARTNER'
  const productId = String(product.id).replace(/^(LOCAL|PARTNER)-/, '')
  const details = `/products/${isPartner ? 'partner' : 'local'}/${productId}`
  return (
    <article className="product-card">
      <Link className="product-image-wrap" to={details} aria-label={`View ${product.name}`}>
        <ProductImage src={product.imageUrl} alt={product.name} className="product-image" />
        <span className={`source-badge ${isPartner ? 'partner-badge' : ''}`}>{isPartner ? 'Partner product' : 'Our product'}</span>
        <span className="card-arrow"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="product-info">
        <p className="product-category">{product.category || 'Study essentials'}</p>
        <Link className="product-name" to={details}>{product.name}</Link>
        <div className="product-card-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <span className="stock-note"><PackageCheck size={14} /> {product.stockQuantity > 0 ? 'In stock' : 'Check availability'}</span>
        </div>
      </div>
    </article>
  )
}
