import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

const file = new URL('../references/index.md', import.meta.url)
export function parseIndex(text) {
  const rows = [...text.matchAll(/^\| \[([^\]]+)\]\(([a-z0-9-]+)\.md\) \| ([^|]+) \|$/gm)]
  return rows.map(([,title,id,tags])=>({id,title,tags:tags.split(', ')}))
}
export const guides = parseIndex(readFileSync(file,'utf8').replace(/\r/g,''))
const stop = new Set('a an and are as at by for from how i in into is my of on or the to when which with without game games me our it do can there if we player players using fix have want down up only after before between first any but am should has what get getting keep'.split(' '))
function tokens(text) {
  return (text.toLowerCase().replaceAll('three.js','threejs').match(/c#|a\*|[a-z0-9]+/g) || [])
    .filter(t=>!stop.has(t))
    .map(t=>t.length>4 && t.endsWith('s') && !/(ss|is|us|ics|js|fps)$/.test(t) ? t.slice(0,-1) : t)
}
// Index prose in memory only. Ignore code blocks, link destinations, validation reports and citations.
// File names come from the fixed index grammar. No query can supply a path.
function features(text) {
  const prose=text.split(/^## (?:Verification|Sources|Validation snapshot)/m)[0]
    .replace(/```[^]*?```/g,' ').replace(/\]\([^)]+\)/g,']')
  const words=tokens(prose)
  const frequencies=new Map()
  for(const word of words) frequencies.set(word,(frequencies.get(word)??0)+1)
  return {frequencies,length:words.length}
}

export const catalog=guides.map(g=>({...g,body:features(
  readFileSync(new URL(g.id+'.md',file),'utf8')
)}))

// BM25 body score with positive inverse document frequency, k1=1.2 and b=0.75.
// Keep the topic vocabulary and phrase bonus available for exact technical terms.
function bodyWeight(doc,word,df,count,average) {
  const tf=doc.body?.frequencies.get(word)
  if(!tf) return 0
  const idf=Math.log1p((count-df+0.5)/(df+0.5))
  return idf*tf*2.2/(tf+1.2*(0.25+0.75*doc.body.length/average))
}

export function route(query, entries=catalog) {
  const words = tokens(query)
  if (!words.length) return []
  const terms = new Set(words), phrase = ' '+words.join(' ')+' '
  const docs = entries.map(({id,title,tags,body})=>{
    const cues=[id,title,...tags].map(tokens)
    return {id,title,cues,body,terms:new Set(cues.flat())}
  })
  const weights = new Map([...terms].map(word=>{
    const count=docs.filter(d=>d.terms.has(word)).length
    return [word,1+Math.log((docs.length+1)/(count+1))]
  }))
  const average=docs.reduce((sum,d)=>sum+(d.body?.length??0),0)/docs.length || 1
  const bodyCounts = new Map([...terms].map(word=>[
    word,docs.filter(d=>d.body?.frequencies.has(word)).length
  ]))
  return docs.map(d=>{
    const matches=[...terms].filter(word=>d.terms.has(word))
    let score=matches.reduce((s,w)=>s+weights.get(w),0)
    const phrases=new Set(d.cues.filter(c=>c.length>1 && phrase.includes(' '+c.join(' ')+' ')).map(c=>c.join(' ')))
    score+=phrases.size*3
    const bodyMatches=[...terms].filter(word=>d.body?.frequencies.has(word))
    for(const word of bodyMatches) score+=bodyWeight(d,word,bodyCounts.get(word),docs.length,average)
    return {id:d.id,title:d.title,file:'references/'+d.id+'.md',matches,bodyMatches,score:Number(score.toFixed(3))}
  }).filter(d=>d.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id,'en')).slice(0,3)
}
if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const query=process.argv.slice(2).join(' ').trim()
  if(!query) {
    console.error('Usage: node scripts/route.mjs "English topic or symptom"')
    process.exitCode=2
  } else {
    const results=route(query)
    console.log(JSON.stringify({results, fallback:results.length?null:'Read references/index.md or try English terms.'},null,2))
  }
}
