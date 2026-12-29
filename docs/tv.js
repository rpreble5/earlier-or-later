import { box, ROLL } from './shape.js';
import { sound } from './sound.js';
const BIG = 375;                                  // the card being placed
const SIZE = [BIG, 335, 205, 135, 92];            // then its neighbours, shrinking outwards
const COL = [330, 330, 170, 112, 84];             // room each one needs for its words
const SPACE = [44, 36, 26, 20, 16];
const SHELF = 712, MID_Y = 1080;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// Calm a colour down so it tints the room and never competes with the cards.
function hush(hex, alpha) {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const k = Math.min(1, 165 / Math.max(...v, 1));
  return `rgb(${v.map(c => Math.round(c * k)).join(' ')} / ${alpha})`;
}
// Of a card's three main colours, tint the room with the most colourful one.
const vivid = card => card?.colors && [...card.colors].sort((a, b) => spread(b) - spread(a))[0];
const spread = hex => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return Math.max(...v) - Math.min(...v); };

export function mountTV(root, { base = '' } = {}) {
  root.classList.add('tv');
  root.innerHTML = `<div class="glow"></div><div class="glow"></div><div class="stage"><div class="shelf"></div><div class="slot"></div><div class="cards"></div>
    <div class="more l"></div><div class="more r"></div><div class="say" role="status"></div><div class="who"></div>
    <div class="join"><div class="qr"></div><div><h1>Earlier or later?</h1><p class="url"></p><p class="in"></p></div></div>
    <div class="final"><ol></ol><ul></ul></div></div><div class="bits" aria-hidden="true"></div>`;
  const $ = s => root.querySelector(s), stage = $('.stage'), layer = $('.cards'), glows = root.querySelectorAll('.glow');
  const els = new Map();
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), noise = sound();
  let state, mode = 'shelf', W = 1920, glowKey = '', lit = 0, shown = null, hush2 = null, rolling = null;

  function element(card) {
    let e = els.get(card.id);
    if (!e) {
      const pic = document.createElement('div'), tag = document.createElement('div'), img = new Image();
      img.alt = ''; img.src = `${base}cards/${card.id}.jpg`; pic.append(img); tag.innerHTML = '<b></b><span></span><i></i>';
      pic.style.opacity = tag.style.opacity = 0;
      layer.append(pic, tag); e = { pic, tag, isNew: true }; els.set(card.id, e);
    }
    return e;
  }
  function put(card, x, depth, { mine, verdict, year, worth }) {
    const e = element(card), size = SIZE[Math.min(depth, 4)], b = box(card, BIG, mode), k = size / BIG;
    const seen = depth <= 4 && x > -60 && x < W + 60, lift = mine ? 26 : 0;
    const col = Math.max(COL[Math.min(depth, 4)], depth < 2 ? b.w * k : 0);
    e.pic.className = 'pic' + (mine ? ' mine' : '') + (verdict ? ' ' + verdict : '');
    e.tag.className = `tag d${depth}` + (mine ? ' mine' : '');
    const move = lift => {
      e.pic.style.transform = `translate(${x - b.w / 2}px,${SHELF - b.h - lift}px) scale(${k})`;
      e.tag.style.transform = `translate(${x - col / 2}px,0)`;
    };
    e.pic.style.width = b.w + 'px'; e.pic.style.height = b.h + 'px'; e.tag.style.width = col + 'px';
    e.pic.style.zIndex = 10 - depth;
    e.tag.children[0].textContent = year ?? ''; e.tag.children[0].hidden = year == null;
    e.tag.children[1].textContent = card.title;
    e.tag.children[2].textContent = worth ? `Worth ${worth}` : ''; e.tag.children[2].hidden = !worth;
    if (e.isNew) { e.isNew = false; move(mine ? -160 : lift); void e.pic.offsetWidth; }
    move(lift);
    e.pic.style.opacity = seen ? [1, 1, .85, .6, .35][depth] : 0; e.tag.style.opacity = seen ? 1 : 0;
  }

  function draw() {
    if (!state) return;
    const s = state, over = s.phase === 'over', lobby = s.phase === 'lobby', low = lobby || over;   // low: the shelf drops to make room for words
    const seq = (lobby ? s.samples || [] : s.line).map(card => ({ card, year: lobby ? null : card.year }));
    let focus = low ? Math.floor(seq.length / 2) : s.gap;
    if (s.card) seq.splice(s.gap, 0, { card: s.card, mine: true, year: rolling, worth: s.phase === 'place' && s.worth });
    if (s.phase === 'choose') seq.splice(s.gap, 0, { slot: true });
    if (s.result && !over) { focus = s.result.at; seq[focus].verdict = s.result.ok ? 'yes' : 'no'; }

    // Lay out from the middle: each card takes the width its own shape needs.
    const room = (it, d) => { const i = Math.min(d, 4); return Math.max(COL[i], it.slot ? 300 : box(it.card, SIZE[i], mode).w); };
    const mid = W / 2; seq[focus] && (seq[focus].x = mid);
    for (const dir of [-1, 1]) {
      let edge = seq[focus] ? room(seq[focus], 0) / 2 : 0;
      for (let d = 1, i = focus + dir; seq[i]; i += dir, d++) {
        const w = room(seq[i], d); edge += SPACE[Math.min(d - 1, 4)];
        seq[i].x = mid + dir * (edge + w / 2); edge += w;
      }
    }
    const keep = new Set();
    seq.forEach((it, i) => { if (!it.slot) { keep.add(it.card.id); put(it.card, it.x, Math.abs(i - focus), it); } });
    for (const [id, e] of els) if (!keep.has(id)) { els.delete(id); e.pic.style.opacity = e.tag.style.opacity = 0; setTimeout(() => { e.pic.remove(); e.tag.remove(); }, 450); }

    const slot = $('.slot'); slot.style.cssText = `width:290px;height:400px;left:${mid - 145}px;top:${SHELF - 414}px;opacity:${s.phase === 'choose' ? 1 : 0}`;
    const off = side => low ? 0 : seq.filter(it => it.x != null && (side < 0 ? it.x < 40 : it.x > W - 40) || Math.abs(seq.indexOf(it) - focus) > 4 && Math.sign(seq.indexOf(it) - focus) === side).length;
    const [l, r] = [off(-1), off(1)], ml = $('.more.l'), mr = $('.more.r');
    ml.textContent = `${l} more`; mr.textContent = `${r} more`; ml.style.opacity = l ? .7 : 0; mr.style.opacity = r ? .7 : 0;
    ml.style.transform = 'translateX(36px)'; mr.style.cssText += `;left:auto;right:36px;text-align:right`;

    // The room takes its colour from the cards in the middle of the screen.
    const near = [seq[focus - 1], seq[focus], seq[focus + 1]].map(it => it?.card);
    const key = near.map(c => c?.id).join();
    if (key !== glowKey) {
      glowKey = key; lit ^= 1;
      const [a, b, c] = near.map(c => vivid(c) || vivid(near.find(Boolean)) || '#33343c');
      glows[lit].style.background = `radial-gradient(48% 70% at 18% 42%,${hush(a, .38)},transparent),radial-gradient(44% 62% at 52% 30%,${hush(b, .32)},transparent),radial-gradient(48% 70% at 84% 46%,${hush(c, .38)},transparent)`;
      glows[lit].classList.add('on'); glows[lit ^ 1].classList.remove('on');
    }

    // Words
    const name = id => s.players.find(p => p.id === id)?.name ?? '', list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
    const now = name(s.turn), card = s.result && s.line[s.result.at], pts = n => n === 1 ? '1 point' : `${n} points`;
    const slow = s.players.filter(p => p.online && p.id !== s.turn && !p.called).map(p => p.name), risk = s.pot ? `${pts(s.pot)} at risk` : '', n = s.note;
    const gone = s.retired.length === 1 ? `${s.retired[0]} leaves the timeline` : s.retired.length ? `${s.retired.length} cards leave the timeline` : '';
    const told = !n ? '' : n.cat ? `${name(n.by)} gave ${name(n.to)} a card from ${s.cats[n.cat]}` : `${name(n.by)} banked ${pts(n.banked)}`, news = [told, gone].filter(Boolean).join(' · ');
    const words = {
      choose: () => s.run ? [`${now} is pushing on!`, risk] : [s.help ? `${now} is on a comeback!` : `${now}, pick a card`, news || (s.help ? 'Extra points on every card' : s.last ? 'Last round' : 'Look at your phone')],
      place: () => [`Where does it go, ${now}?`, [s.cats[s.card.cat], risk, s.clued && `${now} took a clue`].filter(Boolean).join(' · ')],
      call: () => rolling ? ['And the year is…', ''] : [`Is ${now} right?`, slow.length ? `Vote on your phone. Waiting for ${list(slow)}` : ''],
      reveal: () => s.result.ok ? [s.run === 3 ? `Three in a row, ${now}!` : `${now} got it!`, s.result.banked ? `${pts(s.result.banked)} in the bank` : `${pts(s.pot)} so far. Bank it, or push on?`]
        : [`Not quite. It was ${card.year}`, s.result.lost ? `${now} loses ${pts(s.result.lost)}` : `It belongs ${s.result.off < 0 ? 'earlier' : 'later'}`],
      over: () => ['', ''], lobby: () => ['', ''],
    }[s.phase]();
    $('.say').innerHTML = `${esc(words[0])}<small>${esc(words[1])}</small>`;
    const won = id => s.result?.calls.find(c => c.id === id)?.won, gold = s.result?.banked && s.result.by;
    $('.who').innerHTML = s.players.map(p => `<div class="${p.id === s.turn ? 'on' : ''}${p.online ? '' : ' away'}">${esc(p.name)} <b>${p.score}</b>${won(p.id) ? `<em>+${won(p.id)}</em>` : gold === p.id ? `<em>+${s.result.banked}</em>` : s.phase === 'call' && p.called ? '<em class="in">✓</em>' : ''}</div>`).join('') + `<div class="to">${s.last ? 'Last round' : `First to ${s.target}`}</div>`;
    $('.who').classList.toggle('many', s.players.length > 5); stage.classList.toggle('lobby', lobby); stage.classList.toggle('over', over);
    if (lobby) {
      if (s.qr && !$('.qr').firstChild) $('.qr').innerHTML = s.qr;
      $('.url').innerHTML = s.joinUrl ? `Point your phone’s camera at the square, or ${s.code ? 'go to' : 'type'} <strong>${esc(s.joinUrl.replace(/^https?:\/\//, ''))}</strong>${s.code ? ` and enter <strong class="code">${esc(s.code)}</strong>` : ''}` : '';
      const here = s.players.filter(p => p.online).map(p => p.name); $('.in').textContent = here.length ? `Here so far: ${here.join(', ')}` : s.code ? '' : 'Everyone needs to be on the same Wi-Fi.';
    }
    if (over) {
      const top = [...s.players].sort((a, b) => b.score - a.score);
      $('.final ol').innerHTML = `<h1>${esc(list(s.winners.map(name)))} ${s.winners.length > 1 ? 'win' : 'wins'}!</h1>` + top.map(p => `<li class="${s.winners.includes(p.id) ? 'win' : ''}">${esc(p.name)}<b>${p.score}</b></li>`).join('');
      $('.final ul').innerHTML = (s.awards || []).map(a => `<li><small>${esc(a.name)}</small><b>${esc(name(a.id))}</b>${esc(a.what)}</li>`).join('');
    }
  }

  // A short burst in the card's own colors.
  function burst(colors, n) {
    if (calm.matches) return;
    const el = $('.bits'); el.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--x:${(Math.random() * 2 - 1).toFixed(2)};--y:${Math.random().toFixed(2)};--r:${Math.random() * 720 | 0}deg;--d:${(Math.random() * .25).toFixed(2)}s;background:${colors[i % colors.length]}"></i>`).join('');
    clearTimeout(hush2); hush2 = setTimeout(() => { el.innerHTML = ''; }, 2400);
  }
  // New results get a drum roll: the year spins on the card before anyone finds out.
  function render(s) {
    const fresh = s.result && s.result.n !== shown && state, before = state;
    if (rolling != null) { queued = s; return; }
    if (fresh) {
      shown = s.result.n;
      const card = s.line[s.result.at], { year, ...hidden } = card;
      const settle = () => {
        rolling = null; state = queued || s; queued = null; draw();
        noise[s.result.ok ? (s.run === 3 ? 'win' : 'yes') : 'no'](); if (s.result.ok) burst(card.colors, s.run === 3 ? 60 : 26);
        if (state.phase === 'over') finale(state);
      };
      if (calm.matches) return settle();
      state = { ...before, phase: 'call', card: hidden, gap: s.result.at - s.result.off, result: null, worth: 0, line: s.line.filter(c => c.id !== card.id) };
      const t0 = Date.now(), tick = () => {
        const t = Date.now() - t0; if (t > ROLL) return settle();
        rolling = t > ROLL * .55 ? `${String(year).slice(0, 2)}${Math.random() * 90 + 10 | 0}` : 1800 + Math.random() * 220 | 0;   // the century lands first
        draw(); noise.tick(); setTimeout(tick, 60 + t / 12);
      };
      return tick();
    }
    if (s.result) shown = s.result.n;
    if (before?.phase === 'place' && s.phase === 'place' && s.gap !== before.gap) noise.step();
    state = s; draw();
    if (s.phase === 'over' && before && before.phase !== 'over') finale(s);
  }
  let queued = null;
  function finale(s) { noise.win(); burst(s.line.slice(-12).flatMap(c => c.colors), 90); }

  function fit() {
    const w = root.clientWidth, h = root.clientHeight; if (!w || !h) return;
    W = Math.max(1000, w / h * MID_Y); stage.classList.toggle('narrow', W < 1400); const k = Math.min(w / W, h / MID_Y);
    stage.style.width = W + 'px'; stage.style.transform = `translateY(${(h - MID_Y * k) / 2}px) scale(${k})`; draw();
  }
  const watch = new ResizeObserver(fit); watch.observe(root);
  return { render, noise, setMode(m) { mode = m; draw(); }, get mode() { return mode; } };
}
