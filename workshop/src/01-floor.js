import {box,shade,rand,nut,oak,brass,ink,cream,print} from './kit.js';
export default function floor(g,day,index){
 // Ground plane is y=0. The cutaway opens towards +Z and +X.
 box(g,nut,0,-.36,0,9.6,.32,7.5,.14);
 box(g,ink,0,-.23,0,9.68,.22,7.58,.105);
 box(g,oak,0,-.11,0,9.72,.19,7.62,.085);
 for(let i=0;i<20;i++){
   let x=-4.76;
   while(x<4.75){
     let len=Math.min(4.76-x,x===-4.76?.65+rand()*2.4:2.1+rand()*1.26);
     box(g,[0xe7b374,0xeab97f,0xefbe83,0xe6ad70,0xe5ae72][Math.floor(rand()*5)],x+len/2,-.036,(i-9.5)*.37,Math.max(.01,len-.009),.072,.364,.007);
     x+=len
   }
 }
 box(g,brass,0,-.25,3.796,2.45,.29,.045,.02);
 print(g,0,-.25,3.821,2.38,.275,(c,w,h)=>{c.fillStyle='#40281d';c.font='bold 67px Georgia';c.textAlign='center';c.fillText('H A O L A U    •    0 '+(index+1),w/2,h*.7)});
 for(let i=-4;i<=4;i+=1)shade(g,i,-.53,.25,4,11,.24);
 for(let i=-3;i<4;i++)shade(g,.2,-.529,i,13,3,.15);
}
