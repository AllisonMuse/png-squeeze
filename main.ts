// Lossless PNG squeezer: one program answers a whole set of 8 screenshots.
// Reads /input/<id>/image.png (or MAKEFUN_INPUT_DIR), writes the squeezed
// PNG to /output/<id>/image.png (or MAKEFUN_OUTPUT_DIR). Deterministic: the
// encoder takes no input from the clock, the environment or randomness, so
// two runs write identical bytes.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodePng } from './png.ts';
import { encodeImage } from './encode.ts';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const id of readdirSync(I).sort()) {
  const image = decodePng(new Uint8Array(readFileSync(join(I, id, 'image.png'))));
  if (!image.ok) throw new Error(`${id}/image.png: ${image.why}`);
  const png = encodeImage(image.rgba, image.width, image.height);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'image.png'), png);
}
