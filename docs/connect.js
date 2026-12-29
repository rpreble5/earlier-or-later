// The WebSocket link to the computer running the game. Phones drop off Wi-Fi when they lock,
// so this keeps trying, and the server remembers who you are and where you were.
export function connect(hello, onState, onLink = () => {}) {
  let ws, timer, heard = 0;
  function open() {
    clearTimeout(timer);
    if (ws) { ws.onopen = ws.onmessage = ws.onclose = null; ws.close(); }
    const me = ws = new WebSocket(`ws${location.protocol === 'https:' ? 's' : ''}://${location.host}`);
    timer = setTimeout(open, 5000);                       // no answer: try again
    me.onopen = () => me.send(JSON.stringify(hello));
    me.onmessage = e => { clearTimeout(timer); heard = Date.now(); onLink(true); if (e.data !== 'pong') onState(JSON.parse(e.data)); };
    me.onclose = () => { onLink(false); clearTimeout(timer); timer = setTimeout(open, 1000); };
  }
  const check = () => {                                   // a link can look open but be dead, usually after a phone wakes up
    if (ws.readyState !== 1) return ws.readyState === 0 ? undefined : open();
    const asked = Date.now(); ws.send('ping');
    setTimeout(() => { if (heard < asked) { onLink(false); open(); } }, 2500);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  addEventListener('online', check);
  setInterval(() => { if (!document.hidden) check(); }, 8000);
  open();
  return m => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); else check(); };
}
