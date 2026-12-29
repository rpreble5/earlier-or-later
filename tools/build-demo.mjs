// Gathers the browser-only preview into dist-demo/ (no server needed, one player against the computer).
import fs from 'node:fs/promises';
import { BUCKETS, CATS } from './card-list.mjs';
const out = 'dist-demo';
await fs.mkdir(out + '/fonts', { recursive: true });
for (const f of ['game.js', 'shape.js', 'tv.js', 'phone.js', 'sound.js', 'looks.js', 'style.css', 'fonts/instrument-sans.woff2']) await fs.copyFile('docs/' + f, `${out}/${f}`);
await fs.cp('docs/thumbs', out + '/thumbs', { recursive: true });
await fs.copyFile('demo/index.html', out + '/index.html');
const FOOD = ['candy', 'snacks', 'drinks'];
// All the food and about half of everything else, so the preview loads quickly.
// The opening scene in demo/index.html needs its own cards to be in here.
const REST = `abbeyroad arch barbie beetle bornusa brooklyn bttf burj c64 cheers darkside dday delorean disney doom eiffel
  einstein elvis et friends furby gameboy goldengate got guernica invaders iphone jaws jurassic kiss lost mario mini miracle
  model-t monopoly moon nokia owens oz petsounds potato-head prius psycho queen rubik rumble rumours sims starry startrek
  sthelens superbowl sx70 sydney thriller titanic walkman wave`.split(/\s+/);
const deck = JSON.parse(await fs.readFile('data/cards.json')).filter(c => FOOD.includes(c.cat) || REST.includes(c.id));
await fs.rm(out + '/cards', { recursive: true, force: true }); await fs.mkdir(out + '/cards');
for (const c of deck) await fs.copyFile(`docs/cards/${c.id}.jpg`, `${out}/cards/${c.id}.jpg`);
const cards = deck.map(({ id, year, title, cat, w, h, colors }) => ({ id, year, title, cat, w, h, colors }));
await fs.writeFile(out + '/cards.json', `{"cats":${JSON.stringify(CATS)},"buckets":${JSON.stringify(BUCKETS)},"cards":[\n${cards.map(c => JSON.stringify(c)).join(',\n')}\n]}`);
