import { Instagram, Mail } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'
import Header from './Header.jsx'

export default function StoreLayout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <footer className="site-footer">
        <div className="footer-inner">
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark"><span className="brand-initial">c.</span></span>
            <span>campus<span className="brand-light">essentials</span></span>
          </Link>
          <p>Thoughtful tools for the next big idea.</p>
          <div className="footer-links"><a href="mailto:hello@campusessentials.example"><Mail size={16} /> Get in touch</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={16} /> Instagram</a></div>
          <small>© {new Date().getFullYear()} Campus Essentials. Made for campus life.</small>
        </div>
      </footer>
    </>
  )
}
