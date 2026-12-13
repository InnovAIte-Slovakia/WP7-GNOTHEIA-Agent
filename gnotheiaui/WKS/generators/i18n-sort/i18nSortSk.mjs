import fs from 'node:fs';
import { EOL } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IN = `${__dirname}/../../../projects/app-common/src/lib/i18n/dictionary-sk.ts`;
const OUT = `${__dirname}/../../../projects/app-common/src/lib/i18n/dictionary-sk.ts`;


transform();

async function transform() {
  const content = fs.readFileSync(IN, 'utf8');
  let out = [];
  const lines = content.split(EOL);
  let line;
  const toSort = [];

  while ((line = lines.shift()) != 'export const dictionary = {') {
    out.push(line);
  }
  out.push(line);
  while ((line = lines.shift()) != '};') {
    toSort.push(line);
  }
  let lastLine = toSort.pop().trimEnd();
  if (!lastLine.endsWith(',')) { lastLine += ',' }
  toSort.push(lastLine);

  out = out.concat(toSort.sort(), '};', '');
  fs.writeFileSync(OUT, out.join(EOL));
}
