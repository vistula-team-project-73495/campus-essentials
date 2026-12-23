import { Search, SlidersHorizontal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { ErrorState, Loading, PartnerStatus } from '../components/StatusMessage.jsx'
import { productsApi } from '../services/api.js'

const config = {
  local: { title: 'Our products', eyebrow: 'THOUGHTFULLY SELECTED', description: 'Everyday essentials, chosen to make studying feel a little more considered.', label: 'OUR PRODUCT' },
  partner: { title: 'Partner products', eyebrow: 'FROM OUR PARTNER', description: 'Discover useful finds from our external supplier, served directly from their catalogue.', label: 'EXTERNAL SUPPLIER' },
  all: { title: 'The whole collection', eyebrow: 'ONE GOOD PLACE', description: 'Our own everyday favourites, alongside useful discoveries from our partner.', label: 'ALL PRODUCTS' },
}

export default function CatalogPage({ mode = 'all' }) {
  const [data, setData] = useState([])
  const [available, setAvailable] = useState(null)
  const [partnerMessage, setPartnerMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('featured')
  const location = useLocation()
  const page = config[mode]

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      if (mode === 'local') {
        setData((await productsApi.getAll()).map((product) => ({ ...product, source: 'LOCAL' })))
        setAvailable(null)
      } else if (mode === 'partner') {
        const response = await productsApi.getPartnerProducts()
        setData((response.products || []).map((product) => ({ ...product, source: 'PARTNER' })))
        setAvailable(response.status?.available ?? false)
        setPartnerMessage(response.status?.message || '')
      } else {
        const response = await productsApi.getCatalog()
        setData(response.products || [])
        setAvailable(response.partnerAvailable)
        setPartnerMessage(response.partnerMessage || '')
      }
    } catch (e) {
      setError(e.response?.data?.message || 'The catalogue could not be loaded. Check that the backend is running.')
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { load() }, [mode])
  useEffect(() => {
    const initialCategory = new URLSearchParams(location.search).get('category') || ''
    setCategory(initialCategory)
  }, [location.search])

  const categories = useMemo(() => [...new Set(data.map((p) => p.category).filter(Boolean))].sort(), [data])
  const visible = useMemo(() => {
    const filtered = data.filter((p) => {
      const matchText = `${p.name} ${p.description || ''} ${p.category || ''}`.toLowerCase().includes(search.toLowerCase())
      return matchText && (!category || p.category?.toLowerCase() === category.toLowerCase())
    })
    return filtered.sort((a, b) => {
      if (sort === 'price-low') return Number(a.price) - Number(b.price)
      if (sort === 'price-high') return Number(b.price) - Number(a.price)
      if (sort === 'name') return a.name.localeCompare(b.name)
      return 0
    })
  }, [data, search, category, sort])

  return <section className="catalog-page">
    <div className="page-banner"><div><span className="eyebrow">{page.eyebrow}</span><h1>{page.title}</h1><p>{page.description}</p><span className={`catalog-label ${mode === 'partner' ? 'external-label' : ''}`}>{page.label}</span></div><div className="banner-art"><span>✳</span><span>GOOD<br />THINGS<br />AHEAD</span><i>✳</i></div></div>
    {mode !== 'local' && available !== null && <div className="catalog-status"><PartnerStatus available={available} message={partnerMessage} /></div>}
    <div className="catalog-toolbar">
      <label className="search-box"><Search size={18} /><input aria-label="Search products" placeholder="Search for something good..." value={search} onChange={(e) => setSearch(e.target.value)} />{search && <button aria-label="Clear search" onClick={() => setSearch('')}>×</button>}</label>
      <div className="filters"><label><span>Category</span><select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All categories</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}</select></label><label><span><SlidersHorizontal size={14} /> Sort by</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A to Z</option></select></label></div>
    </div>
    <div className="results-count">{loading ? 'Gathering the collection...' : `${visible.length} ${visible.length === 1 ? 'find' : 'finds'} to explore`}</div>
    {loading ? <Loading /> : error ? <ErrorState message={error} onRetry={load} /> : visible.length ? <div className="product-grid">{visible.map((product) => <ProductCard key={`${product.source}-${product.id}`} product={product} source={product.source} />)}</div> : <div className="empty-state"><span>✳</span><h3>No matches this time</h3><p>Try another search or clear your filters to see the collection.</p><button className="button button-outline" onClick={() => { setSearch(''); setCategory('') }}>Clear filters</button></div>}
  </section>
}
