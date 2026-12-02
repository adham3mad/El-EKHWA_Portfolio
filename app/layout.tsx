import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import { I18nProvider } from '@/components/i18n-provider'
import './globals.css'

const plexSans = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex',
  display: 'swap',
})

// Runs before first paint so the saved language and theme never flash.
const preferencesScript = `(function(){try{var d=document.documentElement;if(localStorage.getItem('ekhwa-lang')==='en'){d.lang='en';d.dir='ltr';}if(localStorage.getItem('ekhwa-theme')==='light'){d.classList.remove('dark');}}catch(e){}})();`

export const metadata: Metadata = {
  title: 'AL-EKHWA | مركز الإخوة - صيانة كنترولات مرسيدس أكتروس',
  description:
    'مركز الإخوة بالسنبلاوين لصيانة وإصلاح كنترولات مرسيدس أكتروس من MP1 حتى MP5. Al-Ekhwa Center in Sanbalawein repairs Mercedes-Benz Actros control units from MP1 to MP5.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f6' },
    { media: '(prefers-color-scheme: dark)', color: '#14171d' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark" suppressHydrationWarning>
      <body className={`${plexSans.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
        <I18nProvider>{children}</I18nProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
