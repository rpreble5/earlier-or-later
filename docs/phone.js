import { box, ROLL } from './shape.js';
import { LOOKS } from './looks.js';
import { MAX_FAVES, MAX_RUN, NAME_MAX, RULES } from './game.js';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const arrow = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? 'M19 12H5m6-7-7 7 7 7' : 'M5 12h14m-6-7 7 7-7 7'}"/></svg>`;

export function mountPhone(root, send, { base = '' } = {}) {
  root.classList.add('phone');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let s, key = '', seen = '', peek = false, help = false, all = 0, changed = 0, hold, shown = null, hush = null;
  const pic = (c, size) => { const b = box(c, size); return `<img alt="" src="${base}cards/${esc(c.id)}.jpg" style="width:${b.w | 0}px;height:${b.h | 0}px">`; };
  const name = id => s.players.find(p => p.id === id)?.name ?? '';
  const look = c => LOOKS[c] || ['#5a5a66', '#26262c', []], tint = c => `--a:${look(c)[0]};--b:${look(c)[1]}`;
  // A glossy category button, showing off cards from that category.
  const tile = (c, attrs, i = 0, wide = '', on = false) => `<button class="tile ${wide}" ${attrs} data-cat="${c}" style="${tint(c)};--w:${(i * .07 + .1).toFixed(2)}s">${look(c)[2].slice(0, wide ? 3 : 2).map(id => `<img alt="" src="${base}thumbs/${id}.webp">`).join('')}<span>${esc(s.cats[c])}</span>${on ? '<i aria-hidden="true">✓</i>' : ''}</button>`;
  const act = (kind, icon, words, small, attrs) => `<button class="act ${kind}${small ? '' : ' solo'}" ${attrs}><em aria-hidden="true">${icon}</em><b>${words}</b>${small ? `<small>${small}</small>` : ''}</button>`;
  const pts = n => n === 1 ? '1 point' : `${n} points`;
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const hand = act => `<div class="hand">${s.me.hand.map(c => `<${act ? `button data-do="${act}" data-card="${esc(c.id)}"` : 'div'} class="item" style="${tint(c.cat)}"><span>${pic(c, 82)}</span><span><b>${esc(c.title)}</b><small>${esc(s.cats[c.cat])}${s.me.fresh.includes(c.id) ? ' <mark>New</mark>' : ''}</small></span></${act ? 'button' : 'div'}>`).join('')}</div>`;
  const bar = () => `<div class="bar"><span>You have <b>${s.me.score}</b></span><span>${s.last ? 'Last round' : `First to ${s.target}`}</span></div>`;
  const now = c => `<div class="now">${pic(c, 84)}<b>${esc(c.title)}</b></div>`;
  const where = () => { const a = s.line[s.gap - 1], b = s.line[s.gap]; return a && b ? (a.year === b.year ? `Between two from <strong>${a.year}</strong>` : `Between <strong>${a.year}</strong> and <strong>${b.year}</strong>`) : a ? `After <strong>${a.year}</strong>, the latest one` : `Before <strong>${b.year}</strong>, the earliest one`; };
  const waiting = () => s.players.filter(p => p.online && p.id !== s.turn && !p.called).map(p => esc(p.name));

  const screens = {
    join: () => `<h1><em>👋</em> What should we call you?</h1><form class="hand"><input id="player-name" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="words" enterkeyhint="go" aria-label="Your name"><button class="go">Join the game</button></form>`,
    lobby: () => `<h1>What do you know best, ${esc(s.me.name)}?</h1><p>Pick up to three. You’ll start with cards from these.</p>
      ${s.buckets.map(b => `<h2>${esc(b.name)}</h2><div class="opts">${b.cats.map((c, i) => tile(c, `data-do="fave" aria-pressed="${s.me.faves.includes(c)}"`, i, '', s.me.faves.includes(c))).join('')}</div>`).join('')}
      <h2>How long a game?</h2><div class="three">${Object.entries(RULES.lengths).map(([k, n]) => `<button data-do="length" data-length="${k}" aria-pressed="${s.length === k}"><em aria-hidden="true">${{ short: '☕', medium: '🍿', long: '🌙' }[k]}</em>${k[0].toUpperCase() + k.slice(1)}<br>to ${n}</button>`).join('')}</div>
      <button class="quiet" data-do="help">How to play</button>
      <div class="dock"><p>${s.me.faves.length ? `Here so far: ${s.players.filter(p => p.online).map(p => esc(p.name)).join(', ')}` : 'Pick at least one to get going'}</p><button class="go" data-do="start" ${s.me.faves.length ? '' : 'disabled'}>Everyone’s in, start</button></div>`,
    help: () => `<h1>How to play</h1><dl>
      <div><dt>🃏 Place a card</dt><dd>Pick one from your hand and slide it to where it belongs on the timeline. A wide gap is worth ${RULES.worth[0]}, a narrow one ${RULES.worth[1]}, a tight squeeze ${RULES.worth[2]}.</dd></div>
      <div><dt>🎲 Bank it, or push on</dt><dd>Got it right? Bank your points, or risk them on another card for a bonus. Get one wrong and you lose what you haven’t banked.</dd></div>
      <div><dt>🤨 Believe or doubt</dt><dd>When someone else places a card, secretly say if they’re right. Believing correctly earns ${RULES.believe}. Catching a mistake earns ${RULES.doubt}.</dd></div>
      <div><dt>🎁 Choose your next card</dt><dd>After your turn, pick a category for each card you used. Get one wrong, and last place picks for you.</dd></div>
      <div><dt>🔥 Nobody’s out of it</dt><dd>Far ahead? You get less choice. Far behind? You get extra points and a clue every turn.</dd></div></dl>
      <div class="end"><button class="go" data-do="help">Got it</button></div>`,
    pick: () => `${bar()}<h1>${s.run ? 'Pick another card' : 'Your turn. Pick a card'}</h1><p>${s.pot ? `${pts(s.pot)} at risk. ${s.bonus ? `This one has a bonus of ${s.bonus}.` : ''}` : s.help ? `You’re on a comeback: ${RULES.comeback} extra points a card, and one clue.` : 'You’ll place it on the timeline on the TV.'}</p>${hand('pick')}`,
    draft: () => {
      const o = s.me.picks[0], mine = o.to === s.me.id, own = s.me.picks.filter(x => x.to === s.me.id).length, got = s.me.hand.find(c => c.id === s.me.fresh.at(-1)), left = got && mine ? `You got <strong>${esc(got.title)}</strong>. ${own === 1 ? 'One more' : `${own} more`} to choose.` : own > 1 ? `You have ${own} to choose.` : '', big = (c, i) => tile(c, `data-do="draft" data-n="${o.n}"`, i, 'wide');
      if (o.any || (mine && all === o.n)) return `${bar()}<h1>${o.any ? '<em>⭐</em> Choose any category' : `Any category, ${pts(o.price)}`}</h1><p>${o.any ? left || 'Last place gets first pick, free.' : ''}</p>
        ${s.buckets.map(b => `<h2>${esc(b.name)}</h2><div class="opts">${b.cats.map((c, i) => tile(c, `data-do="draft" data-n="${o.n}"`, i)).join('')}</div>`).join('')}${o.any ? '' : '<button class="quiet" data-do="all" data-n="0">Never mind</button>'}`;
      if (!mine) return `${bar()}<h1><em>🎁</em> Pick a card for ${esc(name(o.to))}</h1><p>${esc(name(o.to))} missed, and you’re in last place. Be nice. Or don’t.</p>${o.offer.map(big).join('')}`;
      const pay = `<div class="end"><button class="quiet" data-do="all" data-n="${o.n}" ${s.me.score < o.price ? 'disabled' : ''}>Pay ${pts(o.price)} for any category</button></div>`;
      return o.ahead ? `${bar()}<h1><em>👑</em> You’re way out in front</h1><p>${left || 'So this one’s dealt for you.'}</p>${big(o.offer[0], 0)}${pay}`
        : `${bar()}<h1>Choose your next card</h1><p>${left || 'Which category do you want?'}</p>${o.offer.map(big).join('')}${pay}`;
    },
    place: () => `${now(s.card)}<p class="where" aria-live="polite"></p>${s.me.clue ? `<p class="won">🔎 It’s from the ${esc(s.me.clue)}</p>` : s.help && !s.clued ? act('clue', '🔎', 'Get a clue', 'One a turn, just for you', 'data-do="clue"') : ''}
      <div class="pair steps"><button class="step" data-step="-1">${arrow(-1)}Earlier</button><button class="step" data-step="1">${arrow(1)}Later</button></div>
      <button class="go" data-do="place"></button>
      <div class="end pair"><button class="quiet" data-do="peek">Whole timeline</button><button class="quiet" data-do="back">Different card</button></div>`,
    peek: () => `<h1>Tap where it goes</h1><p>${esc(s.card.title)}</p><div class="list">${s.line.map((c, i) => gap(i) + `<div><b>${c.year}</b><span>${esc(c.title)}</span></div>`).join('')}${gap(s.line.length)}</div><button class="quiet" data-do="peek">Back to the buttons</button>`,
    judge: () => `${bar()}<h1>Is ${esc(name(s.turn))} right?</h1>${now(s.card)}<p class="where">${where()}</p>${act('yes', '👍', 'I believe it', `${pts(RULES.believe)} if it’s right`, 'data-do="call" data-says="right"')}${act('no', '🤨', 'I doubt it', `${pts(RULES.doubt)} if it’s wrong`, 'data-do="call" data-says="wrong"')}`,
    judged: () => `${bar()}<h1>${s.me.call === 'right' ? 'You believe it' : 'You doubt it'}</h1><p>Waiting for ${list(waiting())}.</p>${s.players.find(p => p.id === s.turn).online ? '' : '<div class="end"><button class="quiet" data-do="reveal">Don’t wait, show us</button></div>'}`,
    placed: () => `${bar()}<h1>It’s in!</h1>${now(s.card)}<p>${waiting().length ? `Waiting for ${list(waiting())} to decide if you’re right.` : ''}</p><div class="end"><button class="quiet" data-do="reveal">Don’t wait, show us</button></div>`,
    drum: () => '<h1>Look at the TV…</h1>',
    wait: () => `${bar()}<h1>${esc(name(s.turn))}’s turn</h1>${s.players.find(p => p.id === s.turn)?.online === false ? `<p>${esc(name(s.turn))}’s phone looks asleep.</p><button class="go" data-do="skip">Skip this turn</button>` : `<p>${s.phase === 'call' ? 'The others are deciding.' : 'Watch the TV. Here’s your hand for later.'}</p>`}${hand()}`,
    reveal: () => {
      const r = s.result, c = s.line[r.at], mine = r.by === s.me.id, call = r.calls.find(x => x.id === s.me.id), who = esc(name(r.by));
      const i = s.players.findIndex(p => p.id === s.turn), nxt = s.players[(i + 1) % s.players.length], asleep = !s.players[i].online;
      const go = `<button class="go" data-do="next">${nxt.id === s.me.id ? 'Next: your turn' : 'Next player'}</button>`;
      const head = r.ok ? (mine ? (s.run === MAX_RUN ? '<em>🎉</em> Three in a row!' : '<em>🎉</em> You got it!') : `${who} got it`) : 'Not quite';
      const text = mine ? (r.ok ? `${pts(r.worth)}${r.bonus ? `, plus a bonus of ${r.bonus}` : ''}${r.comeback ? `, plus ${r.comeback} for the comeback` : ''}.${r.banked ? ` That’s ${r.banked} in the bank.` : ''}` : r.lost ? `You lose the ${pts(r.lost)} you hadn’t banked.` : 'It’s been moved to the right spot.')
        : call ? (call.won ? `<span class="won">Good call! +${call.won}</span>` : `You ${call.says === 'right' ? 'believed' : 'doubted'} it. No points this time.`) : '';
      const end = r.done || (asleep && !mine) ? go : mine ? act('bank', '💰', `Bank ${pts(s.pot)}`, 'Safe and sound. Your turn ends.', 'data-do="next"') + act('hot', '🎲', 'Push your luck', `Another card, for a bonus of ${s.bonus}. Miss, and you lose the ${s.pot}.`, 'data-do="again"') : `<p>${who} is choosing: bank ${pts(s.pot)}, or push on?</p>`;
      return `${bar()}<h1>${head}</h1><div class="now">${pic(c, 100)}<b>${esc(c.title)}<br>${c.year}</b></div><p>${text}</p><div class="end">${end}</div>`;
    },
    over: () => `<h1>${s.winners.includes(s.me.id) ? '<em>🏆</em> You win!' : `${list(s.winners.map(w => esc(name(w))))} ${s.winners.length > 1 ? 'win' : 'wins'}!`}</h1><div class="rank">${[...s.players].sort((a, b) => b.score - a.score).map(p => `<div><span>${esc(p.name)}</span><b>${p.score}</b></div>`).join('')}</div>
      ${s.awards.filter(a => a.id === s.me.id).map(a => `<div><p>You also won</p><h1><em>🏅</em> ${esc(a.name)}</h1><p>${esc(a.what)}</p></div>`).join('')}
      <div class="end"><button class="go" data-do="start">Play again</button><button class="quiet" data-do="lobby">Change categories or players</button></div>`,
  };
  const gap = i => `<button data-do="jump" data-gap="${i}" class="${i === s.gap ? 'here' : ''}">${i === s.gap ? 'It’s here now' : 'Put it here'}</button>`;

  function which() {
    if (!s.me) return 'join';
    if (s.phase === 'lobby') return help ? 'help' : 'lobby';
    const mine = s.turn === s.me.id;
    if (s.me.picks.length && s.phase !== 'over' && !(mine && s.phase !== 'choose')) return 'draft';
    if (hush) return 'drum';
    if (['reveal', 'over'].includes(s.phase)) return s.phase;
    if (s.phase === 'call') return mine ? 'placed' : s.me.call ? 'judged' : 'judge';
    if (!mine) return 'wait';
    if (s.phase === 'choose') return 'pick';
    return peek ? 'peek' : 'place';
  }
  function draw() {
    const scr = which();
    if (scr !== 'place' && scr !== 'peek') peek = false;
    if (scr !== 'place') clearInterval(hold);
    const html = scr === 'join' ? '' : screens[scr](), k = scr === 'join' ? scr : scr === 'place' ? scr + s.card.id + s.me.clue : scr + html;   // keep the buttons still while the card moves
    if (k !== key) {
      const on = scr + (scr === 'draft' ? s.me.picks[0].n : ''), fresh = on !== seen; seen = on;
      if (fresh) changed = Date.now();
      key = k; root.innerHTML = html || screens.join();
      if (fresh) (root.closest('[data-scroll]') || window).scrollTo(0, 0);
    }
    if (scr === 'place') {
      root.querySelector('.where').innerHTML = where();
      root.querySelector('.go').textContent = `Place it here for ${s.worth}`;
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
    else if (d === 'help') { help = !help; draw(); }
    else if (d === 'all') { all = +b.dataset.n; draw(); }
    // A tap meant for the last screen shouldn't decide something on this one.
    else if ((d === 'draft' || d === 'call') && Date.now() - changed < 350) return;
    else if (d === 'draft') send({ type: 'draft', n: +b.dataset.n, cat: b.dataset.cat });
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
    s = state; if (n) shown = n;
    if (spoil) { clearTimeout(hush); hush = setTimeout(() => { hush = null; draw(); }, ROLL + 700); }
    draw();
  } };
}
