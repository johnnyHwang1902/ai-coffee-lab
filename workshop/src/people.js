import {T,group,box,shade,ball,line,cyl,batch,pi,cream,ink,nut,dark,green,clay,milk,brass} from './kit.js';
const outfits=[0x538fa7,0xb75c45,0xe8a839,0x43677c,0xc97a80,0x577c5c,0x9790af];
export function guest(parent,n){
 const g=group(parent),skin=[0xf4b77c,0xcc8653,0xf3c6a0,0x965739][n%4],shirt=outfits[n%7],hair=[0x593326,0x322422,0x995536][n%3];
 shade(g,0,.005,0,.98,.85,.4);
 const torso=group(g);
 cyl(torso,shirt,0,.839,0,.23,.595,.278);cyl(torso,cream,0,1.139,0,.141,.076);
 ball(torso,skin,0,1.422,.017,.333,.361,.323);
 ball(torso,hair,0,1.49,-.068,.349,.361,.337);
 for(let s of [-1,1]){
  ball(torso,skin,s*.318,1.422,0,.064,.085,.068);
  ball(torso,dark,s*.124,1.421,.317,.023,.032,.017);
  ball(torso,hair,s*.107,1.648,.22,.177,.093,.095).rotation.z=s*.27;
 }
 if(n%3===0){ball(torso,hair,0,1.748,-.241,.184);ball(torso,brass,0,1.75,-.104,.067)}
 if(n%3===1){ball(torso,0xe1be80,0,1.697,0,.36,.209,.357);cyl(torso,0xe8c58e,0,1.672,0,.431,.035)}
 if(n%2){box(torso,nut,0,.87,-.24,.394,.472,.248,.08);box(torso,0xe4a25e,0,.822,-.372,.298,.179,.046,.022)}
 batch(torso);
 const legs=[],arms=[];
 for(let s of [-1,1]){
  let leg=group(g,.12*s,.599,0);
  cyl(leg,0x373946,0,-.252,0,.104,.501,.082);ball(leg,cream,0,-.51,.032,.099,.08,.159);legs.push(leg);
  let arm=group(g,.261*s,1.032,0);
  line(arm,shirt,[0,0,0],[0,-.281,.049],.096,.082);ball(arm,skin,0,-.337,.068,.088,.105,.089);arms.push(arm)
 }
 const drink=group(g,.314,.943,.37);
 cyl(drink,milk,0,.039,0,.105,.257,.081);cyl(drink,ink,0,.177,0,.11,.038);
 cyl(drink,clay,0,.055,0,.103,.099,.094);
 return {g,move:(walking,t,taken)=>{
  const v=walking?Math.sin(t*4.1+n)*.45:0;
  torso.position.y=Math.abs(v)*.048;
  legs[0].rotation.x=v;legs[1].rotation.x=-v;arms[0].rotation.x=-v;arms[1].rotation.x=taken?-1.16:v;
  drink.visible=taken;
 }}
}
