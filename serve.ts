// Tiny static server for local play: node serve.ts
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('./game/index.html', import.meta.url));
createServer((_req, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html); })
  .listen(8137, () => console.log('BotArena at http://127.0.0.1:8137/'));
