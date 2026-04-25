import { useEffect, useState } from 'react'
import api from '../services/api'

const Admin = () => {
  const [stats, setStats] = useState<{ orders: number; users: number; products: number } | null>(null)

  useEffect(() => {
    api.get('/admin/analytics')
      .then(response => setStats(response.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      <h1 className="mb-6 text-4xl font-semibold">Admin Dashboard</h1>
      {stats ? (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold">Orders</h2>
            <p className="mt-4 text-3xl font-bold">{stats.orders}</p>
          </div>
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold">Users</h2>
            <p className="mt-4 text-3xl font-bold">{stats.users}</p>
          </div>
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold">Products</h2>
            <p className="mt-4 text-3xl font-bold">{stats.products}</p>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-700 bg-slate-900 p-8 text-slate-400">Loading analytics...</div>
      )}
    </div>
  )
}

export default Admin
