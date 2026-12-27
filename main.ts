import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Byte classes: 0 = ordinary byte, 1 = blank (space/tab), 2 = LF.
// Only space (0x20) and tab (0x09) are blanks and only LF (0x0A) ends a
// line, so every other byte of the UTF-8 input passes through unchanged.
const CLS = new Uint8Array(256);
CLS[32] = 1;
CLS[9] = 1;
CLS[10] = 2;

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in")) as string;
const buf = readFileSync(inDir + "/" + name);
const n = buf.length;
const a = new Uint8Array(buf.buffer, buf.byteOffset, n);
const out = new Uint8Array(n);
let w = 0;
// State: 0 = at line start, 1 = in text, 2 = blank run after text
// (one space is owed if more text follows on this line).
let s = 0;
let i = 0;

// Sample start/middle/end: blank-heavy inputs (long runs) take the
// run-skipping loop, ordinary text takes the pair loop.
let blankHeavy = false;
if (n > 65536) {
  let blanks = 0;
  let sampled = 0;
  for (const start of [0, (n >> 1) - 1024, n - 2048]) {
    for (let j = start; j < start + 2048; j++) {
      if (CLS[a[j]] === 1) blanks++;
    }
    sampled += 2048;
  }
  blankHeavy = blanks > sampled * 0.6;
}

if (blankHeavy) {
  while (i + 1 < n) {
    const b = a[i];
    const c = a[i + 1];
    if (CLS[b] === 0 && CLS[c] === 0) {
      if (s === 2) out[w++] = 32;
      s = 1;
      out[w++] = b;
      out[w++] = c;
      i += 2;
      continue;
    }
    const k = CLS[b];
    if (k === 0) {
      if (s === 2) out[w++] = 32;
      s = 1;
      out[w++] = b;
      i++;
    } else if (k === 1) {
      if (s === 1) s = 2;
      i++;
      while (i < n && CLS[a[i]] === 1) i++;
    } else {
      s = 0;
      out[w++] = 10;
      i++;
    }
  }
} else {
  for (; i + 1 < n; i += 2) {
    const b = a[i];
    const c = a[i + 1];
    if (CLS[b] === 0 && CLS[c] === 0) {
      if (s === 2) out[w++] = 32;
      s = 1;
      out[w++] = b;
      out[w++] = c;
      continue;
    }
    let k = CLS[b];
    if (k === 0) {
      if (s === 2) out[w++] = 32;
      s = 1;
      out[w++] = b;
    } else if (k === 1) {
      if (s === 1) s = 2;
    } else {
      s = 0;
      out[w++] = 10;
    }
    k = CLS[c];
    if (k === 0) {
      if (s === 2) out[w++] = 32;
      s = 1;
      out[w++] = c;
    } else if (k === 1) {
      if (s === 1) s = 2;
    } else {
      s = 0;
      out[w++] = 10;
    }
  }
}
if (i < n) {
  const b = a[i];
  if (CLS[b] === 0) {
    if (s === 2) out[w++] = 32;
    out[w++] = b;
  } else if (CLS[b] === 2) {
    out[w++] = 10;
  }
}

writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", out.subarray(0, w));
