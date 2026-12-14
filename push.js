/* =========================================================
   PUSH: notifiche e badge sull'icona (App Gian e App Staff)
   Il telefono si iscrive con la chiave pubblica; l'invio lo fa il database
   (tabella push_outbox → funzione push-send). Stesso file nelle due app.
   ========================================================= */
(function () {
  if (window.PUSH) return;
  const P = { app: null, sb: null };
  const urlB64 = (s) => { const p = '='.repeat((4 - (s.length % 4)) % 4); const b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, (c) => c.charCodeAt(0)); };
  const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const installed = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let regP = null;
  const reg = () => regP || (regP = navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready));
  const sub = async () => (await reg()).pushManager.getSubscription();
  const save = (s) => { const j = s.toJSON(); return P.sb.rpc('push_subscribe', { app: P.app, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, ua: navigator.userAgent.slice(0, 300) }); };

  async function state() {
    if (isIOS() && !installed()) return 'install';
    if (!supported()) return 'unsupported';
    if (Notification.permission === 'denied') return 'denied';
    const s = await sub().catch(() => null);
    return s && Notification.permission === 'granted' ? 'on' : 'off';
  }
  async function enable() {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') throw new Error(perm === 'denied' ? 'Permesso negato: riattivalo da Impostazioni del telefono → Notifiche.' : 'Permesso non concesso.');
    const r = await reg();
    const k = await P.sb.rpc('push_public_key');
    if (k.error || !k.data) throw new Error('Il servizio notifiche non è pronto.');
    let s = await r.pushManager.getSubscription();
    if (!s) s = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64(k.data) });
    const res = await save(s);
    if (res.error) throw new Error(res.error.message);
  }
  async function disable() {
    const s = await sub().catch(() => null);
    if (s) { await P.sb.rpc('push_unsubscribe', { endpoint: s.endpoint }); await s.unsubscribe().catch(() => {}); }
  }
  async function call(fn, args) { const r = await P.sb.rpc(fn, Object.assign({ app: P.app }, args || {})); if (r.error) throw new Error(r.error.message); return r.data; }
  const test = () => call('push_test');
  const prefs = () => call('push_prefs_get');
  const setPrefs = (p) => call('push_prefs_set', { prefs: p });
  async function seen() {
    try { if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {}); } catch (e) { /* niente */ }
    try { await P.sb.rpc('push_seen', { app: P.app }); } catch (e) { /* niente */ }
  }
  function init(o) {
    P.app = o.app; P.sb = o.client;
    if (!P.sb) return;
    if (supported()) reg().catch(() => {});
    seen();
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') seen(); });
    if (supported() && Notification.permission === 'granted') sub().then((s) => { if (s) save(s); }).catch(() => {});
  }
  window.PUSH = { init, state, enable, disable, test, prefs, setPrefs, seen, installed, isIOS };
})();
