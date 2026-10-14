#!/usr/bin/env node
// Regression tests for scripts/polish.mjs, from bugs found on a real 17 minute talk (CC BY, not stored here):
//  1. one word stretched over silence (the last word before applause lasted 6 s) made the chunker find no valid grouping, so EVERY cue became one word.
//  2. every cue of a long transcript got a highlighted word (91%), which makes highlights meaningless.
// Usage: node scripts/test-polish.mjs      exit 1 on failure
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'polish-test-')), ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const T = (s) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = (s % 60).toFixed(3).replace('.', ','); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${x.padStart(6, '0')}`; };
const SENT = ['so the project started a while ago and it has grown quite a lot since then', 'we looked at how the loader finds each module on the disk', 'then we changed the way dependencies are resolved at runtime', 'and the result is much faster than it used to be before'];
const cues = []; let t = 5;
for (let i = 0; i < 40; i++) { const len = 4.5; cues.push(`${i + 1}\n${T(t)} --> ${T(t + len)}\n${SENT[i % 4]}\n`); t += len + 0.2; }
cues.push(`${cues.length + 1}\n${T(t)} --> ${T(t + 8)}\nthanks everyone\n`);          // the last cue is stretched over 8 s of applause
fs.writeFileSync(`${tmp}/t.srt`, cues.join('\n'));
const run = (extra) => { execFileSync('node', ['scripts/polish.mjs', `${tmp}/t.srt`, '--out', `${tmp}/o`, ...extra], { cwd: ROOT, stdio: 'pipe' }); return JSON.parse(fs.readFileSync(`${tmp}/o.cues.json`, 'utf8')); };
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const c = run([]), per = c.map((x) => x.text.replace(/\*/g, '').split(/\s+/).length).sort((a, b) => a - b), median = per[Math.floor(per.length / 2)];
ok(median >= 2 && per[per.length - 1] <= 5, `a stretched last word does not collapse the cues to one word each (median ${median} words per cue, max ${per[per.length - 1]})`);
const hl = c.filter((x) => x.text.includes('*')).length / c.length;
ok(hl < 0.4, `a long transcript highlights rarely with --punch auto (${Math.round(hl * 100)}% of cues)`);
const dense = run(['--punch', 'dense']), hd = dense.filter((x) => x.text.includes('*')).length / dense.length;
ok(hd > 0.6, `--punch dense keeps the old behaviour (${Math.round(hd * 100)}% of cues)`);
process.exit(bad ? 1 : 0);
