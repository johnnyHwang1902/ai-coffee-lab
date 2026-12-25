import {T,group,batch,reset} from './kit.js';
import floor from './01-floor.js';
import room from './02-room.js';
import bar from './03-bar.js';
import dining from './04-dining.js';
import details from './05-details.js';
import cast from './06-cast.js';
const parts=[floor,room,bar,dining,details,cast];
const scene=new T.Scene(), cam=new T.OrthographicCamera(-7,7,5,-5,.1,100);
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})}
catch(e){document.getElementById('stage').innerHTML='<p style="margin:20vh 8vw">這間店需要 WebGL 2，請用支援硬體加速的 Safari 或 Chrome 開啟。</p>';throw e}
const canvas=renderer.domElement;const stage=document.getElementById('stage');stage.append(canvas);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const hemi=new T.HemisphereLight(0xfff8ea,0xffdfc3,1.68);scene.add(hemi);
const sun=new T.DirectionalLight(0xffefd3,2.05);sun.position.set(-18,30,15);scene.add(sun);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-23,right:23,top:22,bottom:-22,near:.5,far:75});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.015;sun.shadow.bias=-.00028;sun.shadow.radius=3;
const fill=new T.DirectionalLight(0xfffaff,.78);fill.position.set(6,6,4);scene.add(fill);
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;

import {keeper} from './06-cast.js';
import {guest} from './people.js';

import {cyl,green,brass,ink,milk} from './kit.js';
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b));
function buildShop(data,i){
 reset();
 const scene=group(world);
 let animate;const layers=[];
 for(const fn of parts){let g=group(scene),result=fn(g,data,i);layers.push(g);if(fn!==cast)batch(g);else animate=result}
const staff=[keeper(scene),keeper(scene,green,ink),keeper(scene,brass,0xc4822d)];
const people=[];let sold=data.orders.filter(o=>o.amount);
let helper=(data.d.helper-8)*3600;
const mug=group(scene,.05,1.128,-.319);
cyl(mug,milk,0,.144,0,.108,.288,.082);cyl(mug,ink,0,.29,0,.115,.028);
const blend=(x,y,p)=>x+(y-x)*clamp(p);
function walk(pts,t){
 let i=1;while(i<pts.length-1&&t>pts[i][0])i++;
 const [p,x,z]=pts[i-1],[q,a,b]=pts[i],v=(t-p)/Math.max(.001,q-p);
 return [blend(x,a,v),blend(z,b,v),Math.atan2(a-x,b-z),true]
}
function pos(o,t){
 const {arrival:a,start,pay,ready,exit}=o;
 if(!o.amount){
  const dt=t-a;
  if(dt<6)return [3.02,blend(4.34,1.99,dt/6),Math.PI,true];
  if(dt<9)return [3.02,1.99,Math.PI,false];
  if(dt<12)return [3.02,1.99,Math.PI+Math.PI*(dt-9)/3,false];
  return [3.02,blend(1.99,4.50,(dt-12)/7),Math.PI*2,true]
 }
 if(o.id===1&&t<start)return [3.07,blend(4.4,.52,(t-a)/12),Math.PI,true];
 if(t<start){
  const before=sold.filter(k=>k.id<o.id&&k.pay+3>t);
  const q=before.reduce((s,k)=>s+clamp((k.pay+3-t)/4),0)*clamp((start-t)/4);
  const z=.522+.777*q,x=3.07;
  if(t<a+11)return walk([[a,3.025,3.95],[a+11,x,z]],t);
  return [x,z,Math.PI,before.some(k=>k.pay<=t+1)]
 }
 if(t<pay)return [3.07,.52,Math.PI,false];
 if(o.id===1&&t<ready){
   if(t<pay+2)return [3.07,.52,Math.PI+(t-pay)*Math.PI/4,false];
   if(t<pay+15)return [blend(3.07,.08,(t-pay-2)/13),.52,-Math.PI/2,true];
   return [.08,.52,-Math.PI/2-clamp((t-pay-15)/2)*Math.PI/2,false]
 }
 if(t<ready){
  const q=sold.filter(k=>k.id<o.id&&k.pay<=t&&k.ready+3>t).reduce((n,k)=>n+clamp((k.ready+3-t)/6),0);
  const pts=[[.08,.586],[.976,.59],[1.867,.61],[2.21,1.451],[1.401,1.555],[.526,1.532]];
  let j=Math.min(4,Math.floor(q)),x=blend(pts[j][0],pts[j+1][0],q-j),z=blend(pts[j][1],pts[j+1][1],q-j);
  if(t<pay+10)return walk([[pay,3.07,.52],[pay+10,x,z]],t);
  return [x,z,Math.PI+.24,q%1>.001]
 }
 return walk([[ready,.08,.586],[ready+4,.206,1.232],[ready+9,1.76,1.455],[ready+16,2.514,3.893]],t)
}
let last=-1;
const badge=document.createElement('canvas');badge.width=240;badge.height=148;
const ctx=badge.getContext('2d'),map=new T.CanvasTexture(badge);map.colorSpace=T.SRGBColorSpace;
const flag=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,depthWrite:false}));flag.renderOrder=200;flag.scale.set(1.57,.968,1);scene.add(flag);
let prior;
function refresh(t,force=false,watch=null){
 const step=window.buildStep??6;
 layers.forEach((g,i)=>g.visible=i<step);flag.visible=false;
 if(step<6){staff.forEach(h=>h.parent.visible=false);people.forEach(p=>p.g.visible=false);mug.visible=false;last=NaN;return}
 if(watch!==prior){force=true;prior=watch;
 if(watch){
 ctx.clearRect(0,0,240,148);ctx.fillStyle='#163e37';ctx.strokeStyle='#ffe0a2';ctx.lineWidth=7;
 ctx.beginPath();ctx.roundRect(5,5,230,101,32);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(91,103);ctx.lineTo(120,146);ctx.lineTo(149,103);ctx.fillStyle='#ffe0a2';ctx.fill();
 ctx.fillStyle='#fff3dc';ctx.font='bold 68px Arial';ctx.textAlign='center';ctx.fillText('#'+String(watch).padStart(3,'0'),120,80);map.needsUpdate=true;
 }}

 if(t===last&&!force&&!watch)return;
 last=t;
 const active=data.orders.filter(o=>o.arrival<=t&&o.exit>t&&(!watch||o.id===watch));
 const making=active.find(o=>o.brew<=t&&o.ready>t);
 const payment=active.find(o=>o.start<=t&&o.pay>t);
 const support=data.d.helper&&t>=helper&&t<helper+10800;
 for(const [i,h] of staff.entries()){
  const k=h.parent;
  k.visible=t<29700&&(i!==2||!!support);
  k.position.x=i===0?(making?-.525+.27*Math.cos(t*.27):-.057):i===1?3.02:1.306;
  k.rotation.y=i===0?(making?-.34+.2*Math.sin(.8*t):.25):i===1?(payment?0:-.36):-.78;
  h.rotation.x=(i===1?payment:making)?.142+.073*Math.sin(.92*t):-.075;h.rotation.y=.081*Math.sin(t*.225+i)
 }
 mug.visible=!!making&&t>=making.ready-12;
 animate(t);
 people.forEach(p=>p.g.visible=false);
 active.forEach(o=>{
  const style=o.id%7;
  let person=people.find(p=>p.style===style&&!p.g.visible);
  if(!person){person=guest(scene,style);person.style=style;people.push(person)}
  const [x,z,angle,moving]=pos(o,t);
  if(o.id===watch){flag.visible=true;flag.position.set(x,2.53,z)}
  person.g.visible=true;person.g.position.set(x,0,z);person.g.rotation.y=angle;
  person.g.scale.setScalar(.901+.028*(o.id%4));person.move(moving,t*.57,t>=o.ready);if(o.id===watch&&o.amount===0&&t-o.arrival>17){person.g.visible=false;flag.visible=false}
 });
 

}
return {root:scene,refresh,select(s){data=s;sold=data.orders.filter(o=>o.amount);helper=(s.d.helper-8)*3600;last=NaN;prior=null}}
}
const world=group(scene);
const shops=[buildShop(window.initialPlan,0)];
export function bind(stores){shops.forEach((s,i)=>s.select(stores[i]));dirty=true}
let az=.31,el=.55,zoom=1,aspect=1,dirty=true,last=NaN;
function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(devicePixelRatio,2.5));renderer.setSize(w,h);aspect=w/h;dirty=true}
new ResizeObserver(size).observe(stage);size();
let pointer;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointer=e};
canvas.onpointermove=e=>{if(pointer){az=clamp(az-(e.clientX-pointer.clientX)*.005,-.85,1.4);el=clamp(el+(e.clientY-pointer.clientY)*.005,.18,1.56);pointer=e;dirty=true}};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>pointer=null;
canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0015),.76,1.7);dirty=true};
export function resetView(){az=.49;el=.525;zoom=1;dirty=true}
let gap=13.7;
export function draw(t,widen,focus=0,watch=null){
 const key=[window.buildStep,t,widen,focus,watch].join();
 if(!dirty&&key===last)return;
 if(window.buildStep!==window.prevStep){window.prevStep=window.buildStep;renderer.shadowMap.needsUpdate=true}
 const reserve=innerWidth>850&& !document.body.classList.contains('clean')?widen*186/stage.clientHeight:0;
 const h=Math.max(10.85/(1-reserve),gap*(1+2*widen)/aspect)/zoom,w=h*aspect;
 const shift=-h*reserve*.5;
 const pan=(innerWidth>850&&!document.body.classList.contains('clean'))?w*.07*(1-widen):0;
 const center=focus*(1-widen);
 for(const [i,shop] of shops.entries()){
  const offset=(i-center)*gap;
  const rise=Math.abs(i-focus)<.001?1:clamp((widen-.12-i*.08)/.56);
  const active=rise>0&&Math.abs(offset)<(w*.5+6.7);
  shop.root.scale.setScalar(.001+.999*rise*rise*(3-2*rise));
  shop.root.visible=active;
  shop.root.position.set(offset*Math.cos(az),0,-offset*Math.sin(az));
  if(active)shop.refresh(t,dirty,watch);
 }
 Object.assign(cam,{left:-w/2-pan,right:w/2-pan,bottom:shift-h/2,top:shift+h/2});cam.updateProjectionMatrix();
 cam.position.set(36*Math.sin(az)*Math.cos(el),1.49+36*Math.sin(el),36*Math.cos(az)*Math.cos(el));cam.lookAt(0,1.49,0);
 if(watch){
 const k=watch===1?1.46:2.20;
 cam.position.x+=k;cam.position.z+=1.15;cam.position.y-=.2;cam.lookAt(k,1.29,1.15);
 let H=Math.max(6.18,8.56/aspect)/zoom;
 Object.assign(cam,{left:-H*aspect/2,right:H*aspect/2,bottom:-H/2,top:H/2});cam.updateProjectionMatrix()
 }
 renderer.render(scene,cam);dirty=false;last=key;
}
