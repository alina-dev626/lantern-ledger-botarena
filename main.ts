// Node 22 hand-in: copies game/ and screenshots/ to MAKEFUN_OUTPUT_DIR
// (default /output) and writes dossier.json, as the kit requires.
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
cpSync('game', join(out, 'game'), { recursive: true });
if (existsSync('screenshots')) cpSync('screenshots', join(out, 'screenshots'), { recursive: true });
writeFileSync(join(out, 'dossier.json'), JSON.stringify({
  title: 'BotArena: Lantern Ledger',
  competition: 'u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b',
  entry: 'game/index.html',
  summary: 'Replayable duel arena where 8 deterministic bot strategies seal bids on 30 delivery orders x2 seat-swapped legs, with hash-verified replays, a round-robin leaderboard, version comparison and a developer page with JSON export/import.',
}, null, 2));
console.log('wrote', out);
