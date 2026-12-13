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
const CENSUS_API = 'https://script.google.com/macros/s/AKfycbxGLSY85B-N2n8ev78JmZFCUvrv4IYV_tVLToYXd6QN24PleYkMumJbyylqTbtZ7pe1/exec'; // script «Inserimento Grace Lab» (senza telefoni ed email)
const AUDIO_CARTELLA = 'Staff PDG Young – Note audio'; // dentro la cartella App Gian, privata
const TRASCRIVE_USER = 'gianluca.latorre'; // solo lui avvia trascrizione e riassunto con Claude
const ITER = 1000;

const SCHEDE = {
  Accessi:  ['Nome', 'Cognome', 'ID staff', 'Username', 'Hash', 'Sale', 'Registrato il', 'Livello'],
  Ruoli:    ['Evento', 'Ruolo', 'Descrizione', 'Referente'],
  Permessi: ['Evento', 'Persona', 'Accesso'],
  Letture:  ['Username', 'Letti']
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
  const azioni = { register, login, data, password, todoSet, todoAdd, todoDel, evPatch, info, genPatch, resAdd, sigAdd, resRead, audio };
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
      return { id: a.username, n: a.n, c: a.c, admin: a.admin, trascrive: a.username === TRASCRIVE_USER, staffId: a.staffId, birth: String(io.birth || ''), role: String(io.role || ''), sex: String(io.sex || '') };
    })(),
    staff: staff.map(p => ({ id: String(p.id), n: pulisci_(p.firstName), c: pulisci_(p.lastName), services: (p.services || []).map(x => ({ roleId: String(x.roleId), lead: !!x.lead })),
      photo: typeof p.photo === 'string' && /^data:image\/(png|jpe?g|webp|gif);base64,/.test(p.photo) && p.photo.length < 300000 ? p.photo : '' })),
    staffRoles: (st.staffRoles || []).map(r => ({ id: String(r.id), name: String(r.name || ''), desc: String(r.desc || '') })),
    events: events,
    res: resoconti_(a, st),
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

/* =====================================================================
   RESOCONTI
   - Grace Lab e membri: dal Censimento (API dello script Inserimento, senza telefoni ed email).
   - Chi segue chi: Struttura di App Gian (state.structure.links: 'lab:<id>' o 'man:<id>' → id staff, oppure 'top').
   - Resoconto mensile dello staff: state.reports {id, staffId, date, short, long, audioId, dur, created, by}.
   - Resoconti sui responsabili: state.structure.reports {id, key, date, short, long, audioId, dur, created, by}.
   - Segnalazioni sui membri: state.segnalazioni {id, key ('s:<staff>' o 'lab:<id>'), member, memberName, date, text, by, created}.
   - Letture (per i responsabili): scheda «Letture» del foglio.
   ===================================================================== */
const FREQ_K = { sempre: 'sempre', spesso: 'spesso', 'a volte': 'avolte', avolte: 'avolte', raramente: 'raramente', mai: 'mai' };
function censimento_() {
  const c = CacheService.getScriptCache(), k = 'census-v3';
  const hit = c.get(k); if (hit) return JSON.parse(hit);
  let labs = [];
  try {
    const key = PropertiesService.getScriptProperties().getProperty('CENSUS_KEY'); /* chiave «inserimenti» dello script Inserimento: senza, l'API dà solo i nomi */
    if (!key) return [];
    const r = UrlFetchApp.fetch(CENSUS_API, { method: 'post', contentType: 'text/plain;charset=utf-8', payload: JSON.stringify({ action: 'census', key: key }), muteHttpExceptions: true, followRedirects: true });
    const j0 = JSON.parse(r.getContentText()), j = (j0 && j0.data) || j0; /* l'API risponde {ok, data: {labs}} */
    labs = (j.labs || []).map(l => ({
      id: String(l.id), leader: { n: pulisci_(l.leader && l.leader.firstName), c: pulisci_(l.leader && l.leader.lastName) },
      day: pulisci_(l.day), place: pulisci_(l.place),
      members: (l.members || []).map((m, i) => ({ id: String(m.id || (l.id + '-' + norm_(m.firstName + '-' + m.lastName).replace(/\s+/g, '-'))),
        n: pulisci_(m.firstName), c: pulisci_(m.lastName), age: m.age || eta_(m.birth), freq: m.neofita ? '' : (FREQ_K[norm_(m.freq)] || '') }))
    }));
  } catch (e) { labs = []; }
  const txt = JSON.stringify(labs); if (labs.length && txt.length < 95000) c.put(k, txt, 600);
  return labs;
}
function eta_(b) { if (!b) return ''; const d = new Date(b); if (isNaN(d)) return ''; const t = new Date(); let a = t.getFullYear() - d.getFullYear(); if (t < new Date(t.getFullYear(), d.getMonth(), d.getDate())) a--; return a; }
function labDi_(labs, n, c) { const k1 = norm_(n + ' ' + c), k2 = norm_(c + ' ' + n); return labs.find(l => [k1, k2].indexOf(norm_(l.leader.n + ' ' + l.leader.c)) >= 0) || null; }
function strutturaApp_(st) { const s = st.structure = st.structure || {}; s.links = s.links || {}; s.manual = s.manual || []; s.reports = s.reports || []; st.reports = st.reports || []; st.segnalazioni = st.segnalazioni || []; return s; }
/* Responsabili di Grace Lab nella Struttura (esclusi quelli che sono nello staff), con chi li segue */
function responsabili_(st, labs) {
  const s = strutturaApp_(st), staff = st.staff || [];
  const nello = new Set(staff.reduce((a, p) => a.concat([norm_(p.firstName + ' ' + p.lastName), norm_(p.lastName + ' ' + p.firstName)]), []));
  const out = {};
  labs.forEach(l => { const k = norm_(l.leader.n + ' ' + l.leader.c); if (nello.has(k)) return; out['lab:' + l.id] = { key: 'lab:' + l.id, name: (l.leader.n + ' ' + l.leader.c).trim(), lab: l, owner: String(s.links['lab:' + l.id] || '') }; });
  s.manual.forEach(m => { out['man:' + m.id] = { key: 'man:' + m.id, name: pulisci_(m.name), lab: null, owner: String(s.links['man:' + m.id] || '') }; });
  return out;
}
const pubRes_ = r => ({ id: String(r.id), date: String(r.date || ''), short: String(r.short || ''), long: String(r.long || ''), audioId: String(r.audioId || ''), dur: Number(r.dur || 0) });
const labPub_ = l => l ? { id: l.id, day: l.day, place: l.place, members: l.members } : null;
function resoconti_(a, st) {
  const labs = censimento_(), s = strutturaApp_(st), resp = responsabili_(st, labs), staff = st.staff || [];
  const repStaff = id => st.reports.filter(r => String(r.staffId) === String(id)).map(pubRes_);
  const repKey = k => s.reports.filter(r => r.key === k).map(pubRes_);
  if (a.admin) {
    const letti = lettureDi_(a.username);
    return { admin: true,
      staff: staff.map(p => ({ id: String(p.id), lab: labPub_(labDi_(labs, p.firstName, p.lastName)), reports: repStaff(p.id),
        leaders: Object.keys(resp).filter(k => resp[k].owner === String(p.id)) })),
      leaders: Object.keys(resp).reduce((o, k) => { const x = resp[k]; o[k] = { key: k, name: x.name, lab: labPub_(x.lab), owner: x.owner, reports: repKey(k) }; return o; }, {}),
      direct: Object.keys(resp).filter(k => resp[k].owner === 'top'),
      signals: st.segnalazioni.map(x => ({ id: String(x.id), key: x.key, member: x.member, memberName: x.memberName, date: x.date, text: x.text })),
      read: letti };
  }
  const io = staff.find(p => String(p.id) === a.staffId); if (!io) return { mine: { lab: null, reports: [] }, assigned: [], signals: [] };
  const mio = labDi_(labs, io.firstName, io.lastName);
  return {
    mine: { lab: labPub_(mio), reports: repStaff(io.id) },
    assigned: Object.keys(resp).filter(k => resp[k].owner === String(io.id)).map(k => ({ key: k, name: resp[k].name, lab: labPub_(resp[k].lab), reports: repKey(k) })),
    /* Lo staff vede solo le segnalazioni che ha scritto lui */
    signals: st.segnalazioni.filter(x => x.by === a.username).map(x => ({ id: String(x.id), key: x.key === 's:' + io.id ? 'me' : x.key, member: x.member, memberName: x.memberName, date: x.date, text: x.text }))
  };
}
/* Chi può scrivere su un soggetto: 'me' (il proprio Grace Lab), un responsabile che segue, oppure i responsabili (tutto) */
function soggetto_(a, st, key) {
  const labs = censimento_(), resp = responsabili_(st, labs), staff = st.staff || [];
  if (key === 'me' || key.indexOf('s:') === 0) {
    const id = key === 'me' ? a.staffId : key.slice(2);
    if (!a.admin && id !== a.staffId) errore_('Non puoi scrivere qui.');
    const p = staff.find(x => String(x.id) === String(id)); if (!p) errore_('Componente non trovato.');
    return { tipo: 'staff', staffId: String(p.id), key: 's:' + p.id, lab: labDi_(labs, p.firstName, p.lastName) };
  }
  const x = resp[key]; if (!x) errore_('Responsabile non trovato. Aggiorna la pagina.');
  if (!a.admin && x.owner !== a.staffId) errore_('Questo responsabile non è assegnato a te.');
  return { tipo: 'leader', key: key, lab: x.lab };
}
function resAdd(req) {
  const a = utente_(req.token), it = req.item || {};
  const testo = String(it.text || '').trim().slice(0, 20000);
  if (!testo && !(it.audio && it.audio.b64)) errore_('Scrivi il resoconto oppure registra una nota audio.');
  const date = /^\d{4}-\d{2}-\d{2}$/.test(it.date) ? it.date : Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const app = statoApp_(), st = app.stato, s = strutturaApp_(st), sog = soggetto_(a, st, String(req.key || ''));
  const id = uid_();
  let audioId = '';
  if (it.audio && it.audio.b64) {
    const mime = /^audio\/[a-z0-9.+-]+/.test(it.audio.mime) ? it.audio.mime.split(';')[0] : 'audio/mp4';
    const byt = Utilities.base64Decode(it.audio.b64); if (byt.length > 15e6) errore_('La nota audio è troppo lunga.');
    const ext = { 'audio/mp4': 'm4a', 'audio/webm': 'webm', 'audio/mpeg': 'mp3', 'audio/wav': 'wav', 'audio/x-m4a': 'm4a', 'audio/aac': 'aac', 'audio/ogg': 'ogg' }[mime] || 'audio';
    audioId = cartellaAudio_().createFile(Utilities.newBlob(byt, mime, date + '_' + sog.key.replace(':', '-') + '_' + id + '.' + ext)).getId();
  }
  const r = { id: id, date: date, short: '', long: testo, audioId: audioId, dur: Math.round(Number(it.audio && it.audio.dur) || 0), created: Date.now(), by: a.username };
  if (sog.tipo === 'staff') st.reports.push(Object.assign({ staffId: sog.staffId }, r)); else s.reports.push(Object.assign({ key: sog.key }, r));
  salvaApp_(app);
  return { ok: true, id: id, short: '', long: testo, audioId: audioId };
}
function sigAdd(req) {
  const a = utente_(req.token), it = req.item || {}, text = String(it.text || '').trim().slice(0, 5000);
  if (!text) errore_('Scrivi la segnalazione.');
  const app = statoApp_(), st = app.stato, sog = soggetto_(a, st, String(req.key || ''));
  strutturaApp_(st);
  const m = sog.lab && sog.lab.members.find(x => x.id === String(it.member)); if (!m) errore_('Membro non trovato nel Grace Lab.');
  const id = uid_();
  st.segnalazioni.push({ id: id, key: sog.key, member: m.id, memberName: (m.n + ' ' + m.c).trim(), date: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'), text: text, by: a.username, created: Date.now() });
  salvaApp_(app);
  return { ok: true, id: id };
}
function resRead(req) {
  const a = utente_(req.token); if (!a.admin) return { ok: true };
  const t = tabella_('Letture'), riga = t.righe.find(r => norm_(r.Username) === a.username);
  const l = riga ? JSON.parse(String(riga.Letti || '[]')) : [];
  (req.ids || []).forEach(i => { i = String(i); if (l.indexOf(i) < 0) l.push(i); });
  if (riga) scrivi_(t, riga, { Letti: JSON.stringify(l) }); else t.sh.appendRow([a.username, JSON.stringify(l)]);
  return { ok: true };
}
function lettureDi_(user) { const r = tabella_('Letture').righe.find(x => norm_(x.Username) === user); try { return r ? JSON.parse(String(r.Letti || '[]')) : []; } catch (e) { return []; } }
function audio(req) {
  const a = utente_(req.token), st = statoApp_().stato, s = strutturaApp_(st), id = String(req.id || '');
  const r = st.reports.find(x => String(x.audioId) === id) || s.reports.find(x => String(x.audioId) === id);
  if (!r) errore_('Nota audio non trovata.');
  if (!a.admin && r.by !== a.username) errore_('Puoi ascoltare solo le tue note.');
  const f = DriveApp.getFileById(id), b = f.getBlob();
  return { ok: true, mime: b.getContentType(), b64: Utilities.base64Encode(b.getBytes()) };
}
function cartellaAudio_() {
  const app = DriveApp.getFolderById(DATA_FOLDER_ID), it = app.getFoldersByName(AUDIO_CARTELLA);
  return it.hasNext() ? it.next() : app.createFolder(AUDIO_CARTELLA);
}
function salvaApp_(app) {
  if (app.file.getLastUpdated().getTime() !== app.modificato) errore_('App Gian ha appena salvato: riprova tra un attimo.');
  app.file.setContent(JSON.stringify(app.stato));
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
