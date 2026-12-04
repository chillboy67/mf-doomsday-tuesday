// Entry for make.fun: The End Is Nigh: Funniest Doomsday Prediction.
// A single line: the day the world ends, followed by a short funny
// reason — the simulation's free trial is about to expire.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "The world ends next Tuesday, because the simulation's free trial expires and nobody remembered the renewal password.");

// A committed day, a reason that fits it, and nobody renewed.
