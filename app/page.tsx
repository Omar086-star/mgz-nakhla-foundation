import { HomePage } from '@/components/home-sections'
import { SiteShell } from '@/components/site-shell'
import type { Metadata } from 'next'
import config from '@/content/site-config.json'
import { getMessages } from '@/lib/i18n'

const messages = getMessages('ar')
export const metadata:Metadata={title:config.name,description:messages.meta.description,openGraph:{title:config.name,description:messages.meta.description,locale:'ar_SY',type:'website'},alternates:{canonical:`${config.domain}/`,languages:{'x-default':`${config.domain}/`,'ar':`${config.domain}/`,'en':`${config.domain}/en/`,'fr':`${config.domain}/fr/`}}}
export default function Page() { return <SiteShell><HomePage /></SiteShell> }
