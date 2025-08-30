import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SkillGapApp',
  description: 'Next-generation learning management to close skills gaps.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
