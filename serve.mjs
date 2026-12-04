// Zero-dependency static server for the WHOLE unified AroundByte site
// (main website + all four studios, since everything now lives under
// one root). Usage: node serve.mjs [port]   (default port 8080)
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = +process.argv[2] || 8080;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.ico': 'image/x-icon',
};

http
  .createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';

    let f = path.join(root, p);

    // Directories without a trailing slash (e.g. /services/qrcode) ->
    // serve that directory's index.html, matching how each studio's
    // own hash-routed app expects to be opened.
    if (!f.startsWith(root)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
      f = path.join(f, 'index.html');
    }
    if (!fs.existsSync(f)) {
      res.writeHead(404);
      return res.end('Not found: ' + p);
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  })
  .listen(port, () => console.log('AroundByte unified site: http://localhost:' + port));
