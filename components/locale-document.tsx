'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import { localeDirection, type Locale } from '@/lib/i18n'

export function LocaleDocument() {
  const pathname = usePathname()
  useLayoutEffect(() => {
    const locale: Locale = pathname.split('/')[1] === 'en' ? 'en' : pathname.split('/')[1] === 'fr' ? 'fr' : 'ar'
    document.documentElement.lang = locale
    document.documentElement.dir = localeDirection[locale]
  }, [pathname])
  return null
}
