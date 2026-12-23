import { Check, Edit3, Plus, Save, Trash2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatPrice, ProductImage } from '../components/ProductCard.jsx'
import { ErrorState, Loading } from '../components/StatusMessage.jsx'
import { productsApi } from '../services/api.js'

const blank = { name: '', description: '', price: '', category: '', imageUrl: '', stockQuantity: 0 }

export default function AdminPage() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const load = async () => {
    setLoading(true)
    setError('')
    try { setProducts(await productsApi.getAll()) }
    catch (e) { setError(e.response?.data?.message || 'Could not load local products.') }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])
  const reset = () => { setForm(blank); setEditing(null) }
  const edit = (product) => {
    setEditing(product.id)
    setForm({ name: product.name, description: product.description || '', price: product.price, category: product.category || '', imageUrl: product.imageUrl || '', stockQuantity: product.stockQuantity ?? 0 })
    setNotice('')
    document.querySelector('.admin-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const save = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    setSaving(true)
    try {
      const payload = { ...form, price: Number(form.price), stockQuantity: Number(form.stockQuantity) }
      if (editing) await productsApi.update(editing, payload)
      else await productsApi.create(payload)
      setNotice(editing ? 'Product updated successfully.' : 'Product added to your store.')
      reset()
      await load()
    } catch (e) {
      setError(e.response?.data?.message || Object.values(e.response?.data?.validationErrors || {})[0] || 'The product could not be saved.')
    } finally { setSaving(false) }
  }
  const remove = async (product) => {
    if (!window.confirm(`Delete “${product.name}” from your products? This cannot be undone.`)) return
    setError('')
    setNotice('')
    try {
      await productsApi.remove(product.id)
      setNotice(`${product.name} was deleted.`)
      await load()
    } catch (e) { setError(e.response?.data?.message || 'The product could not be deleted.') }
  }
  return <section className="admin-page">
    <div className="admin-heading"><div><span className="eyebrow">YOUR STORE, YOUR WAY</span><h1>Product management</h1><p>Add, update and organise products in your Campus Essentials collection.</p></div><span className="admin-local-tag"><Check size={15} /> LOCAL PRODUCTS ONLY</span></div>
    {notice && <div className="notice success-notice" role="status"><Check size={17} /> {notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={16} /></button></div>}
    {error && <div className="notice error-notice" role="alert">{error}<button onClick={() => setError('')} aria-label="Dismiss notification"><X size={16} /></button></div>}
    <div className="admin-layout">
      <form className="admin-form" onSubmit={save}>
        <div className="form-heading"><div><span className="eyebrow">{editing ? 'MAKE IT JUST RIGHT' : 'GROW YOUR COLLECTION'}</span><h2>{editing ? 'Edit product' : 'Add a product'}</h2></div>{editing && <button className="icon-button" type="button" onClick={reset} aria-label="Cancel edit"><X size={19} /></button>}</div>
        <label>Product name <input required maxLength="140" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Everyday notebook" /></label>
        <label>Description <textarea maxLength="2000" rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What makes this a good study-day essential?" /></label>
        <div className="form-row"><label>Price (PLN) <input required type="number" min="0.01" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="19.90" /></label><label>Stock quantity <input required type="number" min="0" step="1" value={form.stockQuantity} onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })} /></label></div>
        <label>Category <input maxLength="80" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Notebooks" /></label>
        <label>Image URL <input type="url" maxLength="1000" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." /></label>
        <button className="button button-primary form-submit" disabled={saving}>{saving ? 'Saving...' : editing ? <><Save size={16} /> Save changes</> : <><Plus size={17} /> Add product</>}</button>
      </form>
      <div className="admin-list-wrap">
        <div className="admin-list-heading"><div><span className="eyebrow">YOUR CATALOGUE</span><h2>Local products <span>{products.length}</span></h2></div></div>
        {loading ? <Loading label="Loading your products..." /> : error && !products.length ? <ErrorState message={error} onRetry={load} /> : <div className="admin-list">{products.map((product) => <article className="admin-product" key={product.id}><ProductImage src={product.imageUrl} alt="" /><div className="admin-product-copy"><strong>{product.name}</strong><small>{product.category || 'Uncategorised'} · {product.stockQuantity} in stock</small><b>{formatPrice(product.price)}</b></div><div className="admin-actions"><button className="icon-button" aria-label={`Edit ${product.name}`} onClick={() => edit(product)}><Edit3 size={17} /></button><button className="icon-button delete-button" aria-label={`Delete ${product.name}`} onClick={() => remove(product)}><Trash2 size={17} /></button></div></article>)}</div>}
      </div>
    </div>
  </section>
}
