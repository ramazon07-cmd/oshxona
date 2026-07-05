import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Utensils, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate network delay
    setTimeout(() => {
      const result = login(username, password)
      if (result.success) {
        navigate('/admin')
      } else {
        setError(result.error)
      }
      setIsLoading(false)
    }, 600)
  }

  return (
    <div className="min-h-screen bg-background font-body flex items-center justify-center px-4">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <button onClick={() => navigate('/')} className="inline-flex items-center gap-3 group mb-6">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-primary/20">
              <Utensils className="w-6 h-6 text-deep" />
            </div>
          </button>
          <h1 className="font-display text-3xl font-bold text-ink">
            osh<span className="text-primary">xona</span>
          </h1>
          <p className="text-muted text-sm mt-2 font-body">Admin Paneli</p>
        </div>

        {/* Login Card */}
        <div className="bg-surface border border-divider rounded-3xl p-8 shadow-xl shadow-ink/5">
          <div className="mb-6">
            <h2 className="font-display text-xl font-bold text-ink">Qaytganingiz bilan</h2>
            <p className="text-muted text-sm mt-1">Bronlarni boshqarish uchun tizimga kiring</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl font-body">
                {error}
              </div>
            )}

            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-xs font-mono font-medium text-muted tracking-wider mb-2">
                FOYDALANUVCHI NOMI
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Foydalanuvchi nomingizni kiriting"
                required
                className="w-full px-4 py-3 bg-background border border-divider rounded-xl text-sm font-body text-ink placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-mono font-medium text-muted tracking-wider mb-2">
                PAROL
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Parolingizni kiriting"
                  required
                  className="w-full px-4 py-3 bg-background border border-divider rounded-xl text-sm font-body text-ink placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-dark text-deep font-display font-bold text-sm rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25 disabled:opacity-60 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-deep/30 border-t-deep rounded-full animate-spin" />
              ) : (
                <>
                  Tizimga kirish
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Footer hint */}
          <div className="mt-6 pt-5 border-t border-divider text-center">
            <p className="text-xs text-muted/60 font-body">
              Standart kirish: <span className="font-mono text-muted">admin</span> / <span className="font-mono text-muted">oshxona2026</span>
            </p>
          </div>
        </div>

        {/* Back to site */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-sm text-muted hover:text-ink transition-colors font-body"
          >
            ← Restoran saytiga qaytish
          </button>
        </div>
      </div>
    </div>
  )
}
