[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/ponorogo/csv-dedupe-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/ponorogo/csv-dedupe-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

# Fastest CSV Dedupe Sprint in Node

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-6c5ce7)](https://make.fun/competitions/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![GitHub repo](https://img.shields.io/badge/GitHub-ponorogo%2Fcsv--dedupe--node-181717)](https://github.com/ponorogo/csv-dedupe-node)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A short Node program, `main.mjs`, that reads a CSV file from
`/input/<id>.in` (the id comes from `process.argv[2]`, or the first
`.in` file in `/input`) and writes the deduplicated CSV to
`/output/<id>.out`.

## Approach

- **One read, one write.** The whole file is read once, split on `\n`,
  and the result is joined and written once — no per-row I/O, no
  dependencies.
- **Header untouched.** The first line is emitted exactly as read and
  never enters the dedupe set, so it prints once, unchanged. Splitting
  on `\n` only leaves any `\r` inside the row, so CRLF files compare
  and round-trip unchanged.
- **Whole-line dedupe, first occurrence wins.** Each data row is added
  to a `Set`; comparing the set size before and after does the
  membership test and the insert in a single hash lookup. A row is
  emitted only when the size grew, which keeps first occurrences in
  original order.
- **Trailing newline.** One trailing empty line (the empty segment a
  final `\n` produces) is dropped; blank lines elsewhere are ordinary
  rows and dedupe like any other. Every output line ends with `\n`,
  including a header-only file; an empty input yields an empty output.

`main.ts` is the harness entry point: it writes the `main.mjs` program
verbatim to `/output/entry.txt` for judging.
