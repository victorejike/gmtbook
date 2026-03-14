import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export const metadata = { title: 'Admin — GMTBOOKINGS' }

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '◈' },
  { href: '/admin/celebrities', label: 'Celebrities', icon: '⭐' },
  { href: '/admin/users', label: 'Users', icon: '👤' },
  { href: '/admin/bookings', label: 'Bookings', icon: '📋' },
  { href: '/admin/enquiries', label: 'Enquiries', icon: '✉' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?redirect=/admin')

  const { data: profile } = await supabase.from('profiles').select('role, first_name').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/')

  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar */}
      <aside className="w-60 bg-dark border-r border-gold/15 flex flex-col fixed top-0 left-0 h-screen z-40">
        <div className="p-7 border-b border-gold/15">
          <Link href="/" className="font-display text-xl font-bold text-gold tracking-[0.2em]">
            GMT<span className="text-cream">BOOKINGS</span>
          </Link>
          <p className="text-[0.6rem] tracking-[0.3em] uppercase text-gold/60 mt-1">Admin Panel</p>
        </div>

        <nav className="flex-1 py-6 px-4">
          <ul className="space-y-1">
            {navItems.map(item => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-cream/55 hover:text-gold hover:bg-gold/5 transition-all duration-200 tracking-wider"
                >
                  <span className="text-base">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-5 border-t border-gold/10">
          <p className="text-xs text-cream/40 mb-3">Signed in as</p>
          <p className="text-sm text-gold font-medium">{profile?.first_name}</p>
          <Link href="/" className="text-xs text-cream/30 hover:text-gold transition-colors mt-1 block">
            ← View Site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="ml-60 flex-1 min-h-screen">
        {children}
      </div>
    </div>
  )
}
