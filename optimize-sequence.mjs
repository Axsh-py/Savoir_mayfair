import {mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
const sharp=createRequire(import.meta.url)('./.asset-tools/node_modules/sharp');
await mkdir('dist/assets/sequence-optimized',{recursive:true});
for(let start=1;start<=32;start+=4)await Promise.all(Array.from({length:Math.min(4,33-start)},(_,i)=>start+i).map(index=>sharp(`dist/assets/sequence/ezgif-frame-${String(index).padStart(3,'0')}.jpg`).resize({width:1280,withoutEnlargement:true}).webp({quality:86}).toFile(`dist/assets/sequence-optimized/frame-${String(index).padStart(3,'0')}.webp`)));
console.log('Prepared all 32 motion frames as 1280px WebP assets.');
