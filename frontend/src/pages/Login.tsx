import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('customer')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/login', { email, password, role })
      localStorage.setItem('smartshop_token', response.data.token)
      localStorage.setItem('smartshop_user', JSON.stringify(response.data.user))
      // trigger page reload to update navbar state properly
      if (response.data.user.role === 'shop_owner') {
        window.location.href = '/dashboard'
      } else {
        window.location.href = '/'
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed')
    }
  }

  return (
    <div className="mx-auto max-w-md card p-8 mt-12">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Log in</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700">Account Type</label>
          <div className="mt-2 flex gap-4">
            <label className="flex items-center gap-2">
              <input type="radio" name="role" value="customer" checked={role === 'customer'} onChange={() => setRole('customer')} className="text-indigo-600 focus:ring-indigo-500" />
              <span className="text-sm text-slate-700">Customer</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="role" value="shop_owner" checked={role === 'shop_owner'} onChange={() => setRole('shop_owner')} className="text-indigo-600 focus:ring-indigo-500" />
              <span className="text-sm text-slate-700">Shop Owner</span>
            </label>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
            required
          />
        </div>
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button type="submit" className="w-full btn-primary py-3">
          Sign In
        </button>
      </form>
      <p className="mt-6 text-center text-slate-600">
        Don't have an account? <a href="/register" className="font-medium text-indigo-600 hover:text-indigo-500">Sign up</a>
      </p>
    </div>
  )
}

export default Login
