import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  title: 'SkyMediaSoft — Partner Teknologi untuk Bisnis Anda',
  description: 'Partner software house untuk membangun website, aplikasi, dan sistem digital yang membantu bisnis berkembang.',
}

export const viewport: Viewport = { themeColor: '#073e3d', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" className="bg-background"><body className={`${manrope.variable} font-sans antialiased`}>{children}</body></html>
}
