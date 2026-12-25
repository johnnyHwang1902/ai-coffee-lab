import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {T};
export const ink=0x123f39, green=0x206253, mint=0x85a58a, dark=0x342521, cream=0xfff0d3, milk=0xfff9e7, brass=0xd79845, oak=0xc47a42, nut=0x79442b, clay=0xbf512a;
export const pi=Math.PI;
let seed=309;export function reset(){seed=309}
export function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const geo=new Map(),mats=new Map();
function shape(key,fn){if(!geo.has(key))geo.set(key,fn());return geo.get(key)}
export function mat(c){
 if(c.isMaterial)return c;
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===brass?.34:.78,metalness:c===brass?.33:0}));
 return mats.get(c)
}
export function add(g,o,x,y,z){o.position.set(x,y,z);g.add(o);return o}
export function group(g,x=0,y=0,z=0,a=0){let o=add(g,new T.Group(),x,y,z);o.rotation.y=a;return o}
export function mesh(g,geo,c,x,y,z){let o=add(g,new T.Mesh(geo,mat(c)),x,y,z);o.castShadow=!o.material.transparent;o.receiveShadow=true;return o}
export function box(g,c,x,y,z,w,h,d,r=0){
 return mesh(g,shape([w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d)),c,x,y,z)
}
export function cyl(g,c,x,y,z,rt,h,rb=rt,n=24){return mesh(g,shape('c'+[rt,h,rb,n],()=>new T.CylinderGeometry(rt,rb,h,n)),c,x,y,z)}
export function ball(g,c,x,y,z,w,h=w,d=w){let o=mesh(g,shape('ball',()=>new T.SphereGeometry(1,16,12)),c,x,y,z);o.scale.set(w,h,d);return o}
export function ring(g,c,x,y,z,r,t,flat=true){let o=mesh(g,shape('r'+[r,t],()=>new T.TorusGeometry(r,t,8,32)),c,x,y,z);if(flat)o.rotation.x=pi/2;return o}
export function line(g,c,a,b,r,top=r){let v=new T.Vector3(...b).sub(new T.Vector3(...a)),o=cyl(g,c,...a,top,v.length(),r,10);o.position.addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
export function curve(g,c,p,r){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),16,r,8,false),c,0,0,0)}
export function print(g,x,y,z,w,h,draw,rot=0){
 const a=document.createElement('canvas');a.width=1024;a.height=Math.round(1024*h/w);const ctx=a.getContext('2d');draw(ctx,a.width,a.height);
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const o=mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z);o.rotation.y=rot;return o
}
let contact;
export function shade(g,x,y,z,w,d,alpha=.35){
 if(!contact){let a=document.createElement('canvas');a.width=a.height=128;let ctx=a.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64);[1,.78,.35,.07,0].forEach((v,i)=>grad.addColorStop(i/4,'rgba(58,29,13,'+v+')'));ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);contact=new T.CanvasTexture(a);contact.colorSpace=T.SRGBColorSpace}
 const o=mesh(g,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:contact,transparent:true,opacity:alpha,depthWrite:false}),x,y,z);o.rotation.x=-pi/2;return o
}
// Static meshes share a draw call per material. Keep animated objects in their own groups.
export function batch(root){
 root.updateWorldMatrix(true,true);let inv=root.matrixWorld.clone().invert(),byMat=new Map(),drop=[];
 root.traverse(o=>{if(!o.isMesh||o.material.transparent||o.userData.mobile)return;
 let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));
 if(!byMat.has(o.material))byMat.set(o.material,[]);byMat.get(o.material).push(a);drop.push(o)});
 drop.forEach(o=>o.removeFromParent());for(const [m,arr] of byMat){mesh(root,mergeGeometries(arr),m,0,0,0);arr.forEach(a=>a.dispose())}
}
