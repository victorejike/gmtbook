import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-black border-t border-gold/20 pt-16 pb-8 px-5 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          <div className="md:col-span-2">
            <div className="font-display text-2xl font-bold text-gold tracking-[0.2em] mb-4">
              GMT<span className="text-cream">BOOKINGS</span>
            </div>
            <p className="text-sm text-cream/50 leading-relaxed max-w-xs mb-6">
              The world's premier celebrity booking platform. Connecting extraordinary talent
              with unforgettable moments worldwide.
            </p>
            {/* Newsletter */}
            <div className="flex gap-0">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-dark-2 border border-gold/25 text-cream text-sm px-4 py-2.5 focus:border-gold focus:outline-none"
              />
              <button className="bg-gold text-black text-xs font-semibold tracking-widest uppercase px-5 hover:bg-gold-light transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-5">Navigate</h4>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/celebrities', 'Celebrities'], ['/#services', 'Services'], ['/#about', 'About']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-cream/50 hover:text-gold transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-5">Services</h4>
            <ul className="space-y-3">
              {['Celebrity Booking', 'Meet & Greet', 'Fan Membership', 'Charity Programs', 'Brand Campaigns'].map(s => (
                <li key={s}><span className="text-sm text-cream/50">{s}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream/40">
            © {year} GMTBOOKINGS · gmtbookings.com · All rights reserved
          </p>
          <div className="flex gap-3">
            {['in', 'tw', 'ig', 'yt'].map(s => (
              <div
                key={s}
                className="w-8 h-8 border border-gold/30 flex items-center justify-center text-gold text-xs font-bold cursor-pointer hover:bg-gold hover:text-black transition-all"
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
