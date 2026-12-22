// Offline: audit documentation and compare retrieval. Does not execute files from a baseline.
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {resolve,dirname,relative,isAbsolute,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {catalog,guides,route} from './route.mjs'

const root = fileURLToPath(new URL('../',import.meta.url))
const read = file => readFileSync(file,'utf8').replace(/\r/g,'')
const readHere = file => read(resolve(root,file))
const errors = []
const args = process.argv.slice(2)
if (args.length && (args.length!==2 || args[0]!=='--baseline')) {
  console.error('Usage: node scripts/knowledge-check.mjs [--baseline DIRECTORY]')
  process.exit(2)
}
function audit(dir, strict) {
  const folder = resolve(dir,'references')
  const files = readdirSync(folder).filter(f=>f.endsWith('.md') && f!=='index.md').sort()
  const rows=[], urls=new Set()
  let withSources=0, withChecks=0, withLinks=0
  for(const name of files) {
    const text=read(resolve(folder,name)), id=name.slice(0,-3)
    const title=text.split('\n')[0].replace(/^# /,'')
    const review=text.split('## Sources\n')[1]||''
    const sources=[...review.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(m=>m[1])
    const dated=/^Reviewed \d{4}-\d{2}-\d{2}\./m.test(review)
    const command=text.match(/## Verification\n\nFrom the skill root, run `([^`]+)`/)
    if(text.includes('https://')) withLinks++
    if(dated && sources.length>=2) withSources++
    if(command) withChecks++
    for(const url of sources) {
      new URL(url)
      urls.add(url)
    }
    rows.push({id,title,tags:[]})
    if(!strict)continue
    const entries=guides.filter(row=>row.id===id)
    if(entries.length!==1||entries[0].title!==title) errors.push('Index title or count: '+id)
    if(!readHere('SKILL.md').includes('](references/'+name+')')) errors.push('Missing route: '+id)
    if(!dated||sources.length<2||!command) errors.push('Missing review, sources or runnable check: '+id)
    for(const file of command?.[1].match(/(?:tests|scripts|assets)\/[\w./-]+/g)??[]) {
      if(!existsSync(resolve(root,file))) errors.push('Missing verification path: '+file)
    }
  }
  if(strict && guides.length!==files.length)errors.push('Index includes missing guide')
  return {counts:{subjects:files.length,withHttps:withLinks,withDatedSourceSections:withSources,
    uniqueSourceUrls:urls.size,withCheckSections:withChecks},rows}
}
function scores(cases,entries) {
  const miss=[],secondOrThird=[]
  for(const [q,target] of cases) {
    const position=route(q,entries).findIndex(r=>r.id===target)
    if(position<0) miss.push(q)
    else if(position>0) secondOrThird.push(q)
  }
  return {queries:cases.length,first:cases.length-miss.length-secondOrThird.length,
    topThree:cases.length-miss.length,miss,secondOrThird}
}
const current=audit(root,true)
const baseline=args.length?audit(resolve(args[1]),false):null
const shared=baseline?new Set(baseline.rows.map(r=>r.id)):null
const md=['SKILL.md','README.md',...['templates','references'].flatMap(d=>
  readdirSync(resolve(root,d)).filter(f=>f.endsWith('.md')).map(f=>d+'/'+f))]
let links=0
for(const file of md){
  const text=readHere(file)
  if(file!=='README.md' && /\p{Script=Arabic}/u.test(text)) errors.push('Expected English technical file: '+file)
  for(const [,target] of text.matchAll(/\]\(([^)]+)\)/g)){
    if(/^(https?:|#)/.test(target)) continue
    links++
    const path=resolve(dirname(resolve(root,file)),target.split('#')[0])
    const sub=relative(root,path)
    if(sub==='..'||sub.startsWith('..'+sep)||isAbsolute(sub)||!existsSync(path)) errors.push(file+' -> '+target)
  }
}
const groups={}
for(const group of ['tasks','symptoms','probes']){
  const cases=JSON.parse(readHere('tests/'+group+'.json'))
  const keys=new Set()
  for(const [query,expected] of cases){
    if(typeof query!=='string'||!query.trim()||keys.has(query)||!guides.some(g=>g.id===expected))
      errors.push(group+': invalid or duplicate search fixture '+query)
    keys.add(query)
  }
  const usable=shared?cases.filter(([,id])=>shared.has(id)):cases
  const result=scores(cases,catalog)
  if(group!=='probes' && result.miss.length) errors.push(group+': routing misses')
  groups[group]={indexed:result, tagsOnly:scores(cases,guides), titlesOnly:scores(cases,current.rows)}
  if(baseline)groups[group].sharedTargets={previousTitles:scores(usable,baseline.rows),currentIndex:scores(usable,catalog)}
}
console.log(JSON.stringify({current:current.counts,baseline:baseline?.counts,localLinks:links,
  method:'English lexical routing. Tasks and symptoms are regression cases. Probes are descriptive only. Compare filename and title, then add tags, then add BM25 on subject prose. Previous version restricted to cases with shared target files. No model-quality or network checks.',groups,errors},null,2))
if(errors.length) process.exitCode=1
