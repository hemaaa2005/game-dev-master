import test from 'node:test'
import assert from 'node:assert/strict'
import {guides,parseIndex,route} from '../scripts/route.mjs'
import tasks from './tasks.json' with {type:'json'}
import symptoms from './symptoms.json' with {type:'json'}

test('one entry per guide, no hallucinated topic on empty or unknown text',()=>{
  assert.ok(guides.length>=24)
  assert.equal(new Set(guides.map(g=>g.id)).size,guides.length)
  assert.deepEqual(route(''),[])
  assert.deepEqual(route('xyzzzzzz'),[])
  assert.deepEqual(parseIndex('| not a guide | junk |'),[])
})
test('technical terms preserve A*, C# and Three.js',()=>{
  for(const [word,id] of [['A*','navigation'],['C#','unity-architecture'],['Three.js','web-game-architecture']]){
    assert.equal(route(word)[0].id,id)
  }
})
test('guide prose can supply evidence without a matching index tag',()=>{
  const [first]=route('attenuation')
  assert.equal(first.id,'animation-audio')
  assert.ok(first.bodyMatches.includes('attenuation'))
  assert.deepEqual(route('attenuation',guides),[])
  assert.ok(first.score>0 && Number.isFinite(first.score))
})
for (const [name,cases] of [['developer tasks',tasks],['natural symptoms',symptoms]]) {
  test('top-three reference selection: '+name,()=>{
    for(const [query,expected] of cases){
      const results=route(query)
      assert.ok(results.length<=3)
      assert.ok(results.some(g=>g.id===expected),query)
      assert.deepEqual(results,route(query))
    }
  })
}
