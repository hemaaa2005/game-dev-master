import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'
import {performance} from 'node:perf_hooks'
import '../assets/web/core.js'
import '../assets/web/arena.js'
const base=fileURLToPath(new URL('../',import.meta.url))
const [mode,target,limit]=process.argv.slice(2)
const errors=[],out={mode,errors}
function stats(values){
 if(!Array.isArray(values)||!values.length||values.some(v=>!Number.isFinite(v)||v<0))throw Error('Expected nonempty JSON array of milliseconds')
 const s=[...values].sort((a,b)=>a-b),q=p=>s[Math.ceil(s.length*p)-1]
 return {samples:s.length,median:q(.5),p95:q(.95),p99:q(.99),max:s.at(-1)}
}
function walk(dir){
 for(const f of fs.readdirSync(dir,{withFileTypes:true})){
  if(f.isSymbolicLink()||['.git','node_modules','Library','Temp','obj','.cache'].includes(f.name))continue
  const p=path.join(dir,f.name)
  if(f.isDirectory())walk(p)
  else if(f.isFile())files.push(p)
 }
}
const files=[]
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const json=p=>JSON.parse(read(p))
function project(){
 const root=fs.realpathSync(target),rel=p=>path.relative(root,p).split(path.sep).join('/')
 walk(root)
 out.files=files.length
 out.types={};out.assets=[];out.scenes=[];out.dependencies=[]
 const unity=files.some(p=>rel(p)==='ProjectSettings/ProjectVersion.txt')
 if(!files.length)errors.push('empty directory')
 for(const p of files){
  const name=rel(p),ext=path.extname(p).toLowerCase(),size=fs.statSync(p).size
  out.types[ext]=(out.types[ext]??0)+1
  if(/\.(glb|fbx|png|jpg|wav|ogg|gltf|webp)$/i.test(name)){
   out.assets.push({name,size})
   if(!size||size>Number(limit??Infinity))errors.push('asset bytes: '+name)
   if(ext==='.glb'){
    const h=Buffer.alloc(12),fd=fs.openSync(p,'r')
    try{fs.readSync(fd,h,0,12,0)}finally{fs.closeSync(fd)}
    if(h.toString('ascii',0,4)!=='glTF'||h.readUInt32LE(4)!==2||h.readUInt32LE(8)!==size)errors.push('GLB header: '+name)
   }
  }
  if(ext==='.unity'||ext==='.prefab'){
   const data=read(p);out.scenes.push(name)
   if(!data.startsWith('%YAML'))errors.push('scene requires manual check: '+name)
   if(/m_Script:\s*\{fileID:\s*0\s*\}/.test(data))errors.push('null script: '+name)
  }
  if(name==='package.json'||name==='Packages/manifest.json'){
   const web=name==='package.json',manifest=json(p)
   const lp=path.join(root,web?'package-lock.json':'Packages/packages-lock.json')
   const lock=fs.existsSync(lp)?json(lp):null
   for(const [id,spec] of Object.entries({...manifest.dependencies,...manifest.devDependencies})){
    const actual=(web?lock?.packages?.['node_modules/'+id]:lock?.dependencies?.[id])?.version
    out.dependencies.push({id,spec,actual:actual??null})
    if(!actual)errors.push('no supported lock entry: '+id)
    else if(/^\d+\.\d+\.\d+$/.test(spec)&&actual!==spec)errors.push('version mismatch: '+id)
   }
  }
 }
 if(unity)out.unity=read(path.join(root,'ProjectSettings/ProjectVersion.txt')).split('\n')[0].trim()
 if(mode==='build'){
  const index=path.join(root,'index.html')
  if(!fs.existsSync(index)||!read(index).trim())errors.push('missing or empty index.html')
  else for(const match of read(index).matchAll(/<(?:script|img|link)\b[^>]*?\s(?:src|href)=["']([^"']+)["']/gi)){
   const ref=match[1].split(/[?#]/)[0]
   if(/^(?:[a-z]+:|\/\/)/i.test(ref)){(out.external??=[]).push(ref);continue}
   const local=path.resolve(root,decodeURIComponent(ref.replace(/^\//,'')))
   if(!files.includes(local)||!fs.statSync(local).size)errors.push('missing local resource: '+ref)
  }
 }
}
try{
 if(mode==='scan'||mode==='build'){
  if(limit!==undefined&&!(Number(limit)>0))throw Error('Expected positive byte budget')
  project()
 }else if(mode==='frames'){
  out.ms=stats(json(target))
  if(limit!==undefined&&!(out.ms.p95<=Number(limit)))errors.push('p95 outside target')
 }else if(mode==='bench'){
  out.runtime=process.version;out.unit='ms per simulation tick, no rendering';out.rows=[]
  for(const n of [10,100,1000]){
   const g=new Arena(),samples=[]
   while(g.enemies.live.size<n)g.enemies.take(8,8)
   g.shield=Infinity
   for(let i=0;i<700;i++){
    const start=performance.now()
    g.step({x:Math.sin(i/60),y:0,fire:false},1/60)
    if(i>=100)samples.push(performance.now()-start)
   }
   out.rows.push({n,...stats(samples)})
  }
 }else if(mode==='test'){
  const suites=fs.readdirSync(path.join(base,'tests'))
    .filter(name=>name.endsWith('.test.mjs')).sort().map(name=>'tests/'+name)
  for(const [exe,args] of [[process.execPath,['--test','scripts/logic.test.mjs',...suites]],['pwsh',['-NoProfile','-File','tests/core.ps1']]]){
   const result=spawnSync(exe,args,{cwd:base,stdio:'inherit'})
   if(result.status!==0)errors.push(exe+' failed or unavailable')
  }
 }else throw Error('Use scan DIR [assetBytes] | build WEB_DIR | frames FILE [p95ms] | bench | test')
}catch(e){errors.push(e.message)}
console.log(JSON.stringify(out,null,2))
if(errors.length)process.exitCode=1
