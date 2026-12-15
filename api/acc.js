/* Accoglienza e inserimenti per Staff PDG Young.
   GET: Grace Lab (solo nome, giorno, luogo, numero membri) e lista «Da inserire» del team contatti, per chi ha la sezione Accoglienza.
   POST dismiss: toglie una persona dalla lista «Da inserire» (sezione Accoglienza).
   POST approve: Gian o un responsabile approvano un inserimento: solo allora la persona entra nel Grace Lab scelto.
   La chiave del censimento resta qui sul server (variabile CENSUS_KEY). Telefoni ed email non tornano mai alla pagina. */
const SUPA_URL = 'https://fpvmvkjsvhanmoeagaxk.supabase.co';
const SUPA_KEY = 'sb_publishable_3R7JBwGRitmXQGly8OUFkQ_d2iq_iqA';
const CENSUS_API = 'https://script.google.com/macros/s/AKfycbxGLSY85B-N2n8ev78JmZFCUvrv4IYV_tVLToYXd6QN24PleYkMumJbyylqTbtZ7pe1/exec';
const clean = (s, n) => String(s == null ? '' : s).trim().replace(/\s+/g, ' ').slice(0, n || 80);

async function rpc(auth, fn, args) {
  const r = await fetch(SUPA_URL + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: SUPA_KEY, Authorization: auth, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error((j && j.message) || 'Non autorizzato.'); e.status = r.status; throw e; }
  return j;
}
async function census(action, extra) {
  const key = process.env.CENSUS_KEY;
  if (!key) throw new Error('Manca la chiave del censimento sul server.');
  const r = await fetch(CENSUS_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, key, ...extra }), redirect: 'follow' });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'Censimento non disponibile.');
  return j.data;
}
const vista = (d) => ({
  labs: (d.labs || []).map((l) => ({ id: String(l.id), name: clean((l.leader && l.leader.firstName) + ' ' + (l.leader && l.leader.lastName)), day: clean(l.day), place: clean(l.place), n: (l.members || []).length }))
    .sort((a, b) => a.name.localeCompare(b.name, 'it')),
  queue: (d.queue || []).map((q) => ({ id: String(q.id), nome: clean(q.firstName), cognome: clean(q.lastName), sesso: clean(q.sex, 1), nascita: clean(q.birth, 10),
    giorno: clean(q.day, 40), note: clean(q.note, 300), da: clean(q.by), il: clean(q.received, 10), tel: !!q.hasPhone })),
});

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const auth = String(req.headers.authorization || '');
  if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(auth)) return res.status(401).json({ ok: false, err: 'Accedi di nuovo.' });
  try {
    const scope = await rpc(auth, 'staff_acc_scope');
    if (!scope.ins && !scope.approver) return res.status(403).json({ ok: false, err: 'Non autorizzato.' });
    if (req.method === 'GET') return res.status(200).json({ ok: true, ...vista(await census('census')) });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (b.action === 'dismiss') {
      if (!scope.ins) return res.status(403).json({ ok: false, err: 'Non autorizzato.' });
      return res.status(200).json({ ok: true, ...vista(await census('dismiss', { id: clean(b.id, 40) })) });
    }
    if (b.action === 'approve') {
      if (!scope.approver) return res.status(403).json({ ok: false, err: 'Solo Gian e i responsabili approvano.' });
      const id = clean(b.id, 40);
      const d = await rpc(auth, 'staff_ins_take', { item_id: id });
      try {
        if (!d.labId) throw new Error('Manca il Grace Lab.');
        const neofita = d.neofita !== false;
        await census('add', { member: { firstName: d.nome, lastName: d.cognome, sex: d.sesso, birth: d.nascita, phone: d.tel, day: d.giorno,
          neofita, freq: neofita ? '' : d.freq, labId: d.labId, queueId: d.queueId || '' } });
        await rpc(auth, 'staff_ins_done', { item_id: id, ok: true });
        return res.status(200).json({ ok: true });
      } catch (e) {
        await rpc(auth, 'staff_ins_done', { item_id: id, ok: false, err: e.message }).catch(() => {});
        throw e;
      }
    }
    return res.status(400).json({ ok: false, err: 'Richiesta non valida.' });
  } catch (e) {
    return res.status(e.status === 401 ? 401 : 502).json({ ok: false, err: e.message || 'Censimento non disponibile al momento.' });
  }
};
