// main.mjs — CSV dedupe: header once unchanged, first occurrence kept.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

const id = process.argv[2]
  ?? readdirSync('/input').find(f => f.endsWith('.in'))?.slice(0, -3);
// Split on '\n' only: any '\r' stays in the row, so CRLF compares
// and is written back unchanged.
const lines = readFileSync(`/input/${id}.in`, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line

const seen = new Set();
// Header bypasses `seen`: a data row equal to it is kept once, and
// blank lines are ordinary rows that dedupe like any other.
const out = lines.length ? [lines[0]] : []; // header, exactly as read
for (let i = 1, len = lines.length; i < len; i++) {
  const row = lines[i];
  const before = seen.size;
  seen.add(row); // whole-line comparison, one hash lookup per row
  if (seen.size !== before) out.push(row); // first occurrence, original order
}

if (out.length) out.push(''); // trailing '' => join ends with '\n'
mkdirSync('/output', { recursive: true });
writeFileSync(`/output/${id}.out`, out.join('\n')); // empty input stays ''
