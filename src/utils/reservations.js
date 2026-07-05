const STORAGE_KEY = 'oshxona_reservations'

const INITIAL_MOCK_DATA = [
  { id: 1, guest: 'Yunus', date: '2026-05-27', time: '21:30', guests: 7, phone: '+998978878787', status: 'confirmed', note: '' },
  { id: 2, guest: 'Yusuf', date: '2026-05-28', time: '19:00', guests: 4, phone: '+998990078787', status: 'confirmed', note: '' },
  { id: 3, guest: 'Ali', date: '2026-06-02', time: '18:30', guests: 8, phone: '+998990076567', status: 'confirmed', note: '' },
  { id: 4, guest: 'Vali', date: '2026-06-03', time: '20:30', guests: 3, phone: '+998994567676', status: 'confirmed', note: '' },
  { id: 5, guest: 'Aziz', date: '2026-06-09', time: '19:30', guests: 5, phone: '+998993456789', status: 'cancelled', note: 'Guest cancelled' },
  { id: 6, guest: 'Sardor', date: '2026-06-11', time: '21:00', guests: 6, phone: '+998901234567', status: 'confirmed', note: '' },
  { id: 7, guest: 'Dilshod', date: '2026-06-12', time: '19:00', guests: 10, phone: '+998934567890', status: 'pending', note: '' },
  { id: 8, guest: 'Nodir', date: '2026-06-13', time: '20:00', guests: 2, phone: '+998912345678', status: 'pending', note: '' },
]

export function getReservations() {
  if (typeof window === 'undefined') return INITIAL_MOCK_DATA
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) return JSON.parse(stored)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_DATA))
  return INITIAL_MOCK_DATA
}

export function saveReservations(reservations) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations))
}

export function addReservation(data) {
  const all = getReservations()
  const newId = all.length > 0 ? Math.max(...all.map((r) => r.id)) + 1 : 1
  const newRes = { ...data, id: newId, status: 'pending' }
  all.push(newRes)
  saveReservations(all)
  return newRes
}

/**
 * Get slot availability for a specific date.
 * Returns an object mapping time -> { totalGuests, isAvailable }
 */
export const MAX_CAPACITY_PER_SLOT = 20

export function getAvailability(date) {
  const reservations = getReservations()
  const active = reservations.filter(
    (r) => r.date === date && r.status !== 'cancelled'
  )

  const slots = {}
  active.forEach((r) => {
    if (!slots[r.time]) slots[r.time] = 0
    slots[r.time] += r.guests
  })

  return slots
}
