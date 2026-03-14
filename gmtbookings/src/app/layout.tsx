import type { Metadata } from 'next'
import { Cormorant_Garamond, Outfit } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-display',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'GMTBOOKINGS — Global Celebrity Booking Platform',
  description:
    'Book world-class celebrities for events, brand campaigns, meet & greets, and exclusive experiences. GMTBOOKINGS connects fans and organizations with top talent worldwide.',
  keywords: ['celebrity booking', 'book celebrity', 'celebrity events', 'VIP experiences', 'gmtbookings'],
  openGraph: {
    title: 'GMTBOOKINGS',
    description: 'Your premier global celebrity booking platform',
    url: 'https://gmtbookings.com',
    siteName: 'GMTBOOKINGS',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="bg-black text-cream font-body antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1A1A1A',
              color: '#F5F0E8',
              border: '1px solid rgba(201,168,76,0.4)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
            },
            success: { iconTheme: { primary: '#C9A84C', secondary: '#111' } },
          }}
        />
      </body>
    </html>
  )
}
