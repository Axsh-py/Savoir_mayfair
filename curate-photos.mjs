import {readFile,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const sharp=createRequire(import.meta.url)('./.asset-tools/node_modules/sharp');
const data=JSON.parse(await readFile('source-data.json','utf8')),photos=JSON.parse(await readFile('alternate-photos.json','utf8'));
for(const index of [2,3]){for(const width of [480,960])await sharp(`dist/assets/originals/alternate-${index}.jpg`).resize({width,withoutEnlargement:true}).webp({quality:85}).toFile(`dist/assets/residence-${index}${width===480?'-small':''}.webp`);data.properties[index-1].display_photo_url=photos.find(p=>p.i===index).url;}
await writeFile('source-data.json',JSON.stringify(data,null,2));
