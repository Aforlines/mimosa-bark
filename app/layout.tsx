import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant, Source_Sans_3 } from 'next/font/google'
import './globals.css'

const _cormorant = Cormorant({ subsets: ['latin'], weight: ['500', '600', '700'] })
const _sourceSans = Source_Sans_3({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://mimosabarkusa.org'),
  title: 'Mimosa Bark USA | Natural Dye & Soap-Making Root Bark',
  description:
    'Mimosa Bark USA supplies natural root bark for botanical dyeing and handmade soap. Use code SAVE15 for 15% off. Free shipping in the contiguous US.',
  generator: 'v0.app',
  openGraph: {
    title: 'Mimosa Bark USA',
    description: 'Natural root bark for botanical dye and handmade soap.',
    url: 'https://mimosabarkusa.org',
    siteName: 'Mimosa Bark USA',
    images: ['/images/calumbi-medallion.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
