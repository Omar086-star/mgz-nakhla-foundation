import ar from '@/content/translations/ar.json'
import en from '@/content/translations/en.json'
import fr from '@/content/translations/fr.json'

export type Locale = 'ar' | 'en' | 'fr'
export const locales: Locale[] = ['ar', 'en', 'fr']
export const localeDirection: Record<Locale, 'rtl' | 'ltr'> = { ar: 'rtl', en: 'ltr', fr: 'ltr' }

type PageCopy = { title: string; intro: string; body: string }
type Catalog = {
  localeName: string
  commonNotice: string
  languageLabel: string
  openMenu: string
  closeMenu: string
  meta: { description: string }
  nav: Record<string, string>
  home: Record<string, any>
  pages: Record<string, PageCopy>
  common: Record<string, string>
  footer: Record<string, string>
  issues: Record<string, string>
  faq: Array<{ question: string; answer: string }>
}
const catalogs: Record<Locale, Catalog> = {
  ar: ar as Catalog,
  en: en as Catalog,
  fr: fr as Catalog,
}

export function getMessages(locale: Locale): Catalog {
  return catalogs[locale] ?? catalogs.ar
}

export function localizedValue<T>(value: T | Partial<Record<Locale, T>> | undefined, locale: Locale, fallback: T): T {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const localized = value as Partial<Record<Locale, T>>
    return localized[locale] ?? localized.ar ?? fallback
  }
  return (value as T | undefined) ?? fallback
}

export function pathForLocale(pathname: string, locale: Locale): string {
  const segments = pathname.split('/').filter(Boolean)
  if (segments[0] === 'en' || segments[0] === 'fr') segments.shift()
  const path = segments.join('/')
  const prefix = locale === 'ar' ? '' : `/${locale}`
  const destination = `${prefix}/${path}`.replace(/\/{2,}/g, '/')
  return destination === '/' ? '/' : `${destination.replace(/\/$/, '')}/`
}
