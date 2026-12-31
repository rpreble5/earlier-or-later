// Looks up who took each picture and under what license: data/credits.json
//   npm run credits   (needs the .cache folder that npm run cards makes)
import fs from 'node:fs/promises';
const src=JSON.parse(await fs.readFile('.cache/sources.json')), cards=JSON.parse(await fs.readFile('data/cards.json')), H={headers:{'user-agent':'timeline-game-prototype/0.1'}}, out={};
const file=u=>{const p=new URL(u).pathname.split('/');const t=p.includes('thumb')?p.at(-2):p.at(-1);return decodeURIComponent(t).replaceAll('_',' ')};
// who a product photo belongs to: a piece of its address -> name and website
const MAKERS=[['hersheys?(assets|prodcloud)|hersheyland','Hershey','https://www.hersheyland.com/'],['tootsie','Tootsie Roll Industries','https://tootsie.com/'],['coca-cola','The Coca-Cola Company','https://www.coca-cola.com/'],['kroger','the Kroger store listing','https://www.kroger.com/'],
 ['museumofplay','The Strong National Museum of Play','https://www.museumofplay.org/'],['kdrp','Keurig Dr Pepper','https://www.kdpproductfacts.com/'],['allotta|kraftheinz','Kraft Heinz','https://www.kraftheinz.com/'],['hasbro','Hasbro','https://www.hasbro.com/'],['hostess','Hostess','https://www.hostesscakes.com/'],
 ['mikeandike|hottamales|justborn','Just Born','https://www.justborn.com/'],['butterfinger','Ferrero','https://www.butterfinger.com/'],['BLC-Pouch','Big League Chew','https://bigleaguechew.com/'],['gushers','General Mills','https://www.gushers.com/'],['ty\\.com','Ty','https://www.ty.com/'],['PRIME_','Prime','https://drinkprime.com/'],['00719410','5-hour Energy','https://5hourenergy.com/']].map(([a,...b])=>[new RegExp(a,'i'),...b]);
const owner=u=>{const m=MAKERS.find(m=>m[0].test(u)),h=new URL(u).hostname.replace(/^www\./,'');return m?{by:m[1],page:m[2]}:{by:h,page:'https://'+new URL(u).hostname+'/'}}, cardsFrom=id=>src[id].from.startsWith('pic:');
const want=[];
for(const c of cards){const s=src[c.id],u=s.url;
 if(/wikipedia\/commons/.test(u))want.push([c.id,file(u)]); else if(/wikipedia\/en\//.test(u))out[c.id]={kind:'not free',why:'Wikipedia fair use',file:file(u)}; else if(cardsFrom(c.id))out[c.id]={kind:'not free',why:'product photo',...owner(u)}; else if(/openfoodfacts/.test(u))out[c.id]={kind:'free photo',lic:'CC BY-SA 3.0',by:'Open Food Facts contributors'}; else out[c.id]={kind:'not free',why:/coverart/.test(u)?'album cover':'TV poster'};}
// answers we already have stay good while the picture is the same file
const known=JSON.parse(await fs.readFile('data/credits.json').catch(()=>'{}'));
for(let i=want.length;i--;){const[id,f]=want[i],k=known[id];if(k?.kind==='free photo'&&k.page&&decodeURIComponent(k.page).replaceAll('_',' ').endsWith('File:'+f)){out[id]=k;want.splice(i,1)}}
for(let i=0;i<want.length;i+=50){const part=want.slice(i,i+50);let j;for(let k=0;k<14;k++){const r=await fetch('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:2,prop:'imageinfo',iiprop:'extmetadata|url',iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|Restrictions',titles:part.map(x=>'File:'+x[1]).join('|')}),H).catch(()=>({}));if(r.ok){j=await r.json();if(j.query)break}await new Promise(done=>setTimeout(done,Math.min(60,Number(r.headers?.get('retry-after'))||2)*1000+300))}
 const norm=Object.fromEntries((j?.query?.normalized||[]).map(n=>[n.from,n.to]));
 for(const[id,f]of part){const p=j?.query?.pages.find(p=>p.title===(norm['File:'+f]||'File:'+f)),m=p?.imageinfo?.[0]?.extmetadata;out[id]=m?{kind:'free photo',lic:m.LicenseShortName?.value,url:m.LicenseUrl?.value,by:(m.Artist?.value||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim().slice(0,90),restr:m.Restrictions?.value,page:p.imageinfo[0].descriptionurl}:{kind:'unknown',file:f}}}
await fs.writeFile('data/credits.json',JSON.stringify(out,null,1));
console.log(Object.keys(out).length + ' credits,', Object.values(out).filter(o => o.kind === 'unknown').length + ' unknown');
