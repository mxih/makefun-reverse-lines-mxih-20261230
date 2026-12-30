import { readFileSync, writeSync } from 'node:fs';

// Read the whole UTF-8 file. Splitting on LF preserves carriage returns inside lines.
const text = readFileSync(process.argv[2], 'utf8');

if (text.length === 0) process.exit(0);

const lines = text.split('\n');
// A final LF terminates the last line; it does not add an extra empty line.
if (lines[lines.length - 1] === '') lines.pop();

// reverse in place, then write all reversed lines with one final LF
writeSync(1, lines.reverse().join('\n') + '\n');
