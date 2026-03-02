import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hargrove & Calloway LLP — Distinguished Legal Counsel',
  description: 'Premier litigation and counsel serving individuals and businesses with distinction since 1987.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  )
}
