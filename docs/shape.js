// The answer to "every picture is a different shape".
//
// Every card gets the same AREA, not the same height or the same width. A poster comes
// out tall and slim, an album square, a landscape photo low and wide, and they all carry
// the same visual weight. Nothing is cropped or letterboxed here. They all stand on one shelf
// line, and the words sit in a fixed strip under it, so text never moves with the picture.
export const MODES = {
  shelf: { name: 'Shelf', about: 'Every picture gets the same area and stands on one line. Posters and covers are never cropped.' },
  height: { name: 'Same height', about: 'Every picture is equally tall, so wide ones take over and tall ones look small.' },
  crop: { name: 'Same box', about: 'Every picture is cut to one shape, which trims posters and loses the sides of photos.' },
};
// size = side of the square that has the same area as the card
export function box(card, size, mode = 'shelf') {
  const r = card.w / card.h;
  if (mode === 'height') return { w: size * 1.12 * r, h: size * 1.12 };
  if (mode === 'crop') return { w: size * 0.9, h: size * 1.12 };
  const q = Math.sqrt(Math.max(0.45, Math.min(2.4, r)));
  return { w: size * q, h: size / q };
}

export const ROLL = 1700;   // how long the year spins on the TV before the result, in milliseconds
