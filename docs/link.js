// Links phones straight to the TV page, with no server of our own. The free PeerJS service only
// introduces them to each other; after that the game travels directly between the two.
import { Peer } from './vendor/peerjs.js';
const NAME = 'earlier-or-later-', BEAT = 3500, DEAD = 12000;
export const CODE = /^[BCDFGHJKLMNPQRSTVWXZ]{5}$/;
export const newCode = () => [...crypto.getRandomValues(new Uint8Array(5))].map(n => 'BCDFGHJKLMNPQRSTVWXZ'[n % 20]).join('');

// On the TV. `on` gets: status(text), message(link, data), gone(link)
export function host(code, on) {
  let peer, taken = 0, stopped = false; const links = new Set();
  const drop = l => { if (links.delete(l)) { try { l.conn.close(); } catch {} on.gone(l); } };
  function open() {
    if (stopped) return;
    peer = new Peer(NAME + code.toLowerCase());
    const mine = peer, again = ms => setTimeout(() => { if (stopped || peer !== mine) return; mine.destroyed ? open() : mine.disconnected && mine.reconnect(); }, ms);
    peer.on('open', () => { taken = 0; on.status('ready'); });
    peer.on('connection', conn => {
      const l = { conn, heard: Date.now(), send: m => { if (conn.open) conn.send(JSON.stringify(m)); } };
      links.add(l);
      conn.on('data', raw => {
        l.heard = Date.now();
        if (typeof raw !== 'string' || raw.length > 4096) return;
        if (raw === 'ping') return conn.send('pong');
        let m; try { m = JSON.parse(raw); } catch { return; }
        if (m && typeof m === 'object') on.message(l, m);
      });
      conn.on('close', () => drop(l)); conn.on('error', () => drop(l));
    });
    peer.on('disconnected', () => { if (!stopped) { on.status('offline'); again(1500); } });   // phones already linked keep playing
    peer.on('error', e => {
      if (e.type === 'unavailable-id') { if (++taken > 7) return on.status('taken'); return again(1500); }   // our own old page, still letting go
      if (e.type !== 'peer-unavailable') { on.status('offline'); again(2500); }
    });
  }
  open();
  const beat = setInterval(() => { for (const l of links) if (Date.now() - l.heard > DEAD) drop(l); }, 2000);
  addEventListener('pagehide', () => peer.destroy());
  addEventListener('pageshow', e => { if (e.persisted) open(); });
  return { links, stop() { stopped = true; clearInterval(beat); peer.destroy(); } };
}

// On a phone. Keeps trying until it gets through, and again whenever the phone wakes up.
export function join(code, hello, onState, onLink) {
  let peer, conn, timer, heard = 0, run = 0, stopped = false;
  function open() {
    clearTimeout(timer); if (stopped) return;
    const me = ++run; peer?.destroy(); conn = null; peer = new Peer();
    const retry = ms => { if (me !== run) return; clearTimeout(timer); timer = setTimeout(open, ms); };
    retry(12000);
    peer.on('open', () => {
      if (me !== run) return;
      const c = conn = peer.connect(NAME + code.toLowerCase(), { reliable: true });
      c.on('open', () => { if (me === run) { heard = Date.now(); c.send(JSON.stringify(hello)); } });
      c.on('data', raw => { if (me !== run) return; clearTimeout(timer); heard = Date.now(); onLink(true); if (raw !== 'pong') onState(JSON.parse(raw)); });
      c.on('close', () => { if (me === run) { onLink(false); retry(800); } });
    });
    peer.on('error', e => { if (me !== run) return; onLink(false, e.type === 'peer-unavailable'); retry(2500); });
  }
  const check = () => { if (!document.hidden && conn?.open && Date.now() - heard > 9000) { onLink(false); open(); } else if (!document.hidden && conn?.open) conn.send('ping'); };
  const beat = setInterval(check, BEAT);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - heard > BEAT * 2) { onLink(false); open(); } });
  addEventListener('online', open);
  open();
  return { send(m) { if (conn?.open) conn.send(JSON.stringify(m)); }, stop() { stopped = true; run++; clearInterval(beat); clearTimeout(timer); peer?.destroy(); } };
}
