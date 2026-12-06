import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./docs', import.meta.url));
const types = {
  '.css': 'text/css; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
};

createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  const type = types[extname(file)];
  if (!file.startsWith(root + sep) || !type) {
    response.writeHead(404).end();
    return;
  }

  const entry = await stat(file).catch(() => null);
  if (!entry?.isFile()) {
    response.writeHead(404).end();
    return;
  }

  response.writeHead(200, { 'Content-Type': type, 'Content-Length': entry.size });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  createReadStream(file)
    .on('error', error => response.destroy(error))
    .pipe(response);
}).listen(4173, '127.0.0.1', () => {
  console.log('Christmas Wonderland · http://127.0.0.1:4173/');
});
