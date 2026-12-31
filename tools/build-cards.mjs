// Finds a picture for every card, evens out the awkward ones, and writes
// data/cards.json + docs/cards/*.jpg. Safe to re-run: downloads are kept in .cache.
//   npm run cards            build anything missing
//   npm run cards -- jaws    fetch just these cards again
//   npm run cards -- --all   re-shape every picture
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { AS_IS, CROP, DECK, HIDE, NEVER_CROP, OBJECTS, PLAIN } from './card-list.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, '.cache');
const OUT = path.join(ROOT, 'docs/cards');
const UA = 'timeline-game-prototype/0.1';
const LONG_SIDE = 900;          // plenty for the largest card on a 1080p TV
const PHOTO_MIN = 0.5, PHOTO_MAX = 1.65; // tall landmarks stay whole; very wide photos get trimmed

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, as = 'json') {
  let last;
  for (let i = 0; i < 7; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.ok) return as === 'json' ? await r.json() : Buffer.from(await r.arrayBuffer());
      last = new Error(`${r.status} ${url}`);
      if (![429, 500, 502, 503, 504].includes(r.status)) break;
      if (Number(r.headers.get('retry-after')) > 60) { last = new Error(`asked to wait ${r.headers.get('retry-after')}s, run this again later: ${url}`); break; }
      await sleep(Math.max(1000 * (i + 1), 1000 * (Number(r.headers.get('retry-after')) || 0)));
    } catch (e) { last = e; await sleep(1000); }
  }
  throw last;
}
async function pool(items, n, fn) {
  const q = [...items];
  await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); }));
}
const exists = f => fs.access(f).then(() => true, () => false);

const cards = Object.entries(DECK).flatMap(([cat, text]) => text.trim().split('\n').map(line => {
  const [id, year, title, from] = line.split(' | ').map(s => s.trim());
  return { id, year: +year, title, cat, from };
}));
await fs.mkdir(CACHE, { recursive: true });
await fs.mkdir(OUT, { recursive: true });
const all = process.argv.includes('--all');           // rebuild every picture, for when the shaping rules change
const redo = process.argv.slice(2).filter(a => a !== '--all');
for (const id of redo) await fs.rm(path.join(CACHE, id), { force: true });

// ---- 1. where is each picture? ----
const srcFile = path.join(CACHE, 'sources.json');
const sources = await exists(srcFile) ? JSON.parse(await fs.readFile(srcFile)) : {};
const need = cards.filter(c => sources[c.id]?.from !== c.from || redo.includes(c.id));
for (const c of need) await fs.rm(path.join(CACHE, c.id), { force: true });
const found = (c, url, page) => { sources[c.id] = { from: c.from, url, page }; };
const problems = [];

async function wikipedia(list) {
  for (let i = 0; i < list.length; i += 50) {
    const part = list.slice(i, i + 50);
    const q = new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, redirects: 1, prop: 'pageimages',
      piprop: 'thumbnail', pithumbsize: 960, pilimit: 50, pilicense: 'any', titles: part.map(c => c.from).join('|') });
    const { query } = await get('https://en.wikipedia.org/w/api.php?' + q);
    const hop = {};
    for (const m of [...(query.normalized || []), ...(query.redirects || [])]) hop[m.from] = m.to;
    for (const c of part) {
      let t = c.from; while (hop[t]) t = hop[t];
      const p = query.pages.find(p => p.title === t);
      if (p?.thumbnail) found(c, p.thumbnail.source, 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replaceAll(' ', '_')));
      else problems.push(`${c.id}: no lead picture on "${t}"`);
    }
  }
}
async function commons(list) {
  for (let i = 0; i < list.length; i += 50) {
    const part = list.slice(i, i + 50), key = t => t.replace(/^File:/, '').replaceAll('_', ' ').normalize('NFC');
    const q = new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, prop: 'imageinfo', iiprop: 'url', iiurlwidth: 960,
      titles: part.map(c => 'File:' + c.from.slice(5)).join('|') });
    const { query } = await get('https://en.wikipedia.org/w/api.php?' + q);   // knows Commons files as well as its own
    for (const c of part) {
      const info = query.pages.find(p => key(p.title) === key(c.from.slice(5)))?.imageinfo?.[0];
      if (info) found(c, info.thumburl, info.descriptionurl); else problems.push(`${c.id}: no file called ${c.from.slice(5)}`);
    }
  }
}
async function tvmaze(list) {
  await pool(list, 3, async c => {
    try {
      const s = await get(c.from[3] === '#' ? 'https://api.tvmaze.com/shows/' + c.from.slice(4) : 'https://api.tvmaze.com/singlesearch/shows?q=' + encodeURIComponent(c.from.slice(3)));
      if (+s.premiered.slice(0, 4) !== c.year) problems.push(`${c.id}: TVmaze says ${s.premiered}, card says ${c.year}`);
      found(c, s.image.original, s.url);
    } catch (e) { problems.push(`${c.id}: ${e.message}`); }
  });
}
async function packs(list) {
  await pool(list, 2, async c => {
    try {
      const { product } = await get(`https://world.openfoodfacts.org/api/v2/product/${c.from.slice(5)}.json?fields=code,product_name,image_front_url`);
      found(c, product.image_front_url.replace(/\.400\.jpg$/, '.full.jpg'), 'https://world.openfoodfacts.org/product/' + product.code);
    } catch (e) { problems.push(`${c.id}: ${e.message}`); }
  });
}
async function albums(list) { // MusicBrainz asks for one request a second
  for (const c of list) {
    if (c.from[6] === '#') { const id = c.from.slice(7); found(c, `https://coverartarchive.org/release-group/${id}/front-1200`, `https://musicbrainz.org/release-group/${id}`); continue; }   // an exact one
    try {
      const [title, ...rest] = c.from.slice(6).split('/'), artist = rest.join('/');   // AC/DC
      const q = `releasegroup:"${title}" AND artist:"${artist}" AND primarytype:album`;
      const r = await get('https://musicbrainz.org/ws/2/release-group?fmt=json&limit=5&query=' + encodeURIComponent(q));
      const g = r['release-groups'].find(g => g.title.toLowerCase() === title.toLowerCase() && !g['secondary-types']?.length) || r['release-groups'][0];
      const y = +(g['first-release-date'] || '').slice(0, 4);
      if (y !== c.year) problems.push(`${c.id}: MusicBrainz says ${y}, card says ${c.year}`);
      found(c, `https://coverartarchive.org/release-group/${g.id}/front-1200`, `https://musicbrainz.org/release-group/${g.id}`);
    } catch (e) { problems.push(`${c.id}: ${e.message}`); }
    await sleep(1100);
  }
}
// An official product photo, straight from its address.
for (const c of need.filter(c => c.from.startsWith('pic:'))) found(c, c.from.slice(4), new URL(c.from.slice(4)).origin + '/');
await Promise.all([
  wikipedia(need.filter(c => !/^(tv|album|file|food|pic):/.test(c.from))),
  commons(need.filter(c => c.from.startsWith('file:'))),
  packs(need.filter(c => c.from.startsWith('food:'))),
  tvmaze(need.filter(c => c.from.startsWith('tv:'))),
  albums(need.filter(c => c.from.startsWith('album:'))),
]);
await fs.writeFile(srcFile, JSON.stringify(sources, null, 1));

// ---- 2. download ----
await pool(cards.filter(c => sources[c.id]), 5, async c => {
  const f = path.join(CACHE, c.id);
  if (await exists(f)) return;
  try { const got = await get(sources[c.id].url, 'buffer'); if (got.length < 1000) throw new Error('empty download'); await fs.writeFile(f, got); }
  catch (e) { problems.push(`${c.id}: ${e.message}`); }
});

// ---- 3. shape, tidy and take colours ----
async function palette(buf) {
  const { data } = await sharp(buf).resize(56, 56, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = new Map();
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const hi = Math.max(r, g, b), lo = Math.min(r, g, b);
    const w = 0.12 + (hi - lo) / 255;               // colourful pixels count for more
    if (hi < 28) continue;
    const k = (r >> 5) << 6 | (g >> 5) << 3 | b >> 5;
    const o = bins.get(k) || { w: 0, r: 0, g: 0, b: 0 };
    o.w += w; o.r += r * w; o.g += g * w; o.b += b * w; bins.set(k, o);
  }
  const all = [...bins.values()].sort((a, b) => b.w - a.w).map(o => [o.r / o.w, o.g / o.w, o.b / o.w]);
  const picked = [];
  for (const c of all) {
    if (picked.every(p => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) > 70)) picked.push(c);
    if (picked.length === 3) break;
  }
  while (picked.length < 3) picked.push(picked[0] || [90, 90, 100]);
  return picked.map(c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join(''));
}
// Product shots on white (or on nothing) glare on a dark TV and have no real edge.
async function onWhite(buf, alpha, object) {
  if (alpha) {
    const { data, info } = await sharp(buf).extractChannel(3).raw().toBuffer({ resolveWithObject: true });
    const corners = [0, info.width - 1, data.length - info.width, data.length - 1];
    if (corners.filter(i => data[i] < 30).length >= 3) return true;
  }
  if (object) { // a pack that fills the frame still leaves white corners
    const { data: d, info: { width: w } } = await sharp(buf).flatten({ background: '#fff' }).resize(40, 40, { fit: 'fill' }).greyscale().raw().toBuffer({ resolveWithObject: true });
    if ([0, w - 1, d.length - w, d.length - 1].filter(i => d[i] > 240).length >= 2) return true;
  }
  const n = 60, { data } = await sharp(buf).flatten({ background: '#fff' }).resize(n, n, { fit: 'fill' }).greyscale().raw().toBuffer({ resolveWithObject: true });
  let white = 0, total = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (x < 2 || y < 2 || x >= n - 2 || y >= n - 2) { total++; if (data[y * n + x] > 236) white++; }
  return white / total > (object ? 0.45 : 0.8);   // a tall bag can touch the top and bottom edges
}
// Paint over a box using only the colours at its edge: 'corners' for plain areas, 'down' for upright grain like wood.
async function blend(whole, box, how) {
  const { data, info } = await sharp(whole).extract(box).removeAlpha().raw().toBuffer({ resolveWithObject: true }), w = info.width, h = info.height, n = info.channels;
  const at = (x, y, k) => { let v = 0, c = 0; for (let i = -1; i <= 1; i++) { const X = Math.min(w - 1, Math.max(0, x + i)); v += data[(y * w + X) * n + k]; c++; } return v / c; };
  const out = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let k = 0; k < 3; k++) {
    const u = x / (w - 1), v = y / (h - 1);
    out[(y * w + x) * 3 + k] = Math.round(how === 'down' ? at(x, 0, k) * (1 - v) + at(x, h - 1, k) * v
      : (at(0, 0, k) * (1 - u) + at(w - 1, 0, k) * u) * (1 - v) + (at(0, h - 1, k) * (1 - u) + at(w - 1, h - 1, k) * u) * v);
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } });
}
const mix = (hex, t) => { // a pale tint of the card's own colour
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return v.map((c, i) => Math.round(c * t + [226, 224, 220][i] * (1 - t)));
};
const before = await exists(path.join(ROOT, 'data/cards.json')) ? new Map(JSON.parse(await fs.readFile(path.join(ROOT, 'data/cards.json'))).map(c => [c.id, c])) : new Map();
const changed = new Set(need.map(c => c.id));
const built = [];
await pool(cards, 6, async c => {
  const old = before.get(c.id);
  if (!all && old && !changed.has(c.id) && await exists(path.join(OUT, c.id + '.jpg'))) return built.push({ ...old, year: c.year, title: c.title, cat: c.cat });
  const f = path.join(CACHE, c.id);
  if (!sources[c.id] || !await exists(f)) return;
  try {
    let raw = await sharp(f, { density: 200 }).rotate().toColourspace('srgb').png().toBuffer();
    if (CROP[c.id]) { // keep only this part: [left, top, right, bottom]
      const { width: W, height: H } = await sharp(raw).metadata(), [l, t, r, b] = CROP[c.id];
      raw = await sharp(raw).extract({ left: Math.round(l * W), top: Math.round(t * H), width: Math.round((r - l) * W), height: Math.round((b - t) * H) }).png().toBuffer();
    }
    const meta = await sharp(raw).metadata();
    const art = NEVER_CROP.includes(c.cat);
    let img, handled = 'as is', colors;
    if (!art && !AS_IS.includes(c.id) && await onWhite(raw, meta.hasAlpha, OBJECTS.includes(c.cat))) {
      // cut the empty white away, then stand the object on a softly tinted tile
      handled = 'tile';
      const flat = await sharp(raw).flatten({ background: '#fff' }).png().toBuffer();
      const cut = await sharp(flat).trim({ background: '#fff', threshold: 14 }).png().toBuffer();
      colors = await palette(cut);
      const m = await sharp(cut).metadata();
      const pad = Math.round(Math.max(m.width, m.height) * 0.09);
      let w = m.width + pad * 2, h = m.height + pad * 2;
      w = Math.max(w, Math.round(h * 0.72)); h = Math.max(h, Math.round(w * 0.62)); // long, thin candy bars get a wider tile
      const tint = PLAIN.includes(c.id) ? [226, 224, 220] : mix(colors[0], 0.16);
      const tile = await sharp({ create: { width: w, height: h, channels: 3, background: '#fff' } })
        .composite([{ input: cut, gravity: 'centre' }]).png().toBuffer();
      img = sharp(tile).linear(tint.map(v => v / 255), [0, 0, 0]);
    } else {
      const flat = await sharp(raw).flatten({ background: '#ddd' }).png().toBuffer();
      const r = meta.width / meta.height;
      img = sharp(flat);
      if (OBJECTS.includes(c.cat) && (r > PHOTO_MAX || r < PHOTO_MIN)) {
        // a long bar or tall bottle photographed edge to edge: stand it on a tile, don't cut the ends off
        handled = 'tile'; colors = await palette(flat);
        const [red, g, b] = mix(colors[0], 0.16), long = Math.round(Math.max(meta.width, meta.height) * 1.12), short = Math.round(long * 0.62);
        img = sharp({ create: { width: r > 1 ? long : short, height: r > 1 ? short : long, channels: 3, background: { r: red, g, b } } }).composite([{ input: flat, gravity: 'centre' }]);
      } else if (!art && (r < PHOTO_MIN || r > PHOTO_MAX)) {
        handled = 'trimmed';
        const w = r > PHOTO_MAX ? Math.round(meta.height * PHOTO_MAX) : meta.width;
        const h = r < PHOTO_MIN ? Math.round(meta.width / PHOTO_MIN) : meta.height;
        img = img.resize(w, h, { fit: 'cover', position: sharp.strategy.attention });
      }
      img = sharp(await img.png().toBuffer());
    }
    img = sharp(await img.resize(LONG_SIDE, LONG_SIDE, { fit: 'inside', withoutEnlargement: true }).png().toBuffer());
    if (HIDE[c.id]) {
      const { width: W, height: H } = await img.metadata(), whole = await img.toBuffer();
      img = sharp(whole).composite(await Promise.all(HIDE[c.id].map(async ([l, t, r, b, brush]) => {
        const box = { left: Math.round(l * W), top: Math.round(t * H), width: Math.round((r - l) * W), height: Math.round((b - t) * H) };
        const patch = typeof brush === 'number' ? sharp(whole).extract(box).median(brush) : brush[0] === '#' ? sharp({ create: { width: box.width, height: box.height, channels: 3, background: brush } }) : await blend(whole, box, brush);
        return { input: await patch.png().toBuffer(), left: box.left, top: box.top };
      })));
    }
    const { data, info } = await img
      .jpeg({ quality: 82, mozjpeg: true }).toBuffer({ resolveWithObject: true });
    await fs.writeFile(path.join(OUT, c.id + '.jpg'), data);
    built.push({ id: c.id, year: c.year, title: c.title, cat: c.cat, w: info.width, h: info.height,
      colors: colors || await palette(data), handled, was: `${meta.width}x${meta.height}`, source: sources[c.id].page });
  } catch (e) { problems.push(`${c.id}: ${e.message}`); }
});
const order = new Map(cards.map((c, i) => [c.id, i]));
built.sort((a, b) => order.get(a.id) - order.get(b.id));
await fs.writeFile(path.join(ROOT, 'data/cards.json'), '[\n' + built.map(c => JSON.stringify(c)).join(',\n') + '\n]\n');
console.log(`${built.length} of ${cards.length} cards built`);
if (problems.length) console.log('Check these:\n  ' + problems.join('\n  '));
