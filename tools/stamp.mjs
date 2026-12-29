// Puts a version stamp on the site's files, so a refresh after an update never mixes old and new ones.
//   npm run stamp   (npm test fails if you forget)
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const FILES = ['app.js', 'link.js', 'game.js', 'tv.js', 'phone.js', 'shape.js', 'sound.js', 'looks.js', 'glow.js', 'vendor/peerjs.js', 'vendor/qrcode.js'], root = new URL('../docs/', import.meta.url);
export function stamped() {
  const h = createHash('sha256'); for (const f of [...FILES, 'style.css', 'cards.json']) h.update(fs.readFileSync(new URL(f, root)));
  const v = h.digest('hex').slice(0, 8), html = fs.readFileSync(new URL('index.html', root), 'utf8');
  const map = JSON.stringify({ imports: Object.fromEntries(FILES.map(f => [`./${f}`, `./${f}?v=${v}`])) });
  return html.replace(/<html lang="en"[^>]*>/, `<html lang="en" data-v="${v}">`).replace(/href="style\.css[^"]*"/, `href="style.css?v=${v}"`)
    .replace(/<script type="importmap">.*?<\/script>\n/, '').replace(/<script type="module" src="app\.js[^"]*">/, `<script type="importmap">${map}</script>\n<script type="module" src="app.js?v=${v}">`);
}
if (process.argv[1]?.endsWith('stamp.mjs')) fs.writeFileSync(new URL('index.html', root), stamped());
