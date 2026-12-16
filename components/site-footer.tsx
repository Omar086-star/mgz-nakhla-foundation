
import Image from 'next/image'
import Link from 'next/link'
import config from '@/content/site-config.json'
import { getMessages, type Locale } from '@/lib/i18n'

const footerLabels = {
  ar: 'تابعونا على مواقع التواصل الاجتماعي',
  en: 'Follow us on social media',
  fr: 'Suivez-nous sur les réseaux sociaux',
}

const quickLinks = [
  'about',
  'issues',
  'activities',
  'characters',
  'partners',
  'contact',
] as const

function SocialIcon({ name }: { name: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      {name === 'Facebook' && (
        <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1z" />
      )}

      {name === 'Instagram' && (
        <>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.5" cy="6.5" r="1.2" />
        </>
      )}

      {name === 'YouTube' && (
        <>
          <rect
            x="2"
            y="5"
            width="20"
            height="14"
            rx="4"
          />
          <path
            d="M10 8.5L16 12L10 15.5Z"
            fill="#FF0000"
          />
        </>
      )}

      {name === 'LinkedIn' && (
        <>
          <circle cx="5" cy="5" r="2" />
          <path d="M3 9h4v12H3zM10 9h4v2c1-1.5 2-2 4-2 3 0 4 2 4 5v7h-4v-7c0-1.5-.5-2-2-2s-2 1-2 2v7h-4z" />
        </>
      )}

      {name === 'X' && (
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zM17.61 20.644h2.039L6.488 3.24H4.3z" />
      )}
    </svg>
  )
}

export function SiteFooter({
  locale = 'ar',
}: {
  locale?: Locale
}) {
  const messages = getMessages(locale)
  const prefix = locale === 'ar' ? '' : `/${locale}`
  const year = new Date().getFullYear()

  const configuredSocials =
    config.social as Record<string, string>

  const youtubeUrl =
    Object.entries(configuredSocials).find(
      ([name]) => name.toLowerCase() === 'youtube'
    )?.[1] || ''

  const socials = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/share/1DX322Zcyx/',
      color: '#1877F2',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/8kanoon.maga/',
      color: '#E1306C',
    },
    {
      name: 'YouTube',
      url: youtubeUrl,
      color: '#FF0000',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/company/8kanoon-maga/',
      color: '#0A66C2',
    },
    {
      name: 'X',
      url: 'https://x.com/8kanoon_maga',
      color: '#111111',
    },
  ].filter((social) => Boolean(social.url))

  return (
    <footer
      className="site-footer"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="footer-main">

        {/* Magazine Logo */}
        <div className="footer-brand">
          <Link href={prefix || '/'}>
            <Image
              src={config.logo}
              alt={
                locale === 'ar'
                  ? config.name
                  : config.englishName
              }
              width={210}
              height={60}
              unoptimized
            />
          </Link>

          <p>{messages.home.slogan}</p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h2>{messages.common.quickLinks}</h2>

          <div>
            {quickLinks.map((key) => (
              <Link
                key={key}
                href={`${prefix}/${key}`}
              >
                {messages.nav[key]}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h2>{messages.nav.contact}</h2>

          <a href={`mailto:${config.email}`}>
            {config.email}
          </a>

          <a
            href={`tel:${config.phone}`}
            dir="ltr"
          >
            {config.phone}
          </a>

          {/* Social Media Icons */}
          <div style={{ marginTop: '22px' }}>

            <h3
              style={{
                fontSize: '15px',
                fontWeight: 600,
                marginBottom: '14px',
              }}
            >
              {footerLabels[locale]}
            </h3>

            <div
              className="footer-social-icons"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="footer-social-icon"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    flexShrink: 0,
                    borderRadius: '50%',
                    backgroundColor: social.color,
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    boxShadow:
                      '0 4px 10px rgba(0,0,0,0.15)',
                    transition:
                      'transform 0.2s ease',
                  }}
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Copyright and Legal Links */}
      <div className="footer-bottom">
        <span>
          © {year} {messages.footer.copyright}
        </span>

        <div>
          <Link href={`${prefix}/privacy`}>
            {messages.footer.privacy}
          </Link>

          <Link href={`${prefix}/legal`}>
            {messages.footer.legal}
          </Link>

          <Link href={`${prefix}/faq`}>
            {messages.nav.faq}
          </Link>
        </div>
      </div>
    </footer>
  )
}
