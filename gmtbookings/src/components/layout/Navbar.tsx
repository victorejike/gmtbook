'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Profile } from '@/types'
import { getInitials } from '@/lib/utils'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(data)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT') { setProfile(null); return }
      if (session?.user) {
        const { data } = await supabase.from('profiles').select('*').eq('id', session.user.id).single()
        setProfile(data)
      }
    })
    return () => subscription.unsubscribe()
  }, [])

  const signOut = async () => {
    await supabase.auth.signOut()
    setProfile(null)
    router.push('/')
    router.refresh()
  }

  const navLinks = [
    { label: 'Celebrities', href: '/celebrities' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
    ...(profile?.role === 'admin' ? [{ label: 'Admin', href: '/admin' }] : []),
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/95 backdrop-blur-xl border-b border-gold/20' : 'bg-transparent'
    }`}>
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-display text-2xl font-bold text-gold tracking-[0.2em]">
          GMT<span className="text-cream">BOOKINGS</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-xs tracking-[0.15em] uppercase transition-colors duration-200 hover:text-gold ${
                  l.label === 'Admin' ? 'text-gold' : 'text-cream/60'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth area */}
        <div className="hidden md:flex items-center gap-3">
          {profile ? (
            <div className="flex items-center gap-3">
              <span className="text-xs text-cream/60 tracking-wider">{profile.first_name}</span>
              <Link
                href="/account"
                className="w-9 h-9 border border-gold/40 flex items-center justify-center text-gold text-xs font-bold hover:bg-gold hover:text-black transition-all duration-200"
              >
                {getInitials(profile.first_name, profile.last_name)}
              </Link>
              <button
                onClick={signOut}
                className="text-xs tracking-widest uppercase text-cream/50 hover:text-gold transition-colors border border-cream/20 hover:border-gold px-4 py-2"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="btn-ghost">Sign In</Link>
              <Link href="/auth/register" className="btn-gold text-xs py-2.5 px-6">Register</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-cream/70 hover:text-gold"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark border-b border-gold/20 px-5 pb-6 pt-2">
          <ul className="flex flex-col gap-4 mb-6">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-cream/70 hover:text-gold tracking-wider uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {profile ? (
            <button onClick={() => { signOut(); setMenuOpen(false) }} className="btn-ghost w-full text-center">
              Sign Out
            </button>
          ) : (
            <div className="flex gap-3">
              <Link href="/auth/login" onClick={() => setMenuOpen(false)} className="btn-ghost flex-1 text-center">Sign In</Link>
              <Link href="/auth/register" onClick={() => setMenuOpen(false)} className="btn-gold flex-1 text-center text-xs py-2.5">Register</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
