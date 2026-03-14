import { createClient } from '@/lib/supabase/server'
import BookingsManager from './BookingsManager'

export default async function AdminBookingsPage() {
  const supabase = createClient()
  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, celebrity:celebrities(name, category), profile:profiles(first_name, last_name, email)')
    .order('created_at', { ascending: false })

  return <BookingsManager initialBookings={bookings || []} />
}
