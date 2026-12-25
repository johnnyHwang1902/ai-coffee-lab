import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
await build({absWorkingDir:process.cwd(),entryPoints:['src/scene.js'],outfile:'shop.js',bundle:true,minify:true,format:'iife',globalName:'Shop',legalComments:'inline',target:'es2020'})
