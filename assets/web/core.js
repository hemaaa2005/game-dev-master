(function(){
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
function move(p,x,y,v,dt){
 const k=v*dt/Math.max(1,Math.hypot(x,y))
 p.x+=x*k;p.y+=y*k
}
function chase(p,t,v,dt){
 const x=t.x-p.x,y=t.y-p.y,d=Math.hypot(x,y)
 if(d&&v>0)move(p,x/d,y/d,v,Math.min(dt,d/v))
}
function camera(p,t,k,dt){
 const a=1-Math.exp(-k*dt)
 p.x+=(t.x-p.x)*a;p.y+=(t.y-p.y)*a
}
function hit(p,n){
 if(!(p.hp>0&&Number.isFinite(n)&&n>0))return false
 p.hp=Math.max(0,p.hp-n);return p.hp===0
}
class Bag{
 constructor(cap){this.cap=cap;this.n=0}
 change(n){if(!Number.isSafeInteger(n)||this.n+n<0||this.n+n>this.cap)return false
 this.n+=n;return true}
}
class Bus{
 constructor(){this.listeners=new Set()}
 on(f){this.listeners.add(f);return ()=>this.listeners.delete(f)}
 emit(v){for(const f of [...this.listeners])f(v)}
}
class Flow{
 constructor(state,edges){this.state=state;this.edges=edges}
 go(s){if(!this.edges[this.state]?.includes(s))return false
 this.state=s;return true}
}
class Pool{
 constructor(make,reset){this.make=make;this.reset=reset;this.live=new Set();this.free=[]}
 take(...args){const p=this.free.pop()??this.make();this.reset(p,...args);this.live.add(p);return p}
 release(p){if(!this.live.delete(p))return false;this.free.push(p);return true}
}
function settings(volume){return {volume:Number.isFinite(volume)?clamp(volume,0,1):.4}}
function save(store,key,best,volume){
 if(!Number.isSafeInteger(best)||best<0)return false
 try{store.setItem(key,JSON.stringify({v:1,best,...settings(volume)}));return true}catch{return false}
}
function load(store,key){
 try{const d=JSON.parse(store.getItem(key))
 if(d.v===1&&Number.isSafeInteger(d.best)&&d.best>=0)return {best:d.best,...settings(d.volume)}
 }catch{}
 return {best:0,...settings()}
}
function tone(ctx,volume,hz){
 if(!ctx||volume<=0)return
 const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=hz;g.gain.value=volume*.13
 g.gain.exponentialRampToValueAtTime(.0001,t+.09)
 o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.1)
}
globalThis.GDM={move,chase,camera,hit,Bag,Bus,Flow,Pool,settings,save,load,tone,clamp}
})()
