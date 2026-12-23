import { BookOpen, Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['Our products', '/products'],
  ['Partner products', '/partner-products'],
  ['All products', '/catalog'],
  ['Manage store', '/admin'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark"><BookOpen size={21} strokeWidth={2.4} /></span>
          <span>campus<span className="brand-light">essentials</span></span>
        </Link>
        <button className="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link className="header-shop" to="/catalog" onClick={() => setOpen(false)}>
            <ShoppingBag size={16} /> Explore store
          </Link>
        </nav>
      </div>
    </header>
  )
}
