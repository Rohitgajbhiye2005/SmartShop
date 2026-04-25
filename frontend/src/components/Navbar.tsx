import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { ShoppingCart, User, LogOut, Settings, LogIn, UserPlus, Package } from 'lucide-react'
import api from '../services/api'

interface UserData {
  id: number
  name: string
  email: string
  role: string
}

const Navbar = () => {
  const [user, setUser] = useState<UserData | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('smartshop_token')
    if (token) {
      api.get('/auth/me')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('smartshop_token')
          setUser(null)
        })
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('smartshop_token')
    setUser(null)
    navigate('/')
  }

  return (
    <header className="fixed top-0 z-50 w-full bg-white border-b border-slate-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to={user?.role === 'shop_owner' ? '/dashboard' : '/'} className="flex items-center gap-2 text-indigo-600">
          <Package className="h-6 w-6" />
          <span className="text-xl font-bold tracking-tight text-slate-900">
            SmartShop
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          {user?.role !== 'shop_owner' && (
            <Link to="/cart" className="flex items-center gap-2 hover:text-indigo-600">
              <ShoppingCart className="h-4 w-4" />
              <span>Cart</span>
            </Link>
          )}
          {user ? (
            <div className="flex items-center gap-6 border-l border-slate-200 pl-6">
              <div className="flex flex-col items-end">
                <span className="text-slate-900 font-semibold">{user.name}</span>
                <span className="text-xs text-indigo-600 capitalize">{user.role.replace('_', ' ')}</span>
              </div>
              {user.role === 'shop_owner' && (
                <Link to="/dashboard" className="flex items-center gap-2 hover:text-indigo-600">
                  <Package className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
              )}
              <Link to="/profile" className="flex items-center gap-2 hover:text-indigo-600">
                <User className="h-4 w-4" />
                <span>Profile</span>
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="flex items-center gap-2 hover:text-indigo-600">
                  <Settings className="h-4 w-4" />
                  <span>Admin</span>
                </Link>
              )}
              <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-rose-600">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
              <Link to="/login" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600">
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
              <Link to="/register" className="btn-primary">
                <UserPlus className="h-4 w-4" />
                <span>Sign Up</span>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
