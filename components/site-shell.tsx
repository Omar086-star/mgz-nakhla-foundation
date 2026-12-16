import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
export function SiteShell({children,locale='ar'}:{children:React.ReactNode;locale?:'ar'|'en'|'fr'}) { return <div lang={locale} dir={locale==='ar'?'rtl':'ltr'} className="site-locale"><SiteHeader locale={locale}/>{children}<SiteFooter locale={locale}/></div> }
