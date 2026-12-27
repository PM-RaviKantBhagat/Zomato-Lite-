// Runs the site on this computer: node test/server.js
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { handle } from '../api/index.js';

export function start(port = 3000) {
  const server = createServer(async (req, res) => {
    if (req.url === '/baloo2.woff2') return res.end(await readFile(new URL('../public/baloo2.woff2', import.meta.url)));
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const headers = new Headers(req.headers);
    if (!headers.has('x-real-ip')) headers.set('x-real-ip', '127.0.0.1');
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const response = await handle(new Request(`http://${req.headers.host}${req.url}`, { method: req.method, headers, body }));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
if (import.meta.url === `file://${process.argv[1]}`) {
  await start();
  console.log('http://localhost:3000');
}
