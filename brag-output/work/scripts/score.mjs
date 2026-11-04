// Original score + sound design for the Teolohiya.site film. Deterministic, no samples, no licenses.
// 120 BPM (beat 0.5 s), key of D major. Every scene cut (5, 12, 20, 29, 35 s) lands on a beat.
// Usage: node score.mjs <out.wav> [durationSeconds]
import fs from "node:fs";

const OUT = process.argv[2] || "score.wav";
const DUR = Number(process.argv[3] || 40);
const SR = 44100, N = Math.round(DUR * SR);
const mL = new Float32Array(N), mR = new Float32Array(N);   // dry bus
const sL = new Float32Array(N), sR = new Float32Array(N);   // reverb send
const TAU = Math.PI * 2;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
let seed = 1234567;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

function add(i, l, r, send) { if (i < 0 || i >= N) return; mL[i] += l; mR[i] += r; sL[i] += l * send; sR[i] += r * send; }

// warm pad voice: additive, soft rolloff, slow attack/release, slight stereo detune
function pad(t0, t1, midi, amp, att = 0.9, rel = 1.4, bright = 1.6) {
  const f = hz(midi), i0 = Math.floor(t0 * SR), i1 = Math.floor((t1 + rel) * SR);
  for (let i = i0; i < i1 && i < N; i++) {
    const t = i / SR - t0, tt = i / SR;
    let env = Math.min(1, t / att);
    if (tt > t1) env *= Math.max(0, 1 - (tt - t1) / rel);
    env = env * env * (3 - 2 * env);
    let l = 0, r = 0;
    for (let h = 1; h <= 6; h++) {
      const a = 1 / Math.pow(h, bright);
      l += a * Math.sin(TAU * f * h * 1.0012 * tt + h);
      r += a * Math.sin(TAU * f * h * 0.9988 * tt + h * 1.7);
    }
    const lfo = 0.85 + 0.15 * Math.sin(TAU * 0.23 * tt + midi);
    add(i, l * amp * env * lfo, r * amp * env * lfo, 0.55);
  }
}
// plucked / felt-piano-like note
function pluck(t0, midi, amp, dec = 0.7, pan = 0) {
  const f = hz(midi), i0 = Math.floor(t0 * SR), len = Math.floor(dec * 5 * SR);
  for (let k = 0; k < len; k++) {
    const t = k / SR, env = Math.min(1, t / 0.004) * Math.exp(-t / dec);
    const s = Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 2 * f * t) * Math.exp(-t / (dec * 0.4)) + 0.12 * Math.sin(TAU * 3 * f * t) * Math.exp(-t / (dec * 0.2));
    add(i0 + k, s * amp * env * (1 - pan) , s * amp * env * (1 + pan), 0.45);
  }
}
function bell(t0, midi, amp, dec = 2.4) {
  const f = hz(midi), i0 = Math.floor(t0 * SR), len = Math.floor(dec * 4 * SR);
  const parts = [[1, 1], [2.0, 0.5], [2.76, 0.35], [5.4, 0.18], [8.93, 0.08]];
  for (let k = 0; k < len; k++) {
    const t = k / SR; let s = 0;
    for (const [m, a] of parts) s += a * Math.sin(TAU * f * m * t) * Math.exp(-t * m * 0.6 / dec);
    const env = Math.min(1, t / 0.003);
    add(i0 + k, s * amp * env, s * amp * env, 0.7);
  }
}
function kick(t0, amp) {
  const i0 = Math.floor(t0 * SR), len = Math.floor(0.45 * SR); let ph = 0;
  for (let k = 0; k < len; k++) {
    const t = k / SR, f = 44 + 80 * Math.exp(-t / 0.035);
    ph += TAU * f / SR;
    const s = Math.sin(ph) * Math.exp(-t / 0.16) * Math.min(1, t / 0.002);
    add(i0 + k, s * amp, s * amp, 0.05);
  }
}
function hat(t0, amp) {
  const i0 = Math.floor(t0 * SR), len = Math.floor(0.08 * SR); let prev = 0;
  for (let k = 0; k < len; k++) {
    const n = rnd(), hp = n - prev; prev = n;
    const s = hp * Math.exp(-(k / SR) / 0.018);
    add(i0 + k, s * amp * 0.8, s * amp, 0.25);
  }
}
function bassNote(t0, dur, midi, amp) {
  const f = hz(midi), i0 = Math.floor(t0 * SR), len = Math.floor((dur + 0.08) * SR);
  for (let k = 0; k < len; k++) {
    const t = k / SR;
    const env = Math.min(1, t / 0.01) * (t > dur ? Math.max(0, 1 - (t - dur) / 0.08) : 1) * (0.7 + 0.3 * Math.exp(-t / 0.12));
    const s = Math.sin(TAU * f * t) + 0.25 * Math.sin(TAU * 2 * f * t);
    add(i0 + k, s * amp * env, s * amp * env, 0.08);
  }
}
// state-variable bandpass on noise, sweeping cutoff — airy whoosh peaking at tPeak
function whoosh(tPeak, len, amp, f0 = 300, f1 = 3200) {
  const i0 = Math.floor((tPeak - len * 0.75) * SR), n = Math.floor(len * SR);
  let low = 0, band = 0;
  for (let k = 0; k < n; k++) {
    const u = k / n, rise = 0.75;
    const env = u < rise ? Math.pow(u / rise, 2.2) : Math.pow(1 - (u - rise) / (1 - rise), 1.5);
    const fc = f0 + (f1 - f0) * (u < rise ? u / rise : 1 - (u - rise) / (1 - rise) * 0.6);
    const F = 2 * Math.sin(Math.PI * fc / SR), q = 0.6;
    const x = rnd(); low += F * band; const high = x - low - q * band; band += F * high;
    const pan = Math.sin(u * Math.PI - Math.PI / 2) * 0.5;
    add(i0 + k, band * amp * env * (1 - pan), band * amp * env * (1 + pan), 0.6);
  }
}
function tick(t0, amp, midi = 86) {
  const f = hz(midi), i0 = Math.floor(t0 * SR), len = Math.floor(0.25 * SR);
  for (let k = 0; k < len; k++) {
    const t = k / SR, s = (Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * f * 2.01 * t)) * Math.exp(-t / 0.045) * Math.min(1, t / 0.001);
    add(i0 + k, s * amp, s * amp, 0.5);
  }
}
function keyclick(t0, amp) {
  const i0 = Math.floor(t0 * SR), len = Math.floor(0.03 * SR); let low = 0, band = 0;
  const F = 2 * Math.sin(Math.PI * 2600 / SR);
  for (let k = 0; k < len; k++) {
    const x = rnd(); low += F * band; const high = x - low - 0.5 * band; band += F * high;
    const s = band * Math.exp(-(k / SR) / 0.006);
    add(i0 + k, s * amp, s * amp * 0.9, 0.2);
  }
}
function boom(t0, amp, dec = 1.6) {
  const i0 = Math.floor(t0 * SR), len = Math.floor(dec * 3 * SR); let ph = 0, lp = 0;
  for (let k = 0; k < len; k++) {
    const t = k / SR, f = 36 + 30 * Math.exp(-t / 0.25);
    ph += TAU * f / SR; lp += 0.02 * (rnd() - lp);
    const s = (Math.sin(ph) + lp * 1.5) * Math.exp(-t / dec) * Math.min(1, t / 0.02);
    add(i0 + k, s * amp, s * amp, 0.5);
  }
}

/* ---------------- harmony ---------------- */
const CH = {
  Dsus: [38, 45, 50, 52, 57], Gmaj7: [43, 55, 59, 62, 66], "D/F#": [42, 54, 57, 62, 69], Em7: [40, 52, 55, 59, 62],
  Bm7: [35, 47, 54, 57, 62], G: [43, 55, 59, 62, 67], D: [38, 50, 57, 62, 66], A: [33, 52, 57, 61, 64], Dfin: [38, 50, 57, 62, 66, 69],
};
const PROG = [[5, 8, "Gmaj7"], [8, 10, "D/F#"], [10, 12, "Em7"], [12, 14, "Bm7"], [14, 16, "G"], [16, 18, "D"], [18, 20, "A"],
  [20, 22, "Bm7"], [22, 24, "G"], [24, 26, "D"], [26, 29, "A"], [29, 30, "G"], [30, 31, "A"], [31, 32, "Bm7"], [32, 33, "G"],
  [33, 34, "D"], [34, 35, "A"]];

// intro: drone + shimmer (0–5)
pad(0, 5.0, 38, 0.10, 2.0, 0.8, 2.2); pad(0.4, 5.0, 45, 0.06, 2.0, 0.8, 2.2);
pad(1.0, 5.0, 74, 0.012, 1.5, 0.6, 1.2); pad(1.6, 5.0, 81, 0.008, 1.5, 0.6, 1.2);
[0.3, 0.52, 0.74, 0.96, 1.18, 1.4].forEach((t, i) => pluck(t, [74, 76, 78, 81, 83, 86][i] - 12, 0.03, 0.9, (i % 2 ? 0.3 : -0.3)));
boom(0.0, 0.18, 1.4);
boom(3.4, 0.28, 1.8); bell(3.4, 74, 0.05, 2.2); bell(3.45, 81, 0.025, 2.0);
whoosh(5.0, 1.0, 0.12, 200, 2600);

// pads and arpeggio (5–35)
for (const [a, b, name] of PROG) {
  const notes = CH[name];
  const vol = a >= 29 ? 0.040 : a >= 20 ? 0.038 : 0.034;
  notes.slice(1).forEach((m) => pad(a, b, m, vol, a === 5 ? 0.6 : 0.25, 0.5));
  pad(a, b, notes[0] + 12, vol * 0.9, 0.25, 0.5, 2.2);
  const tones = notes.slice(1).map((m) => m + 12);
  const step = a >= 29 ? 0.25 : 0.25;
  const pat = [0, 2, 1, 3, 2, 1, 3, 2];
  for (let t = a, j = 0; t < b - 0.01; t += step, j++) {
    const onBeat = Math.abs((t * 2) % 1) < 1e-6;
    pluck(t, tones[pat[j % pat.length] % tones.length], (onBeat ? 0.055 : 0.038) * (a >= 29 ? 1.1 : 1), 0.55, (j % 2 ? 0.25 : -0.25));
  }
  if (a >= 20) for (let t = a; t < b - 0.01; t += 0.5) bassNote(t, 0.36, notes[0] + (notes[0] < 40 ? 12 : 0), 0.11);
}
// drums
for (let t = 20; t < 29; t += 1) kick(t, 0.32);
for (let t = 29; t < 35; t += 0.5) kick(t, 0.36);
for (let t = 29.25; t < 35; t += 0.5) hat(t, 0.05);

// final: D major resolve + bell (35–40)
CH.Dfin.forEach((m, i) => pad(35, 38.8, m + (i ? 12 : 12), 0.034, 0.12, 1.2));
pad(35, 38.8, 26, 0.07, 0.1, 1.2, 2.4);
bell(35.1, 74, 0.08, 2.8); bell(35.12, 78, 0.04, 2.6); bell(35.14, 81, 0.035, 2.6);
boom(35.0, 0.26, 1.8);
[36.0, 36.25, 36.5, 37.0].forEach((t, i) => pluck(t, [86, 81, 78, 74][i], 0.03, 1.2, i % 2 ? 0.3 : -0.3));

/* ---------------- sound design ---------------- */
"John Flavel".split("").forEach((c, i) => c !== " " && keyclick(8.6 + i * 0.11, 0.05));
[[25.0, 17, 0.04], [25.75, 11, 0.04], [27.25, 3, 0.06], [27.45, 15, 0.025], [27.95, 6, 0.04], [28.15, 12, 0.025]].forEach(([t0, n, dt]) => {
  for (let i = 0; i < n; i += 2) keyclick(t0 + i * dt, 0.04);
});
[13.7, 14.2, 14.7, 15.2].forEach((t, i) => tick(t, 0.05, [81, 83, 86, 88][i]));
[16.9, 17.4, 17.9, 18.4].forEach((t, i) => tick(t, 0.045, [78, 81, 83, 86][i]));
tick(22.95, 0.06, 86); tick(23.45, 0.04, 81);
[26.5, 26.75, 27.0].forEach((t) => tick(t, 0.035, 86)); tick(28.35, 0.04, 90);
whoosh(12.2, 0.7, 0.05, 300, 1800);
whoosh(16.2, 0.8, 0.08); whoosh(20.05, 0.8, 0.08); whoosh(24.7, 0.8, 0.08);
whoosh(29.0, 0.6, 0.11, 250, 3600); boom(29.0, 0.16, 0.9);
[30, 31, 32, 33, 34].forEach((t) => whoosh(t, 0.36, 0.07, 500, 4200));
whoosh(35.0, 0.7, 0.07, 200, 2200);

/* ---------------- reverb (Freeverb-style) ---------------- */
function verb(inp, off) {
  const combs = [1116, 1188, 1277, 1356, 1422, 1491].map((d) => ({ b: new Float32Array(d + off), i: 0, s: 0 }));
  const aps = [556, 441, 341].map((d) => ({ b: new Float32Array(d + off), i: 0 }));
  const out = new Float32Array(N), fb = 0.84, damp = 0.3;
  for (let n = 0; n < N; n++) {
    const x = inp[n] * 0.12; let y = 0;
    for (const c of combs) { const o = c.b[c.i]; c.s = o * (1 - damp) + c.s * damp; c.b[c.i] = x + c.s * fb; c.i = (c.i + 1) % c.b.length; y += o; }
    for (const a of aps) { const o = a.b[a.i]; const v = y + o * 0.5; a.b[a.i] = v; a.i = (a.i + 1) % a.b.length; y = o - y * 0.5; }
    out[n] = y;
  }
  return out;
}
const wL = verb(sL, 0), wR = verb(sR, 23);

/* ---------------- master ---------------- */
let peak = 0;
const L = new Float32Array(N), R = new Float32Array(N);
for (let n = 0; n < N; n++) {
  const t = n / SR;
  const fadeIn = Math.min(1, t / 0.05), fadeOut = Math.min(1, (DUR - t) / 1.4);
  L[n] = Math.tanh((mL[n] + wL[n] * 0.9) * 1.1) * fadeIn * Math.max(0, fadeOut);
  R[n] = Math.tanh((mR[n] + wR[n] * 0.9) * 1.1) * fadeIn * Math.max(0, fadeOut);
  peak = Math.max(peak, Math.abs(L[n]), Math.abs(R[n]));
}
const g = 0.89 / peak; // -1 dBFS peak
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let n = 0; n < N; n++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[n] * g)) * 32767), 44 + n * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[n] * g)) * 32767), 46 + n * 4);
}
fs.writeFileSync(OUT, buf);
console.log("wrote", OUT, DUR + "s", "peak", peak.toFixed(3), "gain", g.toFixed(2));
