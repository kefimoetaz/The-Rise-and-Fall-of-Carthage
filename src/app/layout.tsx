import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Rise and Fall of Carthage',
  description: 'An interactive journey through the history of ancient Carthage',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}