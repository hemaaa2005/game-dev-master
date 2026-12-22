import test from 'node:test'
import assert from 'node:assert/strict'
import '../assets/web/core.js'
import '../assets/web/arena.js'
const G=GDM
test('movement, pursuit, camera',()=>{
 const p={x:0,y:0};G.move(p,3,4,5,1);assert.equal(Math.hypot(p.x,p.y),5)
 G.chase(p,{x:0,y:0},10,1);assert.equal(p.x,0)
 G.camera(p,{x:5,y:0},1,1);assert.ok(p.x>3&&p.x<4)
})
test('inventory and damage',()=>{
 const b=new G.Bag(2),p={hp:1}
 assert.ok(b.change(2)&&!b.change(1)&&!b.change(-3))
 assert.ok(G.hit(p,3)&&!G.hit(p,1))
})
test('event unsubscribe and pool reset',()=>{
 const b=new G.Bus();let n=0;const off=b.on(()=>n++);b.emit();off();b.emit();assert.equal(n,1)
 const pool=new G.Pool(()=>({}),(o,v)=>o.v=v),a=pool.take(4)
 assert.ok(pool.release(a)&&!pool.release(a));assert.equal(pool.take(0),a);assert.equal(a.v,0)
})
test('profile round trip, mute, corrupt and unavailable storage',()=>{
 let data;const s={setItem:(k,v)=>data=v,getItem:()=>data}
 assert.ok(G.save(s,'id',7,2));assert.deepEqual(G.load(s,'id'),{best:7,volume:1})
 data='bad';assert.equal(G.load(s,'id').best,0);assert.equal(G.save(null,'id',0,1),false)
 G.tone({},0,440)
})
test('pause, next wave, reload and defeat',()=>{
 const g=new Arena(),step=fire=>g.step({x:0,y:0,fire},1/60)
 g.flow.go('pause');step(true);assert.equal(g.score,0);g.flow.go('play')
 for(let i=0;i<140;i++)step(true)
 assert.equal(g.score,12);assert.equal(g.wave,2);assert.equal(g.ammo.n,0)
 for(let i=0;i<70;i++)step(false)
 assert.equal(g.ammo.n,12)
 for(let i=0;i<1000;i++)step(false)
 assert.equal(g.flow.state,'end')
})
test('repeatable simulation',()=>{
 const play=()=>{const g=new Arena();for(let i=0;i<300;i++)g.step({x:i%2,y:0,fire:true},1/60);return [g.p,g.score,g.wave,...g.enemies.live]}
 assert.deepEqual(play(),play())
})
