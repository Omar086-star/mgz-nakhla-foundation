import Link from 'next/link'
import Image from 'next/image'
import characters from '@/content/characters/characters.json'
import config from '@/content/site-config.json'
import { IssueBrowser } from '@/components/issue-browser'
import { getEntries, getIssues } from '@/lib/content'
import { getMessages, localizedValue, type Locale } from '@/lib/i18n'
import { AboutContent } from '@/components/about-content'

type LocalizedEntry = { id?:string; slug?:string; name?:string; title?:string; date?:string; location?:string; category?:string; image?:string; cover?:string; photo?:string; shortDescription?:string; description?:string; position?:string; department?:string; logo?:string; file?:string; translations?: Partial<Record<Locale, Partial<Record<'title'|'name'|'shortDescription'|'description'|'position'|'department'|'location', string>>>> }

export function ContentPage({ section, locale = 'ar' }: { section: string; locale?: Locale }) {
  const messages = getMessages(locale)
  const page = messages.pages[section] ?? messages.pages.about
  const data = {
    title: localizedValue(page.title, locale, messages.pages[section]?.title ?? section),
    intro: localizedValue(page.intro, locale, messages.pages[section]?.intro ?? ''),
    body: localizedValue(page.body, locale, messages.pages[section]?.body ?? ''),
  }
  const collection = ['activities','projects','team','gallery','downloads','partners'].includes(section) ? section : ''
  const entries = (collection ? getEntries(collection) : []) as LocalizedEntry[]
  const prefix = locale === 'ar' ? '' : `/${locale}`
  return <main className="content-page" dir={locale === 'ar' ? 'rtl' : 'ltr'}><div className="page-banner"><span className="eyebrow">8 كانون · {messages.common.magazineForEveryChild}</span><h1>{data.title}</h1><p>{data.intro}</p></div><div className="page-content">
    {section === 'issues' ? <IssueBrowser issues={getIssues()} locale={locale} /> : null}
    {entries.length > 0 ? <div className="local-content-grid">{entries.map((entry,index) => {
      const translation = entry.translations?.[locale] ?? entry.translations?.ar
      const exactTranslation = entry.translations?.[locale]
      const hasTranslation = locale === 'ar' || Boolean(exactTranslation && (!(entry.title || entry.name) || exactTranslation.title || exactTranslation.name) && (!(entry.shortDescription || entry.description) || exactTranslation.shortDescription || exactTranslation.description) && (!(entry.position || entry.department) || exactTranslation.position || exactTranslation.department) && (!entry.location || exactTranslation.location))
      const title = translation?.title || translation?.name || entry.title || entry.name || messages.nav[section]
      const description = translation?.shortDescription || translation?.description || entry.shortDescription || entry.description || ''
      const position = translation?.position || translation?.department || entry.position || entry.department
      const location = translation?.location || entry.location
      const image = entry.image || entry.cover || entry.photo || entry.logo
      return <article className="local-content-card" key={entry.id || entry.slug || `${title}-${index}`}>{image?<div className="local-content-image"><Image src={image} alt={title} fill unoptimized sizes="(max-width: 650px) 90vw, 340px"/></div>:null}<div className="local-content-body">{entry.date?<span>{entry.date}</span>:null}<h2>{title}</h2>{!hasTranslation ? <small>{messages.commonNotice}</small> : null}{position?<strong>{position}</strong>:null}{location?<span>{location}</span>:null}<p>{description}</p>{entry.file ? <a className="text-link" href={entry.file} download>{messages.common.download} ↗</a> : null}</div></article>
    })}</div>:null}
    {section === 'characters' ? <div className="character-grid character-page-grid">{characters.map((character,index) => {const text = messages.home.characterDescriptions[character.id] ?? {name:character.name,field:character.field,description:character.description}; return <article className={`character-card character-${(index%4)+1}`} key={character.id}><div className="character-image"><Image src={character.image} alt={text.name} fill unoptimized sizes="(max-width: 650px) 45vw, 220px"/></div><div className="character-caption"><strong>{text.name}</strong>{locale !== 'ar' && !messages.home.characterDescriptions[character.id] ? <small>{messages.commonNotice}</small> : null}<span>{text.field}</span><p>{text.description}</p></div></article>})}</div>:null}
    {section === 'contact' ? <div className="contact-panel"><p>{messages.common.email}</p><a className="contact-email" href={`mailto:${config.email}`}>{config.email}</a><p>{messages.common.phone}</p><a href={`tel:${config.phone}`}>{config.phone}</a><div className="hero-actions"><a className="button button-primary" href={`mailto:${config.email}`}>{messages.common.emailUs}</a></div></div>:null}
    {section === 'faq' ? <div className="faq-list">{messages.faq.map((item)=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>:null}
    

{section === 'about' ? (
  <AboutContent locale={locale} />
) : null}

    {section === 'legal' ? <div className="about-content"><p>{data.body.replace('{rna}', config.organization.rna)}</p></div>:null}
    {['issues','characters','faq','contact','about','legal'].includes(section)||entries.length>0 ? null : <div className="empty-state"><h2>{data.body}</h2><p>{messages.common.empty}</p>{section==='activities' && <Link className="text-link" href={`${prefix}/issues`}>{messages.common.browseIssues} ↗</Link>}</div>}
  </div></main>
}
