"""Genera inserimenti.js (sezione «Grace Lab e inserimenti» dell'app) dalla pagina inserimenti dei siti Grace Lab.
   Sorgente: ag2/inserimento/Index.html (la stessa che build-pages.py copia in gracelab/inserimenti-…).
   La pagina vive in uno Shadow DOM: tiene la sua grafica e lo stile dell'app non la tocca.
   «Manda in approvazione» chiama direttamente l'app (window.GLPropose) invece del postMessage dell'iframe.
   Uso: python3 tools/build_ins.py [percorso Index.html]"""
import sys, pathlib, re, json

here = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ag2/inserimento/Index.html').read_text()


def rep(s, a, b, n=1):
    c = s.count(a)
    assert c == n, (c, a[:80])
    return s.replace(a, b)


css = src[src.index('<style>') + 7:src.index('</style>')]
nav = src[src.index('<nav class="tabs"'):src.index('</nav>') + 6]
js = src[src.index('<script>\n') + 9:src.rindex('</script>')]

# ---- stile: la pagina dentro un riquadro bianco della sezione
css = rep(css, ':root {', ':host {')
css = re.sub(r'html, body \{[^\n]*\}\n', '', css)
css = rep(css, 'body {', ':host { display: block; background: #FFFFFF; border-radius: 22px; padding: 22px 18px 26px; overflow: clip; ')
css = re.sub(r'\nmain \{[^\n]*\}', '\nmain { display: flex; flex-direction: column; gap: 32px; }', css)
css = re.sub(r'\n\.tabs \{ position: fixed;[^\n]*\}', '\n.tabs { display: flex; gap: 30px; margin: 0 0 26px; }', css)
css += """
/* nell'app: schede in alto, finestra dei filtri sopra la barra dell'app */
.overlay { z-index: 3000; } .fsheet { z-index: 3001; }
:host(.only-db) [data-add-to] { display: none !important; }
h1 { font-size: 44px; line-height: 44px; letter-spacing: -2px; }
"""

# ---- script
js = rep(js, "const ROLE = window.APP_ROLE === 'inserimenti' ? 'inserimenti' : 'admin';", "const ROLE = 'inserimenti';")
js = rep(js, "const hasServer = !!(window.google && google.script && google.script.run);", "const hasServer = false;")
js = re.sub(r"const useApi = [^\n]*\n", "const useApi = true;\n", js, count=1)
a = js.index('const APP_OK'); b = js.index('async function apiCall')
js = js[:a] + """/* nell'app «Manda in approvazione» passa direttamente all'app, che salva la proposta per Gian e Alessandra */
const VIA_APP = true;
let PENDING = new Set((opts.pending || []).map(String));
function proposeToApp(member, labName) { return window.GLPropose(member, labName); }
const API_KEY = opts.key || '';
""" + js[b:]
for a_, b_ in [("document.getElementById(", "R.getElementById("), ("document.querySelectorAll(", "R.querySelectorAll("),
               ("document.querySelector(", "R.querySelector("), ("document.activeElement", "R.activeElement")]:
    js = js.replace(a_, b_)
for ev in ('click', 'change', 'input', 'submit'):
    js = rep(js, "document.addEventListener('%s'," % ev, "R.addEventListener('%s'," % ev)
js = rep(js, "document.addEventListener('keydown', (ev) => {", "document.addEventListener('keydown', (ev) => { if (!host.isConnected) return;")
js = js.replace("window.scrollTo(0, 0)", "toTop()")
a = js.index("/* Tornando indietro dalla modifica"); js = js[:a]
# nell'app il titolo è già quello dello strumento: niente logo PDG Young e niente titolo ripetuto
LOGO = '<span class="brand"><img class="logo" src="https://gltlatorre.github.io/gracelab/assets/pdg-young.png" alt="PDG Young" width="96" height="40"></span>'
assert js.count(LOGO) == 3, js.count(LOGO)
js = js.replace(LOGO, '')
js = rep(js, "return `<header><h1>Grace Lab</h1></header>", "return `")
js = rep(js, '<div class="hrow"><h1>Nuovo<br>membro</h1>', '<div class="hrow"><span class="k" style="font-size:15px;letter-spacing:.2px">Nuova persona</span>')
# dati tenuti tra un'apertura e l'altra: la pagina compare subito e si aggiornano solo i numeri
js = rep(js, "apiCall('GET').then((d) => { DATA = d && d.labs ? d : { labs: [] }; render(); })\n    .catch((e) => { ui.error",
  "if (window.__GLDATA) { DATA = window.__GLDATA; render(); }\n  apiCall('GET').then((d) => { DATA = d && d.labs ? d : { labs: [] }; render(); })\n    .catch((e) => { if (DATA) return; ui.error")
# nomi sempre con le iniziali maiuscole: si sistemano i dati appena arrivano, prima di disegnare
js = rep(js, "function render() {", '''const tcase = (s) => String(s == null ? '' : s).toLocaleLowerCase('it').replace(/(^|[\\s'’\\-.(])(\\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase('it'));
function tcNomi(o, d) { if (!o || typeof o !== 'object' || d > 5) return; if (Array.isArray(o)) { o.forEach((x) => tcNomi(x, d + 1)); return; }
  for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string' && ['firstName', 'lastName', 'by', 'senior', 'assistant'].includes(k)) o[k] = tcase(v); else if (v && typeof v === 'object') tcNomi(v, d + 1); } }
function render() { if (DATA && !DATA.__tc) { tcNomi(DATA, 0); DATA.__tc = true; } if (DATA && DATA.labs) window.__GLDATA = DATA;''')
a = js.index("/* ---------- Avvio ---------- */")
js = js[:a] + """if (opts.only) ui.tab = opts.only;
window.GLSetPending = (ids) => { if (!host.isConnected) return; PENDING = new Set((ids || []).map(String)); render(); };
""" + js[a:]
assert 'window.parent' not in js and 'location.hash' not in js

out = """/* GENERATO da tools/build_ins.py a partire dalla pagina inserimenti dei siti Grace Lab: non modificare a mano. */
(function () {
var CSS = %s, NAV = %s;
function ensureFont() {
  if (document.getElementById('gl-font')) return;
  var l = document.createElement('link'); l.id = 'gl-font'; l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap'; document.head.appendChild(l);
}
/* host: elemento della sezione; opts: {key, pending} */
window.GLMount = function (host, opts) {
  if (!host || host.shadowRoot) return;
  ensureFont();
  const R = host.attachShadow({ mode: 'open' });
  R.innerHTML = '<style>' + CSS + '</style>' + NAV + '<main id="app"><p class="empty">Caricamento…</p></main>';
  /* strumento diviso: «Grace Labs» mostra solo la scheda dei Grace Lab, «Nuovi membri» solo il nuovo membro */
  if (opts.only) { R.querySelector('nav.tabs').style.display = 'none'; host.classList.add('only-' + opts.only); }
  const toTop = () => { const r = host.getBoundingClientRect(); if (r.top < 0) window.scrollTo(0, window.scrollY + r.top - 90); };
%s
};
})();
""" % (json.dumps(css), json.dumps(nav), js)
(here / 'inserimenti.js').write_text(out)
print('inserimenti.js generato:', len(out), 'caratteri')
# versione nel link dello script, così telefoni e browser scaricano subito il file nuovo
import hashlib, re as _re
ix = here / 'index.html'
v = hashlib.sha1(out.encode()).hexdigest()[:8]
ix.write_text(_re.sub(r'<script src="/inserimenti\.js(\?v=[0-9a-f]+)?"></script>', f'<script src="/inserimenti.js?v={v}"></script>', ix.read_text()))
print('index.html → inserimenti.js?v=' + v)
