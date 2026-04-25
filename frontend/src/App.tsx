import { Route, Routes, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import Admin from './pages/Admin'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'

const PrivateRoute = ({ children, allowedRoles }: { children: JSX.Element, allowedRoles: string[] }) => {
  const userStr = localStorage.getItem('smartshop_user')
  if (!userStr) {
    return <Navigate to="/login" />
  }
  try {
    const user = JSON.parse(userStr)
    if (!allowedRoles.includes(user.role)) {
      if (user.role === 'shop_owner') return <Navigate to="/dashboard" />
      return <Navigate to="/" />
    }
  } catch (e) {
    return <Navigate to="/login" />
  }
  return children
}

const PublicStoreRoute = ({ children }: { children: JSX.Element }) => {
  const userStr = localStorage.getItem('smartshop_user')
  if (userStr) {
    try {
      const user = JSON.parse(userStr)
      if (user.role === 'shop_owner') {
        return <Navigate to="/dashboard" />
      }
    } catch (e) {}
  }
  return children
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 pt-24 pb-12">
        <Routes>
          <Route path="/" element={<PublicStoreRoute><Home /></PublicStoreRoute>} />
          <Route path="/product/:id" element={<PublicStoreRoute><Product /></PublicStoreRoute>} />
          <Route path="/cart" element={<PublicStoreRoute><Cart /></PublicStoreRoute>} />
          <Route path="/checkout" element={<PublicStoreRoute><Checkout /></PublicStoreRoute>} />
          <Route path="/profile" element={<PrivateRoute allowedRoles={['customer', 'shop_owner', 'admin']}><Profile /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute allowedRoles={['admin']}><Admin /></PrivateRoute>} />
          <Route path="/dashboard" element={<PrivateRoute allowedRoles={['shop_owner', 'admin']}><Dashboard /></PrivateRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
