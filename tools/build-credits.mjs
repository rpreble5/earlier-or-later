// Looks up who took each picture and under what license: data/credits.json
//   npm run credits   (needs the .cache folder that npm run cards makes)
import fs from 'node:fs/promises';
const src=JSON.parse(await fs.readFile('.cache/sources.json')), cards=JSON.parse(await fs.readFile('data/cards.json')), H={headers:{'user-agent':'timeline-game-prototype/0.1'}}, out={};
const file=u=>{const p=new URL(u).pathname.split('/');const t=p.includes('thumb')?p.at(-2):p.at(-1);return decodeURIComponent(t).replaceAll('_',' ')};
const MAKERS={hersheyland:'Hershey',tootsie:'Tootsie Roll Industries',coca:'The Coca-Cola Company',kroger:'the Kroger store listing',museumofplay:'The Strong National Museum of Play',kdrp:'Keurig Dr Pepper',salsify:'Mondelez',kraftheinz:'Kraft Heinz',hasbro:'Hasbro',hostess:'Hostess',justborn:'Just Born'};
const maker=u=>MAKERS[Object.keys(MAKERS).find(k=>u.toLowerCase().includes(k))]||new URL(u).hostname.replace(/^www\./,''), cardsFrom=id=>src[id].from.startsWith('pic:');
const want=[];
for(const c of cards){const s=src[c.id],u=s.url;
 if(/wikipedia\/commons/.test(u))want.push([c.id,file(u)]); else if(/wikipedia\/en\//.test(u))out[c.id]={kind:'not free',why:'Wikipedia fair use',file:file(u)}; else if(cardsFrom(c.id))out[c.id]={kind:'not free',why:'product photo',by:maker(u)}; else if(/openfoodfacts/.test(u))out[c.id]={kind:'free photo',lic:'CC BY-SA 3.0',by:'Open Food Facts contributors'}; else out[c.id]={kind:'not free',why:/coverart/.test(u)?'album cover':'TV poster'};}
for(let i=0;i<want.length;i+=50){const part=want.slice(i,i+50);let j;for(let k=0;k<14;k++){const r=await fetch('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:2,prop:'imageinfo',iiprop:'extmetadata|url',iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|Restrictions',titles:part.map(x=>'File:'+x[1]).join('|')}),H).catch(()=>({}));if(r.ok){j=await r.json();if(j.query)break}await new Promise(r=>setTimeout(r,1500))}
 const norm=Object.fromEntries((j?.query?.normalized||[]).map(n=>[n.from,n.to]));
 for(const[id,f]of part){const p=j?.query?.pages.find(p=>p.title===(norm['File:'+f]||'File:'+f)),m=p?.imageinfo?.[0]?.extmetadata;out[id]=m?{kind:'free photo',lic:m.LicenseShortName?.value,url:m.LicenseUrl?.value,by:(m.Artist?.value||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim().slice(0,90),restr:m.Restrictions?.value,page:p.imageinfo[0].descriptionurl}:{kind:'unknown',file:f}}}
await fs.writeFile('data/credits.json',JSON.stringify(out,null,1));
console.log(Object.keys(out).length + ' credits,', Object.values(out).filter(o => o.kind === 'unknown').length + ' unknown');
