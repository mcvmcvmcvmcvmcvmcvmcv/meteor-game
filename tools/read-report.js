const [page, path, secs] = arguments, R = JSON.parse(readFile(path)), html = readFile(page);
const c = Object.fromEntries(R.columns.map((k, i) => [k, i])), F = R.frames;
const f = (x, d = 2, w = 7) => (x == null ? '-' : (+x).toFixed(d)).padStart(w), midi = hz => hz ? 69 + 12 * Math.log2(hz / 440) : null;
print(`${R.song} at ${R.tempo} bpm, voice ${R.run.root}, input ${R.run.input}, made ${R.made}, page from ${R.page}`);
print(`${R.agent}\nmic ${JSON.stringify(R.mic)}\naudio ${JSON.stringify(R.audio)}\ncalibration ${JSON.stringify(R.calibration)}  floor ${R.floor}`);
print(`\n${R.runs.length} runs kept, newest last:`);
for (const r of R.runs.slice(-12)) print(`  ${r.at.slice(0, 16)} ${r.song} ${r.cleared != null ? `cleared ${r.cleared}%` : 'not finished'}, ${r.deaths.length} deaths${r.calibrated ? ', calibrated' : ''}`);
const why = {}; for (const r of R.runs) for (const d of r.deaths) { const k = d.why.replace(/ for .*|^[\d.]+ semitones /, ''); why[k] = (why[k] || 0) + 1; }
print(`causes over all runs: ${JSON.stringify(why)}`);
print('\nthis run:'); for (const d of R.run.deaths) print(`  died at ${f(d.t)} s: ${d.why}`);
const gaps = F.slice(1).map((x, i) => x[c.wallMs] - F[i][c.wallMs]).filter(x => x < 1500).sort((a, b) => a - b);
if (gaps.length) print(`frame time: middle ${gaps[gaps.length >> 1]} ms, slowest 1% ${gaps[Math.floor(gaps.length * 0.99)]} ms`);

// play the tape through this copy's detector
const heard = new Map();
if (R.clip) {
  const bin = (() => { // base64, without atob
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', m = {}; for (let i = 0; i < 64; i++) m[A[i]] = i;
    const s = R.clip.int16.replace(/=+$/, ''), u = new Uint8Array(s.length * 3 >> 2); let v = 0, bits = 0, k = 0;
    for (let i = 0; i < s.length; i++) { v = (v << 6 | m[s[i]]) & 0xffffff; bits += 6; if (bits >= 8) { bits -= 8; u[k++] = v >> bits & 255; } }
    return u;
  })();
  const x = Float32Array.from(new Int16Array(bin.buffer, 0, bin.length >> 1), v => v * R.clip.scale), sr = R.clip.rate, from = R.clip.end - x.length / sr;
  const cut = (a, b) => { const i = html.indexOf(a), j = html.indexOf(b, i); if (i < 0 || j < 0) throw Error('the page changed: ' + a); return html.slice(i, j); };
  const det = new Function('cal', `let clockMs = 0, cur; const performance = { now: () => clockMs }, MICDBG = null, $ = () => ({ value: 'mic' }), audio = { sampleRate: ${sr} }, analyser = { getFloatTimeDomainData(b) { b.set(cur); } };
    let native = null, buf = new Float32Array(2048), yinD = new Float32Array(2048), yinC = new Float32Array(2048);
    const median = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
    ${cut('function yin(data, sr)', '// ?mic shows what')}\n${cut('let level = 0, recent', '// Calibrated, the game knows')}
    micCal = cal; return (d, ms) => { cur = d; clockMs = ms; const p = readPitch(); return { p, ...micNow }; };`)(R.calibration);
  let n = 0, same = 0, missed = 0, found = 0;
  for (const r of F) {
    const e = Math.floor((r[c.audioTime] - from) * sr);
    if (e < 2048 || e > x.length) continue;
    const q = det(x.subarray(e - 2048, e), r[c.wallMs]); heard.set(r, q); n++;
    if ((q.p == null) === (r[c.pitch] == null)) same++; else if (q.p == null) missed++; else found++;
  }
  print(`\ntape: ${(x.length / sr).toFixed(1)} s, ${n} frames replayed: ${n ? (100 * same / n).toFixed(0) : 0}% agree on voice or silence, ${found} heard only now, ${missed} heard only then`);
} else print('\nno tape');

const last = R.run.deaths.length ? R.run.deaths[R.run.deaths.length - 1].t : F[F.length - 1][c.t];
let endI = F.length - 1; while (endI > 0 && Math.abs(F[endI][c.t] - last) > 1e-3) endI--;
let i = endI; while (i > 0 && F[i][c.t] > last - secs && F[i - 1][c.t] <= F[i][c.t]) i--;
print(`\nbefore the last death (flags: ${R.flags})\n      t   meteor    cave       note  pitch    raw     rms    gate   clar flags | replay raw  clar`);
for (let k = i; k <= endI; k += endI - k > 20 ? 4 : 1) {
  const r = F[k], q = heard.get(r);
  print(`${f(r[c.t])} ${f(r[c.meteor])} ${f(r[c.bandLo], 1, 6)}-${f(r[c.bandHi], 1, 4)} ${f(r[c.note], 0, 5)} ${f(r[c.pitch], 1, 6)} ${f(midi(r[c.hz]), 1, 6)} ${f(r[c.rms], 4)} ${f(r[c.gate], 4)} ${f(r[c.clarity], 2, 6)} ${f(r[c.flags], 0, 4)}  | ${q ? f(midi(q.hz), 1, 8) + ' ' + f(q.clar, 2, 6) : ''}`);
}
for (const [t, , what] of R.events.slice(-6)) print(`event ${f(t)} s: ${what}`);
