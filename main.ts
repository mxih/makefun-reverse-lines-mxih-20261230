import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// make.fun's program grader mounts one case at a time. The public brief
// describes a CLI argument and stdout, but the grader instead supplies the
// input directory and output directory through these environment variables
// (falling back to the container mounts). There is one <id>.in in the input.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const inputName = readdirSync(inputDir)[0];
const outputName = inputName.replace(/\.in$/, '.out');
const text = readFileSync(join(inputDir, inputName), 'utf8');

let answer = '';
if (text.length > 0) {
  const lines = text.split('\n');
  // A final LF ends the last line; it does not introduce another empty line.
  if (lines[lines.length - 1] === '') lines.pop();
  answer = lines.reverse().join('\n') + '\n';
}
// The empty input's empty answer must still be written as a file.
writeFileSync(join(outputDir, outputName), answer);
