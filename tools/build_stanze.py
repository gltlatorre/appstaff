"""Genera stanze.js (gestione stanze Winter Camp dentro l'app) dal pannello di Stanze-Camp.
   Fonte unica: Stanze-Camp/pagine/gestione/index.html. Uso: python3 tools/build_stanze.py [percorso Stanze-Camp]"""
import re, sys, pathlib
here = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else here.parent / 'Stanze-Camp') / 'pagine/gestione/index.html'
g = src.read_text()

def rep(t, a, b, n=1):
    c = t.count(a)
    if c != n: sys.exit(f'build_stanze: atteso {n}× ma trovato {c}×: {a[:70]!r}')
    return t.replace(a, b)

# ---------- CSS: niente barra laterale né pagina; tutto dentro #stz-wrap (e la finestra #stz-modal) ----------
css = g[g.index('<style>') + 7:g.index('</style>')]
DROP = ('nav', '.brand', '.nav', '.demo', 'main', 'body', ':root', '*', '.app', '#login', '.toast', 'h1', 'button,input,select', '.m-only')
def scope_sel(sel):
    sel = sel.strip()
    if sel.startswith('.modal'): return '#stz-modal' + sel[len('.modal'):]
    if sel.startswith('.mbox') or sel.startswith('.plist'): return '#stz-modal ' + sel
    return ':is(#stz-wrap,#stz-modal) ' + sel
def scope(block):
    out = []
    i = 0
    while i < len(block):
        j = block.find('{', i)
        if j < 0: break
        head = block[i:j].strip()
        if head.startswith('@media'):
            depth, k = 1, j + 1
            while depth:
                if block[k] == '{': depth += 1
                elif block[k] == '}': depth -= 1
                k += 1
            out.append(head + '{' + scope(block[j + 1:k - 1]) + '}')
            i = k; continue
        k = block.find('}', j)
        body = block[j + 1:k]
        head = re.sub(r'/\*.*?\*/', '', head, flags=re.S).strip()
        sels = [s for s in head.split(',')]
        if head and not any(s.strip().startswith(DROP) for s in sels):
            out.append(','.join(scope_sel(s) for s in sels) + '{' + body + '}')
        i = k + 1
    return '\n'.join(out)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
RENAME = [(r'\.chip(?![\w-])', '.zchip'), (r'\.bed\.x\b', '.bed.zx'), (r'\.pr\{', '.zpr{'), (r'\.btn\.ghost', '.btn.zghost'),
          (r'\.sub\{', '.zsub{'), (r'\.err\{', '.zerr{'), (r'\.edit\b', '.zedit'), (r'\.head\b', '.zhead'), (r'\.tab\b', '.ztab')]
for a, b in RENAME: css = re.sub(a, b, css)
css = scope(css)
css = css.replace('var(--', 'var(--z-')
VARS = ('#stz-wrap,#stz-modal{--z-ink:#16181D;--z-muted:#8A8F98;--z-faint:#C4C8CE;--z-line:#EEEFF1;--z-soft:#F6F7F8;'
        '--z-red:#E5484D;--z-redsoft:#FFF0F0;--z-green:#30A46C;--z-amber:#E39B0B;--z-m:#3B82F6;--z-f:#EC4899;--z-fam:#8B5CF6;'
        'color:var(--z-ink);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}\n'
        '#stz-wrap{background:#fff;border-radius:22px;padding:18px 18px 22px;display:flex;flex-direction:column;gap:20px;min-width:0}\n'
        ':is(#stz-wrap,#stz-modal) :is(button,input,select){font:inherit;color:inherit}\n'
        ':is(#stz-wrap,#stz-modal) *{box-sizing:border-box}\n'
        '#stz-main{display:flex;flex-direction:column;gap:22px;min-width:0}\n'
        '#stz-main .stz-v{display:flex;flex-direction:column;gap:22px;min-width:0}\n'
        '#stz-wrap .zhead h1{display:none}\n#stz-wrap .zhead .stats{margin-top:0}\n'
        '#stz-wrap .pavh h2{text-transform:none;color:var(--z-ink);letter-spacing:-.01em;font-size:19px;font-weight:800;margin:0}\n#stz-wrap .pavh h2::after,#stz-wrap .zhead h1::after{display:none}\n'
        '#stz-wrap .stz-top{display:flex;align-items:center;gap:10px}\n'
        '#stz-wrap .stz-tabs{flex:1;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;background:var(--z-soft);border-radius:16px;padding:5px}\n'
        '#stz-wrap .stz-tabs button{border:0;border-radius:12px;padding:12px 0;background:none;font-size:16px;font-weight:600;cursor:pointer;color:var(--z-muted);display:flex;align-items:center;justify-content:center;gap:7px}\n'
        '#stz-wrap .stz-tabs button svg{width:21px;height:21px;vertical-align:0}\n'
        '#stz-wrap .stz-tabs button.on{background:#fff;color:var(--z-ink);box-shadow:0 1px 3px rgba(0,0,0,.12)}\n'
        '#stz-wrap .stz-sync{flex:none;display:inline-flex;align-items:center;font-size:0}\n'
        '#stz-wrap .stz-sync .dot{width:9px;height:9px}\n'
        '#stz-wrap .m-only{display:none}\n'
        '@media (max-width:760px){#stz-wrap{padding:14px 14px 18px;border-radius:20px}#stz-wrap .m-only{display:inline}#stz-wrap .stz-tabs button{padding:11px 0}}\n'
        '#stz-wrap.ro .w-only{display:none!important}\n#stz-modal{z-index:3000!important}\n#stz-modal h2{text-transform:none;color:var(--z-ink);letter-spacing:-.01em;font-size:20px;font-weight:800}\n#stz-modal h2::after{display:none}\n')
CSS = VARS + css

# ---------- JS ----------
js = g[g.rindex('<script>') + 8:g.rindex('</script>')]
a = js.index("const KEY_STORE="); b = js.index("function api(payload)")
js = js[:a] + "let KEY='',keyError='',RO=false,LOAD=null; /* LOAD: sola visualizzazione, i dati arrivano dall'app senza la chiave del foglio */\n" + js[b:]
js = rep(js, 'function api(payload){', "function api(payload){\n  if(LOAD)return payload?Promise.reject(new Error('Sola visualizzazione')):LOAD();")
js = re.sub(r"function badKey\(err\)\{.*?return true;\}", "function badKey(err){if(String((err&&err.message)||err).indexOf('CHIAVE_NON_VALIDA')<0)return false;\n  loaded=false;loadError='La chiave del pannello non è più valida: chiedi a Gian di aggiornare lo strumento.';render();return true;}", js, flags=re.S)
js = rep(js, "function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2200);}",
         "function toast(t){if(typeof window.avviso==='function')window.avviso(t);}")
js = js.replace("'#modal'", "'#stz-modal'").replace("'#mbox'", "'#stz-mbox'").replace("'#mbox ", "'#stz-mbox ").replace("e.target.id==='modal'", "e.target.id==='stz-modal'").replace("'#sync'", "'#stz-sync'")
js = rep(js, "function modal(html,noFocus){const m=$('#stz-modal');",
         "function modal(html,noFocus){if(!$('#stz-modal'))document.body.insertAdjacentHTML('beforeend','<div class=\"modal\" id=\"stz-modal\" role=\"dialog\" aria-modal=\"true\"><div class=\"mbox\" id=\"stz-mbox\"></div></div>');const m=$('#stz-modal');")
js = rep(js, "m.classList.add('show');", "$('#stz-mbox').querySelectorAll('select').forEach(s=>s.classList.add('kit-skip'));m.classList.add('show');")
js = rep(js, "function chiudiModal(){$('#stz-modal')", "function chiudiModal(){if(!$('#stz-modal'))return;$('#stz-modal')")
js = rep(js, "$('#stz-modal').addEventListener('click',e=>{if(e.target.id==='stz-modal'||e.target.closest('[data-mclose]'))chiudiModal();});",
         "document.addEventListener('click',e=>{if(e.target.id==='stz-modal'||e.target.closest('#stz-modal [data-mclose]'))chiudiModal();});")
js = js.replace("$('#stz-modal').classList.contains('show')", "($('#stz-modal')&&$('#stz-modal').classList.contains('show'))")
# render: niente accesso con codice; schede in alto al posto della barra laterale
a = js.index("function render(){"); b = js.index("$('#main').addEventListener('click',e=>{")
js = js[:a] + r"""function render(){
  const r=document.getElementById('stz-main');if(!r)return;
  const tabs=`<div class="stz-top"><div class="stz-tabs" role="tablist">${[['iscritti','Iscritti','users',iscritti.length],['pref','Preferenze','heart',prefs.length],['stanze','Stanze','bed',stanze.length]].filter(x=>!LOAD||x[0]!=='pref').map(([k,l,i,n])=>`<button type="button" role="tab" aria-selected="${view===k}" data-v="${k}" class="${view===k?'on':''}" title="${l}" aria-label="${l}">${ic(i)}${loaded?`<span>${n}</span>`:''}</button>`).join('')}</div><span class="stz-sync" id="stz-sync"></span></div>`;
  if(!loaded){lastHTML='';r.innerHTML=tabs+(loadError?`<p style="margin:0;color:var(--z-red)">Dati non raggiungibili: ${esc(loadError)}</p>`:'<p class="muted" style="margin:0">Carico i dati dal foglio…</p>');status();return;}
  paint(r,tabs+'<div class="stz-v">'+(view==='pref'?vPref():view==='stanze'?vStanze():vIscritti())+'</div>');
  r.querySelectorAll('select').forEach(s=>{s.classList.add('kit-skip');if(RO&&(s.matches('.rsel,.selroom')))s.disabled=true;});
  if(RO)r.querySelectorAll('input.selm').forEach(c=>c.disabled=true);
  status();
}
""" + js[b:]
js = rep(js, "$('#main').addEventListener('click',e=>{\n  const t=e.target.closest('button,[data-open],[data-scheda]');if(!t)return;const d=t.dataset;",
         "document.addEventListener('click',e=>{\n  if(!e.target.closest('#stz-main'))return;\n  const t=e.target.closest('button,[data-open],[data-scheda]');if(!t)return;const d=t.dataset;\n  if(d.v){view=d.v;return render();}\n  if(RO&&!(d.pf!==undefined||d.open||d.sort||d.col||d.scheda||d.tog||d.fclear))return;")
js = rep(js, "$('#main').addEventListener('change',e=>{\n  const t=e.target,d=t.dataset;",
         "document.addEventListener('change',e=>{\n  if(!e.target.closest('#stz-main'))return;\n  const t=e.target,d=t.dataset;\n  if(RO&&d.ass)return;")
js = rep(js, "a.closest('#main')", "a.closest('#stz-main')")
js = rep(js, "$('#main').addEventListener('input',e=>{", "document.addEventListener('input',e=>{if(!e.target.closest('#stz-main'))return;")
a = js.index("render();refresh(true);")
js = js[:a] + """/* lo strumento dell'app monta il pannello in #stz-main; i dati restano in memoria tra un'apertura e l'altra */
window.StanzeMount=function(o){LOAD=o.load||null;const k=LOAD?'vista':String(o.key||'');if(LOAD&&view==='pref')view='iscritti';if(k!==KEY){KEY=k;loaded=false;loadError='';}RO=!o.edit;
  const w=document.getElementById('stz-wrap');if(w)w.classList.toggle('ro',RO);render();refresh(true);};
setInterval(()=>{if(document.getElementById('stz-main'))refresh();},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.getElementById('stz-main'))refresh();});
"""
# classi rinominate per non scontrarsi con quelle dell'app
for a_, b_ in [('class="chip', 'class="zchip'), ("'bed x'", "'bed zx'"), ('<span class="bed x">', '<span class="bed zx">'), ('class="pr"', 'class="zpr"'),
               ('btn ghost', 'btn zghost'), ('class="sub"', 'class="zsub"'), ('class="err"', 'class="zerr"'), ("'#stz-mbox .err'", "'#stz-mbox .zerr'"),
               ('class="edit"', 'class="zedit"'), ('class="head"', 'class="zhead"'), ('class="sum tab"', 'class="sum ztab"'), ('c-info tab ', 'c-info ztab ')]:
    js = js.replace(a_, b_)
js = js.replace('var(--', 'var(--z-')
# la stanza già scelta mostra solo il numero nella tendina: i posti passano al pannello dell'app con data-posti
js = rep(js, "if(sel)return `<option value=\"${s.id}\" selected>", "if(sel)return `<option value=\"${s.id}\" data-posti=\"${n}/${s.posti}\" selected>")
# l'eliminazione di un iscritto chiede conferma con la scheda rossa dell'app
js = rep(js, "function eliminaIscritto(p){", "async function eliminaIscritto(p){")
js = rep(js, "if(!confirm(`Eliminare ${full(p)} dagli iscritti?${p.stanza?` Perderà la stanza ${p.stanza}.`:''} Nel foglio la riga resta, segnata come «Eliminato».`))return;",
         "if(!(await KIT.ask(`Eliminare ${full(p)}?\n\n${p.stanza?`Perderà la stanza ${p.stanza}. `:''}Nel foglio la riga resta, segnata come «Eliminato».`,{ok:'Elimina'})))return;")
# elenco delle stanze: riquadro dei posti come nella scelta della stanza, nota in corsivo, tasti in fondo
a = js.index('return `<div class="room${st==='); b = js.index("</div>`;}).join('')||'<p class=\"muted\">Nessuna stanza.", a)
js = js[:a] + r"""const n=p.length,po=s.posti||0,cl=st==='over'?'over':po&&n===po?'piena':'libera';
        const nota=st==='over'?`over +${n-po}`:s.stato==='Non agibile'?'non agibile':po&&n===po?'completa':s.stato?'chiusa':po-n===1&&n?'un posto':'';
        const segni=po&&po<=12?`<i>${Array.from({length:po},(_,i)=>`<u class="${i<n?`si d-${p[i].sesso}`:''}"></u>`).join('')}</i>`:'';
        return `<div class="room${st==='over'?' over':''}${s.stato?' shut':''}${!n&&!nota&&String(s.id).length<3?' vuota':''}">
          <div class="rt"><span class="rn">${esc(s.id)}${nota?`<em>${nota}</em>`:''}</span><span class="rpo ${cl}" aria-label="${n} persone su ${po||'?'} posti"><b>${n}<small>/${po||'?'}</small></b>${segni}</span></div>
          ${n?`<ul>${p.map(x=>`<li>${esc(full(x))}</li>`).join('')}</ul>`:''}
          <div class="ra w-only">${n?`<button type="button" class="lockb" data-swap="${esc(s.id)}" title="Scambia con un’altra stanza" aria-label="Scambia la stanza ${esc(s.id)} con un’altra">${ic('swap')}</button>`:''}<button type="button" class="lockb" data-lock="${esc(s.id)}" title="${s.stato?esc(s.stato)+': tocca per riaprire':'Aperta: tocca per segnarla completa'}" aria-label="${s.stato?'Riapri la stanza '+esc(s.id):'Chiudi la stanza '+esc(s.id)}">${ic(lk)}</button></div>
        """ + js[b:]
CSS += """
#stz-main .room{display:flex;flex-direction:column;gap:10px;border-radius:20px;padding:12px}
#stz-main .room .rt{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin:0}
#stz-main .room .rn{font-size:26px;line-height:1;font-weight:900;letter-spacing:-.04em;padding-top:4px;min-width:0}
#stz-main .room .rn em{display:block;margin-top:6px;font-size:12.5px;line-height:1.15;font-weight:500;letter-spacing:0;color:var(--z-muted)}
#stz-main .room.over .rn em{color:#C40018}
#stz-main .rpo{flex:none;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:64px;min-height:48px;padding:6px 9px;border-radius:14px;background:#E6E8EC;color:#0B0B0D}
#stz-main .rpo b{font-size:19px;line-height:1;font-weight:900;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
#stz-main .rpo small{font-size:14px;font-weight:700;color:inherit!important;opacity:.7}
#stz-main .rpo i{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;max-width:57px}
#stz-main .rpo u{width:7px;height:7px;border-radius:50%;border:1.5px solid #7C818A;box-sizing:border-box;text-decoration:none}
#stz-main .rpo u.si{border-color:currentColor;background:currentColor}
#stz-main .rpo.libera u.d-M{border-color:#3B82F6;background:#3B82F6}#stz-main .rpo.libera u.d-F{border-color:#EC4899;background:#EC4899}
#stz-main .rpo.piena{background:#0B0B0D;color:#fff}#stz-main .rpo.over{background:#E0001B;color:#fff}
#stz-main .room.shut:not(.over) .rpo{opacity:.55}
#stz-main .room ul{margin:0}
#stz-main .room .ra{display:flex;justify-content:flex-end;gap:4px;margin-top:auto}
#stz-main .room.vuota{position:relative}#stz-main .room.vuota .ra{position:absolute;right:80px;top:20px;margin:0}
#stz-main .room .ra .lockb{width:32px;height:32px;display:grid;place-items:center;border-radius:10px;margin:0}
"""
# i tasti di modifica hanno già la classe w-only nel pannello
out = ("/* Gestione stanze Winter Camp dentro Staff PDG Young. FILE GENERATO da tools/build_stanze.py\n"
       "   a partire da Stanze-Camp/pagine/gestione/index.html: non modificarlo a mano. */\n"
       "(function(){\nconst st=document.createElement('style');st.textContent=" + __import__('json').dumps(CSS, ensure_ascii=False) + ";document.head.appendChild(st);\n"
       + js + "\n})();\n")
(here / 'stanze.js').write_text(out)
print('stanze.js generato:', len(out), 'caratteri')
# versione nel link dello script, così telefoni e browser scaricano subito il file nuovo
import hashlib
ix = here / 'index.html'
v = hashlib.sha1(out.encode()).hexdigest()[:8]
h = re.sub(r'<script src="/stanze\.js(\?v=[0-9a-f]+)?"></script>', f'<script src="/stanze.js?v={v}"></script>', ix.read_text())
ix.write_text(h)
print('index.html → stanze.js?v=' + v)
