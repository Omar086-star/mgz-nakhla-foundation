
'use client'

import { useMemo, useState } from 'react'
import { Search, BookOpen } from 'lucide-react'
import { DownloadButton } from '@/components/download-button'
import { getMessages, type Locale } from '@/lib/i18n'
import type { Issue } from '@/lib/content'

export function IssueBrowser({
  issues,
  locale = 'ar',
}: {
  issues: Issue[]
  locale?: Locale
}) {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('all')

  const messages = getMessages(locale)
  const copy = messages.issues

  const years = [
    ...new Set(
      issues.map((issue) => String(issue.year))
    ),
  ].sort().reverse()

  const visible = useMemo(
    () =>
      issues
        .filter((issue) => {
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
            (year === 'all' ||
              String(issue.year) === year) &&
            `${title} ${issue.number} ${description}`
              .toLowerCase()
              .includes(query.toLowerCase())
          )
        })
        .sort((a, b) =>
          b.date.localeCompare(a.date)
        ),
    [issues, query, year, locale]
  )

  const prefix =
    locale === 'ar' ? '' : `/${locale}`

  return (
    <div className="archive-content">

      {/* Search and year filter */}
      <div className="archive-controls">

        <label className="search-field">
          <Search size={18} aria-hidden="true" />

          <span className="sr-only">
            {copy.label}
          </span>

          <input
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            placeholder={copy.search}
          />
        </label>

        <label className="year-filter">
          {copy.year}

          <select
            value={year}
            onChange={(event) =>
              setYear(event.target.value)
            }
          >
            <option value="all">
              {copy.all}
            </option>

            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

      </div>

      {/* Magazine issues */}
      {visible.length ? (
        <div className="issue-grid">

          {visible.map((issue) => {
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
              <article
                className="issue-card"
                key={issue.id}
              >

                {/* Magazine cover */}
                <a
                  href={issue.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={issue.cover}
                    alt={`${copy.cover} ${title}`}
                    loading="lazy"
                  />
                </a>

                {/* Magazine information */}
                <div className="issue-card-body">

                  <span>
                    {copy.issue} {issue.number}
                    {' · '}
                    {issue.year}
                  </span>

                  <h2>{title}</h2>

                  {locale !== 'ar' &&
                  (!issue.translations?.[locale]?.title ||
                    !issue.translations?.[locale]?.description)
                    ? (
                      <small>
                        {messages.commonNotice}
                      </small>
                    )
                    : null}

                  <p>{description}</p>

                  {issue.language === 'ar' ? (
                    <small>
                      {messages.common.pdfLanguage}
                    </small>
                  ) : null}

                  {/* Read and download buttons */}
                  <div className="issue-card-actions">

                    <a
                      className="issue-read-button"
                      href={`${prefix}/issues/${issue.slug}`}
                      aria-label={`${copy.read}: ${title}`}
                    >
                      <BookOpen
                        size={20}
                        aria-hidden="true"
                      />

                      {copy.read}
                    </a>

                    <DownloadButton
                      slug={issue.slug}
                      pdf={issue.pdf}
                      locale={locale}
                    />

                  </div>

                </div>
              </article>
            )
          })}

        </div>
      ) : (
        <div className="empty-state">

          <span className="empty-icon">
            <BookOpen size={25} />
          </span>

          <h2>
            {query ? copy.results : copy.empty}
          </h2>

          <p>
            {query ? copy.noResults : copy.hint}
          </p>

        </div>
      )}

    </div>
  )
}
