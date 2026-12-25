import {T,box,group,shade,print,cyl,ball,ring,line,curve,brass,oak,ink,green,cream,milk,dark,nut,clay,pi,rand} from './kit.js';
import {cup} from './03-bar.js';
function plant(g,x,y,z,scale,pot=clay,tall=false){
 let p=group(g,x,y,z);p.scale.setScalar(scale);shade(p,0,.008,0,1.42,1.42,.5);
 cyl(p,pot,0,.238,0,.329,.476,.243);cyl(p,pot,0,.439,0,.356,.095);
 cyl(p,dark,0,.49,0,.292,.023);ring(p,0xe6ad6e,0,.361,0,.311,.012);
 const colors=[0x245f42,0x4d803e,0x839841,0x357654,0x82a452];
 if(tall)line(p,nut,[0,.48,0],[0,1.84,0],.044,.018);
 for(let i=0;i<(tall?25:15);i++){
 let a=i*2.4,d=.17+rand()*.23,b=tall?.64+i*.042:.48,h=.205+rand()*.329;
 const dx=Math.cos(a),dz=Math.sin(a);
 line(p,0x456235,[0,b,0],[dx*d,h+b,dz*d],.012);
 let leaf=ball(p,colors[i%5],dx*d,h+b,dz*d,.114+rand()*.071,.287+rand()*.088,.05);
 leaf.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx*.8,.44+rand()*.5,dz*.8).normalize());
 }
}
function lamp(g,x,y,z){
 line(g,dark,[x,3.97,z],[x,y+.25,z],.017);cyl(g,brass,x,y+.296,z,.079,.153);
 cyl(g,ink,x,y+.176,z,.115,.254,.381,40);ring(g,brass,x,y+.046,z,.378,.022);
 cyl(g,new T.MeshBasicMaterial({color:0xffdf8c}),x,y+.042,z,.361,.018);
 ball(g,new T.MeshBasicMaterial({color:0xfff5bd}),x,y+.029,z,.127,.111,.127);
}
function chalk(g,x,y,z,w,h,draw){
 const o=group(g,x,y,z);
 box(o,nut,0,0,0,w,h,.111,.023);box(o,0x1b3331,0,0,.059,w-.114,h-.119,.028,.012);
 print(o,0,0,.079,w-.16,h-.162,draw);return o
}
export default function details(g,day){
 for(let y of [1.93,2.81]){
 box(g,oak,-2.958,y,-3.019,2.31,.093,.574,.022);
 for(let x of [-3.83,-2.098])line(g,brass,[x,y-.273,-3.32],[x,y-.048,-2.82],.021);
 for(let i=0;i<5;i++){
 let x=-3.806+i*.421;
 if(y>2){if(i===0){plant(g,x,2.857,-3,.558,cream);continue}
 box(g,[ink,0xc29761,clay,0xe1ac67,green][i],x,y+.313,-3,.296,.522,.233,.032);
 box(g,nut,x,y+.57,-3,.303,.051,.214,.013);
 box(g,cream,x,y+.302,-2.877,.194,.195,.011);
 ball(g,nut,x,y+.308,-2.864,.044,.067,.009).rotation.z=-.49
 }else{
 cyl(g,[dark,0x965629,cream,clay,nut][i],x,y+.253,-3,.153,.406);
 cyl(g,brass,x,y+.472,-3,.16,.05);box(g,cream,x,y+.249,-2.851,.19,.099,.018)
 }
 }
 }
 for(let i=0;i<7;i++)cyl(g,milk,-3.564,1.029+i*.042,-2.892,.252,.042,.192);
 plant(g,-4.054,1.006,-2.836,.56);
 for(let i=0;i<3;i++)cup(g,-2.892+i*.415,1.006,-2.856,i===0?clay:milk);
 for(let i=0;i<4;i++){
 let x=1.733+i*.326;
 cyl(g,i%2?0xb95422:0x63391f,x,1.259,-2.915,.126,.512);cyl(g,cream,x,1.526,-2.915,.067,.104);
 cyl(g,dark,x,1.622,-2.915,.039,.146);box(g,dark,x+.047,1.706,-2.915,.155,.028,.037);
 cyl(g,cream,x,1.228,-2.915,.129,.154)
 }
 plant(g,4.026,1,-2.883,.701,clay);
 chalk(g,3.014,2.673,-3.239,2.368,1.823,(c,w,h)=>{
 c.textAlign='center';c.fillStyle='#ffdd97';c.font='italic bold 143px Georgia';c.fillText('Menu',w/2,155);
 c.fillRect(61,198,w-122,6);c.font='74px Georgia';
 ['Espresso','Americano','Caffè Latte','Croissant'].forEach((s,i)=>{c.fillStyle='#fff1d1';c.textAlign='left';c.fillText(s,64,311+i*104);c.textAlign='right';c.fillText('·',w-64,311+i*104)})
 });
 for(let x of [-1.762,2.871]){
 line(g,brass,[x,3.968,-3.39],[x,3.968,-.623],.029);
 line(g,brass,[x,3.668,-3.327],[x,3.972,-2.785],.024);
 lamp(g,x,2.887,-.669);
 }
 plant(g,-4.075,0,3.19,.738,cream,false);plant(g,-3.187,0,3.255,.512,clay);
 plant(g,4.19,0,.525,.888,clay,true);plant(g,4.184,0,1.235,.577,green);
 const board=group(g,4.045,0,2.57,.27);
 shade(board,0,.008,0,1.755,1.15,.35);
 for(let x of [-.419,.419])for(let s of [-1,1])line(board,oak,[x,.019,s*.35],[x,1.26,0],.046);
 const b=chalk(board,0,.752,.161,.939,1.098,(c,w,h)=>{
 c.fillStyle='#ffdf9f';c.textAlign='center';c.font='bold 258px Georgia';c.fillText('OPEN',w/2,305);
 c.strokeStyle='#fff6de';c.lineWidth=24;c.beginPath();c.arc(449,618,248,0,Math.PI);c.closePath();c.stroke();
 c.beginPath();c.arc(708,690,96,-1.7,2.04);c.stroke();
 for(let j=0;j<3;j++){let x=320+j*111;c.beginPath();c.moveTo(x,548);c.bezierCurveTo(x-76,495,x+74,464,x,398);c.stroke()}
 c.fillStyle='#f7db99';c.fillRect(135,925,671,23);
 c.font='italic 113px Georgia';c.fillText('Fresh coffee',w/2,1110)
 });b.rotation.x=-.27;
}
