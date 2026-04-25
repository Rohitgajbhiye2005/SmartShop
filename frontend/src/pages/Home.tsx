import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { ShoppingCart, ArrowRight } from 'lucide-react'

interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  stock: number
  image_url: string
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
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

    api.get('/products')
      .then(response => {
        setProducts(response.data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Failed to load products:', error)
        setLoading(false)
      })
  }, [])

  const addToCart = async (productId: number) => {
    try {
      await api.post('/cart', { product_id: productId, quantity: 1 })
      setToastMessage('Added to cart successfully!')
      setTimeout(() => setToastMessage(''), 3000)
    } catch (error) {
      setToastMessage('Please login to add items to cart')
      setTimeout(() => setToastMessage(''), 3000)
    }
  }

  return (
    <div className="flex flex-col gap-12 pb-16 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 animate-bounce bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium">
          {toastMessage}
        </div>
      )}

      {/* Hero Section */}
      <section className="relative mt-4 overflow-hidden rounded-3xl bg-white border border-slate-200 px-8 py-20 sm:px-16 sm:py-28 text-center sm:text-left">
        <div className="relative z-10 max-w-2xl">
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Upgrade your <br className="hidden sm:block" />
            <span className="text-indigo-600">lifestyle today.</span>
          </h1>
          <p className="mb-8 text-lg text-slate-600">
            Discover our curated collection of premium gadgets, apparel, and accessories designed for everyday excellence.
          </p>
          <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
            <a href="#products" className="btn-primary">
              Shop Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/categories" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50">
              Browse Categories
            </Link>
          </div>
        </div>
        <div className="hidden lg:block absolute right-16 top-1/2 -translate-y-1/2">
           <img src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=500" alt="Hero Featured" className="h-72 w-72 object-cover rounded-full shadow-2xl ring-4 ring-white" />
        </div>
      </section>

      {/* Products Section */}
      <section id="products">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Trending Now</h2>
            <p className="mt-2 text-slate-600">Our most popular items this week</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-[400px] rounded-2xl bg-slate-200 animate-pulse border border-slate-100"></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-500">
            No products available
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map(product => (
              <div key={product.id} className="group flex flex-col overflow-hidden card transition-all hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200">
                <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
                  <img 
                    src={product.image_url} 
                    alt={product.name} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                  <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                    {product.category}
                  </div>
                </Link>
                
                <div className="flex flex-1 flex-col p-5">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-slate-500 line-clamp-2 flex-1">
                    {product.description}
                  </p>
                  
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Price</span>
                      <span className="text-xl font-bold text-slate-900">
                        ${(product.price / 100).toFixed(2)}
                      </span>
                    </div>
                    {!isShopOwner && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product.id);
                        }}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-indigo-600 hover:text-white"
                        title="Add to cart"
                      >
                        <ShoppingCart className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
