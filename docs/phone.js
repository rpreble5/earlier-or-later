import { box, ROLL } from './shape.js';
import { LOOKS } from './looks.js';
import { footlight, hush as dim, vivid } from './glow.js';
import { MAX_FAVES, MAX_RUN, MUSIC, NAME_MAX, RULES } from './game.js';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const arrow = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? 'M19 12H5m6-7-7 7 7 7' : 'M5 12h14m-6-7 7 7-7 7'}"/></svg>`;

const ICONS = {
  yes: 'M5 12.5l4.5 4.5L19 7.5', no: 'M7 7l10 10M17 7L7 17', bank: 'M8 11V8a4 4 0 0 1 8 0v3M6 11h12v8.5H6z',
  push: 'M4 16.5l5.5-5.5 4 4L20 8.5M14.8 8.5H20v5.2', clue: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20', tv: 'M3.5 5.5h17v11h-17zM8.5 20h7',
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;

// `memory` remembers what this phone has already been shown, so tips and the tour don't repeat forever.
export function mountPhone(root, send, { base = '', memory = new Map() } = {}) {
  root.classList.add('phone');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let s, key = '', seen = '', peek = false, help = false, all = 0, changed = 0, hold, shown = null, hush = null, tour = -1, tipping = false, fresh = [], news = [];         // news: cards that have arrived but not been looked at
  const pic = (c, size, most = 999) => { const b = box(c, size), k = Math.min(1, most / b.w); b.w *= k; b.h *= k; return `<img alt="" src="${base}cards/${esc(c.id)}.jpg" style="width:${b.w | 0}px;height:${b.h | 0}px">`; };
  const name = id => s.players.find(p => p.id === id)?.name ?? '';
  const look = c => LOOKS[c] || ['#5a5a66', '#26262c', []], tint = c => `--a:${look(c)[0]};--b:${look(c)[1]}`;
  // A glossy category button, showing off cards from that category.
  const tile = (c, attrs, i = 0, wide = '', on = false) => `<button class="tile ${wide}" ${attrs} data-cat="${c}" style="${tint(c)};--w:${(i * .07 + .1).toFixed(2)}s">${look(c)[2].slice(0, wide ? 3 : 2).map(id => `<img alt="" src="${base}thumbs/${id}.webp">`).join('')}<span>${esc(s.cats[c])}</span>${on ? `<i>${icon('yes')}</i>` : ''}</button>`;
  const act = (kind, sign, words, small, attrs) => `<button class="act ${kind}${small ? '' : ' solo'}" ${attrs}><em>${icon(sign)}</em><b>${words}</b>${small ? `<small>${small}</small>` : ''}</button>`;
  const pts = n => n === 1 ? '1 point' : `${n} points`;
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const items = (cards, attrs, size = 70) => `<div class="hand">${cards.map(c => `<button ${attrs} data-card="${esc(c.id)}" class="item" style="${tint(c.cat)}"><span>${pic(c, size, 92)}</span><span><b>${esc(c.title)}</b><small>${esc(s.cats[c.cat])}${s.me.fresh.includes(c.id) ? ' <mark>New</mark>' : ''}</small></span></button>`).join('')}</div>`, hand = () => items(s.me.hand, 'data-do="pick"');
  // Your hand at a glance: small, not tappable, with a gap for every card still to be drawn.
  const minis = (gaps = s.me.owed.length) => `<div class="minis">${s.me.hand.map(c => `<span style="${tint(c.cat)}">${pic(c, 44)}</span>`).join('')}${'<span class="gap">?</span>'.repeat(gaps)}</div>`;
  // The same hand while you wait, with names, so you can plan your next move.
  const plan = () => `<h2>Your hand, for your next turn</h2><div class="plan">${s.me.hand.map(c => `<div><span style="${tint(c.cat)}">${pic(c, 38)}</span><b>${esc(c.title)}</b></div>`).join('')}${s.me.owed.map(by => `<div class="gap"><span>?</span><b>${by === s.me.id ? 'New card' : `${esc(name(by))} is picking this one`}</b></div>`).join('')}</div>`;
  // The strip along the top: whose moment is it, and how are you doing?
  const top = (kind, words) => `<div class="top ${kind}"><span>${words}</span><b>${s.me.score}<small>${s.last ? 'last round' : `of ${s.target}`}</small></b></div>`;
  const you = step => top('mine', 'Your turn') + `<ol class="steps3">${['Pick a card', 'Place it', 'Bank or push'].map((w, i) => `<li class="${i + 1 === step ? 'on' : i + 1 < step ? 'done' : ''}">${w}</li>`).join('')}</ol>`;
  const theirs = () => top('wait', `${esc(name(s.turn))}’s turn`);
  const TIPS = {
    pick: 'Move the timeline to look around first, if you like. Then tap a card to play it.',
    place: 'Watch the TV while you tap. Your card slides along the timeline.',
    judge: 'This vote is about their card, not yours. It stays secret until the year is revealed.',
    draft: 'This is a new card for your hand. You’ll play it on a later turn.',
    reveal: 'Banked points are safe for good. Pushing on is a gamble.',
  };
  const tip = scr => tipping && TIPS[scr] ? `<p class="tip">${TIPS[scr]}</p>` : '';
  const now = c => `<div class="now">${pic(c, 84)}<b>${esc(c.title)}</b></div>`;
  const where = () => { const a = s.line[s.gap - 1], b = s.line[s.gap]; return a && b ? (a.year === b.year ? `Between two from <strong>${a.year}</strong>` : `Between <strong>${a.year}</strong> and <strong>${b.year}</strong>`) : a ? `After <strong>${a.year}</strong>, the latest one` : `Before <strong>${b.year}</strong>, the earliest one`; };
  // The same, short enough to sit between two buttons.
  const spot = () => { const a = s.line[s.gap - 1], b = s.line[s.gap]; return a && b ? (a.year === b.year ? `${a.year}` : `${a.year} to ${b.year}`) : a ? `After ${a.year}` : `Before ${b.year}`; };
  const between = () => { const a = s.line[s.gap - 1], b = s.line[s.gap]; return a && b ? (a.year === b.year ? `right around <strong>${a.year}</strong>` : `between <strong>${a.year}</strong> and <strong>${b.year}</strong>`) : a ? `after <strong>${a.year}</strong>` : `before <strong>${b.year}</strong>`; };
  const waiting = () => s.players.filter(p => p.online && p.id !== s.turn && !p.called).map(p => esc(p.name));

  const screens = {
    join: () => `<h1>What should we call you?</h1><form class="hand"><input id="player-name" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="words" enterkeyhint="go" aria-label="Your name"><button class="go">Join the game</button></form>`,
    lobby: () => `<h1>What do you know best, ${esc(s.me.name)}?</h1><p>Pick up to three. You’ll start with cards from these.</p>
      ${s.buckets.map(b => `<h2>${esc(b.name)}</h2><div class="opts">${b.cats.map((c, i) => tile(c, `data-do="fave" aria-pressed="${s.me.faves.includes(c)}"`, i, '', s.me.faves.includes(c))).join('')}</div>`).join('')}
      <h2>How long a game?</h2><div class="three">${Object.entries(RULES.lengths).map(([k, n]) => `<button data-do="length" data-length="${k}" aria-pressed="${s.length === k}"><b>${k[0].toUpperCase() + k.slice(1)}</b>to ${n}</button>`).join('')}</div>
      <h2>Music on the TV?</h2><div class="three">${MUSIC.map(l => `<button data-do="music" data-level="${l}" aria-pressed="${s.music === l}"><b>${l[0].toUpperCase() + l.slice(1)}</b></button>`).join('')}</div>
      <button class="quiet" data-do="start-tour">How to play</button>
      <div class="dock"><p>${s.me.faves.length ? `Here so far: ${s.players.filter(p => p.online).map(p => esc(p.name)).join(', ')}` : 'Pick at least one to get going'}</p><button class="go" data-do="start" ${s.me.faves.length ? '' : 'disabled'}>Everyone’s in, start</button></div>`,
    tour: () => {
      const t = id => `<img alt="" src="${base}thumbs/${id}.webp">`;
      const [art, head, text] = [
        [`<div class="demo line"><span>${t('jaws')}<b>1975</b></span><span class="slide">${t('rubik')}<b>?</b></span><span>${t('gameboy')}<b>1989</b></span></div>`, 'Slide your card to where it belongs', 'On your turn, pick a card and move it along the timeline on the TV. Was it before or after?'],
        [`<div class="demo two"><span class="act bank solo"><em>${icon('bank')}</em><b>Bank it</b></span><span class="act hot solo"><em>${icon('push')}</em><b>Push your luck</b></span></div>`, 'Got it right? Decide', 'Keep your points, or risk them on another card for a bonus. Tighter gaps are worth more.'],
        [`<div class="demo two"><span class="act yes solo"><em>${icon('yes')}</em><b>I believe it</b></span><span class="act no solo"><em>${icon('no')}</em><b>I doubt it</b></span></div>`, 'Not your turn? Vote', 'Say whether you think they got it right. You earn points for being right about them.'],
        [`<div class="demo fan">${['doritos', 'walkman', 'mario', 'abbeyroad'].map(t).join('')}<span class="drop">${t('mms')}</span></div>`, 'Then draw a new card', 'After your turn, pick a category to replace each card you used. It goes into your hand for next time.'],
      ][tour];
      return `<div class="tour">${art}<h1>${head}</h1><p>${text}</p></div><div class="end"><div class="dots" aria-label="Step ${tour + 1} of 4">${[0, 1, 2, 3].map(i => `<i class="${i === tour ? 'on' : ''}"></i>`).join('')}</div><button class="go" data-do="tour">${tour < 3 ? 'Next' : 'Got it, let’s play'}</button><button class="quiet" data-do="${tour < 3 ? 'skip-tour' : 'help'}">${tour < 3 ? 'Skip' : 'Show me all the rules'}</button></div>`;
    },
    help: () => `<h1>All the rules</h1><dl>
      <div><dt>Look around</dt><dd>On your turn, move the timeline on the TV as much as you like before you pick a card.</dd></div>
      <div><dt>Place a card</dt><dd>A wide gap is worth ${RULES.worth[0]}. A gap of ${RULES.narrow} years or less is worth ${RULES.worth[1]}, and ${RULES.tight} or less is worth ${RULES.worth[2]}.</dd></div>
      <div><dt>Bank it, or push on</dt><dd>A second card in the same turn has a bonus of ${RULES.extra[1]}, a third has ${RULES.extra[2]}. Get one wrong and you lose what you haven’t banked.</dd></div>
      <div><dt>Vote</dt><dd>Believing a right card earns ${RULES.believe}. Doubting a wrong one earns ${RULES.doubt}.</dd></div>
      <div><dt>Draw a new card</dt><dd>Choose from three categories, or pay ${pts(RULES.price)} for any. If you missed, whoever is in last place chooses for you.</dd></div>
      <div><dt>Catching up</dt><dd>Last place picks any category free. Far behind, you also choose from ${RULES.three} cards in that category, and you get a clue every turn. Way out in front, you get no choice.</dd></div>
      <div><dt>Keeping it roomy</dt><dd>The timeline holds ${RULES.board} cards. When it fills up, one leaves from the busiest spot.</dd></div></dl>
      <div class="end"><button class="go" data-do="close-help">Got it</button></div>`,
    pick: () => `${you(1)}<h1>${s.run ? 'Pick another card' : 'Pick a card to play'}</h1>${s.pot ? `<p>${pts(s.pot)} at risk. ${s.bonus ? `This one has a bonus of ${s.bonus}.` : ''}</p>` : s.help ? '<p>You’re a way behind, so you get a clue this turn.</p>' : ''}${tip('pick')}${hand()}
      <div class="dock look"><button class="step" data-step="-1">${arrow(-1)}Earlier</button><p><small>Move the timeline</small><span class="where" aria-live="polite"></span></p><button class="step" data-step="1">${arrow(1)}Later</button></div>`,
    draft: () => {
      const o = s.me.picks[0], mine = o.to === s.me.id, own = s.me.picks.filter(x => x.to === s.me.id).length, got = s.me.hand.find(c => c.id === s.me.fresh.at(-1)), big = (c, i) => tile(c, `data-do="draft" data-n="${o.n}"`, i, 'wide');
      if (!mine) { const to = esc(name(o.to)); return `${top('mine', `For ${to}`)}<h1>Pick ${to}’s next card</h1><p>${to} missed and you’re in last place, so you choose what ${to} draws. Be nice. Or don’t.</p>${o.offer.map(big).join('')}`; }
      const used = s.me.used, why = got ? `You drew <strong>${esc(got.title)}</strong>. ${own === 1 ? 'One more' : `${own} more`} to go.` : used.length ? `You played ${list(used.map(t => `<strong>${esc(t)}</strong>`))}, so your hand has ${own === 1 ? 'a gap' : `${own} gaps`} to fill.` : 'Your hand has a gap to fill.';
      const head = `${top('mine', own > 1 ? `Draw ${own} new cards` : 'Draw a new card')}${minis()}`;
      if (o.three) return `${head}<h1>Choose one to keep</h1><p>${s.me.owed.length > 1 ? '' : 'It goes into your hand for your next turn. '}The others go back in the deck.</p>${items(o.three, `data-do="keep" data-n="${o.n}"`)}`;
      if (o.any || all === o.n) return `${head}<h1>${o.any ? 'Pick any category' : `Any category, ${pts(o.price)}`}</h1><p>${why}${o.far ? ` You’re a way behind, so you’ll get ${RULES.three} cards to choose from.` : o.any ? ' You’re in last place, so the choice is yours, free.' : ''}</p>${tip('draft')}
        ${s.buckets.map(b => `<h2>${esc(b.name)}</h2><div class="opts">${b.cats.map((c, i) => tile(c, `data-do="draft" data-n="${o.n}"`, i)).join('')}</div>`).join('')}${o.any ? '' : '<button class="quiet" data-do="all" data-n="0">Never mind</button>'}`;
      const pay = `<div class="end"><button class="quiet" data-do="all" data-n="${o.n}" ${s.me.score < o.price ? 'disabled' : ''}>Pay ${pts(o.price)} for any category</button></div>`;
      return o.ahead ? `${head}<h1>You’re way out in front</h1><p>${why} The leader doesn’t get to choose. Tap to take it.</p>${big(o.offer[0], 0)}${pay}`
        : `${head}<h1>What kind of card do you want?</h1><p>${why}</p>${tip('draft')}${o.offer.map(big).join('')}${pay}`;
    },
    got: () => {
      const cards = news.map(id => s.me.hand.find(c => c.id === id)).filter(Boolean), from = s.note?.cat && s.note.to === s.me.id ? esc(name(s.note.by)) : '';
      return `${top('mine', cards.length > 1 ? 'Your new cards' : 'Your new card')}<div class="new">${cards.map(c => `<div>${pic(c, cards.length > 1 ? 104 : 190)}<b>${esc(c.title)}</b><small>${esc(s.cats[c.cat])}</small></div>`).join('')}</div>
        <p class="mid">${from ? `${from} picked this for you. ` : ''}${cards.length > 1 ? 'They’re' : 'It’s'} in your hand for your next turn.</p><div class="end"><button class="go" data-do="got">OK</button></div>`;
    },
    place: () => `${you(2)}${now(s.card)}${tip('place')}<p class="where" aria-live="polite"></p>${s.me.clue ? `<p class="won">It’s from the ${esc(s.me.clue)}</p>` : s.help && !s.clued ? act('clue', 'clue', 'Get a clue', 'One a turn, just for you', 'data-do="clue"') : ''}
      <div class="pair steps"><button class="step" data-step="-1">${arrow(-1)}Earlier</button><button class="step" data-step="1">${arrow(1)}Later</button></div>
      <button class="go" data-do="place"></button>
      <div class="end pair"><button class="quiet" data-do="peek">Whole timeline</button><button class="quiet" data-do="back">Different card</button></div>`,
    peek: () => `${you(2)}<h1>Where does ${esc(s.card.title)} go?</h1><div class="list">${s.line.map((c, i) => gap(i) + `<div><b>${c.year}</b><span>${esc(c.title)}</span></div>`).join('')}${gap(s.line.length)}</div><button class="quiet" data-do="peek">Back to the buttons</button>`,
    judge: () => `${top('mine', 'Your vote')}<h1>Is ${esc(name(s.turn))} right?</h1><div class="claim">${pic(s.card, 84)}<p>${esc(name(s.turn))} says <strong>${esc(s.card.title)}</strong> goes ${between()}.</p></div>${tip('judge')}${act('yes', 'yes', 'Yes, I believe it', `${pts(RULES.believe)} if it’s right`, 'data-do="call" data-says="right"')}${act('no', 'no', 'No, I doubt it', `${pts(RULES.doubt)} if it’s wrong`, 'data-do="call" data-says="wrong"')}`,
    judged: () => `${top('wait', 'Vote’s in')}<h1>${s.me.call === 'right' ? 'You believe' : 'You doubt'} ${esc(name(s.turn))}</h1><p>${waiting().length ? `Waiting for ${list(waiting())} to vote.` : ''} Then the TV shows the year.</p>${plan()}${s.players.find(p => p.id === s.turn).online ? '' : '<div class="end"><button class="quiet" data-do="reveal">Don’t wait, show us</button></div>'}`,
    placed: () => `${you(2)}<h1>It’s in!</h1>${now(s.card)}<p>${waiting().length ? `${list(waiting())} ${waiting().length > 1 ? 'are' : 'is'} voting on whether you’re right.` : ''}</p><div class="end"><button class="quiet" data-do="reveal">Don’t wait, show us</button></div>`,
    drum: () => `<div class="mid big">${icon('tv')}<h1>Look at the TV</h1></div>`,
    wait: () => {
      const who = esc(name(s.turn));
      if (s.players.find(p => p.id === s.turn)?.online === false) return `${theirs()}<h1>${who}’s phone looks asleep</h1><button class="go" data-do="skip">Skip this turn</button>${plan()}`;
      return `${theirs()}${s.phase === 'place' ? `<h1>${who} is placing a card</h1>${now(s.card)}<p>Where would you put it? You’ll vote in a moment.</p>` : `<h1>${who} is picking a card</h1><p>Nothing to do yet. You’ll vote once it’s placed.</p>`}${plan()}`;
    },
    reveal: () => {
      const r = s.result, c = s.line[r.at], mine = r.by === s.me.id, call = r.calls.find(x => x.id === s.me.id), who = esc(name(r.by));
      const i = s.players.findIndex(p => p.id === s.turn), nxt = s.players[(i + 1) % s.players.length], asleep = !s.players[i].online;
      const go = `<button class="go" data-do="next">${mine && !s.last ? 'Next: draw a new card' : nxt.id === s.me.id ? 'Next: your turn' : 'Next player'}</button>`;
      const head = r.ok ? (mine ? (s.run === MAX_RUN ? 'Three in a row!' : 'You got it!') : `${who} got it`) : 'Not quite';
      const text = mine ? (r.ok ? `${pts(r.worth)}${r.bonus ? `, plus a bonus of ${r.bonus}` : ''}.${r.banked ? ` That’s ${r.banked} in the bank.` : ''}` : r.lost ? `You lose the ${pts(r.lost)} you hadn’t banked.` : 'It’s been moved to the right spot.')
        : call ? (call.won ? `<span class="won">Good call! +${call.won}</span>` : `You ${call.says === 'right' ? 'believed' : 'doubted'} it. No points this time.`) : '';
      const end = r.done || (asleep && !mine) ? go : mine ? act('bank', 'bank', `Bank ${pts(s.pot)}`, 'Safe and sound. Then draw a new card.', 'data-do="next"') + act('hot', 'push', 'Push your luck', `Another card, for a bonus of ${s.bonus}. Miss, and you lose the ${s.pot}.`, 'data-do="again"') : `<p>${who} is choosing: bank ${pts(s.pot)}, or push on?</p>`;
      return `${mine ? you(3) : theirs()}<h1>${head}</h1><div class="now">${pic(c, 100)}<b>${esc(c.title)}<br>${c.year}</b></div><p>${text}</p>${mine && !r.done ? tip('reveal') : ''}<div class="end">${end}</div>`;
    },
    over: () => `<h1>${s.winners.includes(s.me.id) ? 'You win!' : `${list(s.winners.map(w => esc(name(w))))} ${s.winners.length > 1 ? 'win' : 'wins'}!`}</h1><div class="rank">${[...s.players].sort((a, b) => b.score - a.score).map(p => `<div><span>${esc(p.name)}</span><b>${p.score}</b></div>`).join('')}</div>
      ${s.awards.filter(a => a.id === s.me.id).map(a => `<div><p>You also won</p><h1>${esc(a.name)}</h1><p>${esc(a.what)}</p></div>`).join('')}
      <div class="end"><button class="go" data-do="start">Play again</button><button class="quiet" data-do="lobby">Change categories or players</button></div>`,
  };
  const gap = i => `<button data-do="jump" data-gap="${i}" class="${i === s.gap ? 'here' : ''}">${i === s.gap ? 'It’s here now' : 'Put it here'}</button>`;

  function which() {
    if (!s.me) return 'join';
    if (s.phase === 'lobby') return help ? 'help' : tour >= 0 ? 'tour' : 'lobby';
    const mine = s.turn === s.me.id;
    if (s.me.picks.length && s.phase !== 'over' && !(mine && s.phase !== 'choose')) return 'draft';
    if (hush) return 'drum';
    if (['reveal', 'over'].includes(s.phase)) return s.phase;
    if (s.phase === 'call') return mine ? 'placed' : !s.me.call ? 'judge' : news.length ? 'got' : 'judged';
    if (!mine) return news.length ? 'got' : 'wait';
    if (s.phase === 'choose') return 'pick';
    return peek ? 'peek' : 'place';
  }
  function draw() {
    const scr = which();
    if (scr !== 'place' && scr !== 'peek') peek = false;
    if (scr !== 'place' && scr !== 'pick') clearInterval(hold);
    if (scr === 'pick') news = [];                          // it's your turn: they're marked New in your hand
    const on = scr + (scr === 'draft' ? s.me.picks[0].n + (s.me.picks[0].three ? 'three' : '') : scr === 'tour' ? tour : ''), anew = on !== seen;
    if (anew) {                                             // a tip shows the first two times you meet a screen
      const n = +(memory.get('tip.' + scr) || 0); tipping = !!TIPS[scr] && n < 2; if (tipping) memory.set('tip.' + scr, String(n + 1));
      if (['pick', 'judge', 'draft'].includes(scr)) try { navigator.vibrate?.(70); } catch {}
    }
    const html = scr === 'join' ? '' : screens[scr](), k = scr === 'join' ? scr : scr === 'place' ? scr + s.card.id + s.me.clue : scr + html;   // keep the buttons still while the card moves
    if (k !== key) {
      if (anew) changed = Date.now();
      seen = on; key = k; root.innerHTML = html || screens.join();
      if (anew) (root.closest('[data-scroll]') || window).scrollTo(0, 0);
    }
    // The room behind the buttons takes its light from the card in play.
    const lit = s.card || (s.result && s.line[s.result.at]) || (news.length && s.me?.hand.find(c => c.id === news[0])) || s.me?.hand[0];
    const [g1, g2] = lit ? [vivid(lit), lit.colors[lit.colors[0] === vivid(lit) ? 1 : 0]] : ['#a0708c', '#5b6aa0'];
    root.style.setProperty('--g1', dim(g1, .5, .4)); root.style.setProperty('--g2', dim(g2, .34, .4)); root.style.setProperty('--g3', footlight(g1));
    if (scr === 'place' || scr === 'pick') {
      root.querySelector('.where').innerHTML = scr === 'place' ? where() : spot();
      if (scr === 'place') root.querySelector('.go').textContent = `Place it here for ${s.worth}`;
      const [e, l] = root.querySelectorAll('.step'); e.disabled = s.gap === 0; l.disabled = s.gap === s.line.length;
      if (e.disabled || l.disabled) clearInterval(hold);
    }
  }
  root.addEventListener('submit', e => { e.preventDefault(); const n = root.querySelector('input').value.trim(); if (n) send({ type: 'join', name: n }); });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.step && e.detail === 0) return send({ type: 'move', by: +b.dataset.step });  // keyboard
    const d = b.dataset.do;
    if (d === 'fave') {
      const c = b.dataset.cat, f = s.me.faves;
      send({ type: 'faves', faves: f.includes(c) ? f.filter(x => x !== c) : [...f, c].slice(-MAX_FAVES) });
    } else if (d === 'peek') { peek = !peek; draw(); }
    else if (d === 'help') { help = true; tour = -1; memory.set('toured', '1'); draw(); }
    else if (d === 'close-help') { help = false; draw(); }
    else if (d === 'start-tour') { tour = 0; draw(); }
    else if (d === 'tour') { if (++tour > 3) { tour = -1; memory.set('toured', '1'); } draw(); }
    else if (d === 'skip-tour') { tour = -1; memory.set('toured', '1'); draw(); }
    else if (d === 'got') { news = []; draw(); }
    else if (d === 'all') { all = +b.dataset.n; draw(); }
    // A tap meant for the last screen shouldn't decide something on this one.
    else if (['draft', 'call', 'keep'].includes(d) && Date.now() - changed < 350) return;
    else if (d === 'keep') send({ type: 'keep', n: +b.dataset.n, card: b.dataset.card });
    else if (d === 'draft') send({ type: 'draft', n: +b.dataset.n, cat: b.dataset.cat });
    else if (d === 'music') send({ type: 'music', level: b.dataset.level });
    else if (d === 'length') send({ type: 'length', length: b.dataset.length });
    else if (d === 'call') send({ type: 'call', says: b.dataset.says });
    else if (d === 'pick') send({ type: 'pick', card: b.dataset.card });
    else if (d === 'jump') { peek = false; send({ type: 'jump', gap: +b.dataset.gap }); }
    else if (d) send({ type: d });
  });
  // One tap is one step; press and hold keeps going, slowly.
  root.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-step]'); if (!b || b.disabled) return;
    const go = () => send({ type: 'move', by: +b.dataset.step });
    go(); clearInterval(hold); const t0 = Date.now(); hold = setInterval(() => { if (Date.now() - t0 > 500) go(); }, 380);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave', 'blur']) window.addEventListener(ev, () => clearInterval(hold));
  root.addEventListener('contextmenu', e => { if (e.target.closest('[data-step]')) e.preventDefault(); });
  return { render(state) {
    // The TV spins the year before it tells: don't let the phone spoil it.
    const n = state.result?.n, spoil = s && n && n !== shown && !calm.matches;
    const first = !s?.me && state.me, chosen = new Set((s?.me?.picks || []).flatMap(o => (o.three || []).map(c => c.id))); s = state;          // chosen: cards they've just picked out themselves, so no need to announce them if (n) shown = n;
    if (first && s.phase === 'lobby' && !memory.get('toured')) tour = 0;
    if (s.me) { if (!first) news.push(...s.me.fresh.filter(id => !fresh.includes(id) && !chosen.has(id))); fresh = s.me.fresh; news = news.filter(id => fresh.includes(id)); }
    if (spoil) { clearTimeout(hush); hush = setTimeout(() => { hush = null; draw(); }, ROLL + 700); }
    draw();
  } };
}
