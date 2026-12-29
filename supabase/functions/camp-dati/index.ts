/* Iscritti e stanze del Winter Camp in sola lettura per lo staff.
   La chiave del foglio resta qui sul server. Escono solo nome, sesso, età, chiesa, città e stanza: mai note, preferenze o link al foglio. */
const API = "https://script.google.com/macros/s/AKfycbx6vMSd84mS0E5ZxvEfgvJ1Uaxycf1swksgZEZqnHQ-ZFZXRgrVqujTwWf3OFY9a7rM/exec";
const URL_ = Deno.env.get("SUPABASE_URL")!, ANON = Deno.env.get("SUPABASE_ANON_KEY")!, SRV = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Content-Type": "application/json", "Cache-Control": "no-store" };
const out = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
const rpc = (fn: string, key: string, auth: string) => fetch(`${URL_}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: key, Authorization: auth, "Content-Type": "application/json" }, body: "{}" });
let cache: { at: number; data: unknown } = { at: 0, data: null };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: H });
  const auth = req.headers.get("authorization") || "";
  if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(auth)) return out({ ok: false, error: "Accedi di nuovo." }, 401);
  try {
    const s = await rpc("staff_camp_ok", ANON, auth);
    if (!s.ok || (await s.json()) !== true) return out({ ok: false, error: "Non puoi vedere questo strumento." }, 403);
    if (!cache.data || Date.now() - cache.at > 25000) {
      const l = await rpc("staff_camp_link", SRV, `Bearer ${SRV}`);
      const k = l.ok ? (String(await l.json()).match(/[#&?]k=([^&]+)/) || [])[1] : "";
      if (!k) throw new Error("chiave");
      const j = await (await fetch(`${API}?api=data&k=${encodeURIComponent(decodeURIComponent(k))}`, { redirect: "follow" })).json();
      if (!j.ok) throw new Error("foglio");
      const d = j.data;
      cache = { at: Date.now(), data: {
        iscritti: d.iscritti.map((p: Record<string, unknown>) => ({ key: p.key, nome: p.nome, cognome: p.cognome, sesso: p.sesso, eta: p.eta, chiesa: p.chiesa, citta: p.citta, stanza: p.stanza })),
        padiglioni: d.padiglioni, stanze: d.stanze, preferenze: [], abbinamenti: [], note: false } };
    }
    return out({ ok: true, data: cache.data });
  } catch (_e) {
    return out({ ok: false, error: "Il foglio del camp non risponde. Riprova tra poco." }, 502);
  }
});
