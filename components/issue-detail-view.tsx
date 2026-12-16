
import Image from 'next/image'
import { SiteShell } from '@/components/site-shell'
import { PrintButton } from '@/components/print-button'
import { DownloadButton } from '@/components/download-button'
import { getMessages, type Locale } from '@/lib/i18n'
import type { Issue } from '@/lib/content'

const labels = {
  ar: {
    read: 'اقرأ العدد الآن',
    print: 'طباعة الصفحة',
  },
  en: {
    read: 'Read the magazine',
    print: 'Print page',
  },
  fr: {
    read: 'Lire le numéro',
    print: 'Imprimer la page',
  },
}

export function IssueDetailView({
  issue,
  locale,
}: {
  issue: Issue
  locale: Locale
}) {
  const messages = getMessages(locale)

  const localized =
    issue.translations?.[locale] ??
    issue.translations?.ar

  const title =
    localized?.title ||
    issue.translations?.ar?.title ||
    issue.title

  const description =
    localized?.description ||
    issue.translations?.ar?.description ||
    issue.description

  return (
    <SiteShell locale={locale}>
      <main
        className="content-page"
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="page-banner">
          <span className="eyebrow">
            {messages.issues.issue} {issue.number}
            {' · '}
            {issue.year}
          </span>

          <h1>{title}</h1>

          {locale !== 'ar' &&
          (!issue.translations?.[locale]?.title ||
            !issue.translations?.[locale]?.description)
            ? <small>{messages.commonNotice}</small>
            : null}

          <p>{description}</p>
        </div>

        <div className="page-content issue-detail">
          <Image
            src={issue.cover}
            alt={`${messages.issues.cover} ${title}`}
            width={640}
            height={800}
            unoptimized
          />

          <div>
            <p>
              {messages.common.publishedDate}: {issue.date}
            </p>

            <p>{description}</p>

            {issue.language === 'ar' ? (
              <p>{messages.common.pdfLanguage}</p>
            ) : null}

            <div className="issue-action-buttons">

              <a
                className="button button-primary"
                href={issue.pdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                {labels[locale].read}
              </a>

              <DownloadButton
                slug={issue.slug}
                pdf={issue.pdf}
                locale={locale}
              />

              <PrintButton
                label={labels[locale].print}
              />

            </div>
          </div>
        </div>
      </main>
    </SiteShell>
  )
}
