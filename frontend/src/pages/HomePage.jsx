import { ArrowRight, ArrowUpRight, Backpack, Calculator, PenTool, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { ErrorState, Loading, PartnerStatus } from '../components/StatusMessage.jsx'
import { productsApi } from '../services/api.js'

const categories = [
  { name: 'Notebooks', caption: 'Ideas start here', icon: PenTool, color: 'lavender' },
  { name: 'Bags', caption: 'Ready for campus', icon: Backpack, color: 'peach' },
  { name: 'Calculators', caption: 'Make every number count', icon: Calculator, color: 'mint' },
]

export default function HomePage() {
  const [catalog, setCatalog] = useState(null)
  const [error, setError] = useState('')
  const load = () => {
    setError('')
    productsApi.getCatalog().then(setCatalog).catch((e) => setError(e.response?.data?.message || 'The store API could not be reached.'))
  }
  useEffect(load, [])
  const featured = catalog?.products?.filter((product) => product.source === 'LOCAL').slice(0, 3) || []
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> YOUR CAMPUS, BETTER EQUIPPED</span>
            <h1>Make room for<br /><em>big ideas.</em></h1>
            <p>Thoughtful stationery and study essentials to make every lecture, late night and lightbulb moment count.</p>
            <div className="hero-actions"><Link className="button button-light" to="/catalog">Shop the collection <ArrowRight size={17} /></Link><Link className="text-link hero-link" to="/products">Discover our products <ArrowUpRight size={16} /></Link></div>
            <div className="hero-trust"><span>✳</span> Made for study days, and everything after.</div>
          </div>
          <div className="hero-art" aria-label="A curated collection of stationery">
            <div className="hero-image"><img src="https://images.unsplash.com/photo-1455390582262-044c4a277a5?auto=format&fit=crop&w=1150&q=88" alt="Notebook and pen on a study desk" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/fallback.svg' }} /></div>
            <div className="hero-note"><span className="note-star">✳</span><span>Small tools.<br />Big momentum.</span></div>
            <div className="hero-caption">THE SEMESTER EDIT <span>01 / 04</span></div>
          </div>
        </div>
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      </section>
      <section className="trust-strip"><span>CURATED FOR CAMPUS LIFE</span><b>DESIGNED TO DO MORE</b><span>ESSENTIALS, WITHOUT THE NOISE</span></section>
      <section className="section category-section">
        <div className="section-heading"><div><span className="eyebrow">FIND YOUR FLOW</span><h2>What are you working on?</h2></div><Link className="text-link" to="/catalog">All categories <ArrowRight size={16} /></Link></div>
        <div className="category-grid">{categories.map(({ name, caption, icon: Icon, color }) => <Link className={`category-card ${color}`} key={name} to={`/products?category=${encodeURIComponent(name)}`}><span className="category-icon"><Icon size={25} /></span><span><strong>{name}</strong><small>{caption}</small></span><ArrowUpRight className="category-arrow" size={18} /></Link>)}</div>
      </section>
      <section className="section featured-section">
        <div className="section-heading"><div><span className="eyebrow">A GOOD PLACE TO START</span><h2>Campus favourites</h2><p>Reliable little upgrades for your everyday study ritual.</p></div><Link className="text-link" to="/products">Shop our products <ArrowRight size={16} /></Link></div>
        {error ? <ErrorState message={error} onRetry={load} /> : !catalog ? <Loading label="Finding your campus favourites..." /> : <div className="product-grid">{featured.map((product) => <ProductCard key={`LOCAL-${product.id}`} product={{ ...product, id: String(product.id).replace('LOCAL-', '') }} />)}</div>}
      </section>
      <section className="partner-callout">
        <div><span className="eyebrow">BETTER TOGETHER</span><h2>More good finds.<br /><em>One easy place.</em></h2><p>Browse a hand-picked mix of our own essentials and items from our external supplier.</p><Link className="button button-light" to="/catalog">Explore the full edit <ArrowRight size={17} /></Link></div>
        <div className="partner-callout-art"><div className="circle-stamp">A LITTLE<br />MORE TO<br />LOVE <span>✳</span></div><div className="partner-mini-image"><img src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=85" alt="Open notebook with handwritten notes" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/fallback.svg' }} /></div><div className="mini-tag">STUDY EDIT · Nº 02</div></div>
        {catalog && <PartnerStatus available={catalog.partnerAvailable} message={catalog.partnerMessage} />}
      </section>
    </>
  )
}
