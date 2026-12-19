import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.jiuxueqian.xin'),
  title: { default: '旧学前 Lab — Four quiet apps by Yann', template: '%s｜旧学前 Lab' },
  description: 'FlakeSnow, iLoveBook, Vellum and TuoTuo. Small, calm iOS apps by Yann.',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#F7F3EA' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
