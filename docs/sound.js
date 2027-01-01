// Small, soft sounds made on the spot, and background music from a few tracks that take turns.
// Browsers stay silent until someone clicks or presses a key on the page.
export const TRACKS = ['cocktail-1', 'cocktail-2', 'backbay-lounge', 'airport-lounge', 'bossa-antigua'].map(t => `music/${t}.mp3`);
const LEVELS = { off: 0, soft: .25, louder: .6 };
export function sound(base = '') {
  let ctx, on = false, level = 'off', share = 1, band;
  // The music: two decks take turns, working through the tracks in a shuffled order. Each track ends on its own fade,
  // so the next one starts just before it's over. Nothing downloads until shortly before it's needed.
  function gather() {
    const out = ctx.createGain(), dip = ctx.createGain(); out.gain.value = 0; out.connect(dip).connect(ctx.destination);
    let now = 0, pile = [], last, rest, bad = 0, ready = false;   // ready: the next track is loaded on the other deck
    const draw = () => {
      if (!pile.length) { pile = [...TRACKS]; for (let i = pile.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pile[i], pile[j]] = [pile[j], pile[i]]; } if (pile[0] === last) pile.push(pile.shift()); }
      return last = pile.shift();
    };
    const cue = a => { a.src = base + draw(); a.load(); };
    const play = () => decks[now].play().catch(() => {});
    const turn = k => { if (k !== now) return; if (!ready) cue(decks[k ^ 1]); ready = false; now ^= 1; play(); };
    const decks = [0, 1].map(k => {
      const a = new Audio(); a.preload = 'auto'; ctx.createMediaElementSource(a).connect(out);
      a.ontimeupdate = () => { const left = a.duration - a.currentTime; if (k === now && left < 40 && !ready) { ready = true; cue(decks[k ^ 1]); } if (left < 1.2) turn(k); };
      a.onended = () => turn(k); a.onerror = () => { if (++bad <= TRACKS.length) k === now ? turn(k) : cue(a); };
      return a;
    });
    decks[1].load(); cue(decks[0]);              // both are touched during the click that turns the sound on, or some browsers won't let them play later
    return {
      set(v) { clearTimeout(rest); out.gain.setTargetAtTime(v, ctx.currentTime, v ? .7 : .2); if (!v) rest = setTimeout(() => decks.forEach(a => a.pause()), 1200); else if (decks[now].paused) play(); },
      hush(s) { const t = ctx.currentTime; dip.gain.cancelScheduledValues(t); dip.gain.setTargetAtTime(.35, t, .08); dip.gain.setTargetAtTime(1, t + s, .6); },
    };
  }
  function tune() { band?.set(on ? LEVELS[level] * share : 0); }
  const note = (f, at = 0, len = .35, vol = .12, type = 'triangle') => {
    if (!on || ctx.state !== 'running') return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type; o.frequency.value = f; o.connect(g).connect(ctx.destination);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.start(t); o.stop(t + len);
  };
  return {
    enable(yes = true) { on = yes; if (on) { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); band ||= gather(); } tune(); },
    get on() { return on; },
    // How loud, and how much of that for this part of the game.
    music(l, s = 1) { if (l === level && s === share) return; level = l in LEVELS ? l : 'off'; share = s; tune(); },
    step: () => note(520, 0, .07, .05, 'sine'),
    tick: () => { band?.hush(.5); note(880, 0, .04, .03, 'square'); },
    yes: () => { band?.hush(1); note(523); note(659, .1); note(784, .2, .6); },
    no: () => { band?.hush(1.1); note(233, 0, .4); note(185, .18, .7); },
    win: () => { band?.hush(1.5); [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * .13, .6)); },
  };
}
