import { HomePage } from '@/components/home-sections'
import type { Metadata } from 'next'
import config from '@/content/site-config.json'
import { getMessages } from '@/lib/i18n'

const messages=getMessages('en')
export const metadata:Metadata={title:config.englishName,description:messages.meta.description,openGraph:{title:config.englishName,description:messages.meta.description,locale:'en_US',type:'website'},alternates:{canonical:`${config.domain}/en/`,languages:{'x-default':`${config.domain}/`,'ar':`${config.domain}/`,'en':`${config.domain}/en/`,'fr':`${config.domain}/fr/`}}}
export default function EnglishHome() { return <HomePage locale="en"/> }
