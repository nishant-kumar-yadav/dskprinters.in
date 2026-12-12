const API_BASE = import.meta.env.VITE_API_URL || '/api'

const TOKEN_KEY = 'dsk_token'

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.auth ? { Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}` } : {}),
      ...options.headers,
    },
    ...options,
  })
  if (!res.ok) {
    let msg = `Request failed (${res.status})`
    try {
      const data = await res.json()
      msg = data.error || msg
    } catch {}
    const err = new Error(msg)
    err.status = res.status
    throw err
  }
  return res.json()
}

// ---------- PUBLIC ----------

export const fetchProducts = () => request('/products')
export const fetchProduct = (slug) => request(`/products/${slug}`)
export const fetchCategories = () => request('/products/meta/categories')

// Live Google rating + up to 5 reviews. One request per page load; null if unavailable.
let googleReviews
export const fetchGoogleReviews = () =>
  (googleReviews ||= fetch(`${API_BASE}/reviews`)
    .then((r) => (r.status === 200 ? r.json() : null))
    .catch(() => null))
export const submitLead = (data) =>
  request('/leads', { method: 'POST', body: JSON.stringify(data) })

// ---------- ADMIN ----------

export const adminLogin = async (username, password) => {
  const data = await request('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
  localStorage.setItem(TOKEN_KEY, data.token)
  return data
}

export const adminLogout = () => localStorage.removeItem(TOKEN_KEY)
export const isAdminLoggedIn = () => !!localStorage.getItem(TOKEN_KEY)

export const fetchStats = () => request('/admin/stats', { auth: true })

export const fetchLeads = (status = 'all', page = 1) =>
  request(`/admin/leads?status=${status}&page=${page}`, { auth: true })

export const exportLeadsCSV = async (status = 'all') => {
  const res = await fetch(`${API_BASE}/admin/leads/export?status=${status}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}` },
  })
  if (!res.ok) throw new Error('Export failed')
  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `dsk-leads-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export const updateLead = (id, data) =>
  request(`/admin/leads/${id}`, { method: 'PATCH', body: JSON.stringify(data), auth: true })

export const deleteLead = (id) => request(`/admin/leads/${id}`, { method: 'DELETE', auth: true })

export const createProduct = (data) =>
  request('/admin/products', { method: 'POST', body: JSON.stringify(data), auth: true })

export const updateProduct = (id, data) =>
  request(`/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(data), auth: true })

export const deleteProduct = (id) =>
  request(`/admin/products/${id}`, { method: 'DELETE', auth: true })

export const createCategory = (data) =>
  request('/admin/categories', { method: 'POST', body: JSON.stringify(data), auth: true })

export const updateCategory = (id, data) =>
  request(`/admin/categories/${id}`, { method: 'PUT', body: JSON.stringify(data), auth: true })

export const deleteCategory = (id) =>
  request(`/admin/categories/${id}`, { method: 'DELETE', auth: true })

export const uploadImage = async (file) => {
  const form = new FormData()
  form.append('image', file)
  const res = await fetch(`${API_BASE}/admin/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}` },
    body: form,
  })
  if (!res.ok) {
    let msg = 'Upload failed'
    try {
      msg = (await res.json()).error || msg
    } catch {}
    throw new Error(msg)
  }
  return res.json()
}

// ---------- GALLERY ----------

export const fetchGallery = () => request('/gallery')

export const fetchAdminGallery = () => request('/admin/gallery', { auth: true })

export const createGalleryItem = (data) =>
  request('/admin/gallery', { method: 'POST', body: JSON.stringify(data), auth: true })

export const updateGalleryItem = (id, data) =>
  request(`/admin/gallery/${id}`, { method: 'PUT', body: JSON.stringify(data), auth: true })

export const deleteGalleryItem = (id) =>
  request(`/admin/gallery/${id}`, { method: 'DELETE', auth: true })

export const uploadMedia = async (file) => {
  const form = new FormData()
  form.append('media', file)
  const res = await fetch(`${API_BASE}/admin/upload-media`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}` },
    body: form,
  })
  if (!res.ok) {
    let msg = 'Upload failed'
    try {
      msg = (await res.json()).error || msg
    } catch {}
    throw new Error(msg)
  }
  return res.json()
}

// ---------- INSTAGRAM ----------

export const fetchInstagramStatus = () =>
  request('/admin/instagram/status', { auth: true })

export const fetchInstagramMedia = (cursor = null, limit = 25) => {
  const params = new URLSearchParams({ limit: String(limit) })
  if (cursor) params.set('cursor', cursor)
  return request(`/admin/instagram/media?${params}`, { auth: true })
}

export const importInstagramPost = (data) =>
  request('/admin/instagram/import', { method: 'POST', body: JSON.stringify(data), auth: true })

export const refreshInstagramToken = () =>
  request('/admin/instagram/refresh-token', { method: 'POST', auth: true })

// ---------- BLOG ----------

export const fetchBlogPosts = (page = 1, category = 'all') => {
  const params = new URLSearchParams({ page: String(page) })
  if (category && category !== 'all') params.set('category', category)
  return request(`/blog?${params}`)
}

export const fetchBlogPost = (slug) => request(`/blog/${slug}`)

export const fetchBlogCategories = () => request('/blog/categories')

export const fetchAdminBlogPosts = () => request('/admin/blog', { auth: true })

export const fetchAdminBlogPost = (id) => request(`/admin/blog/${id}`, { auth: true })

export const createBlogPost = (data) =>
  request('/admin/blog', { method: 'POST', body: JSON.stringify(data), auth: true })

export const updateBlogPost = (id, data) =>
  request(`/admin/blog/${id}`, { method: 'PUT', body: JSON.stringify(data), auth: true })

export const deleteBlogPost = (id) =>
  request(`/admin/blog/${id}`, { method: 'DELETE', auth: true })

// Every WhatsApp link on the site goes through this, so website chats say so
// (tells them apart from Meta/ads leads).
export const waLink = (msg = 'Hi DSK Printers, I want a quote.') =>
  `https://wa.me/917827619149?text=${encodeURIComponent(`${msg}\nI found you on your website.`)}`

// Company constants
export const COMPANY = {
  name: 'DSK Printers',
  tagline: "India's Trusted DTF & UV DTF Sticker Manufacturer",
  phone: '+917827619149',
  phoneRaw: '917827619149',
  whatsapp: waLink(),
  email: 'dskprintingpress@gmail.com',
  gst: '07DOZPK8646J1ZV',
  location: 'DSK Printers, 2nd floor, B 56, Block B, Naraina Industrial Area Phase 2, Naraina, New Delhi, Delhi, 110028',
  established: 2015,
  googleReviewsUrl: 'https://www.google.com/maps/place/DSK+Printers/@28.6463439,77.1463835,17z/data=!4m8!3m7!1s0x390d03a35181f92d:0x91803867f4772e65!8m2!3d28.6463439!4d77.1463835!9m1!1b1',
  turnover: '₹1.5 - 5 Crore',
  employees: '20-50',
  responseRate: '85%',
}
