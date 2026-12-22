import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const present=s=>typeof s==='string'&&s.trim().length>0
const slug=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9-]{0,63}$/.test(s)
function validate(r){
 check(r.version===1&&slug(r.project)&&slug(r.run),'Invalid version, project or run')
 check(/^\d{4}-\d\d-\d\d$/.test(r.date)&&new Date(r.date).toISOString().slice(0,10)===r.date,'Invalid date')
 check(present(r.skill)&&present(r.scope),'Missing skill or scope')
 check(Array.isArray(r.issues)&&Array.isArray(r.metrics)&&Array.isArray(r.lessons)&&r.lessons.length&&r.lessons.every(present),'Expected issues, metrics and at least one lesson')
 check(r.metrics.length||present(r.noMetrics),'Explain missing measurements')
 for(const i of r.issues){
  check(slug(i.key)&&present(i.mistake)&&['open','unverified','verified'].includes(i.status),'Invalid issue')
  if(i.status!=='open')check(present(i.fix),'Missing fix')
  if(i.status==='verified')check(present(i.evidence)&&present(i.retest),'Verified fix requires evidence and retest')
 }
 for(const m of r.metrics){
  check([m.name,m.unit,m.context,m.evidence].every(present)&&['lower','higher'].includes(m.direction),'Missing metric metadata')
  check([m.before,m.after].every(x=>Number.isFinite(x)&&x>=0),'Invalid measurements')
  check(typeof m.comparable==='boolean','Specify comparability')
 }
 return r
}
function history(dir){
 return fs.readdirSync(dir).filter(n=>n.endsWith('.eval.json')).sort().map(n=>{
  const r=validate(read(path.join(dir,n)))
  check(n===filename(r),'Unexpected record filename '+n)
  return r
 })
}
const filename=r=>r.project+'__'+r.run+'.eval.json'
function report(records){
 const counts=new Map(),solutions=[],pending=[],performance=[],lessons=[],unmeasured=[]
 for(const r of records){
  const id=r.project+'/'+r.run
  for(const i of r.issues){
   if(!counts.has(i.key))counts.set(i.key,{key:i.key,occurrences:0,projects:new Set()})
   const c=counts.get(i.key);c.occurrences++;c.projects.add(r.project)
   const row={id,...i}
   if(i.status==='verified')solutions.push(row)
   else pending.push(row)
  }
  for(const m of r.metrics){
   const change=m.after-m.before
   const gain=m.direction==='lower'?-change:change
   performance.push({id,...m,delta:m.comparable?change:null,
    improvementPercent:m.comparable&&m.before>0?Number((100*gain/m.before).toFixed(2)):null,
    result:!m.comparable?'incomparable':gain>0?'improved':gain<0?'regressed':'unchanged'})
  }
  if(!r.metrics.length)unmeasured.push({id,reason:r.noMetrics})
  lessons.push({id,skill:r.skill,date:r.date,scope:r.scope,lessons:r.lessons})
 }
 const recurring=[...counts.values()].filter(c=>c.occurrences>1).map(c=>({...c,projects:[...c.projects],crossProject:c.projects.size>1})).sort((a,b)=>b.occurrences-a.occurrences)
 return {runs:records.length,projects:new Set(records.map(r=>r.project)).size,recurring,solutions,pending,performance,unmeasured,lessons}
}
try{
 const [op,dir,file]=process.argv.slice(2)
 check(dir&&['init','record','report'].includes(op),'Use init DRAFT | record LOG_DIR DRAFT | report LOG_DIR')
 if(op==='init'){
  fs.copyFileSync(fileURLToPath(new URL('../templates/evaluation.json',import.meta.url)),dir,fs.constants.COPYFILE_EXCL)
 }else if(op==='record'){
  const r=validate(read(file))
  fs.mkdirSync(dir,{recursive:true})
  const dest=path.join(dir,filename(r))
  fs.writeFileSync(dest,JSON.stringify(r,null,2)+'\n',{flag:'wx'})
  console.log(dest)
 }else console.log(JSON.stringify(report(history(dir)),null,2))
}catch(e){console.error(e.message);process.exitCode=1}
