import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import StarsWrapper from './StarsWrapper'
import Navbar from '@/components/main/Navbar'
import { Analytics } from '@vercel/analytics/next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'My personal portfolio website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StarsWrapper />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  )
}