import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

export type Issue = { id:string; number:number; slug:string; title:string; date:string; year:number; cover:string; pdf:string; description:string; language:string; pages:number|null; featured:boolean; published:boolean; translations?: Partial<Record<'ar'|'en'|'fr', { title?:string; description?:string }>> }
export type ContentEntry = { id?:string; slug?:string; name?:string; title?:string; date?:string; location?:string; category?:string; image?:string; cover?:string; photo?:string; shortDescription?:string; description?:string; position?:string; department?:string; status?:string; published?:boolean }
const root = process.cwd()
const issueDirectory = path.join(root, 'content/issues')
export function getIssues(): Issue[] {
  return readdirSync(issueDirectory).filter((file)=>file.endsWith('.json')&&!file.startsWith('_')).map((file)=>JSON.parse(readFileSync(path.join(issueDirectory,file),'utf8')) as Issue).filter((issue)=>issue.published).sort((a,b)=>b.date.localeCompare(a.date))
}
export function getEntries(collection:string): ContentEntry[] {
  const directory = path.join(root,'content',collection)
  return readdirSync(directory).filter((file)=>file.endsWith('.json')&&!file.startsWith('_')).map((file)=>JSON.parse(readFileSync(path.join(directory,file),'utf8')) as ContentEntry).filter((entry)=>entry.published !== false)
}
