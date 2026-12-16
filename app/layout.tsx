import type { Metadata, Viewport } from 'next'
import config from '@/content/site-config.json'
import { LocaleDocument } from '@/components/locale-document'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(config.domain),
  title: { default: config.name, template: `%s | ${config.name}` },
  description: config.slogan,
  openGraph: { title: config.name, description: config.slogan, url: config.domain, siteName: config.name, locale: 'ar_SY', type: 'website', images: [config.logo] },
  alternates: { languages: { 'x-default': `${config.domain}/`, ar: `${config.domain}/`, en: `${config.domain}/en/`, fr: `${config.domain}/fr/` } },
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { themeColor: '#4212c7', colorScheme: 'light' }
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl" className="bg-background"><body className="font-sans antialiased"><LocaleDocument />{children}</body></html> }
