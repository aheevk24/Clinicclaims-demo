import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clinic Claims — OHIP Billing Audit Demo',
  description: 'See how Clinic Claims finds missed OHIP revenue for Ontario surgical clinics.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
