'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import { formatDate } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'

export default function BookingsManager({ initialBookings }: { initialBookings: any[] }) {
  const [bookings, setBookings] = useState(initialBookings)
  const [filter, setFilter] = useState('all')
  const supabase = createClient()

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id)
    if (error) { toast.error(error.message); return }
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
    toast.success(`Booking ${status}!`)
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)

  return (
    <div className="p-10">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-light text-cream">
          Booking <span className="text-gold">Requests</span>
        </h1>
        <p className="text-cream/40 text-sm mt-1">{bookings.length} total bookings</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-8">
        {['all', 'pending', 'confirmed', 'rejected', 'cancelled'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs tracking-widest uppercase px-5 py-2 border transition-all ${
              filter === f ? 'bg-gold/10 border-gold text-gold' : 'border-gold/20 text-cream/40 hover:border-gold/40'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-dark border border-gold/15 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/15">
                {['User', 'Celebrity', 'Event Type', 'Date', 'Location', 'Budget', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-[0.65rem] tracking-[0.2em] uppercase text-gold px-5 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b: any) => (
                <tr key={b.id} className="border-b border-gold/5 hover:bg-gold/2">
                  <td className="px-5 py-4">
                    <p className="text-sm text-cream">{b.profile?.first_name} {b.profile?.last_name}</p>
                    <p className="text-xs text-cream/40">{b.profile?.email}</p>
                  </td>
                  <td className="px-5 py-4 text-sm text-cream/70">{b.celebrity?.name}</td>
                  <td className="px-5 py-4 text-sm text-cream/60">{b.event_type}</td>
                  <td className="px-5 py-4 text-sm text-cream/60">{formatDate(b.event_date)}</td>
                  <td className="px-5 py-4 text-sm text-cream/50">{b.event_location}</td>
                  <td className="px-5 py-4 text-sm text-gold">{b.budget_range || '—'}</td>
                  <td className="px-5 py-4"><StatusBadge status={b.status} /></td>
                  <td className="px-5 py-4">
                    {b.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateStatus(b.id, 'confirmed')}
                          className="text-xs px-3 py-1 border border-green-400/30 text-green-400 hover:bg-green-400/10 transition-all tracking-wider"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => updateStatus(b.id, 'rejected')}
                          className="text-xs px-3 py-1 border border-red-400/30 text-red-400 hover:bg-red-400/10 transition-all tracking-wider"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-cream/30 py-12 text-sm">No bookings with status "{filter}".</p>
          )}
        </div>
      </div>
    </div>
  )
}
