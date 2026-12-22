import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {guides} from '../scripts/route.mjs'

const audit=fileURLToPath(new URL('../scripts/knowledge-check.mjs',import.meta.url))
test('reference index, local links, verification paths and dated source sections',()=>{
  const run=spawnSync(process.execPath,[audit],{encoding:'utf8',timeout:15000})
  assert.equal(run.status,0,run.error?.message || run.stderr || run.stdout)
  const {current,groups,errors}=JSON.parse(run.stdout)
  assert.deepEqual(errors,[])
  assert.equal(current.subjects,guides.length)
  assert.equal(current.withDatedSourceSections,guides.length)
  assert.equal(current.withCheckSections,guides.length)
  assert.ok(current.uniqueSourceUrls>0)
  assert.ok(groups.probes.indexed.queries>0)
  for (const {indexed} of [groups.tasks,groups.symptoms]){
    assert.ok(indexed.queries>0)
    assert.equal(indexed.topThree,indexed.queries)
  }
})
