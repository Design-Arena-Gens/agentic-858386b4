import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GMB Lead Generator',
  description: 'Generate leads from Google My Business listings',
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
