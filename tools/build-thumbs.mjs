// Makes the small card pictures on the phone's category buttons: docs/thumbs/*.webp
//   npm run thumbs
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { LOOKS } from '../docs/looks.js';
await fs.rm('docs/thumbs', { recursive: true, force: true }); await fs.mkdir('docs/thumbs', { recursive: true });
await Promise.all(Object.values(LOOKS).flatMap(l => l[2]).map(id =>
  sharp(`docs/cards/${id}.jpg`).resize(260, 260, { fit: 'inside' }).webp({ quality: 82 }).toFile(`docs/thumbs/${id}.webp`)));
