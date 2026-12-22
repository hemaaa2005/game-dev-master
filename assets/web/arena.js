(function(){
const {move,chase,camera,hit,Pool,Bus,Bag,Flow,clamp}=GDM
class Arena{
 constructor(){
  this.p={x:0,y:0,hp:5};this.cam={x:0,y:0}
  this.flow=new Flow('play',{play:['pause','end'],pause:['play']})
  this.events=new Bus();this.score=0;this.wave=0;this.cool=0;this.shield=0
  this.ammo=new Bag(12);this.ammo.change(12);this.reload=0
  this.enemies=new Pool(()=>({}),(e,x,y)=>Object.assign(e,{x,y,hp:1}))
  this.spawn()
 }
 spawn(){
  const n=Math.min(5+2*++this.wave,60)
  for(let i=0;i<n;i++){
   const a=i*Math.PI*2/n+this.wave
   this.enemies.take(Math.cos(a)*10,Math.sin(a)*10)
  }
 }
 step(input,dt){
  if(this.flow.state!=='play')return
  const p=this.p
  move(p,input.x,input.y,5,dt)
  p.x=clamp(p.x,-8,8);p.y=clamp(p.y,-8,8)
  camera(this.cam,p,6,dt)
  this.cool-=dt;this.shield-=dt
  if(this.reload>0&&(this.reload-=dt)<=0)this.ammo.change(12)
  let target,dist=Infinity
  for(const e of this.enemies.live){
   chase(e,p,Math.min(3,.95+this.wave*.14),dt)
   const d=Math.hypot(e.x-p.x,e.y-p.y)
   if(d<dist){dist=d;target=e}
  }
  if(input.fire&&target&&this.cool<=0&&this.ammo.change(-1)){
   this.cool=.19;if(!this.ammo.n)this.reload=1.1
   this.events.emit({type:'shot',x:target.x,y:target.y})
   if(hit(target,1)){this.enemies.release(target);this.score++}
  }
  if(dist<.75&&this.enemies.live.has(target)&&this.shield<=0){
   this.shield=.8
   const dead=hit(p,1);this.events.emit({type:'hurt'})
   if(dead)this.flow.go('end')
  }
  if(!this.enemies.live.size)this.spawn()
 }
}
globalThis.Arena=Arena
})()
