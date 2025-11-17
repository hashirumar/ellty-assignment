import type { Metadata } from 'next'
import { Geist, Geist_Mono, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: '--font-montserrat'
});

export const metadata: Metadata = {
  title: 'Ellty – Best Virtual Data Room for Startups & Investors',
  description:
    'Secure document sharing for startup fundraising and VC due diligence. A free DocSend alternative with virtual data rooms, pitch deck analytics, and deal rooms.',
  applicationName: 'Ellty',
  keywords: [
    'Ellty',
    'virtual data room',
    'startup fundraising',
    'due diligence',
    'DocSend alternative',
    'pitch deck analytics',
    'deal rooms',
    'secure document sharing'
  ],
  openGraph: {
    title: 'Ellty – Best Virtual Data Room for Startups & Investors',
    description:
      'Secure document sharing for startup fundraising and VC due diligence. A free DocSend alternative with virtual data rooms, pitch deck analytics, and deal rooms.',
    url: 'https://ellty.com',
    siteName: 'Ellty',
    images: [
      {
        url: '/ellty.png', // you can add your OG image here
        width: 1200,
        height: 630,
        alt: 'Ellty Virtual Data Room',
      },
    ],
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/ellty.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/ellty.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/ellty.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/ellty.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
