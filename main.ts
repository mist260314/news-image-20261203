// News-image entry for "Sum up 3 December's world news in one image".
// The finished front page is stored in this repository as entry.png;
// this program copies it byte for byte to the grader's output
// directory, so both runs produce identical output.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(repoRoot, 'entry.png');
const srcSize = statSync(src).size;
if (srcSize === 0) throw new Error('entry.png is empty, refusing to submit a blank image');
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
// Verify the copy landed whole: a silent short write would leave the
// grader with a corrupt image and no error to explain it.
const destSize = statSync(dest).size;
if (destSize !== srcSize) {
  throw new Error(`entry.png copy incomplete: wrote ${destSize} of ${srcSize} bytes`);
}
