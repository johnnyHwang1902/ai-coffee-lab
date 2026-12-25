import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import fs from 'node:fs'
import vm from 'node:vm'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
if(!process.argv.includes('--ask')){
 console.log('這會用本機已登入的 Codex CLI 產生一次新決策，可能耗用額度。只送店長開店單，不送名單。確認後使用 node manager.mjs --ask');process.exit(0)
}
const read=f=>fs.readFileSync(f,'utf8')
if(fs.existsSync('decision.json'))throw Error('請先將之前的 decision.json 改名保存。')
const tmp=fs.mkdtempSync(join(tmpdir(),'coffee-')),reply=join(tmp,'reply.txt')
try{
 let args=['exec','--ephemeral','--ignore-user-config','--skip-git-repo-check','--sandbox','read-only','--no-subagents','-c','web_search="disabled"','-c','project_doc_max_bytes=0','-o',reply,'-']
 const data=read('店長開店單.txt')
 console.log('把開店單交給 Codex，等待店長決定…')
 const r=spawnSync('codex',args,{input:data,encoding:'utf8',cwd:tmp,timeout:180000,maxBuffer:4194304,windowsHide:true})
 if(r.status!==0||!fs.existsSync(reply))throw Error('未收到決策。請檢查 codex --version、登入狀態及 CLI 選項，或改用「請店長」貼上回覆。')
 const d=JSON.parse(read(reply).trim().replace(/^```(?:json)?/i,'').replace(/```$/,''))
 const ctx={d,guests:JSON.parse(read('首日名單.json')).guests}
 vm.runInNewContext(read('workshop/operations.js')+';simulate(d,guests)',ctx,{timeout:3000})
 fs.writeFileSync('decision.json',JSON.stringify(d,null,2),{flag:'wx'})
 console.log('收到店長的開店單，已驗證價格、叫貨、排班。')
 const b=spawnSync(process.execPath,['build.mjs','--decision'],{stdio:'inherit'})
 if(b.status!==0)throw Error('請執行 node build.mjs --decision 重建頁面。')
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
