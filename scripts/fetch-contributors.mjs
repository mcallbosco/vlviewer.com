import { mkdir, writeFile } from 'node:fs/promises';
import { parse } from 'parse5';

const leaderboard = 'https://deadlock.vlviewer.com/contributors/';

// GitHub IDs from Deadlock-Transcriptions authors and the former credit offsets.
// Only use confirmed matches. A public display name alone isn't a GitHub login.
const githubIds = new Map(Object.entries({
  ArcherOfLegend: 92534692,
  retrogradual: 16451526,
  julescoda: 90164910,
  Mugi: 258102263,
  'A-Crooked-Place': 114519692,
  'Jay Batalla': 17421428,
  Valvify: 10323250,
  anthonypollos: 89804404,
  youremother23: 228110457,
  dgucwa: 10928733,
  spironoo: 65621024,
  'sundown-soleil': 256998457,
  starma1den: 256740458,
}));

function elements(node, tag) {
  return node.childNodes.filter(child => child.tagName === tag);
}

function find(node, tag) {
  if (node.tagName === tag) return node;
  for (const child of node.childNodes ?? []) {
    const match = find(child, tag);
    if (match) return match;
  }
}

function text(node) {
  return node.value ?? node.childNodes.map(text).join('');
}

function parseRow(row) {
  const header = find(row, 'th');
  const count = find(row, 'td');
  if (!header || !count) throw new Error('Unexpected leaderboard row');
  const [avatar, profile] = elements(find(header, 'div'), 'div');
  const [name, ...details] = elements(profile, 'div').map(text);
  const creditCount = Number(text(count).replaceAll(',', ''));
  if (!name || !Number.isSafeInteger(creditCount) || creditCount < 1) {
    throw new Error('Invalid leaderboard profile or count');
  }
  const src = find(avatar, 'img')?.attrs.find(attr => attr.name === 'src')?.value;
  if (src && !/^\/contributor-avatars\/[a-f0-9]{64}\.(png|jpg|webp|gif)$/.test(src)) {
    throw new Error('Unexpected leaderboard portrait path');
  }
  return { name, details, creditCount, portrait: src ? new URL(src, leaderboard).href : '' };
}

// The public static viewer already applies Manager visibility and credit rules.
const response = await fetch(leaderboard, { signal: AbortSignal.timeout(15000) });
if (!response.ok) throw new Error(`Leaderboard returned HTTP ${response.status}`);
const table = find(parse(await response.text()), 'table');
if (!table || !text(find(table, 'thead')).includes('Transcript contributions')) {
  throw new Error('Deadlock leaderboard missing or changed');
}
const rows = elements(find(table, 'tbody'), 'tr');
const contributors = rows.length === 1 && text(rows[0]) === 'No transcript contributions to show yet.'
  ? [] : rows.map(parseRow);

const seen = new Set();
const ambiguous = new Set();
for (const { name } of contributors) {
  if (seen.has(name)) ambiguous.add(name);
  seen.add(name);
}
for (const contributor of contributors) {
  const id = githubIds.get(contributor.name);
  if (!contributor.portrait && id && !ambiguous.has(contributor.name)) {
    contributor.portrait = `https://avatars.githubusercontent.com/u/${id}?s=96`;
  }
}

await mkdir('src/data', { recursive: true });
await writeFile('src/data/contributors.json', JSON.stringify(contributors, null, 2) + '\n');
console.log(`Imported ${contributors.length} Deadlock contributors`);
