import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CelebrityGrid from '@/components/celebrity/CelebrityGrid'
import ContactForm from '@/components/ui/ContactForm'

export default async function HomePage() {
  const supabase = createClient()
  const { data: celebrities } = await supabase
    .from('celebrities')
    .select('*')
    .eq('status', 'active')
    .order('featured', { ascending: false })
    .limit(8)

  const { data: { user } } = await supabase.auth.getUser()

  return (
    <>
      <Navbar />
      <main>
        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="relative min-h-screen flex items-center justify-center text-center px-5 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1208 50%, #0A0A0A 100%)' }}>
          {/* grid overlay */}
          <div className="absolute inset-0 opacity-30"
            style={{ backgroundImage: 'linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 65%)' }} />

          <div className="relative z-10 max-w-4xl mx-auto pt-20">
            <div className="inline-block border border-gold/50 text-gold text-[0.65rem] tracking-[0.4em] uppercase px-5 py-2 mb-10">
              ✦ Global Celebrity Booking Platform
            </div>
            <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] text-cream mb-6">
              Book Your<br />
              <span className="text-gold font-bold">Favorite Celebrity</span>
            </h1>
            <p className="text-cream/55 text-lg font-light leading-relaxed max-w-xl mx-auto mb-10">
              GMTBOOKINGS connects fans, brands, and event organizers with world-class celebrities
              for unforgettable experiences.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="#celebrities" className="btn-gold">Explore Celebrities</a>
              <a href="/auth/register" className="btn-outline">Get Started Free</a>
            </div>

            {/* Stats */}
            <div className="flex gap-12 justify-center mt-20 pt-10 border-t border-gold/15 flex-wrap">
              {[['500+','Celebrities'],['10K+','Bookings Made'],['98%','Satisfaction'],['50+','Countries']].map(([n,l])=>(
                <div key={l} className="text-center">
                  <div className="font-display text-4xl font-bold text-gold">{n}</div>
                  <div className="text-[0.65rem] tracking-[0.2em] uppercase text-cream/40 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ────────────────────────────────────────── */}
        <section id="about" className="bg-dark py-28 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-20 items-center">
            <div>
              <p className="section-tag">✦ Who We Are</p>
              <h2 className="section-title mb-4">Welcome to <span className="text-gold">GMTBOOKINGS</span></h2>
              <div className="gold-line" />
              <p className="text-cream/60 leading-[1.9] text-[0.95rem] mb-8">
                GMTBOOKINGS is a global celebrity booking platform that connects fans and event organizers
                with actors, musicians, athletes, influencers, and public figures worldwide.
              </p>
              <ul className="space-y-4">
                {['Celebrity bookings for events & campaigns','VIP meet & greet experiences','Personalized video messages from stars','Fan membership programs','Charity campaigns with celebrities'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-cream/65">
                    <span className="w-1.5 h-1.5 bg-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[['500+','Verified celebrities across all categories'],['98%','Client satisfaction rate globally'],['10K','Successful bookings completed'],['50+','Countries served worldwide']].map(([n,d])=>(
                <div key={n} className="bg-dark-2 border border-gold/15 p-7 relative overflow-hidden">
                  <div className="font-display text-4xl font-bold text-gold">{n}</div>
                  <p className="text-cream/50 text-sm mt-1 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICES ─────────────────────────────────────── */}
        <section id="services" className="bg-black py-28 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <p className="section-tag">✦ What We Offer</p>
            <h2 className="section-title mb-4">Our <span className="text-gold">Services</span></h2>
            <div className="gold-line" />
            <div className="grid md:grid-cols-4 border border-gold/15 mt-4" style={{ borderWidth: '1px' }}>
              {[
                { n:'01', icon:'🎬', title:'Celebrity Booking', desc:'Book celebrities for private events, corporate campaigns, brand endorsements, and live concerts worldwide.' },
                { n:'02', icon:'✨', title:'Meet & Greet', desc:'Exclusive opportunities to meet celebrities in person or virtually. VIP experiences tailored to you.' },
                { n:'03', icon:'👑', title:'Fan Membership', desc:'Join the GMTBOOKINGS fan club for exclusive content, early access, and priority booking.' },
                { n:'04', icon:'❤️', title:'Charity Programs', desc:'Support global charity projects led by your favorite celebrities. Make an impact while connecting with stars.' },
              ].map((s, i) => (
                <div key={s.n} className="relative bg-dark p-10 border-r border-gold/10 last:border-r-0 group hover:bg-dark-2 transition-colors duration-300 overflow-hidden">
                  <div className="absolute top-6 right-6 font-display text-5xl text-gold/6 font-bold">{s.n}</div>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-500" />
                  <div className="w-12 h-12 border border-gold/35 flex items-center justify-center text-xl mb-7">{s.icon}</div>
                  <h3 className="font-display text-2xl font-light text-cream mb-3">{s.title}</h3>
                  <p className="text-sm text-cream/50 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CELEBRITIES ──────────────────────────────────── */}
        <section id="celebrities" className="bg-dark py-28 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <p className="section-tag">✦ Our Roster</p>
            <h2 className="section-title mb-4">Explore <span className="text-gold">Celebrities</span></h2>
            <div className="gold-line" />
            <CelebrityGrid celebrities={celebrities || []} isAuthenticated={!!user} />
            <div className="text-center mt-12">
              <a href="/celebrities" className="btn-outline">View All Celebrities →</a>
            </div>
          </div>
        </section>

        {/* ── VIP FEATURES ─────────────────────────────────── */}
        <section className="bg-black py-28 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <p className="section-tag">✦ Membership Benefits</p>
            <h2 className="section-title mb-4">VIP <span className="text-gold">Features</span></h2>
            <div className="gold-line" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-4">
              {[
                { emoji:'⚡', title:'Priority Access', desc:'First in line for celebrity bookings and exclusive events' },
                { emoji:'🔐', title:'Exclusive Content', desc:'Behind-the-scenes content from your favorite stars' },
                { emoji:'💎', title:'VIP Offers', desc:'Exclusive deals and discounts for premium members' },
                { emoji:'🌟', title:'Charity Programs', desc:'Participate in celebrity-led global charity initiatives' },
              ].map(f => (
                <div key={f.title} className="bg-dark border border-gold/10 p-10 text-center hover:border-gold/40 transition-all duration-300 cursor-default group">
                  <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">{f.emoji}</div>
                  <h3 className="font-display text-xl font-light text-cream mb-3">{f.title}</h3>
                  <p className="text-sm text-cream/50 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────── */}
        <section className="bg-dark py-28 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <p className="section-tag">✦ What Clients Say</p>
            <h2 className="section-title mb-4">Client <span className="text-gold">Testimonials</span></h2>
            <div className="gold-line" />
            <div className="grid md:grid-cols-3 gap-5 mt-4">
              {[
                { stars:5, text:'GMTBOOKINGS made our brand launch unforgettable. The celebrity was perfect for our audience and the whole process was seamless.', name:'Sarah Mitchell', role:'Marketing Director, Nova Brands', init:'SM' },
                { stars:5, text:'I got to meet my favorite actor through the VIP meet & greet. The team handled everything professionally. Truly a dream come true.', name:'James Kowalski', role:'Fan Member', init:'JK' },
                { stars:5, text:'Booked a celebrity for our charity gala and the impact was immense. GMTBOOKINGS is the gold standard for celebrity booking platforms.', name:'Amara Osei', role:'Event Organizer, Lagos', init:'AO' },
              ].map(t => (
                <div key={t.name} className="bg-dark-2 border border-gold/10 p-8 relative overflow-hidden hover:border-gold/30 transition-colors">
                  <div className="absolute top-4 right-6 font-display text-8xl text-gold/8 leading-none">"</div>
                  <div className="text-gold tracking-widest mb-4">{Array(t.stars).fill('★').join('')}</div>
                  <p className="text-sm text-cream/60 leading-[1.9] mb-6">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-gold/40 flex items-center justify-center font-display font-bold text-gold text-sm">
                      {t.init}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-cream">{t.name}</p>
                      <p className="text-xs text-cream/40">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="py-28 px-5 text-center border-y border-gold/20"
          style={{ background: 'linear-gradient(135deg, #111 0%, #1a1208 50%, #111 100%)' }}>
          <div className="max-w-2xl mx-auto">
            <p className="section-tag justify-center">✦ Ready to Begin</p>
            <h2 className="font-display text-5xl font-light text-cream mb-6">
              Create <span className="text-gold">Unforgettable</span><br />Celebrity Experiences
            </h2>
            <p className="text-cream/50 mb-10">Join thousands of fans, brands and event organizers who trust GMTBOOKINGS.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="#celebrities" className="btn-gold">Book a Celebrity</a>
              <a href="#contact" className="btn-outline">Contact Us</a>
            </div>
          </div>
        </section>

        {/* ── CONTACT ──────────────────────────────────────── */}
        <section id="contact" className="bg-dark py-28 px-5 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <p className="section-tag">✦ Get In Touch</p>
            <h2 className="section-title mb-4">Contact <span className="text-gold">Us</span></h2>
            <div className="gold-line" />
            <div className="grid md:grid-cols-2 gap-20 mt-4">
              <div>
                <h3 className="font-display text-2xl font-light text-cream mb-2">Let's make something extraordinary</h3>
                <p className="text-sm text-cream/50 mb-10">Have a celebrity in mind? Planning an event? We're here to help.</p>
                {[
                  { icon:'✉', label:'Email', val:'info@gmtbookings.com' },
                  { icon:'📞', label:'Phone', val:'+1 800 GMT BOOK' },
                  { icon:'📍', label:'Location', val:'Global Operations · Available Worldwide' },
                ].map(c => (
                  <div key={c.label} className="flex gap-4 items-start mb-7">
                    <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">{c.icon}</div>
                    <div>
                      <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-0.5">{c.label}</p>
                      <p className="text-sm text-cream/65">{c.val}</p>
                    </div>
                  </div>
                ))}
                <div className="bg-dark-2 border border-gold/15 p-7 text-center mt-8">
                  <p className="font-display text-lg text-gold mb-2">Operating Hours</p>
                  <p className="text-sm text-cream/50">Mon – Fri: 9AM – 8PM EST</p>
                  <p className="text-sm text-cream/50">Saturday: 10AM – 5PM EST</p>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
