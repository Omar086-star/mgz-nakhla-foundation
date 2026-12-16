import type { MetadataRoute } from 'next'
import config from '@/content/site-config.json'
import { getIssues } from '@/lib/content'
export const dynamic = 'force-static'
const routes = ['', 'about','team','projects','issues','activities','gallery','characters','partners','contact','ours','downloads','faq','legal','privacy','cookies','terms','copyright']
const locales = ['ar','en','fr'] as const
function localizedPath(locale: typeof locales[number], route: string) { const prefix = locale === 'ar' ? '' : `/${locale}`; return `${config.domain}${prefix}/${route}${route ? '/' : ''}` }
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routes.flatMap((route) => locales.map((locale) => ({
    url: localizedPath(locale, route),
    lastModified: new Date(),
    changeFrequency: (route === '' ? 'monthly' : 'yearly') as 'monthly'|'yearly',
    priority: route === '' ? (locale === 'ar' ? 1 : 0.8) : 0.6,
    alternates: { languages: Object.fromEntries(locales.map((language) => [language, localizedPath(language, route)])) },
  })))
  const issuePages = getIssues().flatMap((issue) => locales.map((locale) => ({
    url: `${config.domain}${locale === 'ar' ? '' : `/${locale}`}/issues/${issue.slug}/`,
    lastModified: new Date(issue.date),
    changeFrequency: 'yearly' as const,
    priority: 0.65,
    alternates: { languages: Object.fromEntries(locales.map((language) => [language, `${config.domain}${language === 'ar' ? '' : `/${language}`}/issues/${issue.slug}/`])) },
  })))
  return [...pages,...issuePages]
}
