import { useEffect, useState } from 'react'
import api from '../services/api'
import { User, Mail, ShieldCheck, CalendarDays, Package, Settings, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const [user, setUser] = useState<any>(null)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/auth/me')
      .then(response => setUser(response.data))
      .catch(console.error)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('smartshop_token')
    localStorage.removeItem('smartshop_user')
    navigate('/login')
  }

  if (!user) {
    return <div className="text-center py-20 text-slate-500">Loading your profile...</div>
  }

  return (
    <div className="mx-auto max-w-3xl pt-8 pb-16">
      <div className="mb-8 flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <User className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Your Account</h1>
          <p className="text-slate-500">Manage your profile information and account security.</p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Left Sidebar Profile Card */}
        <div className="md:col-span-1">
          <div className="card p-6 flex flex-col items-center text-center">
            <div className="h-24 w-24 rounded-full bg-indigo-600 flex items-center justify-center text-white text-4xl font-bold mb-4 shadow-lg shadow-indigo-200">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600">
              {user.role.replace('_', ' ')}
            </span>
          </div>

          <div className="card mt-6 p-2">
            <button className="flex w-full items-center gap-3 rounded-lg bg-indigo-50 px-4 py-3 text-left font-medium text-indigo-700 transition">
              <User className="h-5 w-5" />
              Personal Info
            </button>
            {user.role === 'shop_owner' && (
              <button onClick={() => navigate('/dashboard')} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 mt-1">
                <Package className="h-5 w-5" />
                My Inventory
              </button>
            )}
            <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 mt-1">
              <Settings className="h-5 w-5" />
              Account Settings
            </button>
            <div className="my-2 border-t border-slate-100"></div>
            <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-medium text-rose-600 transition hover:bg-rose-50 mt-1">
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="md:col-span-2 space-y-6">
          <div className="card p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Personal Information</h3>
            
            <div className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-500">Full Name</label>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900">
                    <User className="h-5 w-5 text-slate-400" />
                    <span className="font-medium">{user.name}</span>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-500">Email Address</label>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 overflow-hidden">
                    <Mail className="h-5 w-5 text-slate-400 shrink-0" />
                    <span className="font-medium truncate">{user.email}</span>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-500">Account Type</label>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900">
                    <ShieldCheck className="h-5 w-5 text-slate-400" />
                    <span className="font-medium capitalize">{user.role.replace('_', ' ')} Account</span>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-500">Member Since</label>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900">
                    <CalendarDays className="h-5 w-5 text-slate-400" />
                    <span className="font-medium">{new Date(user.created_at || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-8 bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-0 shadow-xl shadow-indigo-200">
            <h3 className="text-xl font-bold mb-2">Upgrade to SmartShop Pro</h3>
            <p className="text-indigo-100 mb-6 text-sm leading-relaxed">
              Unlock exclusive features, priority support, and advanced analytics for your store. 
              Join thousands of successful merchants today.
            </p>
            <button className="rounded-lg bg-white px-5 py-2.5 font-bold text-indigo-600 transition hover:bg-indigo-50">
              View Plans & Pricing
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
