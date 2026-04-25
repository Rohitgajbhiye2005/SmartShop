import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

interface CartItem {
  id: number
  product_id: number
  quantity: number
}

interface Product {
  id: number
  name: string
  price: number
  image_url: string
  category: string
}

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [products, setProducts] = useState<Record<number, Product>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    try {
      const cartResponse = await api.get('/cart')
      const items = cartResponse.data
      setCartItems(items)

      // Load product details for each cart item
      const productIds = [...new Set(items.map((item: CartItem) => item.product_id))]
      const productPromises = productIds.map(id => api.get(`/products/${id}`))
      const productResponses = await Promise.all(productPromises)
      const productMap: Record<number, Product> = {}
      productResponses.forEach(response => {
        productMap[response.data.id] = response.data
      })
      setProducts(productMap)
    } catch (error) {
      console.error('Failed to load cart:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateQuantity = async (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      await removeItem(itemId)
      return
    }
    try {
      await api.put(`/cart/${itemId}`, { quantity: newQuantity })
      setCartItems(items =>
        items.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      )
    } catch (error) {
      console.error('Failed to update quantity:', error)
    }
  }

  const removeItem = async (itemId: number) => {
    try {
      await api.delete(`/cart/${itemId}`)
      setCartItems(items => items.filter(item => item.id !== itemId))
    } catch (error) {
      console.error('Failed to remove item:', error)
    }
  }

  const total = cartItems.reduce((sum, item) => {
    const product = products[item.product_id]
    return sum + (product ? (product.price / 100) * item.quantity : 0)
  }, 0)

  if (loading) {
    return <div className="text-center py-20 text-slate-500">Loading your cart...</div>
  }

  return (
    <div className="mx-auto max-w-4xl pt-8 pb-16">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Your Cart</h1>
          <p className="text-slate-500">Review your items before checkout.</p>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-50 text-slate-400 mb-6">
            <ShoppingBag className="h-12 w-12" />
          </div>
          <p className="text-xl font-medium text-slate-900 mb-2">Your cart is empty</p>
          <p className="text-slate-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="btn-primary inline-flex">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => {
              const product = products[item.product_id]
              if (!product) return null

              return (
                <div key={item.id} className="card p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
                    <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h2 className="text-lg font-bold text-slate-900 truncate">{product.name}</h2>
                    <p className="text-sm text-slate-500 mb-2">{product.category}</p>
                    <div className="text-lg font-bold text-slate-900">
                      ${(product.price / 100).toFixed(2)}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-slate-100 pt-4 sm:pt-0">
                    <div className="flex items-center rounded-lg border border-slate-200 bg-white shadow-sm">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-10 w-10 items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-medium text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-10 w-10 items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50 transition"
                      title="Remove item"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Order Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="font-medium text-slate-900">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-medium text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tax</span>
                  <span className="font-medium text-slate-900">Calculated at checkout</span>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-4 mb-8 flex items-end justify-between">
                <span className="text-slate-900 font-bold">Total</span>
                <span className="text-3xl font-extrabold text-slate-900">${total.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                className="w-full btn-primary flex justify-center py-3.5 text-lg"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
