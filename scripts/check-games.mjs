// Verifies every entry in src/data/games.ts is fully wired up:
// poster and preview clips exist, slugs and indexes are unique,
// and the legacy /games/<slug> URL redirects to the game's href.
// Run with `npm run check:games`; `npm run build` runs it first.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { games } from '../src/data/games.ts';
import config from '../astro.config.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const redirects = config.redirects ?? {};
const errors = [];
const seen = { slug: new Set(), index: new Set() };

for (const game of games) {
  const where = `games.ts "${game.slug}"`;
  for (const key of ['slug', 'index']) {
    const value = game[key];
    if (value === undefined) continue;
    if (seen[key].has(value)) errors.push(`${where}: duplicate ${key} "${value}"`);
    seen[key].add(value);
  }
  for (const key of ['image', 'clipWebm', 'clipMp4']) {
    const path = game[key];
    if (!path?.startsWith('/')) errors.push(`${where}: ${key} should be a site path, got "${path}"`);
    else if (!existsSync(`${root}public${path}`)) errors.push(`${where}: ${key} file public${path} is missing`);
  }
  const legacy = `/games/${game.slug}`;
  const target = redirects[legacy];
  if (!target) errors.push(`${where}: astro.config.mjs has no redirect for '${legacy}'`);
  else if (target !== game.href) errors.push(`${where}: redirect '${legacy}' goes to '${target}', but href is '${game.href}'`);
}

if (errors.length) {
  console.error(`Games catalog check failed:\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}
console.log(`Games catalog check passed (${games.length} games).`);
