'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BookingModal from '@/components/booking/BookingModal'
import type { Celebrity } from '@/types'

export default function BookNowButton({ celebrity, isAuthenticated }: { celebrity: Celebrity; isAuthenticated: boolean }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const handleClick = () => {
    if (!isAuthenticated) {
      router.push(`/auth/login?redirect=/celebrities/${celebrity.slug}`)
      return
    }
    setOpen(true)
  }

  return (
    <>
      <button onClick={handleClick} className="btn-gold w-full text-sm py-3.5">
        Send Booking Request →
      </button>
      {open && <BookingModal celebrity={celebrity} onClose={() => setOpen(false)} />}
    </>
  )
}
