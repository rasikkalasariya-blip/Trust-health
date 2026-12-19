import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const types = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.js': 'text/javascript' };
const server = http.createServer((request, response) => {
  const requested = decodeURIComponent((request.url ?? '/').split('?')[0]);
  let file = path.join(root, requested === '/' ? 'index.html' : requested);
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html'); } catch {}
  if (!fs.existsSync(file)) { response.writeHead(404); response.end('Not found'); return; }
  response.setHeader('Content-Type', types[path.extname(file)] ?? 'application/octet-stream');
  fs.createReadStream(file).pipe(response);
});
server.listen(Number(process.env.PORT ?? 4173), '127.0.0.1', () => console.log('Health Trust site listening'));
