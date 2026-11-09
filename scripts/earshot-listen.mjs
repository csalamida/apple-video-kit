#!/usr/bin/env node
// Listen to a rendered video with earshot (github.com/Leonxlnx/earshot, MIT): what is heard when, sync of sound to the cuts,
// a scorecard against professional films, and one annotated picture. Read the three files before showing anyone the video.
//   node scripts/earshot-listen.mjs renders/<file>.mp4      -> qa/<file>/earshot.{timeline,critique}.txt and earshot.sheet.png
// First run downloads earshot's listening models (Hugging Face, cached). Needs `earshot` on PATH.
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const f = process.argv[2];
if (!f || !fs.existsSync(f)) { console.error('usage: node scripts/earshot-listen.mjs renders/<file>.mp4'); process.exit(1); }
const dir = path.join('qa', path.basename(f).replace(/\.[^.]+$/, '')); fs.mkdirSync(dir, { recursive: true });
let failed = 0;
for (const [name, args] of [
  ['timeline', ['timeline', f, '--video', f]],
  ['critique', ['critique', f, '--video', f]],
  ['sheet', ['sheet', f, '--video', f, '-o', path.join(dir, 'earshot.sheet.png')]],
]) {
  const r = spawnSync('earshot', args, { encoding: 'utf8' });
  const text = (r.stdout || '') + (r.stderr || '');
  if (name !== 'sheet') fs.writeFileSync(path.join(dir, `earshot.${name}.txt`), text);
  console.log(`--- ${name} (exit ${r.status})\n${text.split('\n').slice(0, 25).join('\n')}`);
  if (r.status !== 0) failed++;
}
console.log(`saved to ${dir}/`); process.exit(failed ? 1 : 0);
