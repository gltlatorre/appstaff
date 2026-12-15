/* Grace Lab del censimento per i Resoconti dello staff.
   Il sito non ha la chiave del censimento: la tiene Vercel (variabile CENSUS_KEY, chiave «inserimenti»).
   Chi chiede deve essere un utente attivo dell'App Staff; i componenti dello staff ricevono solo
   il proprio Grace Lab e quelli dei responsabili assegnati a loro. Dei responsabili arriva il telefono (per contattarli
   dai Resoconti); mai telefoni dei membri, email o date di nascita. */
const SUPA_URL = 'https://fpvmvkjsvhanmoeagaxk.supabase.co';
const SUPA_KEY = 'sb_publishable_3R7JBwGRitmXQGly8OUFkQ_d2iq_iqA';
const CENSUS_API = 'https://script.google.com/macros/s/AKfycbxGLSY85B-N2n8ev78JmZFCUvrv4IYV_tVLToYXd6QN24PleYkMumJbyylqTbtZ7pe1/exec';
const FREQ = { sempre: 'sempre', spesso: 'spesso', 'a volte': 'avolte', avolte: 'avolte', raramente: 'raramente', mai: 'mai' };
const clean = (s) => String(s == null ? '' : s).trim().replace(/\s+/g, ' ');
const norm = (s) => clean(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const nk = (s) => norm(s).replace(/ /g, '');
const age = (b) => { const d = new Date(b); if (!b || isNaN(d)) return ''; const t = new Date(); let a = t.getFullYear() - d.getFullYear(); if (t < new Date(t.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
let cache = { at: 0, labs: null };

async function allLabs() {
  if (cache.labs && Date.now() - cache.at < 10 * 60 * 1000) return cache.labs;
  const key = process.env.CENSUS_KEY;
  if (!key) throw new Error('Manca la chiave del censimento sul server.');
  const r = await fetch(CENSUS_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'census', key, leaderPhones: true }), redirect: 'follow' });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Censimento non disponibile.');
  const labs = (j.data.labs || []).map((l) => ({
    id: String(l.id), leader: { n: clean(l.leader && l.leader.firstName), c: clean(l.leader && l.leader.lastName), tel: clean(l.leader && l.leader.phone).slice(0, 30) }, day: clean(l.day), place: clean(l.place),
    members: (l.members || []).map((m) => ({ id: String(m.id || (l.id + '-' + nk(m.firstName + m.lastName))), n: clean(m.firstName), c: clean(m.lastName),
      age: m.age || age(m.birth), freq: m.neofita ? '' : (FREQ[norm(m.freq)] || '') })),
  }));
  if (labs.length) cache = { at: Date.now(), labs };
  return labs;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = String(req.headers.authorization || '');
  if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(auth)) return res.status(401).json({ ok: false, err: 'Accedi di nuovo.' });
  try {
    const s = await fetch(SUPA_URL + '/rest/v1/rpc/staff_census_scope', { method: 'POST', headers: { apikey: SUPA_KEY, Authorization: auth, 'Content-Type': 'application/json' }, body: '{}' });
    if (!s.ok) return res.status(403).json({ ok: false, err: 'Non autorizzato.' });
    const scope = await s.json();
    const labs = await allLabs();
    if (scope.admin) return res.status(200).json({ ok: true, labs });
    const ids = new Set((scope.labIds || []).map(String));
    const me = [nk((scope.n || '') + (scope.c || '')), nk((scope.c || '') + (scope.n || ''))];
    return res.status(200).json({ ok: true, labs: labs.filter((l) => ids.has(l.id) || (scope.n && me.includes(nk(l.leader.n + l.leader.c)))) });
  } catch (e) {
    return res.status(502).json({ ok: false, err: 'Censimento non disponibile al momento.' });
  }
};
