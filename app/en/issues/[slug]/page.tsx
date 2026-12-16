import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import config from '@/content/site-config.json'
import { IssueDetailView } from '@/components/issue-detail-view'
import { getIssues } from '@/lib/content'

const published = getIssues()
export const dynamicParams = false
export function generateStaticParams() { return published.length ? published.map((issue) => ({ slug: issue.slug })) : [{ slug: '_no-published-issues' }] }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug}=await params
  const issue=published.find((item)=>item.slug===slug)
  if (!issue) return { title:'Issues', robots:{index:false,follow:false} }
  const localized=issue.translations?.en ?? issue.translations?.ar
  return {title:localized?.title ?? issue.title,description:localized?.description ?? issue.description,openGraph:{title:localized?.title ?? issue.title,description:localized?.description ?? issue.description,locale:'en_US',type:'article'},alternates:{canonical:`${config.domain}/en/issues/${issue.slug}/`,languages:{'x-default':`${config.domain}/issues/${issue.slug}/`,ar:`${config.domain}/issues/${issue.slug}/`,en:`${config.domain}/en/issues/${issue.slug}/`,fr:`${config.domain}/fr/issues/${issue.slug}/`}}}
}
export default async function EnglishIssueDetail({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params
  const issue=published.find((item)=>item.slug===slug)
  if(!issue) notFound()
  return <IssueDetailView issue={issue} locale="en" />
}
