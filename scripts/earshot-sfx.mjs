#!/usr/bin/env node
// Sound effects from the earshot bank (github.com/Leonxlnx/earshot, MIT), placed on the picture from a cue file.
//   node scripts/earshot-sfx.mjs <cues.json> [--out inputs/<name>.sfx.wav] [--dur seconds]
// cues.json: [{ "t": 3.5, "id": "pop/1", "dur": 0.6, "apex": 0.3, "pitch": "E5", "peak": -26, "note": "Google tile" }]
//   t     seconds in the video where the sound STARTS. For whooshes, t + apex is the loudest moment: put it just after the cut.
//   peak  dBFS of the take (default -24). Effects sit well under the voice: pops -30, whooshes -26 to -29.
//   pan   -1 (left) .. 1 (right), constant power. Pan with the motion: earshot critique flags a mono effects bed.
// Every take is cached next to the cue file (<cues>.takes/). Needs `earshot` on PATH (uv tool install, see README) and ffmpeg.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const a = process.argv.slice(2); const cuesPath = a[0];
if (!cuesPath) { console.error('usage: node scripts/earshot-sfx.mjs <cues.json> [--out file.wav] [--dur s]'); process.exit(1); }
const opt = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const cues = JSON.parse(fs.readFileSync(cuesPath, 'utf8'));
const base = cuesPath.replace(/\.json$/, '');
const out = opt('--out', base + '.sfx.wav'); const takes = base + '.takes'; fs.mkdirSync(takes, { recursive: true });
const total = Number(opt('--dur', Math.ceil(Math.max(...cues.map((c) => c.t)) + 3)));
const files = cues.map((c, i) => {
  const f = path.join(takes, `${String(i + 1).padStart(2, '0')}-${c.id.replace(/\//g, '_')}.wav`);
  const args = ['sfx', 'render', c.id, '-o', f, '--peak', String(c.peak ?? -24), '--sr', '48000'];
  for (const k of ['dur', 'apex', 'pitch', 'seed']) if (c[k] != null) args.push('--' + k, String(c[k]));
  execFileSync('earshot', args, { stdio: ['ignore', 'ignore', 'inherit'] });
  return f;
});
const inputs = files.flatMap((f) => ['-i', f]);
const gains = (p = 0) => { const a = (Math.max(-1, Math.min(1, p)) + 1) * Math.PI / 4; return [Math.cos(a) * Math.SQRT2, Math.sin(a) * Math.SQRT2].map((g) => g.toFixed(3)); };
const chains = cues.map((c, i) => { const [l, r] = gains(c.pan); return `[${i}]aformat=channel_layouts=stereo,pan=stereo|c0=${l}*c0|c1=${r}*c1,adelay=${Math.round(c.t * 1000)}:all=1[s${i}]`; }).join(';');
const mix = cues.map((_, i) => `[s${i}]`).join('') + `amix=inputs=${cues.length}:normalize=0:duration=longest,apad=whole_dur=${total},atrim=0:${total}[o]`;
execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', chains + ';' + mix, '-map', '[o]', '-ar', '48000', '-c:a', 'pcm_s24le', out]);
console.log(`wrote ${out}: ${cues.length} effects over ${total} s`);
cues.forEach((c, i) => console.log(`  ${c.t.toFixed(2).padStart(6)}  ${c.id.padEnd(24)} ${c.note || ''}`));
