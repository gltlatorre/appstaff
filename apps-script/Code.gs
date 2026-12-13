/**
 * Staff PDG Young — script Google (Apps Script) tra il sito e i dati di App Gian.
 *
 * - Staff ed eventi: letti da app-gian-dati.json (cartella Drive "App Gian"). Mai economia, diario, note o altro.
 * - Credenziali: scheda "Accessi" del foglio. Le password non vengono salvate: solo Sale e Hash.
 * - Livello "responsabile" (colonna Livello): vede tutti gli eventi e può modificarli (date, luogo, programma,
 *   ruoli, assegnazioni, to-do) e i ruoli generali (Componenti → Ruoli di App Gian: descrizione, chi ne fa parte, referenti).
 * - Scheda Ruoli del foglio: descrizione e referente dei ruoli degli EVENTI (Evento = nome dell'evento). Lo staff vede i propri eventi e può solo spuntare/aggiungere to-do.
 * - Le modifiche vengono scritte in app-gian-dati.json, così compaiono in App Gian.
 *
 * Installazione (account di Gian):
 *  1. Foglio "Area Staff – Accessi" → Estensioni → Apps Script → incolla questo file → salva.
 *  2. Esegui "setup" (autorizza). Nel registro: "Trovato app-gian-dati.json: N persone…".
 *  3. Esegui il deployment → Nuovo deployment → App web · Esegui come: Me · Accesso: Chiunque. L'URL /exec va in index.html.
 *  Modifiche: Gestisci deployment → Modifica → Nuova versione.
 */

const DATA_FOLDER_ID = '1dJc-zPvKH0evfTmUxoLNB8gJ6tHvY286';
const DATA_FILE = 'app-gian-dati.json';
const EVENT_NAMES = { conf: 'PDG Young Conf', summer11: 'Summer Camp 11+', summer14: 'Summer Camp 14+', summer18: 'Summer Camp 18+', wintercamp: 'Winter Camp' };
const TOKEN_GIORNI = 30;
const ITER = 1000;

const SCHEDE = {
  Accessi:  ['Nome', 'Cognome', 'ID staff', 'Username', 'Hash', 'Sale', 'Registrato il', 'Livello'],
  Ruoli:    ['Evento', 'Ruolo', 'Descrizione', 'Referente'],
  Permessi: ['Evento', 'Persona', 'Accesso']
};

/* ---------- installazione ---------- */
function setup() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(SCHEDE).forEach(nome => {
    let sh = ss.getSheetByName(nome);
    if (!sh) sh = ss.insertSheet(nome);
    const h = SCHEDE[nome];
    const att = sh.getLastRow() ? sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(String) : [];
    h.forEach((col, i) => { if (att.indexOf(col) < 0) sh.getRange(1, i + 1).setValue(col).setFontWeight('bold'); });
    sh.setFrozenRows(1);
  });
  segreto_();
  const st = statoApp_().stato;
  Logger.log('Trovato ' + DATA_FILE + ': ' + (st.staff || []).length + ' persone, eventi: ' + Object.keys(st.events || {}).join(', '));
}

/* ---------- ingresso ---------- */
function doGet() { return out_({ ok: true, msg: 'Staff PDG Young: servizio attivo' }); }

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, err: 'Richiesta non valida.' }); }
  const azioni = { register, login, data, password, todoSet, todoAdd, todoDel, evPatch, info, genPatch };
  const fn = azioni[req.action];
  if (!fn) return out_({ ok: false, err: 'Azione sconosciuta.' });
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    return out_(fn(req));
  } catch (x) {
    return out_({ ok: false, err: x.utente ? x.message : 'Errore del server: ' + (x.message || x), code: x.codice || '' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------- accesso ---------- */
function register(req) {
  const nome = pulisci_(req.nome), cognome = pulisci_(req.cognome), chi = norm_(nome + ' ' + cognome);
  const user = norm_(req.username), pw = String(req.password || '');
  if (!nome || !cognome) errore_('Scrivi nome e cognome.');
  if (!/^[a-z0-9._-]{3,30}$/.test(user)) errore_('Il nome utente deve avere da 3 a 30 caratteri: lettere, numeri, punto, trattino.');
  if (pw.length < 8) errore_('La password deve avere almeno 8 caratteri.');
  troppiTentativi_('reg:' + chi);

  const acc = tabella_('Accessi');
  const riga = acc.righe.find(r => norm_(r.Nome + ' ' + r.Cognome) === chi);
  const persona = (statoApp_().stato.staff || []).find(p => norm_(p.firstName + ' ' + p.lastName) === chi);
  if (!riga && !persona) { segnaTentativo_('reg:' + chi); errore_('Non trovo "' + nome + ' ' + cognome + '" nello staff. Scrivilo come te l’ha registrato Gian, oppure chiedigli di aggiungerti.'); }
  if ((riga && riga.Username) || (persona && acc.righe.some(r => r.Username && String(r['ID staff']) === String(persona.id))))
    errore_('Per questa persona il primo accesso è già stato fatto. Accedi con il tuo nome utente, o chiedi a Gian di azzerarlo.');
  if (acc.righe.some(r => norm_(r.Username) === user)) errore_('Questo nome utente è già usato. Scegline un altro.');

  const sale = Utilities.getUuid();
  const val = { Nome: persona ? pulisci_(persona.firstName) : riga ? pulisci_(riga.Nome) : nome, Cognome: persona ? pulisci_(persona.lastName) : riga ? pulisci_(riga.Cognome) : cognome,
    'ID staff': persona ? String(persona.id) : '', Username: user, Hash: hash_(pw, sale), Sale: sale, 'Registrato il': new Date() };
  if (riga) scrivi_(acc, riga, val); else acc.sh.appendRow(acc.intest.map(h => h in val ? val[h] : ''));
  return Object.assign({ ok: true, token: token_(user) }, dati_(account_(user)));
}

function login(req) {
  const user = norm_(req.username), pw = String(req.password || '');
  troppiTentativi_('log:' + user);
  const riga = tabella_('Accessi').righe.find(r => r.Username && norm_(r.Username) === user);
  if (!riga || hash_(pw, String(riga.Sale)) !== String(riga.Hash)) { segnaTentativo_('log:' + user); errore_('Nome utente o password non corretti.'); }
  return Object.assign({ ok: true, token: token_(user) }, dati_(account_(user)));
}

function data(req) { return Object.assign({ ok: true }, dati_(utente_(req.token))); }

function password(req) {
  const a = utente_(req.token), nuova = String(req.nuova || '');
  if (nuova.length < 8) errore_('La nuova password deve avere almeno 8 caratteri.');
  troppiTentativi_('pw:' + a.username);
  const acc = tabella_('Accessi'), riga = acc.righe.find(r => norm_(r.Username) === a.username);
  if (hash_(String(req.vecchia || ''), String(riga.Sale)) !== String(riga.Hash)) { segnaTentativo_('pw:' + a.username); errore_('La password attuale non è corretta.'); }
  const sale = Utilities.getUuid();
  scrivi_(acc, riga, { Hash: hash_(nuova, sale), Sale: sale });
  return { ok: true };
}

/* ---------- to-do (staff con permesso e responsabili) ---------- */
function todoSet(req) {
  return modificaEvento_(utente_(req.token), req.evento, e => {
    const t = (e.todo || []).find(x => String(x.id) === String(req.id));
    if (!t) errore_('Questa cosa da fare non esiste più. Aggiorna la pagina.');
    t.done = !!req.done;
    return { ok: true };
  });
}
function todoAdd(req) {
  const testo = pulisci_(req.testo).slice(0, 120);
  if (!testo) errore_('Scrivi cosa c’è da fare.');
  if (['compra', 'porta'].indexOf(req.kind) < 0) errore_('Scegli se è da comprare o da portare.');
  return modificaEvento_(utente_(req.token), req.evento, e => {
    const nuovo = { id: uid_(), text: testo, kind: req.kind, done: false };
    (e.todo = e.todo || []).push(nuovo);
    return { ok: true, id: nuovo.id };
  });
}
function todoDel(req) {
  return modificaEvento_(utente_(req.token), req.evento, e => {
    e.todo = (e.todo || []).filter(x => String(x.id) !== String(req.id));
    return { ok: true };
  });
}

/* ---------- modifiche complete (solo responsabili) ---------- */
function evPatch(req) {
  const a = utente_(req.token);
  if (!a.admin) errore_('Solo i responsabili possono modificare gli eventi.');
  const p = req.patch || {};
  return modificaEvento_(a, req.evento, e => {
    ['start', 'end'].forEach(k => { if (k in p) { if (p[k] && !/^\d{4}-\d{2}-\d{2}$/.test(p[k])) errore_('Data non valida.'); e[k] = p[k] || ''; } });
    if ('place' in p) e.place = pulisci_(p.place).slice(0, 120);
    if ('program' in p) e.program = lista_(p.program, m => m && m.id && typeof m.title === 'string');
    if ('roles' in p) e.roles = lista_(p.roles, r => r && r.id && r.name).map(r => ({ id: String(r.id), name: pulisci_(r.name).slice(0, 60) }));
    if ('todo' in p) e.todo = lista_(p.todo, t => t && t.id && typeof t.text === 'string');
    e.staff = e.staff || {}; e.staff.roles = e.staff.roles || {}; e.staff.excluded = e.staff.excluded || {}; e.staff.external = e.staff.external || [];
    if ('sroles' in p) {
      Object.keys(e.staff.roles).forEach(k => { if (k.indexOf('s:') === 0) delete e.staff.roles[k]; });
      Object.keys(p.sroles || {}).forEach(id => { const l = (p.sroles[id] || []).map(String); if (l.length) e.staff.roles['s:' + id] = l; });
    }
    if ('excluded' in p) { e.staff.excluded = {}; Object.keys(p.excluded || {}).forEach(id => { if (p.excluded[id]) e.staff.excluded[id] = true; }); }
    return { ok: true };
  }, true);
}

/* Ruoli generali (Componenti → Ruoli di App Gian): state.staffRoles = [{id, name, desc}], p.services = [{roleId, lead}]. */
function genPatch(req) {
  const a = utente_(req.token);
  if (!a.admin) errore_('Solo i responsabili possono modificare i ruoli.');
  const app = statoApp_(), st = app.stato, p = req.patch || {};
  if ('staffRoles' in p) st.staffRoles = lista_(p.staffRoles, r => r && r.id && r.name).map(r => ({ id: String(r.id), name: pulisci_(r.name).slice(0, 60), desc: String(r.desc || '').slice(0, 500) }));
  const validi = (st.staffRoles || []).map(r => r.id);
  if ('services' in p) (st.staff || []).forEach(x => {
    const l = p.services[String(x.id)];
    if (Array.isArray(l)) x.services = l.filter(s => s && validi.indexOf(String(s.roleId)) >= 0).map(s => ({ roleId: String(s.roleId), lead: !!s.lead }));
    else if ('staffRoles' in p && Array.isArray(x.services)) x.services = x.services.filter(s => validi.indexOf(String(s.roleId)) >= 0);
  });
  if (app.file.getLastUpdated().getTime() !== app.modificato) errore_('App Gian ha appena salvato: riprova tra un attimo.');
  app.file.setContent(JSON.stringify(st));
  return { ok: true };
}

function info(req) {
  const a = utente_(req.token);
  if (!a.admin) errore_('Solo i responsabili possono modificare i ruoli.');
  const t = tabella_('Ruoli'), ev = pulisci_(req.evento);
  (req.items || []).forEach(it => {
    const r = pulisci_(it.r); if (!r) return;
    const riga = t.righe.find(x => norm_(x.Ruolo) === norm_(r) && norm_(x.Evento) === norm_(ev));
    const val = { Evento: ev, Ruolo: r, Descrizione: String(it.d || '').slice(0, 500), Referente: pulisci_(it.ref) };
    if (riga) scrivi_(t, riga, val); else if (val.Descrizione || val.Referente) t.sh.appendRow(t.intest.map(h => h in val ? val[h] : ''));
  });
  return { ok: true };
}

/* Legge il file, applica la modifica e lo riscrive solo se nel frattempo nessuno l'ha cambiato. */
function modificaEvento_(a, eventoId, fn, creaSeManca) {
  const app = statoApp_(), evs = app.stato.events = app.stato.events || {};
  let e = evs[eventoId];
  if (!e && creaSeManca && EVENT_NAMES[eventoId]) e = evs[eventoId] = { id: eventoId, name: EVENT_NAMES[eventoId], program: [], roles: [], todo: [], todoAreas: [], staff: { excluded: {}, external: [], roles: {} } };
  if (!e) errore_('Evento non trovato. Aggiorna la pagina.');
  const acc = a.admin ? 'modifica' : accesso_(a, eventoId, e, app.stato);
  if (acc === 'nessuno') errore_('Non hai accesso a questo evento.');
  if (acc === 'visualizza') errore_('Per questo evento hai solo la visualizzazione.');
  const res = fn(e);
  if (app.file.getLastUpdated().getTime() !== app.modificato) errore_('App Gian ha appena salvato: riprova tra un attimo.');
  app.file.setContent(JSON.stringify(app.stato));
  return res;
}

/* ---------- dati per il sito ---------- */
function dati_(a) {
  const st = statoApp_().stato, staff = st.staff || [], evs = st.events || {};
  const ids = a.admin ? unici_(Object.keys(EVENT_NAMES).concat(Object.keys(evs))) : Object.keys(evs);
  const events = ids.map(id => {
    const e = evs[id] || { id: id, name: EVENT_NAMES[id] };
    if (!a.admin && !e.start) return null;
    const acc = a.admin ? 'modifica' : accesso_(a, id, e, st);
    if (acc === 'nessuno') return null;
    const sr = {}, rs = (e.staff && e.staff.roles) || {};
    Object.keys(rs).forEach(k => { if (k.indexOf('s:') === 0) sr[k.slice(2)] = rs[k]; });
    return { id: id, name: e.name || EVENT_NAMES[id] || id, start: e.start || '', end: e.end || '', place: e.place || '',
      program: e.program || [], roles: e.roles || [], sroles: sr, excluded: (e.staff && e.staff.excluded) || {},
      todo: e.todo || [], edit: acc === 'modifica' };
  }).filter(Boolean);
  return {
    me: (() => {
      /* Dati personali: solo i propri (data di nascita, Responsabile/Assistente, sesso), mai quelli degli altri. */
      const io = staff.find(p => String(p.id) === a.staffId) || (a.admin ? staff.find(p => norm_(p.firstName + ' ' + p.lastName) === norm_(a.n + ' ' + a.c)) : null) || {};
      return { id: a.username, n: a.n, c: a.c, admin: a.admin, staffId: a.staffId, birth: String(io.birth || ''), role: String(io.role || ''), sex: String(io.sex || '') };
    })(),
    staff: staff.map(p => ({ id: String(p.id), n: pulisci_(p.firstName), c: pulisci_(p.lastName), services: (p.services || []).map(x => ({ roleId: String(x.roleId), lead: !!x.lead })),
      photo: typeof p.photo === 'string' && /^data:image\/(png|jpe?g|webp|gif);base64,/.test(p.photo) && p.photo.length < 300000 ? p.photo : '' })),
    staffRoles: (st.staffRoles || []).map(r => ({ id: String(r.id), name: String(r.name || ''), desc: String(r.desc || '') })),
    events: events,
    info: tabella_('Ruoli').righe.filter(r => r.Ruolo).map(r => ({ e: pulisci_(r.Evento), r: pulisci_(r.Ruolo), d: String(r.Descrizione || ''), ref: pulisci_(r.Referente) }))
  };
}

function accesso_(a, eventoId, e, st) {
  if (!a.staffId) return 'nessuno';
  if (e.staff && e.staff.excluded && e.staff.excluded[a.staffId]) return 'nessuno';
  const chi = norm_(a.n + ' ' + a.c), nomeEv = norm_(e.name || EVENT_NAMES[eventoId] || eventoId);
  const righe = tabella_('Permessi').righe.filter(r => norm_(r.Persona) === chi);
  const r = righe.find(x => [nomeEv, norm_(eventoId)].indexOf(norm_(x.Evento)) >= 0) || righe.find(x => !x.Evento);
  const v = r ? norm_(r.Accesso) : '';
  return v === 'nessuno' ? 'nessuno' : v === 'visualizza' ? 'visualizza' : 'modifica';
}

function account_(user) {
  const r = tabella_('Accessi').righe.find(x => x.Username && norm_(x.Username) === user);
  if (!r) errore_('Accesso azzerato. Rifai il primo accesso.', 'auth');
  const a = { username: user, n: pulisci_(r.Nome), c: pulisci_(r.Cognome), staffId: String(r['ID staff'] || ''), admin: norm_(r.Livello) === 'responsabile' };
  if (!a.admin && !(statoApp_().stato.staff || []).some(p => String(p.id) === a.staffId)) errore_('Non fai più parte dello staff. Parla con Gian.', 'auth');
  return a;
}

function statoApp_() {
  const files = DriveApp.getFolderById(DATA_FOLDER_ID).getFilesByName(DATA_FILE);
  if (!files.hasNext()) errore_('Dati di App Gian non trovati. Avvisa Gian.');
  const file = files.next();
  const modificato = file.getLastUpdated().getTime();
  let stato = JSON.parse(file.getBlob().getDataAsString('UTF-8'));
  if (stato && stato.state && !stato.staff) stato = stato.state;
  return { file: file, stato: stato, modificato: modificato };
}

/* ---------- token di sessione firmati ---------- */
function token_(user) {
  const corpo = Utilities.base64EncodeWebSafe(JSON.stringify({ u: user, e: Date.now() + TOKEN_GIORNI * 864e5 }), Utilities.Charset.UTF_8);
  return corpo + '.' + firma_(corpo);
}
function utente_(tok) {
  const parti = String(tok || '').split('.');
  if (!parti[0] || parti[1] !== firma_(parti[0])) errore_('Sessione non valida. Accedi di nuovo.', 'auth');
  const d = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(parti[0])).getDataAsString('UTF-8'));
  if (d.e < Date.now()) errore_('Sessione scaduta. Accedi di nuovo.', 'auth');
  return account_(d.u);
}
function firma_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, segreto_())); }
function segreto_() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty('SEGRETO');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('SEGRETO', s); }
  return s;
}
function hash_(pw, sale) {
  let h = sale + ':' + pw;
  for (let i = 0; i < ITER; i++) h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h + sale, Utilities.Charset.UTF_8));
  return h;
}

/* ---------- limite ai tentativi sbagliati: 8 ogni 15 minuti ---------- */
function troppiTentativi_(k) { if (Number(CacheService.getScriptCache().get(k) || 0) >= 8) errore_('Troppi tentativi. Riprova tra 15 minuti.'); }
function segnaTentativo_(k) { const c = CacheService.getScriptCache(); c.put(k, String(Number(c.get(k) || 0) + 1), 900); }

/* ---------- utilità ---------- */
function tabella_(nome) {
  const sh = SpreadsheetApp.getActive().getSheetByName(nome);
  if (!sh) errore_('Manca la scheda "' + nome + '" nel foglio. Esegui setup.');
  const v = sh.getDataRange().getValues(), intest = (v.shift() || []).map(h => String(h).trim());
  return { sh: sh, intest: intest, righe: v.map((r, i) => { const o = { _riga: i + 2 }; intest.forEach((h, j) => o[h] = r[j]); return o; }) };
}
function scrivi_(t, riga, val) {
  Object.keys(val).forEach(k => { const c = t.intest.indexOf(k); if (c >= 0) t.sh.getRange(riga._riga, c + 1).setValue(val[k]); });
}
function lista_(v, ok) { if (!Array.isArray(v)) errore_('Dati non validi.'); return v.filter(ok).slice(0, 500); }
function unici_(l) { return l.filter((x, i) => l.indexOf(x) === i); }
function uid_() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function pulisci_(s) { return String(s == null ? '' : s).trim().replace(/\s+/g, ' '); }
function norm_(s) { return pulisci_(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function errore_(msg, codice) { const e = new Error(msg); e.utente = true; e.codice = codice; throw e; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
