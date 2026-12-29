import { type Metadata } from 'next'

import { RootLayout } from '@/components/RootLayout'

import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    template: '%s - RLabs',
    default: 'RLabs - Riz’s Personal AI, Cloud & Full-Stack Lab',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full bg-surface-inverted text-base antialiased"
    >
      <body className="flex min-h-full flex-col">
        <RootLayout>{children}</RootLayout>
      </body>
    </html>
  )
}
