import {T,box,group,shade,print,cyl,ball,ring,line,curve,brass,oak,ink,green,cream,milk,dark,nut,clay,pi,batch} from './kit.js';
const face=0xffbc86,hair=0x372320;
export function keeper(g,cap=clay,brim=0xde7334){
 const k=group(g,-.122,0,-1.578,.285);k.scale.setScalar(1.055);shade(k,0,.006,0,1.289,.884,.38);
 for(let s of [-1,1]){
 cyl(k,0x454040,.149*s,.414,0,.13,.728,.105);
 ball(k,dark,.149*s,.09,.046,.13,.095,.176);
 }
 cyl(k,cream,0,1.017,0,.269,.742,.346);
 cyl(k,ink,0,.959,0,.296,.676,.378);
 box(k,green,0,1.22,.258,.417,.348,.108,.041);
 for(let s of [-1,1]){
 line(k,nut,[.17*s,1.288,.268],[.167*s,1.417,.084],.034);
 ball(k,brass,.157*s,1.258,.318,.026);
 line(k,milk,[s*.228,1.275,.013],[s*.389,1.067,.128],.149,.124);
 line(k,face,[s*.388,1.06,.128],[s*.351,1.253,.375],.087,.078);
 ball(k,face,s*.351,1.257,.383,.097,.101,.112)
 }
 cyl(k,face,0,1.462,0,.139,.212);
 let h=group(k,0,1.773,0);h.rotation.x=-.106;
 ball(h,hair,0,.073,-.06,.423,.45,.403);
 ball(h,face,0,0,.044,.411,.412,.39);
 for(let s of [-1,1]){
 ball(h,face,s*.406,-.011,.013,.079,.109,.071);
 ball(h,hair,s*.365,.138,.079,.048,.138,.129);
 ball(h,0x291e1c,s*.151,.018,.411,.032,.046,.023);
 ball(h,milk,s*.145,.031,.431,.008);
 ball(h,0xf38964,s*.238,-.071,.364,.061,.03,.018).rotation.y=s*.483;
 ring(h,0x3c2924,s*.154,.006,.445,.117,.013,false);
 line(h,dark,[s*.266,.02,.437],[s*.411,.032,.077],.012);
 ball(h,hair,s*.149,.147,.411,.064,.017,.011)
 }
 line(h,dark,[-.04,.022,.448],[.04,.022,.448],.013);
 curve(h,dark,[[-.055,-.099,.425],[0,-.122,.422],[.055,-.099,.425]],.01);
 for(let i=-2;i<3;i++)ball(h,hair,i*.136,.251+Math.abs(i)*.009,.314-i*i*.026,.118,.096,.088).rotation.z=i*.28+.31;
 ball(h,cap,0,.327,-.041,.441,.239,.411);ball(h,brim,0,.276,.241,.46,.055,.297);
 ball(h,brass,0,.556,-.037,.048,.029,.05);
 box(h,cream,0,.4,.354,.186,.079,.024,.011);
 return h
}
function calico(g){
 const cat=group(g,-3.806,.629,2.111,1.044);shade(cat,0,.003,0,.899,.821,.29);
 ball(cat,milk,0,.242,0,.265,.31,.241);ball(cat,dark,-.146,.237,-.061,.166,.267,.213);
 curve(cat,0x362623,[[-.212,.157,-.091],[-.354,.063,.011],[-.268,.06,.272],[-.044,.052,.333]],.057);
 ball(cat,0xe28839,-.026,.054,.327,.077,.058,.056);
 for(let s of [-1,1]){
 ball(cat,cream,s*.101,.074,.173,.072,.078,.114);
 }
 const h=group(cat,0,.538,.056);h.rotation.z=-.11;
 ball(h,milk,0,0,0,.313,.263,.261);
 for(let s of [-1,1]){
 const color=s>0?dark:0xe58032;
 cyl(h,color,s*.19,.203,.006,.013,.317,.138,4).rotation.z=-s*.25;
 cyl(h,0xf4987b,s*.19,.194,.055,.006,.22,.093,4).rotation.z=-s*.28;
 ball(h,color,s*.145,.12,.062,.145,.142,.178);
 ball(h,dark,s*.131,.006,.235,.028,.042,.018);
 ball(h,milk,s*.137,.021,.251,.008)
 for(let j of [-1,1])line(h,nut,[s*.15,-.068,.233],[s*.338,-.07+j*.033,.248],.004)
 }
 ball(h,0xd56a58,0,-.042,.265,.03,.019,.012);
 curve(h,nut,[[-.062,-.074,.258],[-.031,-.088,.256],[0,-.067,.259],[.031,-.088,.256],[.062,-.074,.258]],.007);
 return h
}
export let animate=()=>{};
export default function cast(g){
 let cat=calico(g);
 const steam=[[-2.937+.1,1.154,-.67],[.123,1.327,-.26],[.301,1.153,2.311]].map(([x,y,z])=>{
 const p=group(g,x,y,z);for(let i of [-1,1])curve(p,new T.MeshBasicMaterial({color:0xfff8e5,transparent:true,opacity:.52,depthWrite:false}),[[i*.029,0,0],[i*.051,.102,0],[-i*.011,.209,0],[i*.024,.299,0]],.009);return p
 });
 return t=>{
 
 cat.rotation.z=-.11+.098*Math.cos(t*.84);cat.rotation.y=.268*Math.cos(t*.54);
 steam.forEach((s,i)=>{s.rotation.y=t*.87+i;s.scale.y=.911+.185*Math.sin(t*2+i)});
 }
}
