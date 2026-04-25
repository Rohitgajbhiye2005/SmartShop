import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import { ShoppingCart } from 'lucide-react'

const Product = () => {
  const { id } = useParams()
  const [product, setProduct] = useState<any>(null)
  const [isShopOwner, setIsShopOwner] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    const userStr = localStorage.getItem('smartshop_user')
    if (userStr) {
      try {
        const user = JSON.parse(userStr)
        if (user.role === 'shop_owner') {
          setIsShopOwner(true)
        }
      } catch (e) {}
    }

    if (!id) return
    api.get(`/products/${id}`).then(response => setProduct(response.data)).catch(console.error)
  }, [id])

  const addToCart = async () => {
    try {
      await api.post('/cart', { product_id: product.id, quantity: 1 })
      setToastMessage('Added to cart successfully!')
      setTimeout(() => setToastMessage(''), 3000)
    } catch (error) {
      setToastMessage('Please login to add items to cart')
      setTimeout(() => setToastMessage(''), 3000)
    }
  }

  if (!product) {
    return <div className="flex justify-center py-20 text-slate-500">Loading product...</div>
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr] pb-16 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 animate-bounce bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium">
          {toastMessage}
        </div>
      )}

      <div className="card p-8">
        <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100 mb-8">
          <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900">{product.name}</h1>
        <p className="mt-6 text-lg text-slate-600 leading-relaxed">{product.description}</p>
      </div>
      
      <div className="card p-8 flex flex-col h-fit sticky top-24 space-y-6">
        <div>
          <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Price</span>
          <div className="text-4xl font-extrabold text-slate-900 mt-1">${(product.price / 100).toFixed(2)}</div>
        </div>
        
        <div className="space-y-3 pt-6 border-t border-slate-200">
          <div className="flex justify-between">
            <span className="text-slate-500">Category</span>
            <span className="font-medium text-slate-900">{product.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Availability</span>
            <span className={`font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>
        </div>

        {!isShopOwner && (
          <button 
            onClick={addToCart}
            disabled={product.stock <= 0}
            className="w-full btn-primary py-3.5 text-lg mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="h-5 w-5" />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}

export default Product
