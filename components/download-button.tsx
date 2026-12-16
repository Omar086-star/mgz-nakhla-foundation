
'use client'

import { useEffect, useState } from 'react'
import type { Locale } from '@/lib/i18n'

const labels = {
  ar: {
    download: 'تحميل العدد PDF',
    count: 'التحميلات على هذا الجهاز',
  },
  en: {
    download: 'Download PDF',
    count: 'Downloads on this device',
  },
  fr: {
    download: 'Télécharger le PDF',
    count: 'Téléchargements sur cet appareil',
  },
}

function DownloadIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 16v4h16v-4" />
    </svg>
  )
}

export function DownloadButton({
  slug,
  pdf,
  locale,
}: {
  slug: string
  pdf: string
  locale: Locale
}) {
  const [count, setCount] = useState(0)

  const storageKey = `8kanoon-downloads-${slug}`
  const text = labels[locale]

  useEffect(() => {
    try {
      const savedCount = localStorage.getItem(storageKey)
      setCount(Number(savedCount) || 0)
    } catch {
      setCount(0)
    }
  }, [storageKey])

  function handleDownload() {
    let newCount = count + 1

    try {
      const savedCount =
        Number(localStorage.getItem(storageKey)) || 0

      newCount = savedCount + 1

      localStorage.setItem(
        storageKey,
        String(newCount)
      )
    } catch {
      // Continue downloading if storage is unavailable.
    }

    setCount(newCount)
  }

  return (
    <div className="magazine-download">

      <a
        href={pdf}
        download={`8-kanoon-${slug}.pdf`}
        onClick={handleDownload}
        className="magazine-download-button"
        style={{ textDecoration: 'none' }}
      >
        <DownloadIcon />

        {text.download}
      </a>

      <div
        className="magazine-download-counter"
        aria-live="polite"
      >
        <DownloadIcon size={17} />

        <span>{text.count}:</span>

        <strong>
          {count.toLocaleString(locale)}
        </strong>
      </div>

    </div>
  )
}
