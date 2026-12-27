// Keep only lines that parse as a JSON object, byte-for-byte.
import { readFileSync } from 'fs';

const buf = readFileSync(process.argv[2]);
const kept = [];
let start = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i < buf.length && buf[i] !== 10) continue;
  const line = buf.subarray(start, i);
  start = i + 1;
  const text = line.toString('utf8').trim();
  if (!text.startsWith('{')) continue;
  try {
    const value = JSON.parse(text);
    if (value && typeof value === 'object' && !Array.isArray(value)) kept.push(line);
  } catch {
    // not valid JSON: drop the line
  }
}
if (kept.length) {
  process.stdout.write(Buffer.concat(kept.flatMap((l) => [l, Buffer.from('\n')])));
}
