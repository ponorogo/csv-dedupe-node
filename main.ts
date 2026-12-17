// Entry point for the make.fun harness: writes the judged main.mjs
// program (kept verbatim in main.mjs beside this file) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "// main.mjs \u2014 CSV dedupe: header once unchanged, first occurrence kept.\nimport { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';\n\nconst id = process.argv[2]\n  ?? readdirSync('/input').find(f => f.endsWith('.in'))?.slice(0, -3);\n// Split on '\\n' only: any '\\r' stays in the row, so CRLF compares\n// and is written back unchanged.\nconst lines = readFileSync(`/input/${id}.in`, 'utf8').split('\\n');\nif (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line\n\nconst seen = new Set();\n// Header bypasses `seen`: a data row equal to it is kept once, and\n// blank lines are ordinary rows that dedupe like any other.\nconst out = lines.length ? [lines[0]] : []; // header, exactly as read\nfor (let i = 1, len = lines.length; i < len; i++) {\n  const row = lines[i];\n  const before = seen.size;\n  seen.add(row); // whole-line comparison, one hash lookup per row\n  if (seen.size !== before) out.push(row); // first occurrence, original order\n}\n\nif (out.length) out.push(''); // trailing '' => join ends with '\\n'\nmkdirSync('/output', { recursive: true });\nwriteFileSync(`/output/${id}.out`, out.join('\\n')); // empty input stays ''\n";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
