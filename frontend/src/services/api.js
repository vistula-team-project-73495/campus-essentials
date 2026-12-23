import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
})

export const productsApi = {
  getAll: async () => (await api.get('/products')).data,
  getById: async (id) => (await api.get(`/products/${id}`)).data,
  search: async (name) => (await api.get('/products/search', { params: { name } })).data,
  getByCategory: async (category) => (await api.get(`/products/category/${encodeURIComponent(category)}`)).data,
  create: async (product) => (await api.post('/products', product)).data,
  update: async (id, product) => (await api.put(`/products/${id}`, product)).data,
  remove: async (id) => api.delete(`/products/${id}`),
  getPartnerProducts: async () => (await api.get('/partner/products')).data,
  getPartnerStatus: async () => (await api.get('/partner/status')).data,
  getCatalog: async () => (await api.get('/catalog')).data,
}

export default api
