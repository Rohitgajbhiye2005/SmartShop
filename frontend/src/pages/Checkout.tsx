import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { QrCode, ShieldCheck, ShoppingBag, CheckCircle2 } from 'lucide-react'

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
  qr_code_url: string
}

const Checkout = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [products, setProducts] = useState<Record<number, Product>>({})
  const [loading, setLoading] = useState(true)
  const [paymentConfirmed, setPaymentConfirmed] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    try {
      const cartResponse = await api.get('/cart')
      const items = cartResponse.data
      setCartItems(items)

      if (items.length === 0) {
        setLoading(false)
        return
      }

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

  const handleConfirmPayment = async () => {
    try {
      // In a real app, this would verify the transaction ID or create an order
      // Here we just clear the cart and show success
      for (const item of cartItems) {
        await api.delete(`/cart/${item.id}`)
      }
      setPaymentConfirmed(true)
      setTimeout(() => navigate('/profile'), 3000)
    } catch (error) {
      console.error('Failed to confirm payment', error)
    }
  }

  if (loading) {
    return <div className="text-center py-20 text-slate-500">Preparing secure checkout...</div>
  }

  if (cartItems.length === 0 && !paymentConfirmed) {
    return (
      <div className="mx-auto max-w-lg card p-12 text-center mt-12">
        <ShoppingBag className="mx-auto h-16 w-16 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-6">Add some items to proceed to checkout.</p>
        <button onClick={() => navigate('/')} className="btn-primary">Go Shopping</button>
      </div>
    )
  }

  if (paymentConfirmed) {
    return (
      <div className="mx-auto max-w-lg card p-12 text-center mt-12 border-emerald-200 bg-emerald-50 shadow-xl shadow-emerald-100">
        <CheckCircle2 className="mx-auto h-20 w-20 text-emerald-500 mb-6 animate-bounce" />
        <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Order Placed!</h1>
        <p className="text-emerald-700 font-medium mb-2">Your payment has been successfully recorded.</p>
        <p className="text-sm text-emerald-600 mb-8">You will be redirected to your profile shortly.</p>
        <button onClick={() => navigate('/')} className="btn-primary bg-emerald-600 hover:bg-emerald-700">Return to Store</button>
      </div>
    )
  }

  // Group items by QR code
  const paymentsByQR: Record<string, { items: any[], total: number }> = {}
  let totalOrderAmount = 0

  cartItems.forEach(item => {
    const product = products[item.product_id]
    if (!product) return
    const amount = (product.price / 100) * item.quantity
    totalOrderAmount += amount
    const qrUrl = product.qr_code_url || '' // empty string for missing QR codes

    if (!paymentsByQR[qrUrl]) {
      paymentsByQR[qrUrl] = { items: [], total: 0 }
    }
    paymentsByQR[qrUrl].items.push({ ...product, quantity: item.quantity, amount })
    paymentsByQR[qrUrl].total += amount
  })

  return (
    <div className="mx-auto max-w-4xl pt-8 pb-16">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Secure Checkout</h1>
          <p className="text-slate-500">Scan the UPI QR codes below to pay for your items directly.</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          {Object.entries(paymentsByQR).map(([qrUrl, data], index) => (
            <div key={index} className="card p-6 sm:p-8 relative overflow-hidden border-indigo-100 shadow-md">
              <div className="absolute top-0 right-0 bg-indigo-500 text-white px-4 py-1 rounded-bl-xl font-bold text-sm tracking-widest uppercase">
                Payment #{index + 1}
              </div>
              
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mt-4">
                <div className="shrink-0 flex flex-col items-center">
                  {qrUrl ? (
                    <div className="p-3 bg-white rounded-2xl border-2 border-dashed border-indigo-200 shadow-sm">
                      <img src={qrUrl} alt="UPI QR Code" className="w-48 h-48 object-contain rounded-xl" />
                    </div>
                  ) : (
                    <div className="w-48 h-48 bg-slate-100 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200 text-slate-400 p-4 text-center">
                      <QrCode className="h-10 w-10 mb-2 opacity-50" />
                      <span className="text-sm font-medium">No QR Code provided by seller</span>
                    </div>
                  )}
                  <span className="mt-4 font-bold text-xl text-slate-900 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full">
                    Pay ${data.total.toFixed(2)}
                  </span>
                </div>

                <div className="flex-1 w-full">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Items Included</h3>
                  <div className="space-y-4">
                    {data.items.map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-3">
                          <img src={item.image_url} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                          <div>
                            <p className="font-bold text-slate-900">{item.name}</p>
                            <p className="text-slate-500 text-xs">Qty: {item.quantity} × ${(item.price / 100).toFixed(2)}</p>
                          </div>
                        </div>
                        <span className="font-bold text-slate-700">${item.amount.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24 bg-slate-900 text-white border-0 shadow-xl shadow-slate-300">
            <h3 className="text-lg font-bold mb-6 border-b border-slate-700 pb-4">Order Summary</h3>
            <div className="space-y-4 mb-6 text-slate-300 text-sm">
              <div className="flex justify-between">
                <span>Total Items</span>
                <span className="font-medium text-white">{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
              </div>
              <div className="flex justify-between">
                <span>QR Codes to Scan</span>
                <span className="font-medium text-white">{Object.keys(paymentsByQR).length}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Fee</span>
                <span className="font-medium text-emerald-400">Waived</span>
              </div>
            </div>
            
            <div className="border-t border-slate-700 pt-4 mb-8 flex items-end justify-between">
              <span className="text-slate-300 font-bold">Total Due</span>
              <span className="text-3xl font-extrabold text-white">${totalOrderAmount.toFixed(2)}</span>
            </div>

            <button
              onClick={handleConfirmPayment}
              className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-xl py-4 text-lg transition shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              I Have Paid Successfully
            </button>
            <p className="mt-4 text-xs text-center text-slate-400 leading-relaxed">
              By confirming, you agree that you have scanned the QR codes above and completed the transactions via your UPI app.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
