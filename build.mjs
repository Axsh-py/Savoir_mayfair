import {readFile,writeFile,mkdir} from 'node:fs/promises';
let html=await readFile('reference.html','utf8');
const partnership=await readFile('partnership-section.html','utf8');
html=html.replace(/  <section class="chapter gut partnership-custom"[\s\S]*?<\/section>/,()=>partnership);
await mkdir('dist/mayfair-international',{recursive:true});
await writeFile('dist/index.html',html);
await writeFile('dist/mayfair-international/index.html',html.replace('<head>','<head><base href="../">'));
console.log('Built reference-matched Savoir × Mayfair pages.');
