
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, Globe2 } from 'lucide-react'
import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import config from '@/content/site-config.json'
import { getMessages, pathForLocale, type Locale } from '@/lib/i18n'

const keys: Locale[] = ['ar', 'en', 'fr']

const languageNames: Record<Locale, string> = {
  ar: 'العربية',
  en: 'English',
  fr: 'Français',
}

const navKeys = [
  'team',
  'about',
  'projects',
  'issues',
  'activities',
  'gallery',
  'characters',
  'partners',
  'contact',
] as const

export function SiteHeader({
  locale = 'ar',
}: {
  locale?: Locale
}) {
  const [open, setOpen] = useState(false)

  const router = useRouter()
  const pathname = usePathname()

  const messages = getMessages(locale)
  const prefix = locale === 'ar' ? '' : `/${locale}`

  function changeLocale(nextLocale: Locale) {
    console.log('Selected language:', nextLocale)
    console.log('Current language:', locale)
    console.log('Current path:', pathname)

    if (nextLocale === locale) return

    const newPath = pathForLocale(
      pathname || '/',
      nextLocale
    )

    console.log('New path:', newPath)

    setOpen(false)

    router.push(
      newPath + window.location.search + window.location.hash
    )
  }

  return (
    <header
      className="site-header"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="header-inner">

        {/* Website Logo */}
        <Link
          className="brand"
          href={prefix || '/'}
          aria-label={
            locale === 'ar'
              ? config.name
              : config.englishName
          }
        >
          <Image
            src={config.logo}
            alt={
              locale === 'ar'
                ? config.name
                : config.englishName
            }
            width={208}
            height={59}
            priority
            unoptimized
          />
        </Link>

        {/* Navigation Menu */}
        <nav
          className={`main-nav ${open ? 'is-open' : ''}`}
          aria-label={messages.nav.home}
        >
          {navKeys.map((key) => (
            <Link
              key={key}
              href={`${prefix}/${key}`}
              onClick={() => setOpen(false)}
            >
              {messages.nav[key]}
            </Link>
          ))}

          <Link
            href={`${prefix}/ours`}
            onClick={() => setOpen(false)}
          >
            {messages.nav.ours}
          </Link>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">

          {/* Language Switcher */}
          <div
            className="language-switcher"
            role="group"
            aria-label={messages.languageLabel}
            style={{
              position: 'relative',
              zIndex: 50,
              pointerEvents: 'auto',
            }}
          >
            <Globe2
              size={17}
              aria-hidden="true"
            />

            {keys.map((key) => (
              <button
                className="language-button"
                type="button"
                key={key}
                aria-label={languageNames[key]}
                aria-pressed={locale === key}
                title={languageNames[key]}
                onClick={() => changeLocale(key)}
                style={{
                  cursor: 'pointer',
                  pointerEvents: 'auto',
                }}
              >
                {key.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Contact Button */}
          <Link
            className="header-contact"
            href={`${prefix}/contact`}
          >
            {messages.nav.contact}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="menu-toggle"
            type="button"
            aria-label={
              open
                ? messages.closeMenu
                : messages.openMenu
            }
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

        </div>
      </div>
    </header>
  )
}
