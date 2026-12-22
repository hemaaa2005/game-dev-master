import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
test('negative controls: GLB, scene, lock, web and p95',()=>{
 const dir=mkdtempSync(join(tmpdir(),'gdm-'))
 const put=(name,s)=>writeFileSync(join(dir,name),s)
 const run=(...args)=>{
 const r=spawnSync(process.execPath,['scripts/studio.mjs',...args],{encoding:'utf8'})
 assert.equal(r.status,1);return JSON.parse(r.stdout)
 }
 try{
 put('index.html','<script src="missing.js"></script>')
 put('bad.glb','invalid');put('test.unity','%YAML 1.1\nm_Script: {fileID: 0}')
 put('package.json','{"dependencies":{"demo":"1.0.0"}}')
 put('package-lock.json','{"packages":{"node_modules/demo":{"version":"2.0.0"}}}')
 const errors=run('build',dir).errors
 for(const code of ['GLB header','null script','version mismatch','missing local'])assert.ok(errors.some(e=>e.startsWith(code)))
 put('frames.json','[1,2,3,22]')
 assert.equal(run('frames',join(dir,'frames.json'),'16').ms.p95,22)
 }finally{rmSync(dir,{recursive:true,force:true})}
})
