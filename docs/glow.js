// Takes the colors of the cards and turns them into light.
// Calm a color down so it tints the room and never competes with the cards.
export function hush(hex, alpha, soft = 0) {          // soft: how far to fade toward grey, 0 to 1
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const k = Math.min(1, 165 / Math.max(...v, 1));
  const grey = v.reduce((a, b) => a + b) / 3;
  return `rgb(${v.map(c => Math.round((c + (grey - c) * soft) * k)).join(' ')} / ${alpha})`;
}
const spread = hex => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return Math.max(...v) - Math.min(...v); };
// Of a card's three main colors, tint the room with the most colorful one.
export const vivid = card => card?.colors && [...card.colors].sort((a, b) => spread(b) - spread(a))[0];

// For the phones: a few hand-picked blends that sit well together and with the peach-to-lavender accent.
// The card in play only decides which one appears, so the light is never gray, muddy or a clash of primaries.
const BLENDS = [                                              // up to this hue: top left, right, bottom left
  [44, ['#b8606a', '#b87a45', '#8a5490']],                    // reds and oranges: rose, apricot, plum
  [78, ['#b08a45', '#b8655a', '#80588f']],                    // yellows: honey, coral, mauve
  [168, ['#4b8f8a', '#a8854f', '#6b6aa5']],                   // greens: lagoon, sand, lavender
  [255, ['#4484a8', '#8a68b0', '#b0667f']],                   // blues: sky, lavender, rose
  [344, ['#935fb0', '#b8657f', '#b88050']],                   // purples and pinks: violet, rose, apricot
  [360, ['#b8606a', '#b87a45', '#8a5490']],
], HOUSE = ['#b3627f', '#806bb0', '#b88050'];                 // no card, or a gray one: rose, lavender, apricot
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const light = c => c.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
export function aurora(card, bright = .15) {
  const hex = vivid(card), v = hex ? rgb(hex) : [0, 0, 0], hi = Math.max(...v), d = hi - Math.min(...v);
  const hue = 60 * (hi === v[0] ? ((v[1] - v[2]) / d + 6) % 6 : hi === v[1] ? (v[2] - v[0]) / d + 2 : (v[0] - v[1]) / d + 4);
  return (d < 36 ? HOUSE : BLENDS.find(([to]) => hue <= to)[1]).map(h => { let c = rgb(h); while (light(c) > bright) c = c.map(x => x * .98); return c.map(Math.round); });   // all equally bright
}
