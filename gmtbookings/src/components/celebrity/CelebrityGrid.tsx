'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import CelebrityCard from './CelebrityCard'
import BookingModal from '@/components/booking/BookingModal'
import type { Celebrity } from '@/types'
import { CELEBRITY_CATEGORIES } from '@/lib/utils'

interface Props {
  celebrities: Celebrity[]
  isAuthenticated: boolean
}

export default function CelebrityGrid({ celebrities, isAuthenticated }: Props) {
  const [activeFilter, setActiveFilter] = useState<string>('All')
  const [bookingCelebId, setBookingCelebId] = useState<string | null>(null)
  const router = useRouter()

  const filtered =
    activeFilter === 'All' ? celebrities : celebrities.filter((c) => c.category === activeFilter)

  const handleBook = (id: string) => {
    if (!isAuthenticated) {
      router.push('/auth/login?redirect=/celebrities')
      return
    }
    setBookingCelebId(id)
  }

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-10">
        {['All', ...CELEBRITY_CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`text-xs tracking-widest uppercase px-5 py-2 border transition-all duration-200 ${
              activeFilter === cat
                ? 'bg-gold/10 border-gold text-gold'
                : 'border-gold/25 text-cream/50 hover:border-gold/50 hover:text-cream/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24 text-cream/40">
          <p className="font-display text-2xl">No celebrities in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((c) => (
            <CelebrityCard key={c.id} celebrity={c} onBook={handleBook} />
          ))}
        </div>
      )}

      {/* Booking modal */}
      {bookingCelebId && (
        <BookingModal
          celebrity={celebrities.find((c) => c.id === bookingCelebId)!}
          onClose={() => setBookingCelebId(null)}
        />
      )}
    </>
  )
}
