import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import QRCode from 'qrcode';
import { createGame } from './docs/game.js';
import { BUCKETS, CATS } from './tools/card-list.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, 'docs');
let port = Number(process.env.PORT) || 3000;
const cards = JSON.parse(await fs.readFile(path.join(ROOT, 'data/cards.json')));
const game = createGame(cards, { cats: CATS, buckets: BUCKETS });

// The address phones should open: this computer's address on the home Wi-Fi.
function lanAddress() {
  if (process.env.HOST_IP) return process.env.HOST_IP;
  const all = Object.entries(os.networkInterfaces()).flatMap(([name, list]) => list.map(a => ({ name, ...a })))
    .filter(a => a.family === 'IPv4' && !a.internal);
  const score = a => (/^(en|wl|eth|wi-?fi)/i.test(a.name) ? 2 : 0) + (/^192\.168\./.test(a.address) ? 1 : 0) - (/docker|veth|br-|utun|tun|vmnet|vbox|vethernet/i.test(a.name) ? 4 : 0);
  return all.sort((a, b) => score(b) - score(a))[0]?.address || 'localhost';
}
let joinUrl, qr;

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const server = http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/phone.html';
    if (p === '/tv') p = '/tv.html';
    const file = path.join(PUBLIC, path.normalize(p));
    if (!file.startsWith(PUBLIC + path.sep)) throw 0;
    const body = await fs.readFile(file);
    const ext = path.extname(file);
    res.writeHead(200, { 'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': /jpg|webp|woff2/.test(ext) ? 'max-age=86400' : 'no-cache' });
    res.end(body);
  } catch { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found'); }
});

const wss = new WebSocketServer({ server, maxPayload: 4096 });
const send = ws => ws.readyState === 1 && ws.send(JSON.stringify(ws.tv ? { ...game.tvView(), joinUrl, qr } : game.phoneView(ws.pid)));
const sendAll = () => wss.clients.forEach(send);
wss.on('connection', ws => {
  ws.alive = true;
  ws.on('pong', () => { ws.alive = true; });
  ws.on('error', () => {});
  ws.on('message', raw => {
    if (String(raw) === 'ping') return ws.send('pong');
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (m.type === 'tv') { ws.tv = true; return send(ws); }
    if (m.type === 'hello') {
      if (typeof m.id !== 'string' || !/^[\w-]{8,64}$/.test(m.id)) return;
      ws.pid = m.id; game.setOnline(ws.pid, true); return sendAll();
    }
    if (!ws.pid || typeof m.type !== 'string') return;
    game.do(m.type, { ...m, id: ws.pid });   // a phone can only ever act as itself
    sendAll();
  });
  ws.on('close', () => {
    if (!ws.pid || [...wss.clients].some(o => o !== ws && o.pid === ws.pid && o.readyState === 1)) return;
    game.setOnline(ws.pid, false); sendAll();
  });
});
setInterval(() => wss.clients.forEach(ws => { if (!ws.alive) return ws.terminate(); ws.alive = false; ws.ping(); }), 10000);

// If the usual port is taken, use the next one.
wss.on('error', () => {});
server.on('error', e => { if (e.code === 'EADDRINUSE' && port < 3050) server.listen(++port); else { console.error(e.message); process.exit(1); } });
server.on('listening', async () => {
  joinUrl = `http://${lanAddress()}:${port}`;
  qr = await QRCode.toString(joinUrl, { type: 'svg', margin: 0, color: { dark: '#0b0b0e', light: '#0000' } });
  sendAll();
  console.log(`\n  TV:      ${joinUrl}/tv\n  Phones:  ${joinUrl}\n\n  Everyone needs to be on the same Wi-Fi. ${cards.length} cards loaded.\n  Keep this window open while you play. Close it to stop the game.\n`);
  if (process.argv.includes('--open')) {
    const [cmd, args] = { darwin: ['open', []], win32: ['cmd', ['/c', 'start', '']] }[process.platform] || ['xdg-open', []];
    spawn(cmd, [...args, `http://localhost:${port}/tv`], { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
  }
});
server.listen(port);
