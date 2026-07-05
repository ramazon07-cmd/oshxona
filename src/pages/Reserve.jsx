import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  MapPin,
  CheckCircle2,
  Clock,
  Users,
  Utensils,
  CalendarDays,
  Sparkles,
} from 'lucide-react'
import { getAvailability, addReservation, MAX_CAPACITY_PER_SLOT } from '../utils/reservations'

const PARTY_SIZES = [
  { size: 1, label: '1', sublabel: 'Solo' },
  { size: 2, label: '2', sublabel: 'Couple' },
  { size: 3, label: '3', sublabel: 'Trio' },
  { size: 4, label: '4', sublabel: 'Family' },
  { size: 5, label: '5', sublabel: 'Group' },
  { size: 6, label: '6+', sublabel: 'Large' },
]

const TIME_SLOTS = [
  { time: '11:30', label: '11:30 AM', period: 'Lunch' },
  { time: '12:00', label: '12:00 PM', period: 'Lunch' },
  { time: '12:30', label: '12:30 PM', period: 'Lunch' },
  { time: '13:00', label: '1:00 PM', period: 'Lunch' },
  { time: '17:00', label: '5:00 PM', period: 'Early' },
  { time: '17:30', label: '5:30 PM', period: 'Early' },
  { time: '18:00', label: '6:00 PM', period: 'Dinner' },
  { time: '18:30', label: '6:30 PM', period: 'Dinner' },
  { time: '19:00', label: '7:00 PM', period: 'Dinner' },
  { time: '19:30', label: '7:30 PM', period: 'Dinner' },
  { time: '20:00', label: '8:00 PM', period: 'Dinner' },
  { time: '20:30', label: '8:30 PM', period: 'Dinner' },
  { time: '21:00', label: '9:00 PM', period: 'Late' },
  { time: '21:30', label: '9:30 PM', period: 'Late' },
]

const DATE_OPTIONS = (() => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const today = new Date()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return {
      date: d.toISOString().split('T')[0],
      dayName: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : days[d.getDay()],
      dayNum: d.getDate(),
      month: months[d.getMonth()],
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
    }
  })
})()

export default function Reserve() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    guests: '',
    date: '',
    time: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const availability = form.date ? getAvailability(form.date) : {}

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.date || !form.time) return
    setStatus('sending')
    addReservation({
      guest: form.name,
      phone: form.phone,
      date: form.date,
      time: form.time,
      guests: Number(form.guests) || 2,
      note: form.message,
    })
    setTimeout(() => setStatus('sent'), 1500)
  }

  const canSubmit = form.name && form.phone && form.date && form.time && status === 'idle'

  if (status === 'sent') {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Top bar */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-divider">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted hover:text-ink transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <Utensils className="h-4 w-4 text-deep" strokeWidth={2.4} />
            </span>
            <span className="font-display font-bold text-lg text-ink">Oshxona</span>
          </div>
        </div>

        {/* Success state */}
        <div className="flex-1 flex items-center justify-center px-6 py-20">
          <div className="text-center max-w-lg animate-fade-in">
            <div className="h-20 w-20 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-8 animate-bounce-in">
              <CheckCircle2 className="h-10 w-10 text-primary-dark" />
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink mb-4">
              Reservation Confirmed!
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-3">
              We've got your table ready for <strong className="text-ink">{form.guests || '2'}</strong> on{' '}
              <strong className="text-ink">{DATE_OPTIONS.find(d => d.date === form.date)?.dayName}</strong> at{' '}
              <strong className="text-ink">{TIME_SLOTS.find(t => t.time === form.time)?.label}</strong>.
            </p>
            <p className="text-muted text-sm mb-8">
              We'll send you a confirmation text shortly. Need to make changes? Call us at{' '}
              <a href="tel:+15551234567" className="text-primary-dark font-medium hover:underline">
                +1 (555) 123-4567
              </a>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  setStatus('idle')
                  setForm({ name: '', phone: '', guests: '', date: '', time: '', message: '' })
                }}
                className="inline-flex items-center justify-center gap-2 bg-primary text-deep font-semibold px-6 py-3 rounded-full shadow-lg shadow-primary/30 hover:shadow-xl transition-all"
              >
                <CalendarDays className="h-4 w-4" />
                Make another reservation
              </button>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 bg-divider/40 text-ink font-medium px-6 py-3 rounded-full hover:bg-divider transition-colors"
              >
                Back to home
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-divider sticky top-0 bg-background/80 backdrop-blur-xl z-40">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted hover:text-ink transition-colors text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <Utensils className="h-4 w-4 text-deep" strokeWidth={2.4} />
          </span>
          <span className="font-display font-bold text-lg text-ink">Oshxona</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 sm:py-16">
        {/* Header */}
        <div className="mb-10 sm:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">
            ╱ Reserve
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-3 leading-[1.05] tracking-tight">
            Book your table
            <span className="block font-serif italic font-medium text-primary-dark">
              at the dastarkhan.
            </span>
          </h1>
          <p className="text-muted text-lg mt-5 leading-relaxed max-w-xl">
            Pick your date, time, and party size — we'll handle the rest. Walk-ins welcome, but reservations guarantee your spot.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Date */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center">
                <CalendarDays className="h-4 w-4 text-primary-dark" />
              </span>
              <div>
                <h2 className="font-display font-bold text-lg text-ink">Choose a date</h2>
                <p className="text-muted text-xs">Select when you'd like to dine</p>
              </div>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {DATE_OPTIONS.map((d) => (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => setForm({ ...form, date: d.date })}
                  className={`relative flex flex-col items-center gap-1 py-4 px-3 rounded-2xl border-2 transition-all duration-200 ${
                    form.date === d.date
                      ? 'border-primary bg-primary/10 shadow-lg shadow-primary/15 scale-[1.03]'
                      : 'border-divider bg-white hover:border-primary/30 hover:shadow-md'
                  }`}
                >
                  {d.isWeekend && (
                    <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  )}
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {d.dayName}
                  </span>
                  <span className={`font-display font-bold text-2xl ${form.date === d.date ? 'text-primary-dark' : 'text-ink'}`}>
                    {d.dayNum}
                  </span>
                  <span className="text-xs text-muted">{d.month}</span>
                  {form.date === d.date && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                      <CheckCircle2 className="h-3 w-3 text-deep" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Time */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center">
                <Clock className="h-4 w-4 text-primary-dark" />
              </span>
              <div>
                <h2 className="font-display font-bold text-lg text-ink">Pick a time</h2>
                <p className="text-muted text-xs">Choose your preferred seating</p>
              </div>
            </div>
            <div className="space-y-3">
              {['Lunch', 'Early', 'Dinner', 'Late'].map((period) => {
                const slots = TIME_SLOTS.filter((s) => s.period === period)
                if (slots.length === 0) return null
                return (
                  <div key={period}>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2 block">
                      {period === 'Early' ? 'Early dinner' : period === 'Late' ? 'Late evening' : period}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {slots.map((slot) => {
                        const used = availability[slot.time] || 0
                        const isFull = used >= MAX_CAPACITY_PER_SLOT
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={isFull}
                            onClick={() => setForm({ ...form, time: slot.time })}
                            className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                              isFull
                                ? 'border-transparent bg-muted/10 text-muted/40 cursor-not-allowed line-through'
                                : form.time === slot.time
                                  ? 'border-primary bg-primary text-deep shadow-lg shadow-primary/20 scale-105'
                                  : 'border-divider bg-white text-ink hover:border-primary/40 hover:shadow-md'
                            }`}
                          >
                            {slot.label}
                            {isFull && <span className="ml-1.5 text-[10px]">Full</span>}
                            {!isFull && used > 0 && (
                              <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-accent inline-block" />
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Step 3: Party Size */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center">
                <Users className="h-4 w-4 text-primary-dark" />
              </span>
              <div>
                <h2 className="font-display font-bold text-lg text-ink">Party size</h2>
                <p className="text-muted text-xs">How many guests?</p>
              </div>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {PARTY_SIZES.map((ps) => (
                <button
                  key={ps.size}
                  type="button"
                  onClick={() => setForm({ ...form, guests: String(ps.size) })}
                  className={`flex flex-col items-center gap-1 py-4 px-3 rounded-2xl border-2 transition-all duration-200 ${
                    form.guests === String(ps.size)
                      ? 'border-primary bg-primary/10 shadow-lg shadow-primary/15 scale-[1.03]'
                      : 'border-divider bg-white hover:border-primary/30 hover:shadow-md'
                  }`}
                >
                  <span className={`font-display font-bold text-2xl ${form.guests === String(ps.size) ? 'text-primary-dark' : 'text-ink'}`}>
                    {ps.label}
                  </span>
                  <span className="text-xs text-muted">{ps.sublabel}</span>
                  {form.guests === String(ps.size) && (
                    <span className="mt-1 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                      <CheckCircle2 className="h-3 w-3 text-deep" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Contact Details */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-primary-dark" />
              </span>
              <div>
                <h2 className="font-display font-bold text-lg text-ink">Your details</h2>
                <p className="text-muted text-xs">So we can reach you</p>
              </div>
            </div>
            <div className="bg-surface border border-divider rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary-dark focus:ring-4 focus:ring-primary/15 outline-none transition font-body"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                    className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary-dark focus:ring-4 focus:ring-primary/15 outline-none transition font-body"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
                  Special requests
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  placeholder="Dietary restrictions, celebrations, seating preferences..."
                  className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary-dark focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body"
                />
              </div>
            </div>
          </div>

          {/* Summary & Submit */}
          <div className="mb-10">
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/15 rounded-3xl p-6 sm:p-8">
              {/* Summary chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {form.date && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-divider rounded-full px-3 py-1.5 text-sm font-medium text-ink">
                    <CalendarDays className="h-3.5 w-3.5 text-primary-dark" />
                    {DATE_OPTIONS.find((d) => d.date === form.date)?.dayName},{' '}
                    {DATE_OPTIONS.find((d) => d.date === form.date)?.month}{' '}
                    {DATE_OPTIONS.find((d) => d.date === form.date)?.dayNum}
                  </span>
                )}
                {form.time && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-divider rounded-full px-3 py-1.5 text-sm font-medium text-ink">
                    <Clock className="h-3.5 w-3.5 text-primary-dark" />
                    {TIME_SLOTS.find((t) => t.time === form.time)?.label}
                  </span>
                )}
                {form.guests && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-divider rounded-full px-3 py-1.5 text-sm font-medium text-ink">
                    <Users className="h-3.5 w-3.5 text-primary-dark" />
                    {form.guests} {Number(form.guests) === 1 ? 'guest' : 'guests'}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-muted">
                  We'll confirm your reservation within 2 hours via text message.
                </p>
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`magnetic-btn inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 ${
                    canSubmit
                      ? 'bg-primary text-deep shadow-primary/30 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                      : 'bg-divider text-muted cursor-not-allowed shadow-none'
                  }`}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="h-4 w-4 border-2 border-deep/30 border-t-deep rounded-full animate-spin" />
                      Confirming...
                    </>
                  ) : (
                    <>
                      Confirm Reservation
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Contact info footer */}
        <div className="border-t border-divider pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
            >
              <Phone className="h-4 w-4" />
              +1 (555) 123-4567
            </a>
            <span className="text-divider">|</span>
            <div className="inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4" />
              123 Silk Road Ave
            </div>
          </div>
          <p className="text-xs text-muted">
            Tue – Sun: 11:30 AM – 10:00 PM · Mon: Closed
          </p>
        </div>
      </div>
    </div>
  )
}
