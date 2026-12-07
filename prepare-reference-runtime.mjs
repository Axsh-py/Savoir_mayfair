import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('dist/vendor',{recursive:true});
const response=await fetch('https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js',{signal:AbortSignal.timeout(15000)});if(!response.ok)throw Error(`Lenis download: ${response.status}`);await writeFile('dist/vendor/lenis-1.1.13.min.js',await response.text());
let css=await(await fetch('https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600&display=swap',{headers:{'User-Agent':'Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36'},signal:AbortSignal.timeout(10000)})).text();
await mkdir('dist/img/fonts',{recursive:true});const urls=[...new Set([...css.matchAll(/url\((https[^)]+)\)/g)].map(match=>match[1]))];
for(let i=0;i<urls.length;i++){const font=await fetch(urls[i]);await writeFile(`dist/img/fonts/onest-${i}.woff2`,Buffer.from(await font.arrayBuffer()));css=css.replaceAll(urls[i],`img/fonts/onest-${i}.woff2`);}await writeFile('dist/reference-fonts.css',css);console.log('Reference scrolling library and Onest fonts stored locally.');
