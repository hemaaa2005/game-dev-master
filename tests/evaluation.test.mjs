import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const tool=fileURLToPath(new URL('../scripts/evaluate.mjs',import.meta.url))
function setup(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'gdm-eval-'))
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
 const file=path.join(dir,'draft.json')
 const run=(...args)=>spawnSync(process.execPath,[tool,...args],{encoding:'utf8'})
 assert.equal(run('init',file).status,0)
 const r={...JSON.parse(fs.readFileSync(file,'utf8')),project:'a',run:'one',date:'2026-12-22',scope:'fixture',issues:[{key:'blur',mistake:'stuck',status:'open'}],metrics:[],noMetrics:'test',lessons:['release keys']}
 return {r,add:()=>{fs.writeFileSync(file,JSON.stringify(r));return run('record',dir,file).status},read:()=>JSON.parse(run('report',dir).stdout)}
}
test('reject unsupported fixes, traversal and duplicate runs',t=>{
 const {r,add,read}=setup(t)
 r.issues[0].status='verified';r.issues[0].fix='clear';assert.equal(add(),1)
 Object.assign(r.issues[0],{retest:'passed',evidence:'log'})
 r.project='../x';assert.equal(add(),1);r.project='a'
 assert.equal(add(),0);assert.equal(add(),1);assert.equal(read().solutions.length,1)
})
test('separate same-project recurrence from cross-project recurrence',t=>{
 const {r,add,read}=setup(t)
 assert.equal(add(),0);r.run='two';assert.equal(add(),0)
 assert.equal(read().recurring[0].crossProject,false)
 r.project='b';assert.equal(add(),0)
 const s=read();assert.equal(s.recurring[0].crossProject,true);assert.equal(s.pending.length,3);assert.equal(s.solutions.length,0)
})
test('metric direction, zero baseline, incomparable runs',t=>{
 const {r,add,read}=setup(t)
 const m={name:'p95',unit:'ms',context:'fixture',evidence:'trace',direction:'lower',before:20,after:15,comparable:true}
 r.metrics=[m,{...m,direction:'higher'},{...m,before:0},{...m,comparable:false}]
 assert.equal(add(),0)
 const p=read().performance
 assert.deepEqual(p.map(x=>x.improvementPercent),[25,-25,null,null])
 assert.equal(p[3].result,'incomparable');assert.equal(p[2].result,'regressed')
})
