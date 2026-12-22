import test from 'node:test'
import assert from 'node:assert/strict'
function step(s, cmd) {
  if (cmd==='pause'||cmd==='blur') return {...s,paused:true,armed:false}
  if (cmd==='resume-released') return {...s,paused:false,armed:true}
  if (cmd==='resume') return {...s,paused:false}
  if (s.paused) return s
  if (cmd==='up') return {...s,armed:true}
  if (cmd==='down' && s.armed) return {...s,armed:false,shots:s.shots+1}
  if (cmd==='hit' && s.hp>0) return {...s,hp:Math.max(0,s.hp-3),kills:s.kills+Number(s.hp<=3)}
  if (cmd==='take' && s.items<2) return {...s,items:s.items+1}
  return s
}
const run=(...cmds)=>cmds.reduce(step,{paused:false,armed:true,shots:0,hp:2,kills:0,items:0})
test('pause blocks held and buffered fire',()=>{
 for(const c of ['pause','blur']){
 const a=[c,'down','up','resume','down']
 assert.equal(run(...a).shots,0)
 assert.equal(run(...a,'up','down','down').shots,1)
 }
})
test('resync observed released inputs after missed keyup',()=>assert.equal(run('down','blur','resume-released','down').shots,2))
test('death once',()=>{const s=run('hit','hit');assert.deepEqual([s.hp,s.kills],[0,1])})
test('inventory cap',()=>assert.equal(run('take','take','take').items,2))
function distance(graph,start,end){
 const q=[[start,0]], seen=new Set([start])
 for(const [v,d] of q){
 if(v===end)return d
 for(const w of graph[v]??[])if(!seen.has(w)){seen.add(w);q.push([w,d+1])}
 }
 return Infinity
}
test('unit edges and cycles',()=>{
 const g=[[1,2],[0,2],[],[]]
 assert.deepEqual([0,2,3].map(x=>distance(g,0,x)),[0,1,Infinity])
})
test('fixed ticks over two seconds',()=>{
 for(const hz of [30,60,144]){
 let units=0,ticks=0
 for(let i=0;i<2*hz;i++){units+=60;while(units>=hz){units-=hz;ticks++}}
 assert.equal(ticks,120)
 }
})
