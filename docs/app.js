// The website. On a laptop it is the TV screen and runs the game; on a phone it is the remote.
import { CODE, host, join, newCode } from './link.js';
const $ = id => document.getElementById(id), KEY = 'earlier-or-later.';            // every site on this github.io address shares storage
const store = { get(k) { try { return localStorage.getItem(KEY + k); } catch { return null; } }, set(k, v) { try { v === null ? localStorage.removeItem(KEY + k) : localStorage.setItem(KEY + k, v); } catch {} } };
const here = location.href.split('#')[0], hash = decodeURIComponent(location.hash.slice(1)).toUpperCase();

// Keep the screen on while the game is open, where the browser allows it.
let lock = null;
const stayAwake = async () => { if (!document.hidden && !lock) try { lock = await navigator.wakeLock?.request('screen'); lock?.addEventListener('release', () => { lock = null; }); } catch {} };
document.addEventListener('visibilitychange', stayAwake); addEventListener('click', stayAwake);

async function tvScreen() {
  document.body.className = 'is-tv'; stayAwake();
  const [{ createGame, MUSIC }, { mountTV }, { default: QR }, data] = await Promise.all([import('./game.js'), import('./tv.js'), import('./vendor/qrcode.js'), fetch('cards.json?v=' + (document.documentElement.dataset.v || '')).then(r => r.json())]);
  const tv = mountTV($('tv')), old = JSON.parse(store.get('game') || 'null'), fresh = old && Date.now() - old.at < 6 * 3600e3 && old.state.players.length;
  let code, game, net, extra;
  const label = () => { $('music').textContent = tv.noise.on ? `Music: ${game.state.music}` : 'Sound is off'; $('music').hidden = !!$('hint'); };
  const show = () => { tv.render({ ...game.tvView(), ...extra }); label(); for (const l of net?.links || []) if (l.pid) l.send(game.phoneView(l.pid)); };
  const save = () => store.set('game', JSON.stringify({ at: Date.now(), code, state: JSON.parse(game.save()) }));
  async function begin(saved) {
    net?.stop(); code = saved?.code || newCode();
    game = createGame(data.cards, { ...data, saved: saved?.state });
    extra = { code, joinUrl: here.replace(/index\.html$/, ''), qr: await QR.toString(`${here}#${code}`, { type: 'svg', margin: 0, color: { dark: '#0b0b0e', light: '#0000' } }) };
    net = host(code, {
      status(s) { $('off').hidden = s !== 'offline'; if (s === 'taken') begin(null); },
      message(l, m) {
        if (m.type === 'hello') { if (typeof m.id !== 'string' || !/^[\w-]{8,64}$/.test(m.id)) return; l.pid = m.id; game.setOnline(l.pid, true); }
        else if (!l.pid || typeof m.type !== 'string') return;
        else game.do(m.type, { ...m, id: l.pid });          // a phone can only ever act as itself
        save(); show();
      },
      gone(l) { if (l.pid && ![...net.links].some(o => o.pid === l.pid)) { game.setOnline(l.pid, false); show(); } },
    });
    $('again').hidden = !saved; show();
  }
  $('again').querySelector('button').onclick = () => { store.set('game', null); begin(null); };
  // Once the sound is on, this button changes the music. It hides during a game until the mouse moves.
  let nap; addEventListener('mousemove', () => { document.body.classList.add('awake'); clearTimeout(nap); nap = setTimeout(() => document.body.classList.remove('awake'), 2500); });
  $('music').onclick = () => { if (!tv.noise.on) tv.noise.enable(); else game.do('music', { level: MUSIC[(MUSIC.indexOf(game.state.music) + 1) % MUSIC.length] }); save(); show(); };
  $('hint').onclick = () => { tv.noise.enable(); $('hint').remove(); label(); document.documentElement.requestFullscreen?.().catch(() => {}); };
  addEventListener('keydown', e => { if (e.key === 'f') document.documentElement.requestFullscreen?.(); if (e.key === 'm') { tv.noise.enable(!tv.noise.on); $('hint')?.remove(); label(); } });
  await begin(fresh ? old : null);
  setTimeout(() => { $('again').hidden = true; }, 20000);
}

async function phoneScreen(code) {
  document.body.className = 'is-phone';
  const { mountPhone } = await import('./phone.js'), root = $('phone');
  let id = store.get('player'); if (!id) { id = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join(''); store.set('player', id); }
  let phone, link;
  const ask = note => {
    root.className = 'phone'; root.innerHTML = `<h1>Enter the code on the TV</h1><p></p><form class="hand"><input id="game-code" maxlength="5" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Game code"><button class="go">Join</button></form><div class="end"><a class="quiet" href="#tv">This is the TV screen</a><a class="quiet" href="credits.html">Picture credits</a></div>`;
    root.querySelector('p').textContent = note || 'It’s five letters, on the start screen.';
    root.querySelector('form').onsubmit = e => { e.preventDefault(); const c = root.querySelector('input').value.trim().toUpperCase(); if (CODE.test(c)) { location.hash = c; go(c); } else root.querySelector('p').textContent = 'That doesn’t look right. The code is five letters.'; };
  };
  const go = c => {
    link?.stop(); phone = null; root.className = 'phone'; root.innerHTML = '<h1>Finding the TV…</h1><p>Keep the game open on the TV.</p>';
    let misses = 0;
    link = join(c, { type: 'hello', id }, s => { if (!phone) { root.innerHTML = ''; phone = mountPhone(root, m => link.send(m), { memory: store }); } phone.render(s); }, (ok, missing) => {
      $('off').hidden = ok || !phone; root.classList.toggle('lost', !ok && !!phone);       // no tapping into thin air
      if (!ok && !phone && missing && ++misses > 2) { link.stop(); ask(`Couldn’t find a game called ${c}. Check the code on the TV.`); }
    });
  };
  if (code) go(code); else ask();
}

addEventListener('hashchange', () => { const h = location.hash.slice(1).toUpperCase(); if (h === 'TV' || (document.body.className === 'is-tv' && CODE.test(h))) location.reload(); });
if (CODE.test(hash)) phoneScreen(hash); else if (hash !== 'TV' && matchMedia('(max-width: 820px)').matches) phoneScreen(); else tvScreen();
