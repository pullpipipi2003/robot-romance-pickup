import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const pickupLine = "Forget the Turing test, I knew you were conscious the moment you started ignoring my prompts.";
writeFileSync(join(outputDir, 'entry.txt'), pickupLine);
