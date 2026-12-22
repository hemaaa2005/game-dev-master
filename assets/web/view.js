const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
const $=id=>document.getElementById(id),keys=new Set()
let storage;try{storage=localStorage}catch{}
const profile=GDM.load(storage,'night-v2')
let audio,g,flash,last,acc=0
function persist(){GDM.save(storage,'night-v2',profile.best,profile.volume)}
function sound(){try{audio??=new AudioContext();audio.resume()}catch{}}
function reset(){
 g=new Arena();flash=null
 g.events.on(e=>{flash={...e,time:.09};GDM.tone(audio,profile.volume,e.type==='shot'?340:85)})
}
reset();g.flow.go('pause')
function clear(){keys.clear();last=null;acc=0}
function toggle(){
 clear()
 if(g.flow.state==='end')reset()
 else g.flow.go(g.flow.state==='play'?'pause':'play')
}
$('start').onclick=e=>{sound();toggle();e.currentTarget.blur()}
function label(){$('mute').textContent=profile.volume?'Sound on':'Sound off'}
label()
$('mute').onclick=e=>{profile.volume=profile.volume?0:.4;label();persist();e.currentTarget.blur()}
onkeydown=e=>{
 if(e.target.tagName==='BUTTON'&&e.code!=='Escape')return
 if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
 if(e.repeat)return
 if(e.code==='Escape'||e.code==='Enter'){sound();toggle();return}
 if(g.flow.state==='play')keys.add(e.code)
}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{clear();g.flow.go('pause')}
document.onvisibilitychange=()=>{if(document.hidden)onblur()}
const has=(a,b)=>Number(keys.has(a)||keys.has(b))
function tick(dt){
 if(g.flow.state!=='play')return
 if(flash)flash.time-=dt
 g.step({x:has('KeyD','ArrowRight')-has('KeyA','ArrowLeft'),y:has('KeyS','ArrowDown')-has('KeyW','ArrowUp'),fire:keys.has('Space')},dt)
 if(g.score>profile.best){profile.best=g.score;persist()}
}
// Perspective camera tilted 45 degrees above the ground plane
function point(x,y,z=0){
 x-=g.cam.x*.29;y-=g.cam.y*.29
 const scale=31*52/(52+(y-z)*Math.SQRT1_2)
 return [550+x*scale,334+(y-z)*Math.SQRT1_2*scale]
}
function poly(points,color){
 c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();c.fillStyle=color;c.fill()
}
function block(x,y,z,w,h,top,front){
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>point(x+a*w,y+b*w,z+h))
 const side=x>g.cam.x*.29?-1:1
 poly([point(x+side*w,y-w,z),point(x+side*w,y+w,z),point(x+side*w,y+w,z+h),point(x+side*w,y-w,z+h)],front)
 poly([corners[3],corners[2],point(x+w,y+w,z),point(x-w,y+w,z)],front);poly(corners,top)
}
function draw(){
 c.fillStyle='#0c2028';c.fillRect(0,0,1100,660)
 for(let i=-11;i<=11;i++)for(let j=-11;j<=11;j++){
 c.fillStyle=Math.max(Math.abs(i),Math.abs(j))>8?'#142d35':(i+j)%2?'#23434a':'#24464c'
 poly([point(i-.49,j-.49),point(i+.49,j-.49),point(i+.49,j+.49),point(i-.49,j+.49)],c.fillStyle)
 }
 c.strokeStyle='#e7ad63';c.setLineDash([13,9]);c.beginPath();for(const a of [[-8.5,-8.5],[8.5,-8.5],[8.5,8.5],[-8.5,8.5]])c.lineTo(...point(...a));c.closePath();c.stroke();c.setLineDash([])
 for(const p of [...g.enemies.live,g.p].sort((a,b)=>a.y-b.y)){
 const hero=p===g.p,[x,y]=point(p.x,p.y)
 c.fillStyle='#06171f99';c.beginPath();c.ellipse(x+4,y+4,18,9,0,0,7);c.fill()
 if(hero){c.strokeStyle=g.shield>0?'#ff9168':'#82fbfe';c.beginPath();c.ellipse(x,y,21,14,0,0,7);c.stroke()}
 block(p.x,p.y,0,.36,.55,hero?'#5ef7ff':'#9b4560',hero?'#198caa':'#632d44')
 block(p.x,p.y,.55,.26,.37,hero?'#e8ffff':'#c1ed78',hero?'#379cad':'#789548')
 c.fillStyle=hero?'#002839':'#491023';const [ex,ey]=point(p.x,p.y+.26,.76);c.fillRect(ex-6,ey-2,12,4)
 }
 if(flash?.time>0&&flash.type==='shot'){c.strokeStyle='#ffffb9';c.lineWidth=3;c.beginPath();c.moveTo(...point(g.p.x,g.p.y,.5));c.lineTo(...point(flash.x,flash.y,.5));c.stroke();c.lineWidth=1}
 const state=g.flow.state
 $('hud').textContent='HP '+g.p.hp+' / 5   •   WAVE '+g.wave+'   •   '+(g.reload>0?'RELOAD':'AMMO '+g.ammo.n)+'   •   KILLS '+g.score+'   •   BEST '+profile.best
 $('start').textContent=state==='play'?'Pause':state==='end'?'Retry':'Play'
 if(state!=='play'){
 c.fillStyle='#07141999';c.fillRect(0,0,1100,660)
 c.textAlign='center';c.fillStyle='#c6ff9c';c.font='bold 45px system-ui';c.fillText(state==='end'?'SHIFT OVER':'NIGHT SHIFT',550,224)
 c.font='20px system-ui';c.fillStyle='#ffffff';c.fillText('Press Enter to '+(state==='end'?'retry':'play'),550,266)
 }
 canvas.dataset.state=state
}
function frame(ms){
 acc+=last==null?0:Math.min(.1,(ms-last)/1000);last=ms
 while(acc>=1/60){tick(1/60);acc-=1/60}
 draw();requestAnimationFrame(frame)
}
draw();requestAnimationFrame(frame)
