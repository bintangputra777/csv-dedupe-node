// Fastest CSV dedupe: header once, exact duplicate rows removed keeping
// first occurrence and original order. Rows are compared as whole lines
// (no field parsing, so quoted commas need no special handling), a single
// trailing empty line is ignored, and every output line ends in a newline.
// One pass with a Set: O(n) time, O(unique rows) memory, no dependencies.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

export function dedupeCsv(text) {
  if (text === '') return '';
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop(); // trailing empty line
  if (lines.length === 0) return '';
  const seen = new Set();
  const out = [lines[0]]; // header, printed once, unchanged
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    if (!seen.has(row)) {
      seen.add(row);
      out.push(row);
    }
  }
  return out.join('\n') + '\n';
}

// Runner: every /input/<id>.in becomes /output/<id>.out, deduped. When run
// directly with file arguments it dedupes those instead, which keeps local
// testing identical to the judged path.
function run() {
  const args = process.argv.slice(2);
  if (args.length >= 2) {
    writeFileSync(args[1], dedupeCsv(readFileSync(args[0], 'utf8')));
    return;
  }
  mkdirSync('/output', { recursive: true });
  for (const name of readdirSync('/input')) {
    if (!name.endsWith('.in')) continue;
    const id = name.slice(0, -3);
    writeFileSync(`/output/${id}.out`, dedupeCsv(readFileSync(`/input/${name}`, 'utf8')));
  }
}

if (import.meta.url === `file://${process.argv[1]}`) run();
