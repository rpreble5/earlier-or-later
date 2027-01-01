// The rules. No screens, no network: the server runs this, and so do the tests and the demo.
export const HAND = 5;            // cards in each hand, topped up after every turn
export const START_CARDS = 3;     // cards already on the timeline
export const MAX_FAVES = 3;
export const NAME_MAX = 12;
export const MUSIC = ['off', 'soft', 'louder'];   // on the TV
// The numbers that decide how it feels. tools/simulate.mjs plays thousands of games to test changes.
export const RULES = {
  worth: [3, 5, 8],                       // wide gap, narrow gap, tight squeeze
  narrow: 25, tight: 12,                  // in years
  board: 10,                              // most cards on the timeline at the start of a turn, so it never gets crowded
  extra: [0, 1, 2],                       // bonus for the first, second and third card in one turn
  believe: 1, doubt: 2,                   // for judging someone else's placement correctly
  offer: 3, price: 2,                     // new cards: choose from this many categories, or pay for any
  ahead: 10, dear: 4,                     // this far ahead of second place: no choice, and choosing costs more
  behind: 10, behindBig: 15,              // this far behind the leader (or with four or more playing): a clue, and a better choice of new cards
  three: 3,                               // ...any category, and then your pick of this many cards from it
  lengths: { short: 25, medium: 50, long: 75 },
};
export const MAX_RUN = RULES.extra.length;   // most cards you can place in one turn

export function createGame(allCards, { cats, buckets, rng = Math.random, saved = null } = {}) {
  const byId = new Map(allCards.map(c => [c.id, c])), year = id => byId.get(id).year;
  const g = { phase: 'lobby', players: [], length: 'medium', music: 'soft', line: [], deck: [], turn: 0, first: 0, round: 0, count: 0 };
  const clear = () => Object.assign(g, { card: null, gap: 0, result: null, pot: 0, run: 0, help: false, clue: null, calls: {}, note: null, retired: [] });
  clear();
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const active = () => g.players[g.turn];
  const player = id => g.players.find(p => p.id === id);
  const mayAct = id => active()?.id === id || (player(id) && !active()?.online);   // if a phone has gone to sleep, anyone can move things along
  const fits = (id, gap) => {
    const l = g.line[gap - 1], r = g.line[gap];
    return (!l || year(l) <= year(id)) && (!r || year(r) >= year(id)); // same year: either side is fine
  };
  const rightGap = id => { let i = 0; while (i < g.line.length && year(g.line[i]) <= year(id)) i++; return i; };
  // Tight squeezes are worth more. The two ends are the easy way out.
  const span = gap => gap > 0 && gap < g.line.length ? year(g.line[gap]) - year(g.line[gap - 1]) : Infinity;
  const worth = gap => RULES.worth[span(gap) <= RULES.tight ? 2 : span(gap) <= RULES.narrow ? 1 : 0];

  const take = test => { const i = g.deck.findIndex(test); return i < 0 ? null : g.deck.splice(i, 1)[0]; };
  // Topic first, then a card from it, so big topics don't crowd out the small ones.
  function takeMixed(test) {
    const topics = [...new Set(g.deck.filter(test).map(id => byId.get(id).cat))], cat = topics[Math.floor(rng() * topics.length)];
    return take(id => byId.get(id).cat === cat && test(id));
  }
  // Mostly your favorites, with the odd wildcard.
  function draw(p, wild) {
    const fav = id => p.faves.includes(byId.get(id).cat);
    const id = takeMixed(wild ? id => !fav(id) : fav) ?? takeMixed(() => true);
    if (id) p.hand.push(id);
  }
  const blank = p => Object.assign(p, { score: 0, hand: [], owed: [], fresh: [], used: [], stats: { doubts: 0, bank: 0, cats: {} } });
  const deal = p => { for (let i = 0; i < HAND; i++) draw(p, i === HAND - 1); };

  // ---- choosing new cards ----
  const best = () => Math.max(...g.players.map(p => p.score));
  const low = () => Math.min(...g.players.map(p => p.score));
  const isLast = p => p.score === low() && low() < best();
  const farBehind = p => best() - p.score >= (g.players.length > 3 ? RULES.behindBig : RULES.behind);
  const lead = p => g.players.length < 2 ? 0 : p.score - Math.max(...g.players.filter(q => q !== p).map(q => q.score));
  const offer = n => shuffle([...new Set(g.deck.map(id => byId.get(id).cat))]).slice(0, n);
  // What someone may choose from is settled when their turn ends, so it can't shift while they think.
  function owe(p, missed) {
    p.fresh = []; p.used = [...g.recent];
    for (let k = HAND - p.hand.length - p.owed.length; k > 0; k--) {
      const far = farBehind(p), last = isLast(p), judge = missed && !last && !far && g.players.find(q => q !== p && q.online && isLast(q));
      missed = false;                                          // only the card you missed is chosen for you
      const ahead = lead(p) >= RULES.ahead;
      p.owed.push({ n: ++g.picks, to: p.id, by: judge ? judge.id : p.id, any: !judge && (last || far), far: !judge && far, offer: offer(judge || !ahead ? RULES.offer : 1), ahead: !judge && ahead, price: ahead ? RULES.dear : RULES.price });
    }
  }
  function give(p, o, cat) {
    const id = take(id => byId.get(id).cat === cat) ?? take(() => true);
    p.owed.splice(p.owed.indexOf(o), 1);
    if (id) { p.hand.push(id); p.fresh.push(id); }
  }
  // Far behind: three cards to choose from, from the category they asked for (or any, if that has run dry).
  function dealThree(o, cat) {
    const three = [];
    for (const test of [id => byId.get(id).cat === cat, () => true]) for (let id; three.length < RULES.three && (id = take(test));) three.push(id);
    if (three.length) Object.assign(o, { three, cat });
  }
  function keep(p, o, card) {
    p.owed.splice(p.owed.indexOf(o), 1); g.deck.push(...o.three.filter(id => id !== card));     // the others go to the bottom of the deck
    p.hand.push(card); p.fresh.push(card);
  }
  // Nobody waits for a slow chooser: once it's your turn, anything still undecided is dealt.
  const settle = (p, all) => { for (const o of [...p.owed]) if (all || o.by !== p.id || !p.online) o.three ? keep(p, o, o.three[Math.floor(rng() * o.three.length)]) : give(p, o, o.offer[Math.floor(rng() * o.offer.length)]); };
  // Too many cards? Retire one from the busiest spot, never an end and never one that has only just been played.
  function tidy() {
    g.retired = [];
    while (g.line.length > RULES.board) {
      const room = i => year(g.line[i + 1]) - year(g.line[i - 1]), can = g.line.map((id, i) => i).filter(i => i && i < g.line.length - 1);
      const older = can.filter(i => !g.recent.includes(g.line[i])), i = (older.length ? older : can).sort((a, b) => room(a) - room(b))[0];
      g.retired.push(...g.line.splice(i, 1));
    }
    g.recent = [];
  }
  function begin() {
    const p = active(); settle(p); tidy();
    g.help = farBehind(p);
    g.gap = Math.ceil(g.line.length / 2); g.phase = 'choose';
  }

  const judges = () => g.players.filter(p => p !== active() && p.online);
  const waiting = () => judges().filter(p => !g.calls[p.id]);

  function reveal() {
    const p = active(), id = g.card, gap = g.gap, ok = fits(id, gap), at = ok ? gap : rightGap(id), pts = worth(gap), years = span(gap);
    const calls = Object.entries(g.calls).map(([who, says]) => {
      const won = (says === 'right') === ok ? (ok ? RULES.believe : RULES.doubt) : 0, j = player(who);
      j.score += won; if (won && !ok) j.stats.doubts++;
      return { id: who, says, won };
    });
    g.line.splice(at, 0, id); g.recent.push(id);
    p.hand.splice(p.hand.indexOf(id), 1);
    const r = g.result = { n: ++g.count, ok, card: id, by: p.id, at, off: ok ? 0 : at - gap, worth: pts, calls, lost: 0, bonus: 0, banked: 0, done: true };
    if (ok) {
      const cat = byId.get(id).cat; p.stats.cats[cat] = (p.stats.cats[cat] || 0) + 1;
      if (years < (g.squeeze?.years ?? 99)) g.squeeze = { id: p.id, card: id, years };
      r.bonus = RULES.extra[g.run]; g.pot += pts + r.bonus; g.run++;
      if (g.run === MAX_RUN) r.banked = bank(p);
      else r.done = !p.hand.length;
    } else { r.lost = g.pot; g.pot = 0; }
    g.card = null; g.gap = at; g.phase = 'reveal';
  }
  function bank(p) { const n = g.pot; p.score += n; p.stats.bank = Math.max(p.stats.bank, n); g.pot = 0; return n; }

  function endTurn(note = null) {
    const p = active(), missed = g.result && !g.result.ok;
    clear(); g.note = note;
    if (!g.last && g.players.some(p => p.score >= RULES.lengths[g.length])) g.last = true;   // finish the round so everyone gets the same number of turns
    if (!g.last) { owe(p, missed); if (!p.online) settle(p, true); }
    for (let i = 0; i < g.players.length; i++) {
      g.turn = (g.turn + 1) % g.players.length;
      if (g.turn === g.first) { g.round++; if (g.last) return finish(); }
      if (!active().away) break;
    }
    begin();
    if (!active().hand.length) finish();
  }
  function finish() {
    const top = Math.max(...g.players.map(p => p.score)), awards = [], most1 = f => [...g.players].sort((a, b) => f(b) - f(a))[0];
    g.phase = 'over'; g.winners = g.players.filter(p => p.score === top).map(p => p.id);
    if (g.squeeze && g.squeeze.years <= RULES.narrow) awards.push({ id: g.squeeze.id, name: 'Tightest squeeze', what: `${byId.get(g.squeeze.card).title}, ${g.squeeze.years < 1 ? 'with no room at all' : `in a gap of ${g.squeeze.years} ${g.squeeze.years === 1 ? 'year' : 'years'}`}` });
    const d = most1(p => p.stats.doubts); if (d.stats.doubts) awards.push({ id: d.id, name: 'Best doubter', what: `Caught ${d.stats.doubts} wrong ${d.stats.doubts === 1 ? 'card' : 'cards'}` });
    const most = p => Math.max(0, ...Object.values(p.stats.cats)), k = most1(most);
    if (most(k) > 1) awards.push({ id: k.id, name: 'Top expert', what: `${most(k)} right in ${cats[Object.entries(k.stats.cats).find(([, n]) => n === most(k))[0]]}` });
    const b = most1(p => p.stats.bank); if (b.stats.bank > 8) awards.push({ id: b.id, name: 'Biggest haul', what: `${b.stats.bank} points in one turn` });
    g.awards = awards;
  }

  const act = {
    join({ id, name }) {
      name = String(name || '').trim().slice(0, NAME_MAX);
      if (!id || !name) return;
      const p = player(id);
      if (p) { p.name = name; return; }
      if (g.players.length >= 8) return;
      const n = blank({ id, name, faves: [], online: true, away: false });
      g.players.push(n);
      if (g.phase !== 'lobby') deal(n);      // latecomers can still play
    },
    faves({ id, faves }) {
      const p = player(id);
      if (p && g.phase === 'lobby' && Array.isArray(faves)) p.faves = [...new Set(faves)].filter(c => typeof c === 'string' && Object.hasOwn(cats, c)).slice(0, MAX_FAVES);
    },
    length({ id, length }) { if (player(id) && g.phase === 'lobby' && typeof length === 'string' && Object.hasOwn(RULES.lengths, length)) g.length = length; },
    music({ level }) { if (MUSIC.includes(level)) g.music = level; },
    lobby({ id }) { if (player(id) && g.phase === 'over') { g.phase = 'lobby'; g.line = []; clear(); } },
    start({ id }) {
      if (!player(id) || !['lobby', 'over'].includes(g.phase)) return;
      clear();
      Object.assign(g, { deck: shuffle(allCards.map(c => c.id)), line: [], winners: null, awards: null, squeeze: null, last: false, round: 0, picks: 0, recent: [] });
      const years = new Set();
      while (g.line.length < START_CARDS) { const c = takeMixed(id => !years.has(year(id))); years.add(year(c)); g.line.push(c); }
      g.line.sort((a, b) => year(a) - year(b));
      for (const p of g.players) { blank(p); p.away = !p.online; }
      for (const p of g.players) deal(p);
      g.turn = g.first = Math.floor(rng() * g.players.length);
      while (active().away) g.turn = g.first = (g.turn + 1) % g.players.length;
      begin();
    },
    // Choose a category for a new card, your own or (in last place) someone else's.
    draft({ id, n, cat }) {
      const p = g.players.find(p => p.owed.some(o => o.n === n && o.by === id)), o = p?.owed.find(o => o.n === n);
      if (!o || ['lobby', 'over'].includes(g.phase) || typeof cat !== 'string' || !Object.hasOwn(cats, cat)) return;
      if (o.far) { if (!o.three) dealThree(o, cat); return; }
      const free = o.any || o.offer.includes(cat);
      if (!free && (o.by !== p.id || p.score < o.price || !g.deck.some(id => byId.get(id).cat === cat))) return;
      if (!free) p.score -= o.price;
      give(p, o, cat);
      if (o.by !== p.id) g.note = { by: id, to: p.id, cat };
    },
    // Far behind: keep one of the three.
    keep({ id, n, card }) {
      const p = player(id), o = p?.owed.find(o => o.n === n && o.by === id);
      if (o?.three?.includes(card) && !['lobby', 'over'].includes(g.phase)) keep(p, o, card);
    },
    // Far behind? One clue a turn, for your eyes only.
    clue({ id }) {
      if (g.phase === 'place' && active().id === id && g.help && !g.clue) g.clue = { card: g.card, text: `${Math.floor(year(g.card) / 10) * 10}s` };
    },
    pick({ id, card }) {
      if (g.phase !== 'choose' || active()?.id !== id || !active().hand.includes(card)) return;
      g.card = card; g.phase = 'place';                                                 // it starts wherever they were looking
    },
    back({ id }) { if (g.phase === 'place' && active().id === id) { g.card = null; g.phase = 'choose'; } },
    move({ id, by }) { if (Number.isInteger(by)) act.jump({ id, gap: g.gap + by }); },
    jump({ id, gap }) {
      // Before picking a card, this is just a look around.
      if (['choose', 'place'].includes(g.phase) && active().id === id && Number.isInteger(gap)) g.gap = Math.max(0, Math.min(g.line.length, gap));
    },
    place({ id }) {
      if (g.phase !== 'place' || active().id !== id) return;
      g.calls = {}; g.phase = 'call';
      if (!judges().length) reveal();
    },
    call({ id, says }) {
      if (g.phase !== 'call' || !player(id) || active().id === id || g.calls[id] || !['right', 'wrong'].includes(says)) return;
      g.calls[id] = says;
      if (!waiting().length) reveal();
    },
    reveal({ id }) { if (g.phase === 'call' && mayAct(id)) reveal(); },                 // don't wait for the slowcoach
    again({ id }) {
      if (g.phase !== 'reveal' || active().id !== id || g.result.done) return;
      g.result = null; g.calls = {}; g.phase = 'choose';
    },
    next({ id }) {
      if (g.phase !== 'reveal' || !player(id) || (!g.result.done && !mayAct(id))) return;
      const p = active(), r = g.result, n = r.banked || bank(p);
      endTurn(r.ok ? { by: p.id, banked: n } : null);
    },
    skip({ id }) {
      if (!['choose', 'place'].includes(g.phase) || !player(id) || active().online) return;
      active().away = true; bank(active()); g.result = null; endTurn();
    },
  };

  // A saved game can hold cards that have since left the deck. Swap those out quietly and play on.
  function mend() {
    const real = id => byId.has(id), shown = g.phase === 'reveal' ? g.result?.card : null;
    for (const k of ['deck', 'line', 'recent', 'retired']) g[k] = (g[k] || []).filter(real);
    if (g.squeeze && !real(g.squeeze.card)) g.squeeze = null;
    for (const o of g.players.flatMap(p => p.owed || [])) if (o.three) { o.three = o.three.filter(real); if (!o.three.length) delete o.three; }
    if ((g.card && !real(g.card)) || (shown && !real(shown))) Object.assign(g, { card: null, result: null, clue: null, calls: {}, phase: 'choose' });
    for (const p of g.players) {
      const n = (p.hand || []).length; p.hand = (p.hand || []).filter(real); p.fresh = (p.fresh || []).filter(real); p.used = p.used.filter(real);
      while (p.hand.length < n && g.deck.length) draw(p, false);
    }
    if (g.phase === 'lobby' || g.phase === 'over') return;
    while (g.line.length < 2 && g.deck.length) g.line.push(takeMixed(() => true));
    g.line.sort((a, b) => year(a) - year(b));
    if (g.phase === 'reveal' && g.result) g.gap = g.result.at = g.line.indexOf(g.result.card);
    else g.gap = Math.min(g.gap, g.line.length);
  }
  if (saved) { Object.assign(g, { recent: [] }, saved); for (const p of g.players) { p.online = false; p.used ??= []; } mend(); }   // pick up a saved game; phones say hello again
  const samples = shuffle(allCards.map(c => c.id)).slice(0, 9);
  const known = id => { const { id: i, year, title, cat, w, h, colors } = byId.get(id); return { id: i, year, title, cat, w, h, colors }; };
  const secret = id => { const { year, ...rest } = known(id); return rest; };   // the year never leaves the server early

  function shared() {
    return {
      phase: g.phase, gap: g.gap, line: g.line.map(known), card: g.card && secret(g.card), worth: g.card ? worth(g.gap) : 0,
      result: g.result, turn: g.players[g.turn]?.id ?? null, pot: g.pot, run: g.run, help: g.help, clued: !!g.clue, note: g.note, retired: g.retired.map(id => byId.get(id).title),
      music: g.music, length: g.length, target: RULES.lengths[g.length], bonus: RULES.extra[g.run] ?? 0, last: !!g.last, winners: g.winners, awards: g.awards,
      players: g.players.map(p => ({ id: p.id, name: p.name, score: p.score, faves: p.faves, online: p.online, called: !!g.calls[p.id] })),
      cats, buckets, ...(g.phase === 'lobby' && { samples: samples.map(secret) }),
    };
  }
  return {
    do(type, msg = {}) { if (Object.hasOwn(act, type)) act[type](msg); },
    setOnline(id, on) { const p = player(id); if (p) { p.online = on; if (on) p.away = false; } },
    tvView: shared,
    phoneView(id) { const p = player(id); return { ...shared(), me: p ? { id, name: p.name, faves: p.faves, score: p.score, call: g.calls[id] || null, hand: p.hand.map(secret), fresh: [...p.fresh], used: p.used.map(id => byId.get(id).title), owed: p.owed.map(o => o.by),
      clue: g.clue && active() === p && g.clue.card === g.card ? g.clue.text : null,
      picks: g.players.flatMap(q => q.owed.filter(o => o.by === id)).sort((a, b) => (b.to === id) - (a.to === id) || a.n - b.n)
        .map(o => ({ ...o, ...(o.three && { three: o.three.map(secret) }) })) } : null }; },
    fits, rightGap, worth, state: g, save: () => JSON.stringify(g),
  };
}
