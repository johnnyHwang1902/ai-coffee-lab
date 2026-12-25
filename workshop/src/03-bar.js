import {T,box,group,shade,print,cyl,ball,ring,line,curve,brass,oak,ink,green,cream,milk,dark,nut,clay,pi} from './kit.js';
export function cup(g,x,y,z,c=milk,s=1){
 const a=group(g,x,y,z);a.scale.setScalar(s);
 cyl(a,cream,0,.02,0,.17,.038,.132);cyl(a,c,0,.112,0,.111,.148,.082);ring(a,c,.112,.121,0,.049,.014,false);
 cyl(a,0x67381e,0,.188,0,.098,.008);ring(a,0xe3b370,0,.194,0,.075,.011);
 for(let j=-1;j<=1;j++)ball(a,cream,0,.199,j*.028,.048-Math.abs(j)*.011,.003,.013);
}
export function croissant(g,x,y,z,a=0){
 const b=group(g,x,y,z,a);
 for(let i=-3;i<=3;i++){
 const r=1-Math.abs(i)*.17;
 let o=ball(b,i%2?0xc46a23:0xed983a,i*.059,.08*r,.013*i*i,.069,.092*r,.119*r);o.rotation.y=-i*.23;o.rotation.z=-i*.107
 }
}
function machine(g){
 const body=0x216557,steel=0xc6c8b9;
 box(g,dark,0,.049,0,1.41,.1,.68,.047);box(g,body,0,.356,0,1.45,.59,.73,.095);
 box(g,brass,0,.58,0,1.47,.075,.74,.033);box(g,body,0,.68,0,1.5,.164,.8,.067);
 box(g,steel,0,.765,0,1.35,.028,.67,.013);
 for(let x of [-.59,.59])for(let z of [-.29,.29])cyl(g,brass,x,.84,z,.017,.14);
 for(let z of [-.29,.29])line(g,brass,[-.59,.91,z],[.59,.91,z],.015);
 for(let x of [-.4,-.13,.14,.41]){
  for(let j=0;j<2;j++)cyl(g,milk,x,.841+j*.072,.095,.072,.108,.093);
  ring(g,milk,x+.087,.864,.095,.038,.012,false);
 }
 for(let x of [-.52,-.45,-.38,-.31,.31,.38,.45,.52])box(g,dark,x,.314,.369,.024,.212,.013,.005);
 for(let [r,c,z] of [[.154,brass,.378],[.12,milk,.399],[.021,dark,.414]])cyl(g,c,0,.33,z,r,.026).rotation.x=pi/2;
 line(g,dark,[0,.33,.426],[.06,.393,.426],.012);
 for(let x of [-.76,.76]){
  cyl(g,dark,x,.56,0,.091,.111).rotation.z=pi/2;
  curve(g,steel,[[x,.5,0],[1.1*x,.37,0],[1.12*x,.17,.06],[1.15*x,.1,.115]],.023);
 }
 for(let x of [-.32,.32]){
 cyl(g,steel,x,.52,-.418,.117,.12);line(g,dark,[x,.51,-.47],[x-.15,.51,-.72],.045);
 }
}
function caseOfPastries(g){
 const glass=new T.MeshPhysicalMaterial({color:0xbcedeb,transparent:true,opacity:.13,depthWrite:false,roughness:.16});
 box(g,nut,0,.061,0,1.76,.12,.79,.033);
 for(let x of [-.84,.84])for(let z of [-.361,.361])box(g,brass,x,.438,z,.037,.808,.037,.011);
 for(let y of [.122,.451,.83])box(g,y===.83?glass:cream,0,y,0,1.73,.034,.768,.01);
 for(let z of [-.36,.36])box(g,brass,0,.832,z,1.744,.042,.043);for(let x of [-.84,.84])box(g,brass,x,.832,0,.043,.042,.764);box(g,glass,0,.461,.369,1.67,.75,.012);box(g,glass,.835,.43,0,.01,.75,.72);
 for(let x of [-.54,0,.54]){
 croissant(g,x,.47,.1,.13);croissant(g,x,.47,-.18,-.12);
 for(let z of [-.16,.14]){
 cyl(g,x===0?nut:0xe8a953,x,.223,z,.153,.164,.14);
 cyl(g,x===0?dark:milk,x,.309,z,.153,.03);
 ball(g,0xa63522,x,.36,z,.044,.061,.042);
 }
 box(g,cream,x,.122,.39,.25,.087,.014,.007)
 }
}
export default function bar(g){
 // Back worktop and cabinets
 box(g,nut,0,.45,-2.902,8.82,.9,.74,.035);
 for(let i=0;i<12;i++){
 let x=(i-5.5)*.725;
 box(g,green,x,.47,-2.51,.701,.78,.076,.023);box(g,ink,x,.47,-2.465,.58,.641,.015,.01);
 box(g,brass,x,.73,-2.434,.26,.035,.052,.011);
 }
 box(g,cream,0,.952,-2.891,8.86,.105,.86,.031);
 for(let i=0;i<5;i++)shade(g,-1.46+i*1.29,.006,-.49,3.12,2.1,.38);
 const a=group(g,.91,0,-.57);
 box(a,ink,0,.509,0,5.94,1.015,.96,.064);
 for(let i=0;i<52;i++)box(a,i%3===0?0xb06a38:oak,(i-25.5)*.111,.548,.482,.089,.83,.087,.023);
 box(a,brass,0,.133,.51,5.86,.054,.068,.01);
 box(a,nut,0,.969,0,6.01,.105,1.04,.037);
 box(a,0xffedd1,0,1.057,0,6.11,.134,1.134,.051);
 box(a,ink,0,.56,.54,1.73,.478,.062,.025);
 print(a,0,.56,.574,1.68,.4,(c,w,h)=>{c.font='bold 149px Georgia';c.fillStyle='#fff6d9';c.textAlign='center';c.fillText(window.shopName,w/2,h*.72)});
 machine(group(g,-.92,1.125,-.55));
 let grinder=group(g,-1.856,1.125,-.48);
 box(grinder,dark,0,.227,0,.3,.448,.38,.036);cyl(grinder,nut,0,.606,0,.172,.315,.098);
 cyl(grinder,dark,0,.778,0,.185,.047);box(grinder,brass,0,.263,.186,.136,.106,.038,.013);
 caseOfPastries(group(g,1.499,1.125,-.58));
 let till=group(g,3.152,1.125,-.52,-.16);
 box(till,dark,0,.06,0,.65,.12,.43,.035);cyl(till,ink,0,.207,0,.061,.235);
 let tablet=group(till,0,.399,0);tablet.rotation.x=-.24;
 box(tablet,dark,0,0,0,.671,.459,.065,.046);box(tablet,0x457267,0,0,.031,.594,.377,.018,.009);
 for(let i=0;i<3;i++)box(tablet,i===2?brass:cream,-.06,.075-i*.077,.046,.29+i*.041,.027,.01);
 cup(g,.123,1.126,-.26);
 for(let i=0;i<5;i++)cyl(g,0xd29757,2.632,1.266+i*.043,-.37,.13,.28,.098);
 ring(g,milk,2.632,1.58,-.37,.129,.014);
}
