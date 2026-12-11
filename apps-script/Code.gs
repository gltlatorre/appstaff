/**
 * Area Staff — script Google (Apps Script) tra il sito e i dati di App Gian.
 *
 * - Staff, eventi, ruoli, programma e to-do: letti da app-gian-dati.json (cartella Drive "App Gian").
 *   Il sito riceve SOLO questi dati: mai economia, diario, note o altro di App Gian.
 * - Credenziali: scheda "Accessi" di questo foglio. Le password non vengono salvate: solo Sale e Hash.
 * - Le spunte e le aggiunte ai to-do vengono scritte in app-gian-dati.json, così Gian le vede in App Gian.
 *
 * Installazione (una volta, account di Gian):
 *  1. Apri il foglio "Area Staff – Accessi" → Estensioni → Apps Script, incolla questo file al posto di Codice.gs, salva.
 *  2. Scegli "setup" e premi Esegui (autorizza): crea le schede e controlla che trovi app-gian-dati.json.
 *  3. Esegui il deployment → Nuovo deployment → App web · Esegui come: Me · Chi ha accesso: Chiunque.
 *     L'URL /exec va in config.js del sito (API_URL).
 *  Modifiche future: Gestisci deployment → Modifica → Nuova versione (l'URL resta uguale).
 */

const DATA_FOLDER_ID = '1dJc-zPvKH0evfTmUxoLNB8gJ6tHvY286';   // cartella Drive "App Gian"
const DATA_FILE = 'app-gian-dati.json';
const EVENT_NAMES = { conf: 'PDG Young Conf', summer11: 'Summer Camp 11+', summer14: 'Summer Camp 14+', summer18: 'Summer Camp 18+', wintercamp: 'Winter Camp' };
const TODO_KINDS = { compra: 'Da comprare', porta: 'Da portare' };
const TOKEN_GIORNI = 30;
const ITER = 1000;

const SCHEDE = {
  Accessi:  ['Nome', 'Cognome', 'ID staff', 'Username', 'Hash', 'Sale', 'Registrato il'],
  Ruoli:    ['Evento', 'Ruolo', 'Descrizione', 'Referente'],
  Permessi: ['Evento', 'Persona', 'Accesso']
};
const NOTE = {
  Accessi: 'La compila il sito al primo accesso. Password dimenticata o registrazione sbagliata: cancella la riga e la persona rifà il primo accesso.',
  Ruoli: 'Descrizione e referente dei ruoli che crei negli eventi di App Gian. Evento = nome dell’evento (vuoto = vale per tutti gli eventi). Referente = Nome Cognome come in App Gian.',
  Permessi: 'Facoltativo. Senza righe, chi è nello staff dell’evento lo vede e può spuntare i to-do. Accesso: "visualizza" = solo lettura, "nessuno" = non vede l’evento. Evento vuoto = tutti gli eventi.'
};

/* ---------- installazione ---------- */
function setup() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(SCHEDE).forEach(nome => {
    let sh = ss.getSheetByName(nome);
    if (!sh) sh = ss.insertSheet(nome);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, SCHEDE[nome].length).setValues([SCHEDE[nome]]).setFontWeight('bold');
      sh.setFrozenRows(1);
      sh.getRange(1, 1).setNote(NOTE[nome]);
    }
  });
  ['Foglio1', 'Sheet1'].forEach(n => { const s = ss.getSheetByName(n); if (s && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });
  segreto_();
  const st = statoApp_().stato;
  Logger.log('Trovato ' + DATA_FILE + ': ' + (st.staff || []).length + ' persone, eventi: ' + Object.keys(st.events || {}).join(', '));
}

/* ---------- ingresso ---------- */
function doGet() { return out_({ ok: true, msg: 'Area Staff: servizio attivo' }); }

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, err: 'Richiesta non valida.' }); }
  const azioni = { register, login, data, todoSet, todoAdd, todoDel, foto };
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
  const nome = pulisci_(req.nome), cognome = pulisci_(req.cognome);
  const user = norm_(req.username), pw = String(req.password || '');
  if (!nome || !cognome) errore_('Scrivi nome e cognome.');
  if (!/^[a-z0-9._-]{3,30}$/.test(user)) errore_('Il nome utente deve avere da 3 a 30 caratteri: lettere, numeri, punto, trattino.');
  if (pw.length < 8) errore_('La password deve avere almeno 8 caratteri.');
  const chiave = 'reg:' + norm_(nome + ' ' + cognome);
  troppiTentativi_(chiave);

  const persona = (statoApp_().stato.staff || []).find(p => norm_(p.firstName + ' ' + p.lastName) === norm_(nome + ' ' + cognome));
  if (!persona) { segnaTentativo_(chiave); errore_('Non trovo "' + nome + ' ' + cognome + '" nello staff. Scrivilo come te l’ha registrato Gian, oppure chiedigli di aggiungerti.'); }
  const acc = tabella_('Accessi');
  if (acc.righe.some(r => String(r['ID staff']) === String(persona.id))) errore_('Per questa persona il primo accesso è già stato fatto. Accedi con il tuo nome utente, o chiedi a Gian di azzerarlo.');
  if (acc.righe.some(r => norm_(r.Username) === user)) errore_('Questo nome utente è già usato. Scegline un altro.');

  const sale = Utilities.getUuid();
  const val = { Nome: pulisci_(persona.firstName), Cognome: pulisci_(persona.lastName), 'ID staff': persona.id, Username: user, Hash: hash_(pw, sale), Sale: sale, 'Registrato il': new Date() };
  acc.sh.appendRow(acc.intest.map(h => h in val ? val[h] : ''));
  return Object.assign({ ok: true, token: token_(persona.id) }, dati_(persona.id));
}

function login(req) {
  const user = norm_(req.username), pw = String(req.password || '');
  troppiTentativi_('log:' + user);
  const riga = tabella_('Accessi').righe.find(r => r.Username && norm_(r.Username) === user);
  if (!riga || hash_(pw, String(riga.Sale)) !== String(riga.Hash)) { segnaTentativo_('log:' + user); errore_('Nome utente o password non corretti.'); }
  const id = String(riga['ID staff']);
  return Object.assign({ ok: true, token: token_(id) }, dati_(id));
}

function data(req) { return Object.assign({ ok: true }, dati_(utente_(req.token))); }

/* ---------- to-do (scritti in App Gian) ---------- */
function todoSet(req) {
  const id = utente_(req.token);
  return modificaEvento_(id, req.evento, e => {
    const t = (e.todo || []).find(x => String(x.id) === String(req.id));
    if (!t) errore_('Questa cosa da fare non esiste più. Aggiorna la pagina.');
    t.done = !!req.done;
    return { ok: true };
  });
}
function todoAdd(req) {
  const id = utente_(req.token), testo = pulisci_(req.testo).slice(0, 120);
  if (!testo) errore_('Scrivi cosa c’è da fare.');
  return modificaEvento_(id, req.evento, e => {
    const nuovo = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), text: testo, done: false };
    (e.todo = e.todo || []).push(nuovo);
    return { ok: true, id: nuovo.id };
  });
}
function todoDel(req) {
  const id = utente_(req.token);
  return modificaEvento_(id, req.evento, e => {
    e.todo = (e.todo || []).filter(x => String(x.id) !== String(req.id));
    return { ok: true };
  });
}

/* ---------- foto profilo (la stessa che usa App Gian: staff[].photo) ---------- */
function fotoValida_(f) { return typeof f === 'string' && f.length <= 80000 && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(f); }
function foto(req) {
  const id = utente_(req.token), f = String(req.foto || '');
  if (f && !fotoValida_(f)) errore_('Immagine non valida o troppo grande.');
  const app = statoApp_();
  const p = (app.stato.staff || []).find(x => String(x.id) === String(id));
  if (!p) errore_('Non fai più parte dello staff. Parla con Gian.', 'auth');
  p.photo = f;
  if (app.file.getLastUpdated().getTime() !== app.modificato) errore_('App Gian ha appena salvato: riprova tra un attimo.');
  app.file.setContent(JSON.stringify(app.stato));
  return { ok: true };
}

/* Legge il file, applica la modifica e lo riscrive solo se nel frattempo nessuno l'ha cambiato. */
function modificaEvento_(pid, eventoId, fn) {
  const app = statoApp_();
  const e = (app.stato.events || {})[eventoId];
  if (!e) errore_('Evento non trovato. Aggiorna la pagina.');
  const acc = accesso_(pid, eventoId, e, app.stato);
  if (acc === 'nessuno') errore_('Non hai accesso a questo evento.');
  if (acc === 'visualizza') errore_('Per questo evento hai solo la visualizzazione.');
  const res = fn(e);
  if (app.file.getLastUpdated().getTime() !== app.modificato) errore_('App Gian ha appena salvato: riprova tra un attimo.');
  app.file.setContent(JSON.stringify(app.stato));
  return res;
}

/* ---------- dati per il sito ---------- */
function dati_(pid) {
  const st = statoApp_().stato;
  const staff = st.staff || [];
  const me = staff.find(p => String(p.id) === String(pid));
  if (!me) errore_('Non fai più parte dello staff. Parla con Gian.', 'auth');
  const tz = Session.getScriptTimeZone();
  const oggi = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const extra = tabella_('Ruoli').righe.filter(r => r.Ruolo);

  const persone = {};
  staff.forEach(p => { persone[String(p.id)] = { n: pulisci_(p.firstName), c: pulisci_(p.lastName), f: fotoValida_(p.photo) ? p.photo : '', dal: '', r: [] }; });
  const perNome = {};
  staff.forEach(p => { perNome[norm_(p.firstName + ' ' + p.lastName)] = String(p.id); });

  const ruoli = {};
  const eventi = Object.keys(st.events || {}).map(id => {
    const e = st.events[id];
    if (!e || !e.start) return null;
    const acc = accesso_(pid, id, e, st);
    if (acc === 'nessuno') return null;
    const nomeEv = e.name || EVENT_NAMES[id] || id;
    const giorni = giorniTra_(e.start, e.end || e.start);
    const er = e.roles || [], sr = (e.staff && e.staff.roles) || {}, escl = (e.staff && e.staff.excluded) || {};
    er.forEach(r => {
      const k = norm_(r.name);
      const info = extra.find(x => norm_(x.Ruolo) === k && norm_(x.Evento) === norm_(nomeEv)) || extra.find(x => norm_(x.Ruolo) === k && !x.Evento) || {};
      if (!ruoli[k] || info.Ruolo) ruoli[k] = { n: pulisci_(r.name), d: String(info.Descrizione || (ruoli[k] && ruoli[k].d) || ''), ref: perNome[norm_(info.Referente)] || (ruoli[k] && ruoli[k].ref) || '' };
    });
    const coppie = [];
    staff.forEach(p => {
      if (escl[p.id]) return;
      (sr['s:' + p.id] || []).forEach(rid => { const r = er.find(x => x.id === rid); if (r) coppie.push([String(p.id), norm_(r.name)]); });
    });
    return {
      id: id, nome: nomeEv, dal: e.start, al: e.end || e.start, luogo: e.place || '', edit: acc === 'modifica',
      staff: coppie,
      prog: (e.program || []).filter(m => m.title).map(m => {
        const g = Math.max(0, giorni.indexOf(m.date));
        let a = ore_(m.start), b = m.end ? ore_(m.end) : a + 1;
        if (m.night) { a += a < 7 ? 24 : 0; b += b < 7 ? 24 : 0; }
        if (b <= a && b < 7) b += 24;
        if (b <= a) b = a + 1;
        const tipo = /^sessione\b/i.test(m.title) ? 's' : a >= 20 ? 'n' : 'a';
        return [g, a, b, tipo, String(m.title)];
      }).sort((x, y) => x[0] - y[0] || x[1] - y[1]),
      todo: (e.todo || []).filter(t => t.text).map(t => ({ id: String(t.id), t: String(t.text) + (t.qty ? ' ×' + t.qty : ''), r: '', k: TODO_KINDS[t.kind] || '', done: !!t.done }))
    };
  }).filter(Boolean);

  /* Ruoli del profilo: quelli del prossimo evento (o dell'ultimo) in cui la persona ha un ruolo. */
  const ord = eventi.slice().sort((a, b) => a.dal.localeCompare(b.dal));
  const conRuolo = ord.filter(e => e.staff.some(s => s[0] === String(pid)));
  const rif = conRuolo.find(e => e.al >= oggi) || conRuolo[conRuolo.length - 1];
  if (rif) rif.staff.forEach(([p, r]) => { if (persone[p] && persone[p].r.indexOf(r) < 0) persone[p].r.push(r); });
  return { me: String(pid), persone: persone, ruoli: ruoli, eventi: eventi, rif: rif ? rif.nome : '' };
}

function accesso_(pid, eventoId, e, st) {
  if (e.staff && e.staff.excluded && e.staff.excluded[pid]) return 'nessuno';
  const me = (st.staff || []).find(p => String(p.id) === String(pid));
  const chi = me ? norm_(me.firstName + ' ' + me.lastName) : '';
  const nomeEv = norm_(e.name || EVENT_NAMES[eventoId] || eventoId);
  const righe = tabella_('Permessi').righe.filter(r => norm_(r.Persona) === chi);
  const r = righe.find(x => [nomeEv, norm_(eventoId)].indexOf(norm_(x.Evento)) >= 0) || righe.find(x => !x.Evento);
  const a = r ? norm_(r.Accesso) : '';
  return a === 'nessuno' ? 'nessuno' : a === 'visualizza' ? 'visualizza' : 'modifica';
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
function token_(pid) {
  const corpo = Utilities.base64EncodeWebSafe(JSON.stringify({ p: String(pid), e: Date.now() + TOKEN_GIORNI * 864e5 }), Utilities.Charset.UTF_8);
  return corpo + '.' + firma_(corpo);
}
function utente_(tok) {
  const parti = String(tok || '').split('.');
  if (!parti[0] || parti[1] !== firma_(parti[0])) errore_('Sessione non valida. Accedi di nuovo.', 'auth');
  const d = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(parti[0])).getDataAsString('UTF-8'));
  if (d.e < Date.now()) errore_('Sessione scaduta. Accedi di nuovo.', 'auth');
  if (!tabella_('Accessi').righe.some(r => String(r['ID staff']) === d.p)) errore_('Accesso azzerato. Rifai il primo accesso.', 'auth');
  return d.p;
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
function giorniTra_(a, b) {
  const out = [], d = new Date(a + 'T12:00:00Z'), fine = new Date(b + 'T12:00:00Z');
  while (d <= fine && out.length < 31) { out.push(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); }
  return out;
}
function ore_(s) { const m = String(s || '').match(/^(\d{1,2})[:.](\d{2})/); return m ? Number(m[1]) + Number(m[2]) / 60 : 0; }
function pulisci_(s) { return String(s == null ? '' : s).trim().replace(/\s+/g, ' '); }
function norm_(s) { return pulisci_(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function errore_(msg, codice) { const e = new Error(msg); e.utente = true; e.codice = codice; throw e; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
