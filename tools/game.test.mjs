import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, HAND, RULES, START_CARDS } from '../docs/game.js';
import { box } from '../docs/shape.js';
import { CATS, BUCKETS, DECK } from './card-list.mjs';
import { LOOKS } from '../docs/looks.js';
import { TRACKS } from '../docs/sound.js';
import { contrast, footlight, vivid } from '../docs/glow.js';
import { stamped } from './stamp.mjs';
import fs from 'node:fs';

let seed = 7; const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const deck = Object.keys(CATS).flatMap((cat, c) => Array.from({ length: 12 }, (_, i) => ({ id: `${cat}${i}`, year: 1900 + ((c * 31 + i * 17) % 120), title: `${cat} ${i}`, cat, w: 100, h: 100, colors: [] })));
const year = id => deck.find(c => c.id === id).year, catOf = id => deck.find(c => c.id === id).cat;
function fresh(names = ['a', 'b', 'c'], length = 'medium') {
  const g = createGame(deck, { cats: CATS, buckets: BUCKETS, rng });
  for (const id of names) { g.do('join', { id, name: id }); g.do('faves', { id, faves: ['films', 'tv'] }); }
  g.do('length', { id: 'a', length }); g.do('start', { id: 'a' });
  return g;
}
const inOrder = g => g.state.line.every((id, i, l) => !i || year(l[i - 1]) <= year(id));
const who = g => g.state.players[g.state.turn], others = g => g.state.players.filter(p => p !== who(g));
// Put a card down rightly or wrongly; `says` is what everyone else calls.
function lay(g, ok, says = 'right') {
  const p = who(g);
  for (const c of p.hand) {
    const gap = Array.from({ length: g.state.line.length + 1 }, (_, i) => i).find(i => g.fits(c, i) === ok);
    if (gap === undefined) continue;
    g.do('pick', { id: p.id, card: c }); g.do('jump', { id: p.id, gap }); const worth = g.worth(gap);
    g.do('place', { id: p.id }); for (const o of others(g)) g.do('call', { id: o.id, says });
    return { c, worth, r: g.state.result };
  }
}

test('deals mostly favorites plus one wildcard, and an ordered starting line', () => {
  const g = fresh(['a', 'b']);
  assert.equal(g.state.line.length, START_CARDS); assert.ok(inOrder(g));
  for (const p of g.state.players) { assert.equal(p.hand.length, HAND); assert.equal(p.hand.filter(id => p.faves.includes(catOf(id))).length, HAND - 1); }
});
test('a big topic does not crowd out a small one, in hands or on the starting line', () => {
  const uneven = ['films', 'events', 'cars', 'art'].flatMap((cat, c) => Array.from({ length: cat === 'films' ? 150 : 10 }, (_, i) => ({ id: `${cat}${i}`, year: 1850 + ((c * 31 + i * 7) % 170), title: cat, cat, w: 100, h: 100, colors: [] })));
  const hand = {}, line = {}, add = (o, id) => { const c = id.replace(/\d+/, ''); o[c] = (o[c] || 0) + 1; }, share = (o, c) => o[c] / Object.values(o).reduce((a, b) => a + b);
  for (let i = 0; i < 400; i++) {
    const g = createGame(uneven, { cats: CATS, buckets: BUCKETS, rng });
    g.do('join', { id: 'a', name: 'a' }); g.do('faves', { id: 'a', faves: ['films', 'events'] }); g.do('start', { id: 'a' });
    g.state.players[0].hand.forEach(id => add(hand, id)); g.state.line.forEach(id => add(line, id));
  }
  assert.ok(share(hand, 'events') > .33, 'a small favorite comes up about as often as a big one');
  for (const c of ['events', 'cars', 'art']) assert.ok(share(line, c) > .15, `${c} makes the starting line`);
});
test('a right card builds a pot, and banking it scores and passes the turn', () => {
  const g = fresh(), p = who(g), { worth, r } = lay(g, true);
  assert.ok(r.ok && !r.done); assert.equal(g.state.pot, worth); assert.equal(p.score, 0);
  g.do('next', { id: others(g)[0].id }); assert.equal(who(g), p, 'nobody else can bank for you');
  g.do('next', { id: p.id }); assert.equal(p.score, worth); assert.notEqual(who(g), p); assert.equal(p.hand.length + p.owed.length, HAND); assert.ok(inOrder(g));
});
test('pushing on adds a bonus; three in a row banks by itself', () => {
  const g = fresh(), p = who(g); let sum = 0;
  for (let i = 0; i < RULES.extra.length; i++) { const { worth, r } = lay(g, true); assert.equal(r.bonus, RULES.extra[i]); sum += worth + r.bonus; g.do('again', { id: p.id }); }
  assert.equal(p.score, sum); assert.equal(g.state.phase, 'reveal');
  g.do('next', { id: others(g)[0].id }); assert.notEqual(who(g), p); assert.equal(p.score, sum, 'not counted twice');
});
test('a miss loses the pot but not the bank, and the card goes to its real place', () => {
  const g = fresh(), p = who(g); lay(g, true); const pot = g.state.pot; p.score = 10; g.do('again', { id: p.id });
  const { c, r } = lay(g, false);
  assert.equal(r.lost, pot); assert.equal(p.score, 10); assert.ok(r.done && inOrder(g) && g.state.line.includes(c));
  g.do('next', { id: p.id }); assert.notEqual(who(g), p); assert.equal(p.hand.length + p.owed.length, HAND);
});
test('judging: believers score on right cards, doubters score more on wrong ones', () => {
  for (const ok of [true, false]) for (const says of ['right', 'wrong']) {
    const g = fresh(); lay(g, ok, says);
    const want = (says === 'right') === ok ? (ok ? RULES.believe : RULES.doubt) : 0;
    for (const o of others(g)) assert.equal(o.score, want);
  }
});
test('nothing is revealed until everyone has judged, and votes stay secret', () => {
  const g = fresh(), p = who(g), [x, y] = others(g);
  g.do('pick', { id: p.id, card: p.hand[0] }); g.do('place', { id: p.id });
  g.do('call', { id: p.id, says: 'right' }); g.do('call', { id: x.id, says: 'wrong' }); g.do('call', { id: x.id, says: 'right' });
  assert.equal(g.state.phase, 'call'); assert.equal(g.state.calls[x.id], 'wrong', 'no changing your mind');
  assert.ok(!('year' in g.tvView().card)); assert.ok(!JSON.stringify(g.phoneView(y.id)).includes('"wrong"')); assert.equal(g.tvView().players.find(q => q.id === x.id).called, true);
  g.do('reveal', { id: y.id }); assert.equal(g.state.phase, 'call', 'only the active player can hurry things');
  g.do('reveal', { id: p.id }); assert.equal(g.state.phase, 'reveal');
});
test('hands and hidden years never reach other screens', () => {
  const g = fresh(), p = who(g), o = others(g)[0];
  assert.ok(g.phoneView(p.id).me.hand.every(c => !('year' in c)));
  assert.ok(!JSON.stringify(g.phoneView(o.id)).includes(`"${p.hand[1]}"`)); assert.ok(!JSON.stringify(g.tvView()).includes(`"${p.hand[1]}"`));
});
// End the active player's turn with these scores on the board; returns that player.
function endWith(g, ok, scores) { const p = who(g); lay(g, ok); g.state.pot = 0; g.state.players.forEach(q => { q.score = q === p ? scores[0] : scores[1 + others(g).indexOf(q)]; }); g.do('next', { id: p.id }); return p; }
test('new cards: choose one of three for free, or pay for any category', () => {
  const g = fresh(), p = endWith(g, true, [12, 9, 14]), [o] = g.phoneView(p.id).me.picks;
  assert.equal(p.hand.length, HAND - 1); assert.equal(o.offer.length, RULES.offer); assert.equal(o.price, RULES.price); assert.ok(!o.any);
  const not = Object.keys(CATS).find(c => !o.offer.includes(c));
  g.do('draft', { id: others(g).find(q => q !== p).id, n: o.n, cat: o.offer[0] }); assert.equal(p.hand.length, HAND - 1, 'not yours to choose');
  g.do('draft', { id: p.id, n: o.n, cat: not }); assert.equal(p.score, 12 - RULES.price); assert.equal(catOf(p.hand.at(-1)), not); assert.equal(p.hand.length, HAND);
  g.do('draft', { id: p.id, n: o.n, cat: not }); assert.equal(p.hand.length, HAND, 'only once');
  const h = fresh(), q = endWith(h, true, [12, 9, 14]), [x] = h.phoneView(q.id).me.picks; h.do('draft', { id: q.id, n: x.n, cat: x.offer[1] }); assert.equal(q.score, 12); assert.equal(catOf(q.hand.at(-1)), x.offer[1]);
});
test('far ahead: one dealt category, and choosing costs more', () => {
  const g = fresh(), p = endWith(g, true, [30, 20, 5]), [o] = g.phoneView(p.id).me.picks;
  assert.equal(o.offer.length, 1); assert.ok(o.ahead); assert.equal(o.price, RULES.dear);
  const not = Object.keys(CATS).find(c => !o.offer.includes(c)); g.do('draft', { id: p.id, n: o.n, cat: not }); assert.equal(p.score, 30 - RULES.dear);
  const h = fresh(), q = endWith(h, true, [29, 20, 5]); assert.equal(h.phoneView(q.id).me.picks[0].offer.length, RULES.offer, 'nine ahead is not far ahead');
});
test('last place chooses anything for free, and chooses for whoever misses', () => {
  const g = fresh(), p = endWith(g, true, [5, 9, 14]), [o] = g.phoneView(p.id).me.picks; assert.ok(o.any);
  const not = Object.keys(CATS).find(c => !o.offer.includes(c)); g.do('draft', { id: p.id, n: o.n, cat: not }); assert.equal(p.score, 5); assert.equal(catOf(p.hand.at(-1)), not);
  const h = fresh(), q = who(h), tail = others(h)[0]; endWith(h, false, [20, 4, 9]);
  assert.equal(h.phoneView(q.id).me.picks.length, 0); const [gift] = h.phoneView(tail.id).me.picks; assert.equal(gift.to, q.id);
  h.do('draft', { id: tail.id, n: gift.n, cat: Object.keys(CATS).find(c => !gift.offer.includes(c)) }); assert.equal(q.hand.length, HAND - 1, 'a gift must be one of the three');
  h.do('draft', { id: tail.id, n: gift.n, cat: gift.offer[2] }); assert.equal(catOf(q.hand.at(-1)), gift.offer[2]); assert.deepEqual(h.tvView().note, { by: tail.id, to: q.id, cat: gift.offer[2] });
  const k = fresh(), z = endWith(k, false, [2, 8, 9]); assert.equal(k.phoneView(z.id).me.picks[0].by, z.id, 'last place chooses their own even after a miss');
  const t = fresh(), y = endWith(t, false, [5, 5, 5]); assert.equal(t.phoneView(y.id).me.picks[0].by, y.id, 'nobody is last in a tie');
});
test('far behind: one private clue a turn, and no extra points', () => {
  const g = fresh(); endWith(g, true, [25, 5, 5]); const p = who(g); assert.ok(g.state.help);
  const c = p.hand[0]; g.do('clue', { id: p.id }); assert.ok(!g.state.clue, 'only while placing');
  g.do('pick', { id: p.id, card: c }); g.do('clue', { id: others(g)[0].id }); assert.ok(!g.state.clue); g.do('clue', { id: p.id });
  assert.equal(g.phoneView(p.id).me.clue, `${Math.floor(year(c) / 10) * 10}s`); for (const o of others(g)) assert.ok(!g.phoneView(o.id).me.clue && !JSON.stringify(g.phoneView(o.id)).includes('"text"')); assert.equal(g.tvView().clued, true);
  g.do('back', { id: p.id }); g.do('pick', { id: p.id, card: p.hand[1] }); g.do('clue', { id: p.id }); assert.equal(g.phoneView(p.id).me.clue, null, 'no second clue'); g.do('back', { id: p.id });
  const { worth } = lay(g, true); assert.equal(g.state.pot, worth, 'a card is worth the same for everyone');
  const h = fresh(); endWith(h, true, [14, 5, 5]); assert.ok(!h.state.help); h.do('pick', { id: who(h).id, card: who(h).hand[0] }); h.do('clue', { id: who(h).id }); assert.ok(!h.state.clue);
});
test('far behind: choose a category, then one of three cards from it', () => {
  const g = fresh(), p = endWith(g, false, [4, 9, 14]), v = () => g.phoneView(p.id).me, [o] = v().picks, o2 = others(g).find(q => q !== p), size = g.state.deck.length;
  assert.ok(o.far && o.any && !o.three); assert.equal(o.by, p.id, 'they choose for themselves, even after a miss');
  g.do('draft', { id: p.id, n: o.n, cat: 'nope' }); g.do('draft', { id: p.id, n: o.n, cat: 'toString' }); g.do('draft', { id: o2.id, n: o.n, cat: 'art' });
  assert.ok(!v().picks[0].three); g.do('keep', { id: p.id, n: o.n, card: g.state.deck[0] }); assert.equal(p.hand.length, HAND - 1, 'nothing to keep yet');
  g.do('draft', { id: p.id, n: o.n, cat: 'art' }); const three = v().picks[0].three;
  assert.equal(three.length, RULES.three); assert.ok(three.every(c => c.cat === 'art')); assert.ok(three.every(c => !('year' in c)), 'no peeking at the year');
  assert.ok(!JSON.stringify(g.tvView()).includes(`"${three[0].id}"`) && !JSON.stringify(g.phoneView(o2.id)).includes(`"${three[0].id}"`), 'only they can see them'); assert.ok(three.every(c => !g.state.deck.includes(c.id)));
  g.do('draft', { id: p.id, n: o.n, cat: 'films' }); assert.deepEqual(v().picks[0].three, three, 'no second helping');
  g.do('keep', { id: p.id, n: o.n, card: 'films0' }); g.do('keep', { id: o2.id, n: o.n, card: three[1].id }); assert.equal(p.hand.length, HAND - 1);
  g.do('keep', { id: p.id, n: o.n, card: three[1].id }); assert.equal(p.hand.length, HAND); assert.equal(p.hand.at(-1), three[1].id); assert.equal(v().picks.length, 0); assert.equal(p.score, 4, 'and it is free');
  assert.equal(g.state.deck.length, size - 1, 'the other two went back'); assert.ok([three[0], three[2]].every(c => g.state.deck.includes(c.id)));
  const h = fresh(), q = endWith(h, true, [5, 9, 14]); assert.ok(h.phoneView(q.id).me.picks[0].any && !h.phoneView(q.id).me.picks[0].far, 'last, but close: any category, and luck decides the card');
  const f = fresh(), z = endWith(f, true, [4, 9, 14]), [x] = f.phoneView(z.id).me.picks; f.state.deck = f.state.deck.filter(id => catOf(id) !== 'art' || id === 'art1');
  f.do('draft', { id: z.id, n: x.n, cat: 'art' }); const few = f.phoneView(z.id).me.picks[0].three; assert.equal(few.length, RULES.three); assert.equal(few[0].id, 'art1', 'nearly run out: filled up with others');
});
test('someone far behind who never finishes choosing still gets a card', () => {
  for (const part of [false, true]) {
    const g = fresh(['a', 'b']), p = endWith(g, true, [4, 20]), [o] = g.phoneView(p.id).me.picks; if (part) g.do('draft', { id: p.id, n: o.n, cat: 'tv' });
    const three = p.owed[0].three; g.setOnline(p.id, false); const r = who(g); lay(g, true); g.do('next', { id: r.id });
    assert.equal(p.hand.length, HAND); assert.equal(p.owed.length, 0); if (part) assert.ok(three.includes(p.hand.at(-1)));
    const all = [...g.state.deck, ...g.state.line, ...g.state.players.flatMap(x => [...x.hand, ...x.owed.flatMap(y => y.three || [])])]; assert.equal(all.length, deck.length); assert.equal(new Set(all).size, all.length, 'no card lost or doubled');
  }
});
test('bigger groups need a bigger gap before the extra help starts', () => {
  for (const [lead, help] of [[14, false], [15, true]]) { const g = fresh(['a', 'b', 'c', 'd']); endWith(g, true, [lead + 5, 5, 5, 5]); assert.equal(g.state.help, help); }
});
test('the timeline never gets crowded: busy spots are thinned out, ends and fresh cards stay', () => {
  const g = fresh(); let most = 0;
  for (let i = 0; i < 25 && g.state.phase !== 'over'; i++) {
    const ends = [g.state.line[0], g.state.line.at(-1)].map(year), p = who(g), { c } = lay(g, i % 3 > 0); g.state.players.forEach(q => { q.score = 0; });
    g.do('next', { id: p.id }); most = Math.max(most, g.state.line.length); assert.ok(inOrder(g)); assert.ok(g.state.line.includes(c), 'the card just played stays');
    assert.ok(year(g.state.line[0]) <= ends[0] && year(g.state.line.at(-1)) >= ends[1], 'the ends stay'); assert.ok(g.tvView().retired.every(t => typeof t === 'string'));
  }
  assert.equal(most, RULES.board);
});
test('phones hear which cards were used, so they can say what the new one is for', () => {
  const g = fresh(), p = endWith(g, true, [12, 9, 14]), v = g.phoneView(p.id).me; assert.equal(v.used.length, 1); assert.deepEqual(v.owed, [p.id]);
  const [o] = v.picks; g.do('draft', { id: p.id, n: o.n, cat: o.offer[0] }); assert.equal(g.phoneView(p.id).me.fresh.length, 1); assert.equal(v.fresh.length, 0, 'a view is a snapshot');
});
test('nobody waits for a slow chooser: undecided gifts are dealt when the turn comes round', () => {
  const g = fresh(), p = who(g); endWith(g, false, [20, 4, 9]);
  for (let i = 0; i < 2; i++) { lay(g, true); g.do('next', { id: who(g).id }); }
  assert.equal(who(g), p); assert.equal(p.hand.length, HAND); assert.equal(p.owed.length, 0);
});
test('tight gaps are worth more than wide ones, and the ends are worth least', () => {
  const g = fresh(); g.state.line = deck.filter(c => [1900, 1931, 1948].includes(c.year)).slice(0, 9).map(c => c.id).filter((id, i, a) => a.findIndex(x => year(x) === year(id)) === i).sort((a, b) => year(a) - year(b));
  assert.equal(g.worth(0), RULES.worth[0]); assert.equal(g.worth(1), RULES.worth[0]); assert.equal(g.worth(2), RULES.worth[1]);
});
test('bad input is ignored and only the active player can act', () => {
  const g = fresh(), p = who(g), o = others(g)[0];
  g.do('pick', { id: o.id, card: o.hand[0] }); assert.equal(g.state.phase, 'choose');
  for (const m of [['draft', { n: 1, cat: {} }], ['draft', { n: 1, cat: '__proto__' }], ['clue', {}], ['length', { length: 'constructor' }], ['faves', { faves: [{}] }], ['constructor', {}], ['call', {}]]) g.do(m[0], { id: p.id, ...m[1] });
  g.do('pick', { id: p.id, card: p.hand[0] }); g.do('move', { id: o.id, by: 1 }); g.do('move', { id: p.id, by: 'x' });
  g.do('move', { id: p.id, by: 99 }); assert.equal(g.state.gap, g.state.line.length); g.do('move', { id: p.id, by: -99 }); assert.equal(g.state.gap, 0);
});
test('sleeping phones: turns can be skipped, votes are not waited for, and waking up rejoins', () => {
  const g = fresh(), p = who(g), [x, y] = others(g);
  g.do('skip', { id: x.id }); assert.equal(who(g), p, 'an awake player cannot be skipped');
  g.setOnline(p.id, false); g.do('skip', { id: x.id }); assert.notEqual(who(g), p); assert.ok(p.away);
  for (let i = 0; i < 4; i++) { assert.notEqual(who(g), p, 'skipped until they return'); lay(g, true); g.do('next', { id: who(g).id }); }
  g.setOnline(p.id, true); assert.ok(!p.away); void y;
});
test('on your turn you can look along the timeline before picking, and your card starts where you were looking', () => {
  const g = fresh(['a', 'b']), p = who(g), o = others(g)[0], before = JSON.stringify([g.state.line, g.state.players]), mid = g.state.gap;
  assert.equal(g.state.phase, 'choose'); assert.equal(mid, Math.ceil(g.state.line.length / 2));
  g.do('move', { id: o.id, by: 1 }); assert.equal(g.state.gap, mid, 'only the player whose turn it is');
  g.do('move', { id: p.id, by: -1 }); assert.equal(g.state.gap, mid - 1); assert.equal(g.tvView().gap, mid - 1); assert.equal(g.phoneView(p.id).gap, mid - 1);
  g.do('move', { id: p.id, by: -99 }); assert.equal(g.state.gap, 0); g.do('move', { id: p.id, by: 99 }); assert.equal(g.state.gap, g.state.line.length); g.do('move', { id: p.id, by: 'x' });
  assert.equal(g.state.phase, 'choose'); assert.equal(JSON.stringify([g.state.line, g.state.players]), before, 'looking changes nothing');
  g.do('place', { id: p.id }); assert.equal(g.state.phase, 'choose', 'there is no card to place yet');
  g.do('jump', { id: p.id, gap: 1 }); g.do('pick', { id: p.id, card: p.hand[0] }); assert.equal(g.state.gap, 1);
  g.do('move', { id: p.id, by: 1 }); g.do('back', { id: p.id }); g.do('pick', { id: p.id, card: p.hand[1] }); assert.equal(g.state.gap, 2, 'a different card stays put too');
  g.do('place', { id: p.id }); g.do('move', { id: p.id, by: 1 }); assert.equal(g.state.gap, 2, 'no moving once it is placed');
});
test('music: anyone can change it, nonsense is ignored, it lasts into the next game, and the tracks are there', () => {
  const g = fresh(['a', 'b']); assert.equal(g.tvView().music, 'soft');
  g.do('music', { id: 'b', level: 'off' }); assert.equal(g.phoneView('a').music, 'off'); for (const level of ['deafening', null, {}, 'constructor']) g.do('music', { id: 'a', level }); assert.equal(g.state.music, 'off');
  g.state.phase = 'over'; g.do('start', { id: 'a' }); assert.equal(g.state.music, 'off');
  const old = JSON.parse(g.save()); delete old.music; assert.equal(createGame(deck, { cats: CATS, buckets: BUCKETS, rng, saved: old }).tvView().music, 'soft', 'games saved before there was music');
  assert.equal(TRACKS.length, 5); const credits = fs.readFileSync(new URL('../docs/credits.html', import.meta.url), 'utf8'); for (const t of ['Backbay Lounge', 'Airport Lounge', 'Bossa Antigua', 'Kevin MacLeod', 'licenses/by/4.0']) assert.ok(credits.includes(t), t); for (const t of TRACKS) { const b = fs.readFileSync(new URL(`../docs/${t}`, import.meta.url)); assert.ok(b.length > 1e6 && !/suno|id3/i.test(b.toString('latin1', 0, 4000)), 'no tags left in the file'); }
});
test('a saved game plays on after cards have been taken out of the deck', () => {
  const phases = new Set();
  for (let i = 0; i < 240; i++) {
    const g = fresh(['a', 'b', 'c'], 'short');
    for (let t = 0; t < i % 9; t++) { const p = who(g); if (!lay(g, rng() < .7) || g.state.phase === 'over') break; if (t % 2 && g.state.phase === 'reveal') g.do('next', { id: p.id }); }
    if (i % 3 && g.state.phase === 'reveal') g.do('next', { id: who(g).id });
    if (i % 4 === 1 && g.state.phase === 'choose') g.do('pick', { id: who(g).id, card: who(g).hand[0] });
    phases.add(g.state.phase);
    const state = JSON.parse(g.save()), less = deck.filter(c => i % 5 === 4 ? !state.line.includes(c.id) : rng() > .35), left = new Set(less.map(c => c.id));
    const h = createGame(less, { cats: CATS, buckets: BUCKETS, rng, saved: state }), s = h.state;
    for (const id of ['a', 'b', 'c']) h.setOnline(id, true);
    const seen = () => { h.tvView(); for (const p of s.players) h.phoneView(p.id); };
    seen(); for (const id of [...s.line, ...s.deck, ...s.players.flatMap(p => p.hand), ...(s.card ? [s.card] : [])]) assert.ok(left.has(id));
    assert.deepEqual(s.players.map(p => p.score), g.state.players.map(p => p.score), 'scores are kept'); assert.ok(inOrder(h));
    for (let n = 0; n < 60 && s.phase !== 'over'; n++) {
      const p = who(h);
      if (s.phase === 'choose') { assert.ok(p.hand.length); h.do('pick', { id: p.id, card: p.hand[0] }); }
      else if (s.phase === 'place') h.do('place', { id: p.id });
      else if (s.phase === 'reveal') h.do('next', { id: p.id });
      else for (const o of others(h)) h.do('call', { id: o.id, says: 'right' });
      seen();
    }
    assert.ok(s.count > 0);
  }
  assert.ok(phases.has('choose') && phases.has('place') && phases.has('reveal'), [...phases].join());
});
test('300 whole games finish: everyone gets equal turns, the top score wins, awards make sense', () => {
  let fars = 0;
  for (let n = 0; n < 300; n++) {
    const g = fresh(['a', 'b', 'c', 'd'].slice(0, 1 + n % 4), ['short', 'medium', 'long'][n % 3]), turns = {}; let steps = 0;
    while (g.state.phase !== 'over' && steps++ < 900) {
      const p = who(g), c = p.hand[Math.floor(rng() * p.hand.length)]; if (!g.state.run) turns[p.id] = (turns[p.id] || 0) + 1;
      g.do('pick', { id: p.id, card: c }); g.do('jump', { id: p.id, gap: rng() < 0.6 ? g.rightGap(c) : Math.floor(rng() * (g.state.line.length + 1)) }); g.do('place', { id: p.id });
      for (const o of others(g)) g.do('call', { id: o.id, says: rng() < .6 ? 'right' : 'wrong' });
      assert.equal(g.state.phase, 'reveal'); assert.ok(inOrder(g));
      if (rng() < .8) for (const q of g.state.players) for (const o of g.phoneView(q.id).me.picks) { g.do('draft', { id: q.id, n: o.n, cat: o.offer[0] }); const t = o.far && g.phoneView(q.id).me.picks.find(x => x.n === o.n).three; if (t) { fars++; g.do('keep', { id: q.id, n: o.n, card: t[0].id }); } assert.ok(q.score >= 0 && q.hand.length <= HAND); }
      g.do(rng() < .5 ? 'again' : 'next', { id: p.id }); if (g.state.phase === 'reveal') g.do('next', { id: p.id });
    }
    const s = g.state; assert.equal(s.phase, 'over'); assert.equal(new Set(Object.values(turns)).size, 1);
    const top = Math.max(...s.players.map(p => p.score)); assert.ok(s.winners.length && s.winners.every(w => s.players.find(p => p.id === w).score === top));
    for (const a of s.awards) assert.ok(a.name && a.what && s.players.some(p => p.id === a.id));
    g.do('lobby', { id: 'a' }); assert.equal(s.phase, 'lobby'); g.do('start', { id: 'a' }); assert.ok(s.phase === 'choose' && s.players.every(p => p.score === 0 && p.hand.length === HAND));
  }
  assert.ok(fars > 50, 'the pick of three came up');
});
test('shelf sizing gives every shape the same area and keeps its proportions', () => {
  for (const [w, h] of [[600, 900], [900, 900], [900, 600], [900, 400]]) {
    const b = box({ w, h }, 300);
    assert.ok(Math.abs(b.w * b.h - 90000) < 1); assert.ok(Math.abs(b.w / b.h - w / h) < 0.001);
  }
});
test('the real deck: every card has a picture and a year, and every category is playable', () => {
  const root = new URL('..', import.meta.url), real = JSON.parse(fs.readFileSync(new URL('data/cards.json', root)));
  const listed = Object.values(DECK).flatMap(t => t.trim().split('\n'));
  assert.equal(real.length, listed.length); assert.equal(new Set(real.map(c => c.id)).size, real.length);
  for (const c of real) { assert.ok(c.year > 1000 && c.year < 2030, c.id); assert.ok(fs.existsSync(new URL(`docs/cards/${c.id}.jpg`, root)), c.id); }
  assert.deepEqual(BUCKETS.flatMap(b => b.cats).sort(), Object.keys(CATS).sort());
  for (const cat of Object.keys(CATS)) assert.ok(real.filter(c => c.cat === cat).length >= 8, cat);
});
test('every category button has a look, its pictures exist, and white words are readable on it', () => {
  const light = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const root = new URL('..', import.meta.url), css = fs.readFileSync(new URL('docs/style.css', root), 'utf8');
  assert.deepEqual(Object.keys(LOOKS).sort(), Object.keys(CATS).sort());
  for (const [cat, [a, b, pics]] of Object.entries(LOOKS)) {
    assert.equal(pics.length, 3); for (const c of [a, b]) assert.ok(1.05 / (light(c) + .05) >= 4.5, `${cat} ${c}`);
    for (const id of pics) { assert.ok(fs.existsSync(new URL(`docs/thumbs/${id}.webp`, root)), id); assert.ok(DECK[cat].includes(`${id} | `), `${id} is not in ${cat}`); }
  }
  // The menu buttons are glass: white words have to hold up over the light from any card in the deck.
  for (const c of JSON.parse(fs.readFileSync(new URL('docs/cards.json', root))).cards) { const [, col, a] = footlight(vivid(c)).match(/^(rgb\(.*?) \/ ([\d.]+)\)$/); assert.ok(contrast(col, +a) >= 4.5 && +a >= .2, `white on glass over ${c.id}`); }
  assert.ok(!/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u.test(fs.readFileSync(new URL('docs/phone.js', root), 'utf8')), 'no emojis');
  assert.ok(!css.includes('light-dark('), 'older phones cannot read light-dark()');
});
test('the site has a fresh version stamp (npm run stamp)', () => assert.equal(fs.readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8'), stamped()));
