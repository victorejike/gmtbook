import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'

export default async function AdminDashboard() {
  const supabase = createClient()

  const [
    { count: totalCelebs },
    { count: totalUsers },
    { count: totalBookings },
    { count: pendingBookings },
    { count: newEnquiries },
    { data: recentBookings },
  ] = await Promise.all([
    supabase.from('celebrities').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).neq('role', 'admin'),
    supabase.from('bookings').select('*', { count: 'exact', head: true }),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('enquiries').select('*', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('bookings').select('*, celebrity:celebrities(name), profile:profiles(first_name,last_name)').order('created_at', { ascending: false }).limit(5),
  ])

  const stats = [
    { label: 'Total Celebrities', value: totalCelebs ?? 0, icon: '⭐' },
    { label: 'Registered Users', value: totalUsers ?? 0, icon: '👤' },
    { label: 'Total Bookings', value: totalBookings ?? 0, icon: '📋' },
    { label: 'Pending Bookings', value: pendingBookings ?? 0, icon: '⏳' },
    { label: 'New Enquiries', value: newEnquiries ?? 0, icon: '✉' },
  ]

  return (
    <div className="p-10">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-light text-cream">
          Dashboard <span className="text-gold">Overview</span>
        </h1>
        <p className="text-cream/40 text-sm mt-1">Welcome back. Here's what's happening.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
        {stats.map(s => (
          <div key={s.label} className="admin-stat-card">
            <div className="text-2xl mb-3">{s.icon}</div>
            <div className="font-display text-4xl font-bold text-gold">{s.value}</div>
            <div className="text-[0.65rem] tracking-[0.2em] uppercase text-cream/40 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="bg-dark border border-gold/15 p-8">
        <h2 className="font-display text-2xl font-light text-cream mb-6">
          Recent <span className="text-gold">Bookings</span>
        </h2>
        {recentBookings && recentBookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gold/15">
                  {['User', 'Celebrity', 'Event', 'Date', 'Status'].map(h => (
                    <th key={h} className="text-left text-[0.65rem] tracking-[0.2em] uppercase text-gold pb-3 pr-6">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((b: any) => (
                  <tr key={b.id} className="border-b border-gold/5 hover:bg-gold/2">
                    <td className="py-3.5 pr-6 text-sm text-cream/70">
                      {b.profile?.first_name} {b.profile?.last_name}
                    </td>
                    <td className="py-3.5 pr-6 text-sm text-cream/70">{b.celebrity?.name}</td>
                    <td className="py-3.5 pr-6 text-sm text-cream/50">{b.event_type}</td>
                    <td className="py-3.5 pr-6 text-sm text-cream/50">{formatDate(b.event_date)}</td>
                    <td className="py-3.5"><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-cream/30 text-sm py-8 text-center">No bookings yet.</p>
        )}
      </div>
    </div>
  )
}
