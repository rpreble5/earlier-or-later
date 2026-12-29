// Small, soft sounds made on the spot, so there are no files to load.
// Browsers stay silent until someone clicks or presses a key on the page.
export function sound() {
  let ctx, on = false;
  const note = (f, at = 0, len = .35, vol = .12, type = 'triangle') => {
    if (!on || ctx.state !== 'running') return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type; o.frequency.value = f; o.connect(g).connect(ctx.destination);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.start(t); o.stop(t + len);
  };
  return {
    enable(yes = true) { on = yes; if (on) { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } },
    get on() { return on; },
    step: () => note(520, 0, .07, .05, 'sine'),
    tick: () => note(880, 0, .04, .03, 'square'),
    yes: () => { note(523); note(659, .1); note(784, .2, .6); },
    no: () => { note(233, 0, .4); note(185, .18, .7); },
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * .13, .6)),
  };
}
