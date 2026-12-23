import { ArrowLeft, Check, PackageCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductImage, formatPrice } from '../components/ProductCard.jsx'
import { ErrorState, Loading, PartnerStatus } from '../components/StatusMessage.jsx'
import { productsApi } from '../services/api.js'

export default function ProductDetailsPage() {
  const { source, id } = useParams()
  const [product, setProduct] = useState(null)
  const [available, setAvailable] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    setLoading(true)
    const request = source === 'partner'
      ? productsApi.getPartnerProducts().then((result) => {
        if (active) setAvailable(result.status?.available ?? false)
        return (result.products || []).find((item) => String(item.id) === id)
      })
      : productsApi.getById(id)
    request.then((result) => {
      if (active && result) setProduct({ ...result, source: source === 'partner' ? 'PARTNER' : 'LOCAL' })
      if (active && !result) setError('This product is no longer available in the catalogue.')
    }).catch((e) => { if (active) setError(e.response?.data?.message || 'This product could not be loaded.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [source, id])
  if (loading) return <section className="details-page"><Loading /></section>
  if (error) return <section className="details-page"><ErrorState message={error} /><Link className="text-link" to="/catalog"><ArrowLeft size={16} /> Back to the collection</Link></section>
  const isPartner = product.source === 'PARTNER'
  return <section className="details-page">
    <Link className="back-link" to={isPartner ? '/partner-products' : '/products'}><ArrowLeft size={16} /> Back to {isPartner ? 'partner products' : 'our products'}</Link>
    {isPartner && <div className="details-status"><PartnerStatus available={available} message={available ? 'Showing the latest partner listing.' : 'Partner connection was interrupted.'} /></div>}
    <div className="details-layout">
      <div className="details-image"><ProductImage src={product.imageUrl} alt={product.name} /></div>
      <div className="details-copy"><span className={`source-badge detail-source ${isPartner ? 'partner-badge' : ''}`}>{isPartner ? 'PARTNER PRODUCT' : 'OUR PRODUCT'}</span><p className="product-category">{product.category || 'Study essentials'}</p><h1>{product.name}</h1><div className="details-price">{formatPrice(product.price)}</div><p className="details-description">{product.description || 'A thoughtfully selected essential for your campus routine.'}</p><div className="availability"><PackageCheck size={19} /><span>{product.stockQuantity > 0 ? `${product.stockQuantity} available` : 'Availability may vary'}</span></div><div className="detail-promise"><Check size={16} /> {isPartner ? 'Supplied by our external partner' : 'Part of the Campus Essentials collection'}</div><Link className="button button-primary" to="/catalog">Explore more essentials <ArrowLeft className="arrow-forward" size={16} /></Link></div>
    </div>
  </section>
}
