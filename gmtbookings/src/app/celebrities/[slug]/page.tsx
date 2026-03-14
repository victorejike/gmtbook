import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import BookNowButton from './BookNowButton'
import { getCategoryEmoji } from '@/lib/utils'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props) {
  const supabase = createClient()
  const { data } = await supabase.from('celebrities').select('name, bio').eq('slug', params.slug).single()
  if (!data) return { title: 'Not Found' }
  return { title: `${data.name} — GMTBOOKINGS`, description: data.bio }
}

export default async function CelebrityProfilePage({ params }: Props) {
  const supabase = createClient()
  const { data: celebrity } = await supabase
    .from('celebrities')
    .select('*')
    .eq('slug', params.slug)
    .eq('status', 'active')
    .single()

  if (!celebrity) notFound()

  const { data: { user } } = await supabase.auth.getUser()

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <div className="pt-24 pb-14 px-5 md:px-10 border-b border-gold/15"
          style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1208 60%, #111 100%)' }}>
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-10 items-end">
            {/* Avatar */}
            <div className="w-44 h-52 flex-shrink-0 border-2 border-gold/50 overflow-hidden relative bg-dark-3">
              {celebrity.image_url ? (
                <Image src={celebrity.image_url} alt={celebrity.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-7xl text-gold/30">
                  {getCategoryEmoji(celebrity.category)}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="pb-2">
              <div className="inline-block border border-gold/30 bg-gold/5 text-gold text-[0.65rem] tracking-[0.3em] uppercase px-4 py-1.5 mb-4">
                {celebrity.category}
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-light text-cream leading-none mb-4">
                {celebrity.name}
              </h1>
              {celebrity.nationality && (
                <p className="text-sm text-cream/40 tracking-wider">{celebrity.nationality}</p>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="bg-dark px-5 md:px-10 py-16">
          <div className="max-w-[1400px] mx-auto grid md:grid-cols-3 gap-12">
            {/* Left: bio + services */}
            <div className="md:col-span-2 space-y-12">
              <div>
                <h2 className="font-display text-3xl font-light text-cream mb-4">About</h2>
                <p className="text-cream/65 leading-[1.9] text-[0.95rem]">
                  {celebrity.bio || 'Biography coming soon.'}
                </p>
              </div>

              {celebrity.services && celebrity.services.length > 0 && (
                <div>
                  <h2 className="font-display text-3xl font-light text-cream mb-5">Services Available</h2>
                  <div className="flex flex-wrap gap-3">
                    {celebrity.services.map((s: string) => (
                      <span key={s} className="bg-dark-2 border border-gold/20 text-cream/65 px-4 py-2 text-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: booking card */}
            <div>
              <div className="bg-dark-2 border border-gold/25 p-8 sticky top-24">
                <h3 className="font-display text-2xl font-light text-cream mb-5">Book {celebrity.name.split(' ')[0]}</h3>
                <div className="font-display text-3xl text-gold font-bold mb-1">{celebrity.fee_range}</div>
                <p className="text-xs text-cream/40 mb-7">per appearance · varies by event type</p>

                <BookNowButton celebrity={celebrity} isAuthenticated={!!user} />

                <p className="text-[0.65rem] text-cream/30 text-center mt-4 tracking-wider">
                  Response within 24 hours
                </p>

                <div className="border-t border-gold/10 mt-6 pt-6 space-y-2">
                  <p className="text-xs text-cream/40">✓ Verified celebrity profile</p>
                  <p className="text-xs text-cream/40">✓ Secure booking process</p>
                  <p className="text-xs text-cream/40">✓ Dedicated booking manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="bg-black border-t border-gold/10 py-8 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <Link href="/celebrities" className="text-gold/60 hover:text-gold text-sm tracking-wider transition-colors">
              ← Back to All Celebrities
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
