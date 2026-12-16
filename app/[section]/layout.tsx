import { SiteShell } from '@/components/site-shell'
export default async function ArabicSectionLayout({children,params}:{children:React.ReactNode;params:Promise<{section:string}>}) { await params; return <SiteShell>{children}</SiteShell> }
