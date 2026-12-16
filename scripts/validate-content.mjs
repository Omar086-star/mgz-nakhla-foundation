import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
const root = process.cwd()
const issuesDir = path.join(root, 'content/issues')
const required = ['id','number','slug','title','date','year','cover','pdf','description','language','published']
let count = 0
for (const file of readdirSync(issuesDir).filter((name)=>name.endsWith('.json')&&!name.startsWith('_'))) {
  const issue = JSON.parse(readFileSync(path.join(issuesDir,file),'utf8'))
  for (const key of required) if (!(key in issue)) throw new Error(`${file}: missing required field “${key}”`)
  if (!issue.published) continue
  count++
  if (!/^\d{4}-\d{2}-\d{2}$/.test(issue.date) || Number.isNaN(Date.parse(issue.date))) throw new Error(`${file}: date must use YYYY-MM-DD`)
  for (const asset of [issue.cover, issue.pdf]) {
    if (typeof asset !== 'string' || !asset.startsWith('/')) throw new Error(`${file}: ${asset} must be a site-local path`)
    if (!existsSync(path.join(root,'public',asset.slice(1)))) throw new Error(`${file}: published asset is missing: public${asset}`)
  }
}
for (const collection of ['activities','projects','team','gallery','partners','downloads']) {
  const directory = path.join(root,'content',collection)
  if (!existsSync(directory)) continue
  for (const file of readdirSync(directory).filter((name)=>name.endsWith('.json')&&!name.startsWith('_'))) {
    const entry = JSON.parse(readFileSync(path.join(directory,file),'utf8'))
    if (entry.published !== true) continue
    if (!entry.title && !entry.name) throw new Error(`${collection}/${file}: published entries need a title or name`)
    for (const asset of ['cover','image','photo','file','pdf','thumbnail','logo']) {
      const value=entry[asset]
      if (typeof value==='string'&&value.startsWith('/')&&!existsSync(path.join(root,'public',value.slice(1))) ) throw new Error(`${collection}/${file}: published asset is missing: public${value}`)
    }
  }
}
console.log(`Content check passed (${count} published issues).`)
