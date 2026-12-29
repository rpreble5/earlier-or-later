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
