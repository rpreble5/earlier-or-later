// Writes the website's data and credits page into docs/, which is what GitHub Pages serves.
//   npm run site
import fs from 'node:fs/promises';
import { BUCKETS, CATS } from './card-list.mjs';
const all = JSON.parse(await fs.readFile('data/cards.json')), credits = JSON.parse(await fs.readFile('data/credits.json'));
const cards = all.map(({ id, year, title, cat, w, h, colors }) => ({ id, year, title, cat, w, h, colors }));
await fs.writeFile('docs/cards.json', `{"cats":${JSON.stringify(CATS)},"buckets":${JSON.stringify(BUCKETS)},"cards":[\n${cards.map(c => JSON.stringify(c)).join(',\n')}\n]}`);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), web = u => /^https?:\/\//.test(u || '') ? esc(u.replace(/^http:/, 'https:')) : '';
const LIC = { 'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/' };
const row = c => { const k = credits[c.id], free = k.kind === 'free photo', lic = web(k.url || LIC[k.lic]);
  return `<li><a href="${web(k.page || c.source)}">${esc(c.title)}</a>${free ? `<span>${esc(k.by || 'Unknown author')}, ${lic ? `<a href="${lic}">${esc(k.lic)}</a>` : esc(k.lic)}</span>` : k.why === 'product photo' ? `<span>Photo from ${esc(k.by)}</span>` : ''}</li>`; };
const list = free => Object.entries(CATS).map(([cat, name]) => { const l = all.filter(c => c.cat === cat && (credits[c.id].kind === 'free photo') === free); return l.length ? `<h3>${esc(name)}</h3><ul>${l.map(row).join('')}</ul>` : ''; }).join('');
await fs.writeFile('docs/credits.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Credits</title><meta name="robots" content="noindex,nofollow">
<style>@font-face{font-family:"Instrument Sans";src:url(fonts/instrument-sans.woff2) format("woff2");font-weight:400 700}
:root{color-scheme:dark;--bg:#0c0b10;--ink:#f7f4f2;--soft:#b9b3bd;--go:#f7f4f2}
body{margin:0 auto;max-width:1080px;padding:32px 20px 64px;background:var(--bg);color:var(--ink);font:17px/1.5 "Instrument Sans",system-ui,sans-serif}h1{font-size:40px;line-height:1.1;margin:0 0 16px}h2{font-size:27px;line-height:1.2;margin:44px 0 8px}h3{font-size:19px;margin:26px 0 8px}
p{max-width:68ch;margin:0 0 12px}a{color:var(--go)}ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px 28px}li{overflow-wrap:anywhere}li span{display:block;color:var(--soft);font-size:15px;line-height:1.35}li span a{color:inherit}</style></head><body>
<h1>Credits</h1><p>This is a free game made for family game nights. Nobody makes any money from it. <a href="./">Back to the game</a></p>
<h2>Covers, posters, product photos and artwork</h2><p>These belong to the studios, labels, publishers, companies, museums and artists who made them. They appear here only so players can recognize what a card is about, and no connection or endorsement is implied. If one is yours and you’d like it taken down, please open an issue on this project’s GitHub page and it will be removed.</p>${list(false)}
<h2>Photos shared under free licenses</h2><p>Thank you to everyone who took these and shared them. Many were cropped or resized, some were placed on a tinted background, and founding years printed on a few packages were smoothed over. Each one stays under the license shown. Brand names, logos and package designs belong to their owners.</p>${list(true)}
<h2>Music</h2><p>“<a href="https://incompetech.com/music/royalty-free/mp3-royaltyfree/Backbay%20Lounge.mp3">Backbay Lounge</a>”, “<a href="https://incompetech.com/music/royalty-free/mp3-royaltyfree/Airport%20Lounge.mp3">Airport Lounge</a>” and “<a href="https://incompetech.com/music/royalty-free/mp3-royaltyfree/Bossa%20Antigua.mp3">Bossa Antigua</a>” are by Kevin MacLeod (<a href="https://incompetech.com">incompetech.com</a>), licensed under Creative Commons: By Attribution 4.0 (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Their volume was evened out and the silence at the end trimmed. Also playing: two versions of “Cocktail Hour Carol”, made with Suno.</p>
<h2>Also used</h2><p>Album details from <a href="https://musicbrainz.org">MusicBrainz</a> and the <a href="https://coverartarchive.org">Cover Art Archive</a>. TV details from <a href="https://www.tvmaze.com">TVmaze</a>. Package photos from <a href="https://world.openfoodfacts.org">Open Food Facts</a>. Lettering is <a href="https://github.com/Instrument/instrument-sans">Instrument Sans</a>, under the SIL Open Font License. Phones are introduced by <a href="https://peerjs.com">PeerJS</a>.</p>
</body></html>
`);
console.log(`${cards.length} cards, credits page written`);
