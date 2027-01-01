// Plays thousands of games with made-up players to see whether the scoring is fair and fun.
//   node tools/simulate.mjs
import fs from 'node:fs';
import { createGame, RULES } from '../docs/game.js';
import { CATS, BUCKETS } from './card-list.mjs';
const cards = JSON.parse(fs.readFileSync(new URL('../data/cards.json', import.meta.url)));
const yr = new Map(cards.map(c => [c.id, c.year])), ct = new Map(cards.map(c => [c.id, c.cat])), ALL = Object.keys(CATS);
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283 * Math.random()), some = (a, n) => [...a].sort(() => Math.random() - .5).slice(0, n);
// `fuzz` is how many years off someone tends to be. Everyone has three subjects they know well.
// `greed` is how many cards they try to place in a turn.
function play(people, length = 'medium') {
  const who = people.map(p => ({ ...p, best: some(ALL, 3) })), ix = p => +p.id[1], off = (p, cat) => who[ix(p)].fuzz * (who[ix(p)].best.includes(cat) ? .6 : 1.2);
  const g = createGame(cards, { cats: CATS, buckets: BUCKETS }), s = g.state, t = { turns: 0, placed: 0, right: 0, changes: 0, help: 0 };
  who.forEach((w, i) => { g.do('join', { id: 'p' + i, name: 'P' + i }); g.do('faves', { id: 'p' + i, faves: w.best }); });
  g.do('length', { id: 'p0', length }); g.do('start', { id: 'p0' }); let leader, half;
  const look = (p, id, k = 1) => { const y = yr.get(id) + gauss() * off(p, ct.get(id)) * k; let i = 0; while (i < s.line.length && yr.get(s.line[i]) <= y) i++; const a = i ? y - yr.get(s.line[i - 1]) : 40, b = i < s.line.length ? yr.get(s.line[i]) - y : 40; return { id, i, safe: Math.min(a, b) / off(p, ct.get(id)) }; };
  while (s.phase !== 'over') {
    for (const q of s.players) for (const o of g.phoneView(q.id).me.picks) {      // your own: what you know best. Someone else's: what they know least.
      const to = s.players.find(p => p.id === o.to), by = (a, b) => off(to, a) - off(to, b) || Math.random() - .5, mine = o.to === q.id;
      const pick = (o.any ? some(ALL, 99) : some(o.offer, 9)).sort(by).at(mine ? 0 : -1), pay = mine && !o.any && !who[ix(q)].best.includes(pick) && q.score > 12 && Math.random() < .5;
      if (o.far) {                                    // far behind: a topic they know, then whichever of the three cards looks easiest to place
        g.do('draft', { id: q.id, n: o.n, cat: pick });
        const three = g.phoneView(q.id).me.picks.find(x => x.n === o.n).three; g.do('keep', { id: q.id, n: o.n, card: three.map(c => look(to, c.id)).sort((a, b) => b.safe - a.safe)[0].id }); continue;
      }
      g.do('draft', { id: q.id, n: o.n, cat: pay ? some(who[ix(q)].best, 1)[0] : pick });
    }
    const p = s.players[s.turn], see = (id, k) => look(p, id, k);
    if (s.help && !s.run) t.help++;
    let c = p.hand.map(id => see(id)).sort((a, b) => b.safe - a.safe)[0]; if (s.help && !s.run) c = see(c.id, .4);   // the clue
    g.do('pick', { id: p.id, card: c.id }); g.do('jump', { id: p.id, gap: c.i }); g.do('place', { id: p.id });
    for (const q of s.players) if (q !== p) { const f = off(q, ct.get(c.id)), y = yr.get(c.id) + gauss() * f, l = yr.get(s.line[c.i - 1]) ?? -1e9, r = yr.get(s.line[c.i]) ?? 1e9; g.do('call', { id: q.id, says: y > l - f / 2 && y < r + f / 2 ? 'right' : 'wrong' }); }
    t.placed++; t.right += s.result.ok;
    if (!s.result.done && s.run < who[ix(p)].greed) g.do('again', { id: p.id }); else { t.turns++; g.do('next', { id: p.id }); }
    const top = [...s.players].sort((a, b) => b.score - a.score); if (top.length > 1 && top[0].score > top[1].score && top[0] !== leader) { if (leader) t.changes++; leader = top[0]; }
    if (!half && top[0].score >= RULES.lengths[length] / 2) half = top[0].id;
  }
  const o = s.players.map(p => p.score).sort((a, b) => b - a); return { ...t, win: s.winners, half: s.winners.includes(half), gap: o[0] - o[1] };
}
const N = 1200, avg = (a, f) => a.reduce((x, y) => x + f(y), 0) / a.length, pc = x => (100 * x).toFixed(0) + '%';
const say = (name, people, len) => { const r = Array.from({ length: N }, () => play(people, len));
  console.log(name.padEnd(30), `wins ${people.map((_, i) => pc(avg(r, t => t.win.includes('p' + i) / t.win.length))).join(' ')}  halfway leader wins ${pc(avg(r, t => t.half))}  lead changes ${avg(r, t => t.changes).toFixed(1)}  1st-2nd ${avg(r, t => t.gap).toFixed(1)}  turns ${avg(r, t => t.turns).toFixed(0)}  right ${pc(avg(r, t => t.right / t.placed))}  turns with help ${pc(avg(r, t => t.help / t.turns))}`); };
const P = (fuzz, greed = 2) => ({ fuzz, greed });
if (process.argv.includes('--no-catch-up')) Object.assign(RULES, { ahead: 999, behind: 999 });
say('3 even players', [P(8), P(8), P(8)]); say('short', [P(8), P(8), P(8)], 'short'); say('long', [P(8), P(8), P(8)], 'long'); say('5 even players', [P(8), P(8), P(8), P(8), P(8)]);
say('expert and two casual', [P(5), P(10), P(10)]); say('mild skill gap', [P(7), P(9), P(11)]); say('bank after 1 / 2 / 3', [P(8, 1), P(8, 2), P(8, 3)]);
