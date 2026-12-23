import { Navigate, Route, Routes } from 'react-router-dom'
import StoreLayout from './components/StoreLayout.jsx'
import AdminPage from './pages/AdminPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProductDetailsPage from './pages/ProductDetailsPage.jsx'

export default function App() {
  return <Routes>
    <Route element={<StoreLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/products" element={<CatalogPage mode="local" />} />
      <Route path="/partner-products" element={<CatalogPage mode="partner" />} />
      <Route path="/catalog" element={<CatalogPage mode="all" />} />
      <Route path="/products/:source/:id" element={<ProductDetailsPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
}
