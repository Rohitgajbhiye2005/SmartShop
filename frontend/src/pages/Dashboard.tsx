import { useState, useEffect } from 'react'
import api from '../services/api'
import { PackagePlus, LayoutList } from 'lucide-react'

const Dashboard = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    image_url: '',
    qr_code_url: ''
  })
  const [message, setMessage] = useState('')
  const [products, setProducts] = useState<any[]>([])

  const fetchProducts = async () => {
    try {
      const response = await api.get('/owner/products')
      setProducts(response.data)
    } catch (err) {
      console.error('Failed to fetch products', err)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const payload = {
        ...formData,
        price: parseInt(formData.price) * 100, // convert dollars to cents
        stock: parseInt(formData.stock)
      }
      await api.post('/products', payload)
      setMessage('Product successfully added to the store!')
      setFormData({ name: '', description: '', price: '', category: '', stock: '', image_url: '', qr_code_url: '' })
      fetchProducts() // Refresh the list
    } catch (err: any) {
      setMessage(err.response?.data?.error || 'Failed to add product.')
    }
  }

  return (
    <div className="mx-auto max-w-5xl mt-8 space-y-8">
      {/* Add Product Form */}
      <div className="card p-8">
        <div className="mb-8 flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <PackagePlus className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Shop Owner Dashboard</h1>
            <p className="text-sm text-slate-600">Add a new product to your store inventory.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition h-24 resize-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Price (USD)</label>
              <input
                type="number"
                step="0.01"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Stock Quantity</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Image URL</label>
              <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">UPI QR Code Image URL</label>
              <input
                type="url"
                name="qr_code_url"
                value={formData.qr_code_url}
                onChange={handleChange}
                placeholder="https://example.com/my-qr-code.png"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                required
              />
            </div>
          </div>

          {message && (
            <div className={`mt-4 rounded-lg p-4 text-sm ${message.includes('successfully') ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
              {message}
            </div>
          )}

          <button type="submit" className="w-full btn-primary py-3 mt-6">
            Add Product
          </button>
        </form>
      </div>

      {/* Product List */}
      <div className="card p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
            <LayoutList className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">My Inventory</h2>
            <p className="text-sm text-slate-600">Products you have listed on the store.</p>
          </div>
        </div>
        
        {products.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            You haven't added any products yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-700">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3 text-center">Payment QR</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900 flex items-center gap-3">
                      <img src={product.image_url} alt={product.name} className="h-10 w-10 rounded object-cover" />
                      {product.name}
                    </td>
                    <td className="px-4 py-3">{product.category}</td>
                    <td className="px-4 py-3">${(product.price / 100).toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {product.stock} in stock
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {product.qr_code_url ? (
                        <span className="text-emerald-600 font-bold">✓</span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
