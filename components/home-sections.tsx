import Image from 'next/image'
import Link from 'next/link'
import characters from '@/content/characters/characters.json'
import config from '@/content/site-config.json'
import { getMessages, type Locale } from '@/lib/i18n'

const banner = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aboutus-IjPezVn8bAwUWbCJdNWP5XZscABQ7B.jpg'
const activity = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/activity-iKEnZPHIQ20poirGMkDDmFh922xGcj.jpg'
const slide = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slider1-HISsGt0yRmPaoIETKgnSYXKxV1bVKV.jpg'

export function HomePage({ locale = 'ar' }: { locale?: Locale }) {
  const messages = getMessages(locale)
  const copy = messages.home
  const prefix = locale === 'ar' ? '' : `/${locale}`
  const organizationSchema = { '@context':'https://schema.org', '@type':'Organization', name:config.organization.name, url:config.domain, email:config.email, telephone:config.phone, address:{'@type':'PostalAddress',addressCountry:config.organization.country} }
  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema)}}/>
      <section className="hero-shell">
        <div className="hero-copy">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1>{copy.welcome}</h1>
          <p>{copy.intro}</p>
          <p className="hero-slogan">{copy.slogan}</p>
          <div className="hero-actions"><Link className="button button-primary" href={`${prefix}/issues`}>{copy.browse}</Link><Link className="button button-light" href={`${prefix}/about`}>{copy.aboutCta}</Link></div>
          <div className="hero-extra"><Link href={config.videoUrl || `${prefix}/gallery`}>{copy.storyVideo} ↗</Link><Link href={config.youtubeUrl || `${prefix}/gallery`}>{copy.youtube} ↗</Link></div>
        </div>
<div className="hero-art" style={{ position: "relative", overflow: "hidden" }}>
 
<video
  key="hero-video"
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  controls
  style={{
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    objectPosition: "center",
    backgroundColor: "#FF5000",
    zIndex: 5,
    display: "block",
  }}
>

    <source src="/videos/sss.mp4" type="video/mp4" />
  </video>

  <div
    className="hero-sticker"
    style={{ position: "absolute", zIndex: 6 }}
  >
    <span>8</span>
    <small>كانون</small>
  </div>
</div>        <div className="hero-bottomline"><span>{copy.strapline}</span><span>{copy.slogan}</span></div>
      </section>
      <section className="section-wrap latest-section" id="issues">
        <div className="section-heading"><div><span className="eyebrow">{copy.library}</span><h2>{copy.discover}</h2></div><Link className="text-link" href={`${prefix}/issues`}>{copy.allIssues} ↗</Link></div>
        <div className="feature-issue">
          <div className="feature-visual"><Image src={slide} alt={copy.altReading} fill unoptimized sizes="(max-width: 800px) 100vw, 52vw" /></div>
          <div className="feature-copy"><span className="pill">{copy.forEveryChild}</span><h3>{copy.smallWorld}</h3><p>{copy.libraryText}</p><Link className="button button-primary" href={`${prefix}/issues`}>{copy.visitLibrary}</Link><small>{copy.availability}</small></div>
        </div>
      </section>
      <section className="activity-band" dir={locale === 'ar' ? 'rtl' : 'ltr'}><div className="activity-photo"><Image src={activity} alt={copy.altActivity} fill unoptimized sizes="(max-width: 800px) 100vw, 55vw" /></div><div className="activity-copy"><span className="eyebrow">{messages.nav.activities}</span><h2>{copy.activityTitle}</h2><p>{copy.activityText}</p><Link className="button button-light" href={`${prefix}/activities`}>{copy.exploreActivities} ↗</Link></div></section>
      <section className="section-wrap characters-section"><div className="section-heading"><div><span className="eyebrow">{copy.friends}</span><h2>{copy.charactersTitle}</h2></div><Link className="text-link" href={`${prefix}/characters`}>{copy.meet} ↗</Link></div><div className="character-grid">{characters.slice(0,4).map((character,index) => {const local = copy.characterDescriptions[character.id] ?? {name:character.name,field:character.field,description:character.description}; return <Link href={`${prefix}/characters`} className={`character-card character-${index+1}`} key={character.id}><div className="character-image"><Image src={character.image} alt={local.name} fill unoptimized sizes="(max-width: 650px) 45vw, 220px" /></div><div className="character-caption"><strong>{local.name}</strong>{locale !== 'ar' && !copy.characterDescriptions[character.id] ? <small>{messages.commonNotice}</small> : null}<span>{local.field}</span></div></Link>})}</div></section>
      <section className="about-strip"><div><span className="eyebrow">{messages.nav.about}</span><h2>{copy.aboutTitle}</h2><p>{copy.aboutText}</p><Link className="button button-primary" href={`${prefix}/about`}>{copy.ourStory} ↗</Link></div><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/personage3-ZmXOtQRYk4w28WSpY4YHCm1flhjfLm.jpg" alt={copy.altCharacter} width={300} height={390} unoptimized /></section>
    </main>
  )
}
