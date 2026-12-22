import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { findPath } from '../assets/web/pathfinding.mjs'

const mud = {cells:[1,9,1,1,1,1], width:3, start:0, goal:2}
const cases = [
  mud,
  {cells:[1,0,1],width:3,start:0,goal:2},
  {cells:[1,1,1,1],width:2,start:1,goal:2},
  {cells:[1],width:1,start:0,goal:0},
  {cells:[0],width:1,start:0,goal:0},
  {cells:[2,2,8,3],width:1,start:3,goal:0},
  {cells:[1,1,1,1,0,1,1,1,1],width:3,start:0,goal:8}
]
let seed = 2243
function random(n) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return Math.floor(seed / 4294967296 * n)
}
for(let k=0;k<128;k++) {
  const width = 1+random(7), size = width*(1+random(7))
  const cells = Array.from({length:size},()=>[0,0,1,1,2,5,9][random(7)])
  cases.push({width,cells,start:random(size),goal:random(size)})
}

// Independent small-map oracle. Compare every coordinate pair, relax up to V-1 times.
function distance(a,b,w) {
  return Math.abs(a%w-b%w) + Math.abs(Math.floor(a/w)-Math.floor(b/w))
}
function oracle({cells,width,start,goal}) {
  if (!cells[start] || !cells[goal]) return null
  const costs = cells.map(()=>Infinity)
  costs[start]=0
  for (let round=1;round<cells.length;round++) {
    let changed=false
    for(let a=0;a<cells.length;a++) for(let b=0;b<cells.length;b++) {
      if (!cells[b] || distance(a,b,width)!==1) continue
      if (costs[a]+cells[b]<costs[b]) {
        costs[b]=costs[a]+cells[b]
        changed=true
      }
    }
    if (!changed) break
  }
  return Number.isFinite(costs[goal])?costs[goal]:null
}
const expected=cases.map(oracle)
function check(result,i) {
  const {cells,width,start,goal}=cases[i]
  assert.equal(result?.cost??null,expected[i],'cost on grid '+i)
  if(expected[i]===null) return assert.equal(result?.path??null,null)
  const path=result.path
  assert.equal(path[0],start)
  assert.equal(path.at(-1),goal)
  let total=0
  for(let j=1;j<path.length;j++) {
    assert.ok(cells[path[j]]>0)
    assert.equal(distance(path[j-1],path[j],width),1)
    total+=cells[path[j]]
  }
  assert.equal(total,expected[i])
}
test('mud: two hops cost 10, four cost 4',()=>{
  // Treat each open cell as one step, then bill that same route at actual costs.
  const hops=findPath(mud.cells.map(c=>Number(c>0)),3,0,2,'dijkstra')
  assert.deepEqual(hops.path,[0,1,2])
  assert.equal(hops.cost,2)
  assert.equal(hops.path.slice(1).reduce((cost,id)=>cost+mud.cells[id],0),10)
  const result=findPath(mud.cells,3,0,2)
  assert.equal(result.cost,4)
  assert.deepEqual(result.path,[0,3,4,5,2])
})
test('A* and Dijkstra vs independent relaxation on 135 grids',()=>{
  cases.forEach(({cells,width,start,goal},i)=>{
    for(const method of ['astar','dijkstra']) check(findPath(cells,width,start,goal,method),i)
  })
})
test('reject malformed grids, endpoints, algorithms and costs',()=>{
  for (const args of [[[1],2,0,0],[[1],1,-1,0],[[-1],1,0,0],[[1.2],1,0,0],[[1],1,0,0,'bfs']])
    assert.throws(()=>findPath(...args),RangeError)
})
test('C# route legality, optimal cost and tie order on the same 135 grids',()=>{
  const r=spawnSync('pwsh',['-NoProfile','-File',fileURLToPath(new URL('grids.ps1',import.meta.url))],
    {encoding:'utf8',input:JSON.stringify(cases),timeout:60000})
  assert.equal(r.status,0,r.error?.message||r.stderr)
  const rows=JSON.parse(r.stdout)
  assert.equal(rows.length,cases.length)
  rows.forEach((row,i)=>{
    check(row,i)
    const {cells,width,start,goal}=cases[i]
    assert.deepEqual(row.path,findPath(cells,width,start,goal)?.path??null)
  })
})
