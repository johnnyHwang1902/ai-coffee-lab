import {T,box,group,shade,print,cyl,ring,curve,brass,oak,ink,green,cream,milk,nut,clay,pi} from './kit.js';
export default function room(g){
 const back=group(g,0,0,-3.53);
 box(back,ink,0,2,0,9.51,4,.29,.045);
 for(let i=-11;i<=11;i++)box(back,0x215a50,i*.406,2,.15,.396,3.93,.05,.016);
 for(let y of [.19,1.34,3.87])box(back,nut,0,y,.2,9.5,.105,.125,.015);
 box(back,oak,0,4,0,9.66,.16,.45,.045);
 box(back,brass,0,3.8,.21,9.44,.026,.03);
 // Glazed tile splashback
 for(let i=0;i<24;i++)for(let j=0;j<3;j++)box(back,[0xc7d1b8,0xd9dec9,0xcdd7c1][(i+2*j)%3],-4.45+i*.39,.99+j*.21,.21,.384,.203,.05,.01);
 box(back,nut,4.68,1.99,.07,.17,3.99,.37,.025);
 const sign=group(back,0,2.72,.215);
 box(sign,brass,0,0,0,3.18,1.69,.1,.045);
 box(sign,ink,0,0,.025,3.1,1.61,.1,.05);
 print(sign,0,-.235,.08,2.94,.95,(c,w,h)=>{
 c.textAlign='center';c.fillStyle='#fff0cb';c.font='bold 221px Georgia,serif';c.fillText(window.shopName,w/2,192);
 c.fillStyle='#edb365';c.font='bold 58px Arial';c.fillText('C  O  F  F  E  E',w/2,292)});
 curve(sign,cream,[[-.26,.42,.1],[-.19,.25,.1],[0,.19,.1],[.18,.25,.1],[.24,.42,.1],[-.26,.42,.1]],.022);
 ring(sign,cream,.25,.35,.103,.083,.019,false);box(sign,brass,0,.14,.1,.59,.034,.04,.013);
 for(let x of [-.09,.045])curve(sign,brass,[[x,.49,.11],[x-.03,.55,.11],[x+.014,.63,.11],[x,.69,.11]],.019);
 const wall=group(g,-4.6,0,0,pi/2);
 box(wall,cream,0,.56,0,7.3,1.12,.23);
 box(wall,oak,0,.98,0,7.32,.16,.54,.04);
 box(wall,cream,0,3.75,0,7.3,.5,.26);
 box(wall,oak,0,4,0,7.49,.16,.46,.045);
 for(let x of [-3.47,3.47])box(wall,nut,x,2,0,.31,4,.34,.035);
 for(let x of [-3.21,-1.07,1.07,3.21])box(wall,oak,x,2.31,0,.13,2.57,.21,.025);
 for(let x of [-2.14,0,2.14]){
  const pane=new T.MeshBasicMaterial({color:0xfff7d9,transparent:true,opacity:.31,depthWrite:false,side:T.DoubleSide});
  box(wall,pane,x,2.24,0,2.02,2.46,.018);box(wall,nut,x,2.27,.02,.06,2.48,.1);
 }
 for(let y of [1.13,2.92,3.47])box(wall,nut,0,y,.01,6.52,.095,.17);
 for(let i=0;i<19;i++){
  let x=(i-9)*.36,c=i%2?cream:clay;
  box(wall,c,x,3.56,.23,.364,.11,.82,.027).rotation.x=.43;
  box(wall,c,x,3.3,.59,.36,.23,.084,.042);
  cyl(wall,c,x,3.195,.59,.179,.083).rotation.x=pi/2;
 }
 for(let i=-3;i<4;i++)shade(g,-4.34,.004,i,1.25,3,.24);
}
