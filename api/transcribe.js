/* Trascrizione delle note audio dei resoconti (App Staff e App Gian).
   Chi chiama manda il proprio accesso Supabase: il database controlla che possa
   leggere quella nota (chi l'ha registrata o un responsabile). L'audio va a Groq
   (Whisper, piano gratuito: Groq non usa i dati per addestrare i modelli) e il testo
   torna nel resoconto. La chiave sta solo nella variabile GROQ_API_KEY di Vercel. */
const SUPA_URL = 'https://fpvmvkjsvhanmoeagaxk.supabase.co';
const SUPA_KEY = 'sb_publishable_3R7JBwGRitmXQGly8OUFkQ_d2iq_iqA';
const ORIGINS = ['https://staff-pdgyoung.vercel.app', 'https://app-staff-six.vercel.app', 'https://app-gian.vercel.app'];

function cors(req, res) {
  const o = req.headers.origin;
  if (o && ORIGINS.includes(o)) {
    res.setHeader('Access-Control-Allow-Origin', o);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'authorization, content-type');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  }
}

async function rpc(name, args, jwt) {
  const r = await fetch(`${SUPA_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: SUPA_KEY, Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.message || 'Errore del database'), { status: r.status === 401 ? 401 : 400 });
  return j;
}

module.exports = async (req, res) => {
  cors(req, res);
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Metodo non consentito' }); return; }
  const jwt = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!jwt) { res.status(401).json({ error: 'Accedi di nuovo.' }); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const id = String((body && body.id) || '').slice(0, 80);
  if (!id) { res.status(400).json({ error: 'Resoconto mancante.' }); return; }
  const GROQ = String(process.env.GROQ_API_KEY || '').trim().replace(/^["']|["']$/g, '');
  if (!GROQ) { res.status(503).json({ error: 'La trascrizione non è ancora attiva.', off: true }); return; }
  try {
    const job = await rpc('staff_audio_job', { rid: id }, jwt);
    if (job.done && !(body && body.force)) { res.status(200).json({ ok: true, already: true, trans: job.trans || '' }); return; }
    const path = String(job.path).split('/').map(encodeURIComponent).join('/');
    const a = await fetch(`${SUPA_URL}/storage/v1/object/authenticated/staff-audio/${path}`, { headers: { apikey: SUPA_KEY, Authorization: `Bearer ${jwt}` } });
    if (!a.ok) { res.status(404).json({ error: 'Nota audio non trovata.' }); return; }
    const type = a.headers.get('content-type') || 'audio/mp4';
    const buf = Buffer.from(await a.arrayBuffer());
    if (buf.length > 24 * 1024 * 1024) { res.status(413).json({ error: 'Nota audio troppo lunga da trascrivere.' }); return; }
    const ext = /webm/.test(type) ? 'webm' : /ogg/.test(type) ? 'ogg' : /mpeg|mp3/.test(type) ? 'mp3' : /wav/.test(type) ? 'wav' : 'm4a';
    const fd = new FormData();
    fd.append('file', new Blob([buf], { type }), `nota.${ext}`);
    fd.append('model', 'whisper-large-v3');
    fd.append('language', 'it');
    fd.append('temperature', '0');
    // parole che Whisper deve riconoscere (nomi del gruppo)
    fd.append('prompt', 'Resoconto dello staff di PDG Young sui Grace Lab, i leader e i ragazzi. Winter Camp, Summer Camp, PDG Young Conf.');
    fd.append('response_format', 'json');
    const g = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${GROQ}` }, body: fd });
    const gj = await g.json().catch(() => ({}));
    if (!g.ok) {
      const busy = g.status === 429;
      const why = String((gj && gj.error && gj.error.message) || '').replace(/gsk_[A-Za-z0-9]+/g, '').slice(0, 200);
      res.status(busy ? 429 : 502).json({ error: busy ? 'Troppe trascrizioni in poco tempo: riprovo più tardi.' : 'Il servizio di trascrizione non ha risposto.', detail: `${g.status} ${why}`.trim() });
      return;
    }
    const saved = await rpc('staff_set_transcript', { rid: id, txt: String(gj.text || '') }, jwt);
    res.status(200).json({ ok: true, trans: saved.trans });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message || 'Errore' });
  }
};
