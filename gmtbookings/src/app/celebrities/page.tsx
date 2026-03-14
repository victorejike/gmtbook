import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CelebrityGrid from '@/components/celebrity/CelebrityGrid'

export const metadata = { title: 'Celebrities — GMTBOOKINGS' }

export default async function CelebritiesPage() {
  const supabase = createClient()
  const { data: celebrities } = await supabase
    .from('celebrities')
    .select('*')
    .eq('status', 'active')
    .order('featured', { ascending: false })
    .order('name')

  const { data: { user } } = await supabase.auth.getUser()

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="pt-32 pb-16 px-5 md:px-10 text-center"
          style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1208 50%, #0A0A0A 100%)' }}>
          <p className="section-tag">✦ Our Roster</p>
          <h1 className="font-display text-5xl md:text-6xl font-light text-cream mb-4">
            All <span className="text-gold">Celebrities</span>
          </h1>
          <p className="text-cream/50 text-sm max-w-lg mx-auto">
            Browse our full roster of verified celebrities available for bookings worldwide.
          </p>
        </div>

        {/* Grid */}
        <section className="bg-dark py-20 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <CelebrityGrid celebrities={celebrities || []} isAuthenticated={!!user} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
