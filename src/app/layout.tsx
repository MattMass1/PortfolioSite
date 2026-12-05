import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import SmoothScroll from '@/components/SmoothScroll'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Matthew | AI & Systems Builder',
  description:
    'Building HIPAA-conscious clinical AI tooling and web infrastructure for Bay Area Chest Physicians, alongside multi-client personal apps and local LLM workflows.',
  openGraph: {
    title: 'Matthew | AI & Systems Builder',
    description:
      'Production healthcare AI systems, web infrastructure, and multi-client personal software in Tampa, FL.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--bg)] text-[var(--ink)]">
        <div className="paper-grain" aria-hidden="true" />
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
