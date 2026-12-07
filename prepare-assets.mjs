import {readFile,writeFile,mkdir} from 'node:fs/promises';
const data=JSON.parse(await readFile('source-data.json','utf8'));
await mkdir('dist/assets/originals',{recursive:true});
await Promise.all(data.properties.map(async(p,i)=>{const r=await fetch(p.photo,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error(`Image ${i}: ${r.status}`);await writeFile(`dist/assets/originals/residence-${i+1}.jpg`,Buffer.from(await r.arrayBuffer()));console.log(`Downloaded residence ${i+1}`);}));
for(const [name,url] of [['savoir','https://savoirproperties.com/'],['mayfair','https://www.mayfairinternationalrealty.com/'],['mayfair-office','https://www.mayfairoffice.co.uk/']]){const r=await fetch(url,{signal:AbortSignal.timeout(20000)});await writeFile(`${name}-reference.html`,await r.text());}
