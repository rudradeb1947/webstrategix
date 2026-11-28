import { readdirSync, copyFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// On Windows, Next's export can emit segment payloads in nested directories,
// while its client requests the equivalent dot-separated segment filename.
// Retain the original payloads and add portable aliases for ordinary static hosts.
const root = 'out';
const files = [];
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else files.push(path);
  }
}
walk(root);
let count = 0;
for (const file of files) {
  const parts = relative(root, file).split(sep);
  const segmentIndex = parts.findIndex(part => part.startsWith('__next.'));
  if (segmentIndex < 0 || segmentIndex === parts.length - 1 || !file.endsWith('.txt')) continue;
  const alias = join(root, ...parts.slice(0, segmentIndex), parts.slice(segmentIndex).join('.'));
  copyFileSync(file, alias);
  count++;
}
console.log(`Static export finalised: ${count} segment payload aliases available.`);
