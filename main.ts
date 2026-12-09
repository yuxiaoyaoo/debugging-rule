import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `Before you call a bug intermittent, log the value you assume and the one you actually used: most "flaky" failures are a stale variable nobody printed.`;

if (entry.length > 200) throw new Error(`entry is ${entry.length} characters, limit 200`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
