import { HomePage } from '@/components/home-sections'
import type { Metadata } from 'next'
import config from '@/content/site-config.json'
import { getMessages } from '@/lib/i18n'

const messages=getMessages('fr')
export const metadata:Metadata={title:'Magazine jeunesse 8 Kanoon',description:messages.meta.description,openGraph:{title:'Magazine jeunesse 8 Kanoon',description:messages.meta.description,locale:'fr_FR',type:'website'},alternates:{canonical:`${config.domain}/fr/`,languages:{'x-default':`${config.domain}/`,'ar':`${config.domain}/`,'en':`${config.domain}/en/`,'fr':`${config.domain}/fr/`}}}
export default function FrenchHome() { return <HomePage locale="fr"/> }
