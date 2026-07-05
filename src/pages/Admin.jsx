import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, Clock, Users, LogOut, Utensils, ChevronDown, Check, X, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getReservations, saveReservations } from '../utils/reservations'

const STATUS_OPTIONS = ['all', 'confirmed', 'pending', 'cancelled']

const formatDate = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const statusBadge = (status) => {
  const styles = {
    confirmed: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    pending: 'bg-amber-50 text-amber-700 border border-amber-200',
    cancelled: 'bg-red-50 text-red-600 border border-red-200',
    completed: 'bg-blue-50 text-blue-700 border border-blue-200',
  }
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide ${styles[status] || ''}`}>
      {status}
    </span>
  )
}

export default function Admin() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [reservations, setReservations] = useState(getReservations())
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showStatusMenu, setShowStatusMenu] = useState(false)

  useEffect(() => {
    const handleClick = () => setShowStatusMenu(false)
    if (showStatusMenu) document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [showStatusMenu])

  const today = new Date().toISOString().split('T')[0]

  const stats = useMemo(() => {
    const todayBookings = reservations.filter(r => r.date === today).length
    const pending = reservations.filter(r => r.status === 'pending').length
    const expectedGuests = reservations
      .filter(r => r.status === 'confirmed' && r.date === today)
      .reduce((sum, r) => sum + r.guests, 0)
    return { todayBookings, pending, expectedGuests }
  }, [reservations, today])

  const filtered = useMemo(() => {
    return reservations.filter(r => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false
      if (dateFilter && r.date !== dateFilter) return false
      if (searchQuery && !r.guest.toLowerCase().includes(searchQuery.toLowerCase()) && !r.phone.includes(searchQuery)) return false
      return true
    }).sort((a, b) => new Date(a.date) - new Date(b.date))
  }, [reservations, statusFilter, dateFilter, searchQuery])

  const updateStatus = (id, newStatus) => {
    setReservations(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, status: newStatus } : r)
      saveReservations(updated)
      return updated
    })
  }

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-divider">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <Utensils className="w-4 h-4 text-deep" />
            </div>
            <span className="font-display font-bold text-lg text-ink">
              osh<span className="text-primary">xona</span>
            </span>
          </button>
          <button
            onClick={() => { logout(); navigate('/login') }}
            className="flex items-center gap-2 text-muted hover:text-ink transition-colors text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            Tizimdan chiqish
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <StatCard
            icon={<CalendarDays className="w-5 h-5 text-primary" />}
            label="BUGUNGI BUYURTMALAR"
            value={stats.todayBookings}
          />
          <StatCard
            icon={<Clock className="w-5 h-5 text-amber-500" />}
            label="KUTILMOQDA"
            value={stats.pending}
          />
          <StatCard
            icon={<Users className="w-5 h-5 text-primary" />}
            label="KUTILAYOTGAN MEHMONLAR"
            value={stats.expectedGuests}
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Mehmon yoki telefon qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-surface border border-divider rounded-xl text-sm font-body text-ink placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all w-56"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <button
              onClick={() => setShowStatusMenu(!showStatusMenu)}
              className="flex items-center gap-2 px-4 py-2.5 bg-surface border border-divider rounded-xl text-sm font-body text-ink hover:border-primary/40 transition-colors min-w-[140px]"
            >
              <span className="capitalize">{statusFilter === 'all' ? 'Barcha holat' : statusFilter === 'confirmed' ? 'Tasdiqlangan' : statusFilter === 'pending' ? 'Kutilmoqda' : statusFilter === 'cancelled' ? 'Bekor qilingan' : statusFilter === 'completed' ? 'Tugallangan' : statusFilter}</span>
              <ChevronDown className="w-4 h-4 text-muted ml-auto" />
            </button>
            {showStatusMenu && (
              <div className="absolute top-full left-0 mt-1 w-44 bg-surface border border-divider rounded-xl shadow-lg py-1 z-50">
                {STATUS_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    onClick={() => { setStatusFilter(opt); setShowStatusMenu(false) }}
                    className={`w-full text-left px-4 py-2 text-sm capitalize hover:bg-primary-light transition-colors ${
                      statusFilter === opt ? 'text-primary font-medium' : 'text-ink'
                    }`}
                  >
                    {opt === 'all' ? 'Barcha holat' : opt === 'confirmed' ? 'Tasdiqlangan' : opt === 'pending' ? 'Kutilmoqda' : opt === 'cancelled' ? 'Bekor qilingan' : opt === 'completed' ? 'Tugallangan' : opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Date Filter */}
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2.5 bg-surface border border-divider rounded-xl text-sm font-body text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />

          {/* Filtrlarni tozalash */}
          {(statusFilter !== 'all' || dateFilter || searchQuery) && (
            <button
              onClick={() => { setStatusFilter('all'); setDateFilter(''); setSearchQuery('') }}
              className="text-sm text-primary hover:text-primary-dark font-medium transition-colors"
            >
              Filtrlarni tozalash
            </button>
          )}
        </div>

        {/* Table */}
        <div className="bg-surface rounded-2xl border border-divider overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-divider">
                  <th className="text-left px-6 py-4 text-xs font-mono font-medium text-muted tracking-wider">MEHMON</th>
                  <th className="text-left px-6 py-4 text-xs font-mono font-medium text-muted tracking-wider">SANA</th>
                  <th className="text-left px-6 py-4 text-xs font-mono font-medium text-muted tracking-wider">VAQT</th>
                  <th className="text-left px-6 py-4 text-xs font-mono font-medium text-muted tracking-wider">MEHMONLAR</th>
                  <th className="text-left px-6 py-4 text-xs font-mono font-medium text-muted tracking-wider">TELEFON</th>
                  <th className="text-left px-6 py-4 text-xs font-mono font-medium text-muted tracking-wider">HOLAT</th>
                  <th className="text-right px-6 py-4 text-xs font-mono font-medium text-muted tracking-wider">AMALLAR</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-16 text-center text-muted text-sm">
                      Filtrlaringizga mos bron topilmadi.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r, i) => (
                    <tr
                      key={r.id}
                      className={`border-b border-divider/50 last:border-0 hover:bg-primary-light/30 transition-colors ${
                        i % 2 === 0 ? 'bg-surface' : 'bg-background/30'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-ink">{r.guest}</td>
                      <td className="px-6 py-4 text-sm text-muted font-mono">{formatDate(r.date)}</td>
                      <td className="px-6 py-4 text-sm text-muted font-mono">{r.time}</td>
                      <td className="px-6 py-4 text-sm text-ink">{r.guests}</td>
                      <td className="px-6 py-4 text-sm text-muted font-mono">{r.phone}</td>
                      <td className="px-6 py-4">{statusBadge(r.status)}</td>
                      <td className="px-6 py-4 text-right">
                        {r.status === 'confirmed' && (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => updateStatus(r.id, 'cancelled')}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Bekor qilish"
                            >
                              <X className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => updateStatus(r.id, 'completed')}
                              className="text-xs font-medium text-primary hover:text-primary-dark hover:bg-primary-light px-3 py-1.5 rounded-lg transition-colors"
                            >
                              Tugallash
                            </button>
                          </div>
                        )}
                        {r.status === 'pending' && (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => updateStatus(r.id, 'cancelled')}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Rad etish"
                            >
                              <X className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => updateStatus(r.id, 'confirmed')}
                              className="flex items-center gap-1 text-xs font-medium text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Tasdiqlash
                            </button>
                          </div>
                        )}
                        {r.status === 'cancelled' && (
                          <span className="text-xs text-muted/50 italic">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table Footer */}
        <div className="mt-4 flex items-center justify-between text-sm text-muted">
          <span>Jami {filtered.length} ta bron</span>
          <span className="font-mono text-xs">Oshxona Admin Paneli</span>
        </div>
      </main>
    </div>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-surface border border-divider rounded-2xl p-5 hover:border-primary/30 transition-colors group">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <span className="text-xs font-mono font-medium text-muted tracking-wider">{label}</span>
      </div>
      <p className="text-4xl font-display font-bold text-ink group-hover:text-primary transition-colors">{value}</p>
    </div>
  )
}
