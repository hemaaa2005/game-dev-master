import test from 'node:test'
import assert from 'node:assert/strict'
import {Clock,ActionGate,impact,choose,reachable,killTime,reconcile} from '../assets/web/labs.mjs'

test('clock: equal elapsed time over three display rates',()=>{
  for (const rate of [30,60,144]) {
    const clock=new Clock()
    let last=0, total=0
    for(let i=1;i<=rate*2;i++) {
      const now=Math.round(i*1e6/rate)
      const r=clock.advance(now-last)
      last=now
      assert.equal(r.dropped,0)
      total+=r.steps
    }
    assert.equal(total,120)
  }
})
test('clock: expose dropped steps and preserve the sub-tick remainder',()=>{
  const c=new Clock()
  assert.deepEqual(c.advance(255000),{steps:6,dropped:9,alpha:0.3})
  c.reset()
  assert.equal(c.advance(0).alpha,0)
  assert.throws(()=>c.advance(-1))
})
test('input: one buffered edge including the boundary, never after it',()=>{
  const a=new ActionGate()
  assert.equal(a.sample(1,true,false,2),false)
  assert.equal(a.sample(3,false,true),true)
  assert.equal(a.sample(4,false,true),false)
  a.sample(5,true,false,1)
  assert.equal(a.sample(7,false,true),false)
})
test('input: context change cancels buffered and held inputs',()=>{
  const a=new ActionGate()
  a.sample(0,true,false,20)
  a.enter(true)
  assert.equal(a.sample(1,true,true),false)
  a.sample(2,false,true)
  assert.equal(a.sample(3,true,true),true)
  assert.equal(a.sample(4,true,true),false)
  a.enter(false)
  assert.equal(a.sample(5,true,true),true)
})
test('sweep: crossing, tangent, overlap, stationary, receding and short interval',()=>{
  assert.equal(impact(-5,0,10,0,1,1),.4)
  assert.equal(impact(-5,1,10,0,1,1),.5)
  assert.equal(impact(0,0,0,0,1,1),0)
  for(const v of [-10,0,1]) assert.equal(impact(-5,0,v,0,1,1),null)
  assert.equal(impact(-5,0,10,0,1,.39),null)
})
test('utility: a small lead should not interrupt but an invalid action must stop',()=>{
  const actions=[{id:'A',score:.6,allowed:true},{id:'B',score:.65,allowed:true}]
  assert.equal(choose(actions,'A'),'A')
  actions[0].allowed=false
  assert.equal(choose(actions,'A'),'B')
  assert.equal(choose([],'B'),null)
})
test('level: backtrack with the key, reject a self-locked key and avoid row wrap',()=>{
  assert.ok(reachable(['S.DE','#K##']))
  assert.ok(!reachable(['SDK.E']))
  assert.ok(!reachable(['#S','E#']))
  assert.throws(()=>reachable(['S','EE']))
})
test('combat: no extra reload on exact magazine boundaries',()=>{
  assert.equal(killTime(10,10,2,4,3),0)
  assert.equal(killTime(40,10,2,4,3),1.5)
  assert.equal(killTime(41,10,2,4,3),5)
  assert.throws(()=>killTime(41,0,2,4,3))
})
test('network: replay only unacknowledged inputs and ignore old snapshots',()=>{
  const state={session:'a',tick:1,x:7,ack:0,sent:2,pending:[{seq:1,dx:5},{seq:2,dx:2}]}
  const snap={session:'a',tick:4,x:4,ack:1}
  const corrected=reconcile(state,snap)
  assert.equal(corrected.x,6)
  assert.equal(state.pending.length,2)
  assert.equal(reconcile(corrected,snap),corrected)
  assert.equal(reconcile(corrected,{...snap,session:'b',tick:10}),corrected)
  assert.throws(()=>reconcile(state,{...snap,ack:3}))
})
