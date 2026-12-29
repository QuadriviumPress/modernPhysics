#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function endMatterIssues(source) {
  const issues = [];
  for (const heading of ['Check Your Understanding', 'Conceptual Questions', 'Problems']) {
    const count = [...source.matchAll(new RegExp(`^## ${heading}$`, 'gm'))].length;
    if (count !== 1) issues.push(`expected one "## ${heading}" heading, found ${count}`);
  }

  const check = source.indexOf('## Check Your Understanding');
  const conceptual = source.indexOf('## Conceptual Questions');
  const problems = source.indexOf('## Problems');
  if (!(check < conceptual && conceptual < problems)) {
    issues.push('chapter end matter must be ordered Check Your Understanding, Conceptual Questions, Problems');
  }

  const exerciseCount = [...source.matchAll(/^:::\{exercise\}/gm)].length;
  const taggedCount = [...source.matchAll(
    /^:::\{exercise\}\n(?::[^\n]+\n)*\n\*\((?:Straightforward|Moderate|Challenging)\)\*/gm
  )].length;
  if (taggedCount !== exerciseCount) {
    issues.push(`difficulty tags cover ${taggedCount} of ${exerciseCount} exercises`);
  }
  return issues;
}

function main() {
  const folder = path.resolve(import.meta.dirname, '../chapters');
  const chapters = fs.readdirSync(folder).filter(name => /^ch-\d{2}-.+\.md$/.test(name)).sort();
  const failures = chapters.flatMap(name =>
    endMatterIssues(fs.readFileSync(path.join(folder, name), 'utf8')).map(issue => `chapters/${name}: ${issue}`));
  if (failures.length) {
    console.error(failures.map(item => `ERROR: ${item}`).join('\n'));
    process.exit(1);
  }
  console.log(`End matter valid in ${chapters.length} chapters.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
