import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import config from '@/content/site-config.json'
import { ContentPage } from '@/components/content-page'
import { getMessages } from '@/lib/i18n'

const sections = ['about','team','projects','issues','activities','gallery','characters','partners','contact','ours','downloads','faq','legal','privacy','cookies','terms','copyright'] as const
export function generateStaticParams() { return sections.map((section)=>({section})) }
export async function generateMetadata({params}:{params:Promise<{section:string}>}):Promise<Metadata> {
  const {section}=await params
  const messages=getMessages('en')
  const title=messages.pages[section]?.title ?? messages.nav[section] ?? section
  return {title,description:messages.pages[section]?.intro ?? messages.meta.description,openGraph:{title,description:messages.pages[section]?.intro ?? messages.meta.description,locale:'en_US',type:'website'},alternates:{canonical:`${config.domain}/en/${section}/`,languages:{'x-default':`${config.domain}/${section}/`,ar:`${config.domain}/${section}/`,en:`${config.domain}/en/${section}/`,fr:`${config.domain}/fr/${section}/`}}}
}
export default async function EnglishSection({params}:{params:Promise<{section:string}>}) {
  const {section}=await params
  if(!sections.includes(section as typeof sections[number])) notFound()
  return <ContentPage section={section} locale="en" />
}
