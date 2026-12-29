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

// The light behind a phone's glass buttons: as strong as it can be while white words on the glass stay easy to read.
const lum = c => c.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
export function contrast(color, alpha) {                      // white words, on 20% white glass, over this light, over the dark background
  const [r, g, b] = color.match(/[\d.]+/g).map(Number), under = [r, g, b].map((c, i) => c * alpha + [12, 11, 16][i] * (1 - alpha));
  return 1.05 / (lum(under.map(c => c * .8 + 255 * .2)) + .05);
}
export function footlight(hex) { let a = .5; while (a > .1 && contrast(hush(hex, 1, .15), a) < 4.6) a -= .02; return hush(hex, a.toFixed(2), .15); }
