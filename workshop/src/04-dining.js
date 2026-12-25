import {box,group,shade,print,cyl,ball,ring,line,curve,brass,oak,ink,green,cream,milk,dark,nut,clay,pi} from './kit.js';
import {cup,croissant} from './03-bar.js';
function chair(g,x,z,ang,c){
 const o=group(g,x,0,z,ang);shade(o,0,.008,0,1.14,1,.42);
 for(let dx of [-1,1])for(let dz of [-1,1])line(o,nut,[dx*.249,.017,dz*.238],[dx*.176,.49,dz*.166],.032,.044);
 cyl(o,nut,0,.492,0,.327,.087,.297,32);cyl(o,c,0,.549,0,.309,.066,.324,32);
 for(let x of [-.251,.251])line(o,nut,[x,.46,.14],[x,.957,.211],.033);
 for(let y of [.875,.965])curve(o,nut,[[-.324,y,.064],[-.265,y,.205],[0,y,.302],[.265,y,.205],[.324,y,.064]],.053);
 for(let x of [-.19,0,.19])line(o,oak,[x,.526,.202],[x,.88,.29-Math.abs(x)*.225],.022);
}
function bistro(g,x,z){
 const o=group(g,x,0,z);
 shade(o,0,.008,0,1.6,1.6,.29);cyl(o,ink,0,.043,0,.295,.082,.352);cyl(o,ink,0,.46,0,.064,.808,.087);
 ring(o,brass,0,.117,0,.081,.018);cyl(o,nut,0,.858,0,.607,.104,.573,48);
 cyl(o,0xf1c28b,0,.924,0,.61,.043,.612,48);
 return group(o,0,.946,0)
}
function flowers(g,x,z){
 cyl(g,0x94bebb,x,.12,z,.079,.236,.105);ring(g,green,x,.241,z,.079,.013);
 for(let i=-1;i<=1;i++){
 let y=.439-Math.abs(i)*.055;
 line(g,ink,[x,.2,z],[x+i*.094,y,z+i*.035],.009);
 for(let n=0;n<6;n++)ball(g,i===0?cream:0xf4a43f,x+i*.094+.044*Math.sin(n*1.047),y+.044*Math.cos(n*1.047),z+i*.035,.029);
 ball(g,clay,x+i*.094,y,z+i*.035+.018,.026)
 }
}
export default function dining(g){
 box(g,nut,-3.968,.24,.29,.897,.46,4.89,.05);
 box(g,0xa84322,-4.292,.78,.29,.224,.964,4.9,.084);
 for(let i=0;i<6;i++){
 let z=-1.741+i*.813;
 box(g,0xd06436,-3.9,.517,z,.835,.221,.801,.083);
 box(g,i%2?0xd87841:0xd36b39,-4.16,.916,z,.222,.711,.802,.087).rotation.z=.119;
 }
 for(let i=0;i<3;i++)shade(g,-3.815,.003,i*1.6-1.4,2.04,3,.43);
 const t=bistro(g,-2.937,-.88);
 cup(t,.1,0,.21,clay);flowers(t,-.11,-.257);
 const u=bistro(g,-2.94,1.509);cup(u,-.225,0,.102);
 cyl(u,milk,.221,.018,-.046,.272,.033,.241);
 croissant(u,.205,.041,-.061,-.33);
 chair(g,-1.978,1.668,pi*.41,green);
 const v=bistro(g,.065,2.247);cup(v,.236,0,.064,green);flowers(v,-.011,-.255);
 box(v,0x9c4127,-.205,.025,.161,.337,.049,.458,.009).rotation.y=-.16;
 box(v,cream,-.203,.055,.161,.311,.017,.429,.004).rotation.y=-.16;
 chair(g,-.864,2.587,-1.18,clay);chair(g,1.004,2.128,1.81,green);
 // Leave the clear aisle on the right for the next phase.
 const mat=group(g,2.761,.024,3.047);
 box(mat,ink,0,0,0,1.939,.041,.985,.02);
 for(let i of [-1,1]){
 box(mat,0xd99856,0,.024,i*.408,1.79,.009,.019);box(mat,0xd99856,i*.888,.024,0,.019,.009,.825)
 }
 print(mat,0,.031,0,1.57,.455,(c,w,h)=>{c.fillStyle='#f9df9f';c.font='italic bold 186px Georgia';c.textAlign='center';c.fillText('Welcome',w/2,h*.7)}).rotation.x=-pi/2;
}
