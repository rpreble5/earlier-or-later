// Small, soft sounds made on the spot, and background music from two tracks that take turns.
// Browsers stay silent until someone clicks or presses a key on the page.
export const TRACKS = ['music/cocktail-1.mp3', 'music/cocktail-2.mp3'];
const LEVELS = { off: 0, soft: .25, louder: .6 };
export function sound(base = '') {
  let ctx, on = false, level = 'off', share = 1, band;
  // The music: each track ends on its own fade, so the next one starts just before it's over.
  function gather() {
    const out = ctx.createGain(), dip = ctx.createGain(); out.gain.value = 0; out.connect(dip).connect(ctx.destination);
    const tapes = TRACKS.map(src => { const a = new Audio(base + src); a.preload = 'auto'; ctx.createMediaElementSource(a).connect(out); return a; });
    let now = Math.random() < .5 ? 0 : 1, rest;
    const play = () => tapes[now].play().catch(() => {}), turn = k => { if (k === now) { now = (now + 1) % tapes.length; tapes[now].currentTime = 0; play(); } };
    tapes.forEach((a, k) => { a.ontimeupdate = () => { if (a.duration - a.currentTime < 1.2) turn(k); }; a.onended = () => turn(k); });
    return {
      set(v) { clearTimeout(rest); out.gain.setTargetAtTime(v, ctx.currentTime, v ? .7 : .2); if (!v) rest = setTimeout(() => tapes.forEach(a => a.pause()), 1200); else if (tapes[now].paused) play(); },
      hush(s) { const t = ctx.currentTime; dip.gain.cancelScheduledValues(t); dip.gain.setTargetAtTime(.35, t, .08); dip.gain.setTargetAtTime(1, t + s, .6); },
    };
  }
  function tune() { const v = on ? LEVELS[level] * share : 0; if (ctx && (v || band)) (band ||= gather()).set(v); }
  const note = (f, at = 0, len = .35, vol = .12, type = 'triangle') => {
    if (!on || ctx.state !== 'running') return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type; o.frequency.value = f; o.connect(g).connect(ctx.destination);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.start(t); o.stop(t + len);
  };
  return {
    enable(yes = true) { on = yes; if (on) { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } tune(); },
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
