import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import vm from 'node:vm'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'), encode=x=>JSON.stringify(x).replaceAll('<','\\u003c')
const setup=JSON.parse(read('shop.json')), guests=JSON.parse(read('首日名單.json')).guests
const src=read('workshop/operations.js')
const original=JSON.parse(read('原始回覆.txt'))
let response=original, mine=process.argv[2]==='--decision'
if(mine)response=JSON.parse(read('decision.json'))
if(!/^[\p{L}\p{N} ._-]{1,12}$/u.test(setup.name))throw Error('店名限 1 至 12 字')
let ctx={original,response,guests}
vm.runInNewContext(src+';r=simulate(original,guests);test=simulate(response,guests)',ctx,{timeout:3000})
if(ctx.r.profit!==50546||ctx.r.served!==196)throw Error('原始資料核對失敗')
let input={shopName:setup.name,guests,brief:read('店長開店單.txt'),original,response,mine}
let html=read('workshop/page.html').replace('/*inputs*/',()=> 'Object.assign(window,'+encode(input)+')').replace('/*logic*/',()=>src).replace('/*scene*/',()=>read('workshop/shop.js').replace(/<\/script/ig,'<\\/script')).replace('<!--license-->',()=>'<template>'+read('workshop/THREE-LICENSE.txt')+'</template>')
const out=process.argv.includes('--demo')?'cafe.html':'my-cafe.html'
fs.writeFileSync(out,html)
console.log('已建好 '+out+'　店名 '+setup.name+'　影片原單驗算通過 196 杯 / $505.46')
if(mine)console.log('已採用 decision.json　'+ctx.test.served+' 杯 / $'+(ctx.test.profit/100).toFixed(2))
