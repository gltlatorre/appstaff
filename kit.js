/* =========================================================
   KIT: controlli in stile app e animazioni (App Gian e App Staff)
   - tendine, date, orari e tastierino numerico al posto di quelli del telefono
   - conferme in stile app al posto della finestra del browser
   - pressione dei tasti, passaggio tra sezioni, schede che si espandono, comparsa in cascata
   ========================================================= */
(function () {
  if (window.KIT) return;
  const CFG = { page: 'main', accent: '#FF4F00' };
  const RM = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const MES3 = MESI.map((m) => m.slice(0, 3));
  const GG = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];
  const pad = (n) => String(n).padStart(2, '0');
  const ICO = {
    chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    cal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    left: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    right: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H9M13 6l-6 6 6 6"/></svg>',
  };

  /* ---------- Stile ---------- */
  const CSS = `
:root{--kit-bg:#EEEEF1;--kit-card:#FFFFFF;--kit-ink:#111113;--kit-mute:#6E6E73;--kit-soft:#F2F2F5;--kit-line:#E4E4E9;--kit-acc:${CFG.accent};--kit-shadow:0 1px 2px rgba(16,16,24,.05),0 10px 26px -8px rgba(16,16,24,.14)}
html.night{--kit-bg:#0C0C0E;--kit-card:#1B1B1F;--kit-ink:#F4F4F5;--kit-mute:#A1A1A8;--kit-soft:#26262B;--kit-line:#303036;--kit-shadow:0 1px 0 rgba(255,255,255,.04) inset,0 12px 28px -10px rgba(0,0,0,.7)}
html{touch-action:manipulation;-webkit-text-size-adjust:100%;text-size-adjust:100%}
.kit-native:focus,.kit-native:focus-visible{outline:none!important}
@media (hover:none){:focus-visible,:focus{outline:none!important}}
dialog:focus,dialog:focus-visible{outline:none!important}
.kit-native{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;margin:0!important;padding:0!important;border:0!important}
.kit-field{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:0 14px;border:0;border-radius:14px;background:var(--kit-soft);color:var(--kit-ink);font:inherit;font-size:16px;font-weight:600;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.kit-field .kit-v{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kit-field .kit-v.ph{color:var(--kit-mute);font-weight:500}
.kit-field svg{flex:none;color:var(--kit-mute)}
.kit-field:disabled{opacity:.5}
main .kit-field,#app .kit-field{background:var(--kit-card);box-shadow:var(--kit-shadow)}
dialog .kit-field,.sheet .kit-field,.sh .kit-field{background:var(--kit-soft);box-shadow:none}
.kit-field.kit-compact{width:auto;min-height:38px;border-radius:999px;padding:0 12px;font-size:14px;background:var(--kit-card);box-shadow:var(--kit-shadow)}
dialog.kit-sheet{position:fixed;inset:auto 0 0 0;margin:0;width:100%;max-width:560px;margin-inline:auto;max-height:86vh;padding:0;border:0;border-radius:28px 28px 0 0;background:var(--kit-card);color:var(--kit-ink);box-shadow:0 -10px 40px rgba(0,0,0,.18);overflow:hidden;font:inherit}
dialog.kit-sheet::backdrop{background:rgba(10,10,14,.4)}
dialog.kit-sheet[open]{animation:kitUp .34s cubic-bezier(.2,1,.3,1) both;will-change:transform}
dialog.kit-sheet[open]::backdrop{animation:kitFade .3s ease both}
dialog.kit-sheet.closing{animation:kitDown .24s cubic-bezier(.4,0,1,1) both}
dialog.kit-sheet.closing::backdrop{animation:kitFade .24s ease reverse both}
@keyframes kitUp{from{transform:translateY(100%)}to{transform:none}}
@keyframes kitDown{to{transform:translateY(100%)}}
@keyframes kitFade{from{opacity:0}to{opacity:1}}
.kit-sh{display:flex;flex-direction:column;max-height:86vh;padding:10px 0 calc(16px + env(safe-area-inset-bottom))}
.kit-grab{width:40px;height:5px;border-radius:3px;background:var(--kit-line);margin:0 auto 8px}
.kit-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:4px 20px 10px}
.kit-h b{font-size:17px;font-weight:800;letter-spacing:-.2px}
.kit-x{border:0;background:var(--kit-soft);color:var(--kit-ink);width:36px;height:36px;border-radius:50%;font-size:18px;line-height:1;cursor:pointer}
.kit-list{overflow:auto;padding:4px 12px 6px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.kit-list::-webkit-scrollbar{display:none}
.kit-grp{padding:14px 10px 6px;font-size:12px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:var(--kit-mute)}
.kit-opt{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:10px 12px;border:0;border-radius:16px;background:none;color:var(--kit-ink);font:inherit;font-size:16px;font-weight:600;text-align:left;cursor:pointer}
.kit-opt .kit-v{flex:1}
.kit-opt[aria-checked=true]{background:var(--kit-soft)}
.kit-opt[aria-checked=true]::after{content:'';width:10px;height:10px;border-radius:50%;background:var(--kit-acc);flex:none}
.kit-opt:disabled{opacity:.4}
.kit-cal{padding:0 18px}
.kit-cal-h{display:flex;align-items:center;justify-content:space-between;margin:2px 0 10px}
.kit-cal-h b{font-size:17px;font-weight:800;text-transform:capitalize}
.kit-nb{width:40px;height:40px;border:0;border-radius:50%;background:var(--kit-soft);color:var(--kit-ink);display:grid;place-items:center;cursor:pointer}
.kit-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}
.kit-grid span{font-size:12px;font-weight:800;color:var(--kit-mute);padding:4px 0}
.kit-d{aspect-ratio:1;border:0;border-radius:50%;background:none;color:var(--kit-ink);font:inherit;font-size:16px;font-weight:600;cursor:pointer}
.kit-d.today{box-shadow:inset 0 0 0 2px var(--kit-acc)}
.kit-d.sel{background:var(--kit-ink);color:var(--kit-card)}
.kit-d:disabled{opacity:.25}
.kit-months{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.kit-months .kit-d{aspect-ratio:auto;height:52px;border-radius:16px;text-transform:capitalize;background:var(--kit-soft)}
.kit-time{display:flex;gap:12px;padding:0 18px;height:260px}
.kit-col{flex:1;overflow:auto;scroll-snap-type:y mandatory;border-radius:18px;background:var(--kit-soft);padding:6px;scrollbar-width:none}
.kit-col::-webkit-scrollbar{display:none}
.kit-col .kit-d{display:block;width:100%;aspect-ratio:auto;height:46px;border-radius:12px;scroll-snap-align:center;font-size:20px;font-variant-numeric:tabular-nums}
.kit-colon{align-self:center;font-size:26px;font-weight:800}
.kit-foot{display:flex;gap:10px;padding:14px 18px 0}
.kit-btn{flex:1;height:52px;border:0;border-radius:999px;background:var(--kit-soft);color:var(--kit-ink);font:inherit;font-size:16px;font-weight:700;cursor:pointer}
.kit-btn.pri{background:var(--kit-ink);color:var(--kit-card)}
.kit-btn.danger{background:#E0001B;color:#fff}
.kit-msg{margin:0;padding:0 20px 4px;color:var(--kit-mute);font-size:16px;line-height:1.5;white-space:pre-line}
.kit-pad{position:fixed;inset:auto 0 0 0;width:auto;height:auto;border:0;overflow:visible;color:inherit;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px calc(12px + env(safe-area-inset-bottom));background:var(--kit-card);border-radius:26px 26px 0 0;box-shadow:0 -10px 34px rgba(0,0,0,.16);display:grid;grid-template-columns:repeat(3,1fr);gap:8px;animation:kitUp .36s cubic-bezier(.22,1.2,.36,1) both}
.kit-pad.closing{animation:kitDown .2s ease-in both}
.kit-pad .kit-k{height:54px;border:0;border-radius:16px;background:var(--kit-soft);color:var(--kit-ink);font:inherit;font-size:24px;font-weight:700;cursor:pointer;-webkit-tap-highlight-color:transparent;font-variant-numeric:tabular-nums}
.kit-pad .kit-k.ok{grid-column:span 3;height:50px;border-radius:999px;background:var(--kit-ink);color:var(--kit-card);font-size:16px}
.kit-pad .kit-k.fn{font-size:18px}
input.kit-padded{caret-color:var(--kit-acc)}
input.kit-padded.kit-on{box-shadow:0 0 0 2px var(--kit-acc)!important}
/* pressione dei tasti */
.kit-press :is(button,a,label.big-btn,[data-act],[role=button],summary,.kit-field):not(:disabled){transition:scale .18s cubic-bezier(.3,1.6,.5,1);-webkit-tap-highlight-color:transparent}
.kit-press :is(button,a,label.big-btn,[data-act],[role=button],summary,.kit-field):not(:disabled):active{scale:.97;transition-duration:.06s}
.kit-press :is(nav,#nav) a:active{scale:.92}
.kit-pad .kit-k{transition:scale .14s cubic-bezier(.3,1.6,.5,1),background .12s}.kit-pad .kit-k.kit-down{scale:.92;background:var(--kit-line)}
/* passaggio tra sezioni */
@keyframes kitIn{from{opacity:0;transform:translate3d(var(--kit-dx,0),var(--kit-dy,0),0)}to{opacity:1;transform:none}}
.kit-in{animation:kitIn .26s cubic-bezier(.2,.8,.25,1) both;will-change:transform,opacity}
.kit-cascade>.kit-c{animation:kitIn .3s cubic-bezier(.2,.8,.25,1) both;--kit-dy:10px;animation-delay:calc(var(--kit-i,0) * 28ms);will-change:transform,opacity}
@media (prefers-reduced-motion:reduce){.kit-in,.kit-cascade>*,dialog.kit-sheet[open],.kit-pad{animation:none!important}}
`;
  function injectCss() {
    let s = document.getElementById('kit-css');
    if (!s) { s = document.createElement('style'); s.id = 'kit-css'; document.head.appendChild(s); }
    s.textContent = CSS.replace('--kit-acc:#FF4F00', '--kit-acc:' + CFG.accent);
  }

  /* ---------- Fogli dal basso ---------- */
  function openSheet(html, onReady) {
    const d = document.createElement('dialog');
    d.className = 'kit-sheet';
    d.innerHTML = `<div class="kit-sh"><div class="kit-grab"></div>${html}</div>`;
    document.body.appendChild(d);
    const close = (val) => new Promise((res) => {
      if (!d.open) { d.remove(); res(); return; }
      if (window.SCHEDE && d.classList.contains('kit-ask')) { SCHEDE.esce(d); d.close(); d.remove(); res(); return; }
      if (RM()) { d.close(); d.remove(); res(); return; }
      d.classList.add('closing');
      setTimeout(() => { d.close(); d.remove(); res(); }, 230);
    }).then(() => val);
    d.addEventListener('click', (ev) => { if (ev.target === d) d._cancel(); });
    d.addEventListener('cancel', (ev) => { ev.preventDefault(); d._cancel(); });
    d._close = close;
    d._cancel = () => close();
    d.showModal();
    const x = d.querySelector('.kit-x'); if (x) x.onclick = () => d._cancel();
    if (onReady) onReady(d, close);
    return d;
  }
  const head = (t) => `<div class="kit-h"><b>${esc(t)}</b><button type="button" class="kit-x" aria-label="Chiudi">×</button></div>`;

  /* ---------- Conferme ---------- */
  function ask(text, o = {}) {
    return new Promise((resolve) => {
      let done = false;
      const parts = String(text).split(/\n\n/);
      const title = o.title || (parts.length > 1 ? parts.shift() : (o.danger === false ? 'Confermi?' : parts.length && parts[0].length < 70 ? parts.shift() : 'Confermi?'));
      const msg = parts.join('\n\n');
      openSheet(`${head(title)}${msg ? `<p class="kit-msg">${esc(msg)}</p>` : ''}<div class="kit-foot"><button type="button" class="kit-btn" data-v="0">${esc(o.no || 'Annulla')}</button><button type="button" class="kit-btn ${o.danger === false ? 'pri' : 'danger'}" data-v="1">${esc(o.ok || 'Conferma')}</button></div>`, (d, close) => {
        d.classList.add('kit-ask'); if (o.danger !== false) d.classList.add('kit-ne');
        if (window.SCHEDE) SCHEDE.entra(d);
        d._cancel = () => { if (!done) { done = true; close().then(() => resolve(false)); } };
        d.querySelectorAll('[data-v]').forEach((b) => b.onclick = () => { if (done) return; done = true; close().then(() => resolve(b.dataset.v === '1')); });
      });
    });
  }
  /* Conferma «sincrona»: la prima volta apre la scheda e ferma l'azione;
     se confermi, ripete il tocco che l'aveva avviata e questa volta risponde sì. */
  let lastEv = null, approved = null;
  ['click', 'submit', 'change'].forEach((t) => document.addEventListener(t, (ev) => {
    if (ev.isTrusted) lastEv = { type: t, target: ev.target, submitter: ev.submitter || null };
  }, true));
  function confirmSync(text, o) {
    if (approved !== null && approved === text) { approved = null; return true; }
    const ev = lastEv;
    ask(text, o).then((yes) => {
      if (!yes || !ev) return;
      approved = text;
      try {
        if (ev.type === 'submit' && ev.target.isConnected) ev.target.requestSubmit(ev.submitter && ev.submitter.isConnected ? ev.submitter : undefined);
        else if (ev.type === 'change' && ev.target.isConnected) ev.target.dispatchEvent(new Event('change', { bubbles: true }));
        else if (ev.target && ev.target.isConnected) ev.target.click();
        else approved = null;
      } finally { setTimeout(() => { approved = null; }, 0); }
    });
    return false;
  }

  /* ---------- Tendine ---------- */
  function labelOf(el, def) {
    if (el.getAttribute('aria-label')) return el.getAttribute('aria-label');
    if (el.id) { const l = document.querySelector(`label[for="${el.id}"]`); if (l && !l.contains(el)) return l.textContent.trim(); }
    const box = el.closest('label, .field, .f, .fld');
    if (box) {
      const t = [...box.querySelectorAll('span, label, b')].find((x) => !x.closest('.kit-field') && x !== el && !x.contains(el) && x.textContent.trim());
      if (t) return t.textContent.trim();
      const tn = [...box.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (tn) return tn.textContent.trim();
    }
    return def;
  }
  function selLabel(s) {
    const o = s.options[s.selectedIndex];
    return o ? o.textContent.trim() : '';
  }
  function fire(el) { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
  function pickSelect(s) {
    if (window.SCHEDE && SCHEDE.modifica(s, labelOf(s, 'Scegli'))) return;
    const title = labelOf(s, 'Scegli');
    let rows = '';
    [...s.children].forEach((c) => {
      if (c.tagName === 'OPTGROUP') {
        rows += `<div class="kit-grp">${esc(c.label)}</div>`;
        [...c.children].forEach((o) => { rows += opt(o); });
      } else rows += opt(c);
    });
    function opt(o) { return `<button type="button" class="kit-opt" role="menuitemradio" aria-checked="${o.selected}" data-i="${o.index}" ${o.disabled ? 'disabled' : ''}><span class="kit-v">${esc(o.textContent.trim())}</span></button>`; }
    openSheet(`${head(title)}<div class="kit-list" role="menu">${rows}</div>`, (d, close) => {
      d.querySelectorAll('.kit-opt').forEach((b) => b.onclick = () => {
        const i = +b.dataset.i;
        close().then(() => { if (s.selectedIndex !== i) { s.selectedIndex = i; fire(s); } syncAll(); });
      });
      const cur = d.querySelector('.kit-opt[aria-checked=true]');
      if (cur) cur.scrollIntoView({ block: 'center' });
    });
  }

  /* ---------- Date e orari ---------- */
  const isoD = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseD = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  function fmtVal(inp) {
    const v = inp.value;
    if (!v) return '';
    if (inp.type === 'time') return v.slice(0, 5);
    if (inp.type === 'month') { const [y, m] = v.split('-'); return `${MESI[+m - 1]} ${y}`; }
    const d = parseD(v); if (!d) return v;
    return `${d.getDate()} ${MES3[d.getMonth()]} ${d.getFullYear()}`;
  }
  function pickDate(inp) {
    if (window.SCHEDE && inp.type === 'date' && SCHEDE.modifica(inp, labelOf(inp, 'Data'))) return;
    const lab = labelOf(inp, '');
    const monthMode = inp.type === 'month';
    const min = parseD(inp.min), max = parseD(inp.max);
    const sel = monthMode ? (inp.value ? new Date(+inp.value.slice(0, 4), +inp.value.slice(5, 7) - 1, 1) : null) : parseD(inp.value);
    let view = new Date((sel || new Date()).getFullYear(), monthMode ? 0 : (sel || new Date()).getMonth(), 1);
    const today = new Date();
    const body = () => {
      if (monthMode) {
        return `<div class="kit-cal-h"><button type="button" class="kit-nb" data-nav="-1" aria-label="Anno precedente">${ICO.left}</button><b>${view.getFullYear()}</b><button type="button" class="kit-nb" data-nav="1" aria-label="Anno successivo">${ICO.right}</button></div>
        <div class="kit-months">${MESI.map((m, i) => { const on = sel && sel.getFullYear() === view.getFullYear() && sel.getMonth() === i; return `<button type="button" class="kit-d ${on ? 'sel' : ''}" data-m="${i}">${m.slice(0, 3)}</button>`; }).join('')}</div>`;
      }
      const y = view.getFullYear(), m = view.getMonth();
      const first = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
      let cells = GG.map((g) => `<span>${g}</span>`).join('') + '<i></i>'.repeat(first);
      for (let d = 1; d <= n; d++) {
        const dt = new Date(y, m, d), k = isoD(dt);
        const off = (min && dt < min) || (max && dt > max);
        cells += `<button type="button" class="kit-d ${sel && isoD(sel) === k ? 'sel' : ''} ${isoD(today) === k ? 'today' : ''}" data-d="${k}" ${off ? 'disabled' : ''}>${d}</button>`;
      }
      return `<div class="kit-cal-h"><button type="button" class="kit-nb" data-nav="-1" aria-label="Mese precedente">${ICO.left}</button><b>${MESI[m]} ${y}</b><button type="button" class="kit-nb" data-nav="1" aria-label="Mese successivo">${ICO.right}</button></div><div class="kit-grid">${cells}</div>`;
    };
    const foot = `<div class="kit-foot">${inp.required ? '' : '<button type="button" class="kit-btn" data-clear>Cancella</button>'}<button type="button" class="kit-btn pri" data-today>${monthMode ? 'Questo mese' : 'Oggi'}</button></div>`;
    openSheet(`${head(lab || (monthMode ? 'Scegli il mese' : 'Scegli la data'))}<div class="kit-cal"></div>${foot}`, (d, close) => {
      const box = d.querySelector('.kit-cal');
      const draw = () => { box.innerHTML = body(); };
      const set = (v) => close().then(() => { if (inp.value !== v) { inp.value = v; fire(inp); } syncAll(); });
      draw();
      d.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.nav) { if (monthMode) view = new Date(view.getFullYear() + +b.dataset.nav, 0, 1); else view = new Date(view.getFullYear(), view.getMonth() + +b.dataset.nav, 1); draw(); }
        else if (b.dataset.d) set(b.dataset.d);
        else if (b.dataset.m) set(`${view.getFullYear()}-${pad(+b.dataset.m + 1)}`);
        else if ('clear' in b.dataset) set('');
        else if ('today' in b.dataset) set(monthMode ? `${today.getFullYear()}-${pad(today.getMonth() + 1)}` : isoD(today));
      });
    });
  }
  function pickTime(inp) {
    if (window.SCHEDE && SCHEDE.modifica(inp, labelOf(inp, 'Orario'))) return;
    const lab = labelOf(inp, 'Scegli l\u2019orario');
    const [h0, m0] = (inp.value || '').split(':').map(Number);
    let h = Number.isFinite(h0) ? h0 : null, m = Number.isFinite(m0) ? m0 : null;
    const stepMin = Math.max(1, Math.round((+inp.step || 300) / 60));
    const mins = []; for (let i = 0; i < 60; i += stepMin) mins.push(i);
    if (m != null && !mins.includes(m)) { mins.push(m); mins.sort((a, b) => a - b); }
    const hours = [...Array(24).keys()];
    const col = (arr, cur, k) => `<div class="kit-col" data-col="${k}">${arr.map((v) => `<button type="button" class="kit-d ${v === cur ? 'sel' : ''}" data-${k}="${v}">${pad(v)}</button>`).join('')}</div>`;
    openSheet(`${head(lab)}<div class="kit-time">${col(hours, h, 'h')}<span class="kit-colon">:</span>${col(mins, m, 'm')}</div><div class="kit-foot">${inp.required ? '' : '<button type="button" class="kit-btn" data-clear>Cancella</button>'}<button type="button" class="kit-btn pri" data-ok>Fatto</button></div>`, (d, close) => {
      const mark = () => d.querySelectorAll('.kit-col .kit-d').forEach((b) => b.classList.toggle('sel', ('h' in b.dataset && +b.dataset.h === h) || ('m' in b.dataset && +b.dataset.m === m)));
      d.querySelectorAll('.kit-col .kit-d.sel').forEach((b) => b.scrollIntoView({ block: 'center' }));
      if (h == null) { const c = d.querySelector('[data-h="9"]'); if (c) c.scrollIntoView({ block: 'center' }); }
      const set = (v) => close().then(() => { if (inp.value !== v) { inp.value = v; fire(inp); } syncAll(); });
      d.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if ('h' in b.dataset) { h = +b.dataset.h; if (m == null) m = 0; mark(); }
        else if ('m' in b.dataset) { m = +b.dataset.m; if (h == null) h = new Date().getHours(); mark(); }
        else if ('clear' in b.dataset) set('');
        else if ('ok' in b.dataset) set(h == null ? inp.value : `${pad(h)}:${pad(m || 0)}`);
      });
    });
  }

  /* ---------- Tastierino numerico ---------- */
  let pad_ = null, padInp = null;
  function closePad() {
    if (!pad_) return;
    const p = pad_; pad_ = null;
    if (padInp) { padInp.classList.remove('kit-on'); const host = padInp.closest('dialog,form,main,body'); if (host && host._kitPadPad != null) { host.style.paddingBottom = host._kitPadPad; host._kitPadPad = null; } }
    padInp = null;
    if (RM()) { p.remove(); return; }
    p.classList.add('closing'); setTimeout(() => p.remove(), 200);
  }
  function openPad(inp) {
    if (padInp === inp) return;
    closePad();
    const dec = inp.inputMode === 'decimal' || inp.dataset.kitMode === 'decimal' || (inp.type === 'number' && /\./.test(inp.step || ''));
    const sepCh = inp.type === 'number' ? '.' : ',';
    const p = document.createElement('div');
    p.className = 'kit-pad'; p.setAttribute('role', 'group'); p.setAttribute('aria-label', 'Tastierino numerico');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', dec ? sepCh : (inp.dataset.kitNeg ? '−' : ''), '0', '⌫'];
    p.innerHTML = keys.map((k) => k ? `<button type="button" tabindex="-1" class="kit-k ${k === '⌫' ? 'fn' : ''}" data-k="${k}" aria-label="${k === '⌫' ? 'Cancella' : k}">${k}</button>` : '<span></span>').join('') + '<button type="button" tabindex="-1" class="kit-k ok" data-k="ok">Fatto</button>';
    /* Il tastierino va nello strato più in alto della pagina (popover), sopra anche ai fogli:
       dentro un foglio veniva ristretto e tagliato ai lati dal foglio stesso. */
    const dlg = inp.closest('dialog');
    const top = typeof p.showPopover === 'function';
    (dlg || document.body).appendChild(p);
    if (top) { p.setAttribute('popover', 'manual'); try { p.showPopover(); } catch (e) { /* resta nel foglio */ } }
    if (dlg) dlg.addEventListener('close', () => { if (pad_ === p) closePad(); else p.remove(); }, { once: true });
    pad_ = p; padInp = inp; inp.classList.add('kit-on');
    const ph = p.offsetHeight || 300;
    const sc = inp.closest('dialog form, dialog .sh-b, dialog') || document.scrollingElement;
    if (sc && sc !== document.scrollingElement) { sc._kitPadPad = sc.style.paddingBottom; sc.style.paddingBottom = ph + 'px'; }
    setTimeout(() => {
      const r = inp.getBoundingClientRect(), limit = innerHeight - ph - 16;
      if (r.bottom > limit) {
        const by = r.bottom - limit + 8;
        const scroller = (function find(e) { while (e && e !== document.body) { const cs = getComputedStyle(e); if (/(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight) return e; e = e.parentElement; } return null; })(inp.parentElement);
        if (scroller) scroller.scrollTop += by; else scrollBy({ top: by, behavior: 'smooth' });
      }
    }, 30);
    /* I tasti reagiscono al tocco stesso e non spostano mai il cursore: su iPhone un tocco
       normale toglieva il campo dal fuoco e il tastierino si chiudeva a ogni cifra. */
    const press = (b) => {
      const k = b.dataset.k;
      const cur = padInp || inp;
      b.classList.add('kit-down'); setTimeout(() => b.classList.remove('kit-down'), 120);
      if (k === 'ok') { closePad(); cur.dispatchEvent(new Event('change', { bubbles: true })); return; }
      let v = cur.value;
      if (k === '⌫') v = v.slice(0, -1);
      else if (k === sepCh) { if (!v.includes(sepCh)) v = (v || '0') + sepCh; }
      else if (k === '−') v = v.startsWith('-') ? v.slice(1) : '-' + v;
      else { const ml = +cur.maxLength; if (ml > 0 && v.length >= ml) return; v = v === '0' ? k : v + k; }
      cur.value = v;
      cur.dispatchEvent(new Event('input', { bubbles: true }));
      if (navigator.vibrate) try { navigator.vibrate(5); } catch (e) { /* niente */ }
    };
    let touched = 0;
    p.addEventListener('touchstart', (ev) => { ev.preventDefault(); touched = Date.now(); const b = ev.target.closest('[data-k]'); if (b) press(b); }, { passive: false });
    p.addEventListener('mousedown', (ev) => { ev.preventDefault(); if (Date.now() - touched < 600) return; const b = ev.target.closest('[data-k]'); if (b) press(b); });
    p.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); });
  }
  /* Si chiude toccando fuori, ma solo con un tocco vero: trascinare il dito per scorrere il foglio
     non lo chiude, e nemmeno toccare il campo stesso o il suo pulsante calcolatrice. */
  let downAt = null;
  document.addEventListener('pointerdown', (ev) => {
    downAt = null;
    if (!pad_) return;
    if (ev.target.closest('.kit-pad') || ev.target === padInp) return;
    if (padInp && ev.target.closest('label, .field, .money-field, .input-wrap') && ev.target.closest('label, .field, .money-field, .input-wrap').contains(padInp)) return;
    const t = ev.target.closest('input');
    if (t && t.classList.contains('kit-padded')) return;
    downAt = { x: ev.clientX, y: ev.clientY, t: Date.now() };
  }, true);
  document.addEventListener('pointerup', (ev) => {
    if (!pad_ || !downAt) return;
    const moved = Math.abs(ev.clientX - downAt.x) + Math.abs(ev.clientY - downAt.y);
    downAt = null;
    if (moved < 12) closePad();
  }, true);
  document.addEventListener('pointercancel', () => { downAt = null; }, true);
  document.addEventListener('focusin', (ev) => {
    const t = ev.target;
    if (t && t.classList && t.classList.contains('kit-padded')) { openPad(t); return; }
    /* si chiude solo se passi a un altro campo in cui scrivere */
    if (pad_ && t && t.matches && t.matches('input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable=true]') && !t.closest('.kit-pad')) closePad();
  });
  document.addEventListener('click', (ev) => { const t = ev.target; if (t && t.classList && t.classList.contains('kit-padded')) openPad(t); });
  addEventListener('hashchange', closePad);

  /* ---------- Sostituzione automatica dei controlli del telefono ---------- */
  const NUM = 'input[type=number],input[inputmode=numeric],input[inputmode=decimal]';
  function enhance(root) {
    (root.querySelectorAll ? root : document).querySelectorAll('select:not([multiple]):not(.kit-skip):not([data-kit])').forEach((s) => {
      s.dataset.kit = '1';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'kit-field kit-select ' + (s.dataset.kitClass || '');
      if (s.getAttribute('aria-label')) b.setAttribute('aria-label', s.getAttribute('aria-label'));
      b.innerHTML = `<span class="kit-v"></span>${ICO.chev}`;
      b._kitFor = s;
      b.onclick = () => { if (!s.disabled) pickSelect(s); };
      s.classList.add('kit-native'); s.tabIndex = -1;
      s.after(b); sync(b);
      s.addEventListener('change', () => sync(b));
    });
    (root.querySelectorAll ? root : document).querySelectorAll('input[type=date]:not([data-kit]),input[type=time]:not([data-kit]),input[type=month]:not([data-kit])').forEach((inp) => {
      if (inp.classList.contains('kit-skip')) return;
      inp.dataset.kit = '1';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'kit-field kit-date';
      b.innerHTML = `${inp.type === 'time' ? ICO.clock : ICO.cal}<span class="kit-v"></span>`;
      b._kitFor = inp;
      const lbl = inp.getAttribute('aria-label') || (inp.id && document.querySelector(`label[for="${inp.id}"]`) ? document.querySelector(`label[for="${inp.id}"]`).textContent.trim() : '');
      if (lbl) b.setAttribute('aria-label', lbl);
      b.onclick = () => { if (inp.disabled) return; if (inp.type === 'time') pickTime(inp); else pickDate(inp); };
      inp.classList.add('kit-native'); inp.tabIndex = -1;
      inp.after(b); sync(b);
      inp.addEventListener('change', () => sync(b));
    });
    (root.querySelectorAll ? root : document).querySelectorAll(NUM).forEach((inp) => {
      if (inp.classList.contains('kit-padded') || inp.classList.contains('kit-skip') || inp.readOnly) return;
      if (inp.type === 'number') { inp.dataset.kitMode = /\./.test(inp.step || '') ? 'decimal' : 'numeric'; }
      if (inp.inputMode === 'decimal') inp.dataset.kitMode = 'decimal';
      if (inp.type === 'number') { inp.type = 'text'; inp.dataset.kitWasNumber = '1'; if (inp.dataset.kitMode === 'decimal') inp.inputMode = 'decimal'; }
      inp.setAttribute('inputmode', 'none');
      inp.classList.add('kit-padded');
      inp.autocomplete = 'off';
    });
  }
  function sync(b) {
    const el = b._kitFor; if (!el) return;
    const v = el.tagName === 'SELECT' ? selLabel(el) : fmtVal(el);
    const span = b.querySelector('.kit-v');
    const ph = el.tagName === 'SELECT' ? '' : (el.type === 'time' ? 'Scegli l’orario' : 'Scegli la data');
    const t = v || ph;
    if (span.textContent !== t) span.textContent = t;
    if (span.classList.contains('ph') !== !v) span.classList.toggle('ph', !v);
    if (b.disabled !== !!el.disabled) b.disabled = !!el.disabled;
  }
  function syncAll() { document.querySelectorAll('.kit-field').forEach(sync); }

  /* ---------- Animazioni tra le sezioni ---------- */
  let prevHash = location.hash, pending = null, cardRect = null;
  const depth = (h) => h.replace(/^#/, '').split(/[-/]/).filter(Boolean);
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    if (!a || a.closest('nav,#nav,.tab')) { cardRect = null; return; }
    const r = a.getBoundingClientRect(), cs = getComputedStyle(a);
    cardRect = (r.width > 120 && r.height > 50 && parseFloat(cs.borderTopLeftRadius) >= 10) ? { top: r.top, left: r.left, right: r.right, bottom: r.bottom, rad: cs.borderTopLeftRadius } : null;
  }, true);
  function nav(nextHash, force) {
    const a = depth(prevHash), b = depth(nextHash);
    let dir = 'tab';
    const fromNav = lastEv && lastEv.target && lastEv.target.closest && lastEv.target.closest('nav,#nav,.tab');
    if (!fromNav) {
      if (b.length > a.length && a.every((x, i) => x === b[i])) dir = 'fwd';
      else if (b.length < a.length && b.every((x, i) => x === a[i])) dir = 'back';
      else if (lastEv && lastEv.target && lastEv.target.closest && lastEv.target.closest('.back,a.back,[data-back]')) dir = 'back';
      else if (cardRect) dir = 'fwd';
    }
    if (force) dir = force;
    if (nextHash === prevHash && !force) return;
    /* cambio scheda dalla barra: la pagina scorre di lato nel verso della scheda toccata (opzione slideTabs) */
    let sx = 0, old = document.querySelector(CFG.page), oldTop = 0;
    if (dir === 'tab' && CFG.slideTabs && fromNav) {
      const links = [...document.querySelectorAll('nav.tab a')], to = links.indexOf(lastEv.target.closest('a'));
      const from = links.findIndex((l) => l.getAttribute('aria-current') === 'page' || l.classList.contains('on'));
      if (to >= 0 && from >= 0 && to !== from) sx = to > from ? 1 : -1;
      if (old) oldTop = old.getBoundingClientRect().top;
    }
    pending = { dir, sx, oldTop, rect: dir === 'fwd' ? cardRect : null, old, t: Date.now() };
    cardRect = null; prevHash = nextHash;
    if (navigator.vibrate && fromNav) try { navigator.vibrate(4); } catch (e) { /* niente */ }
  }
  addEventListener('hashchange', () => nav(location.hash));
  function animatePage(el, p) {
    if (RM() || !el) return;
    if (p.dir === 'fwd' && p.rect && el.animate) {
      const pr = el.getBoundingClientRect();
      const ox = (p.rect.left + p.rect.right) / 2 - pr.left, oy = Math.max(0, (p.rect.top + p.rect.bottom) / 2 - pr.top);
      el.style.transformOrigin = `${ox}px ${oy}px`;
      const a = el.animate([{ transform: 'scale(.92)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.85,.25,1)' });
      a.onfinish = a.oncancel = () => { el.style.transformOrigin = ''; };
      return;
    }
    if (p.dir === 'tab' && p.sx && el.animate) {
      const E = 'cubic-bezier(.2,.8,.2,1)', D = 380;
      if (p.old && !p.old.isConnected && el.parentNode) {
        const o = p.old, r = el.getBoundingClientRect();
        o.style.cssText += `;position:fixed;top:${p.oldTop}px;left:${r.left}px;width:${r.width}px;margin:0;pointer-events:none;z-index:0`;
        el.parentNode.appendChild(o);
        const ao = o.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-p.sx * 30}%)`, opacity: 0 }], { duration: D, easing: E, fill: 'forwards' });
        ao.onfinish = ao.oncancel = () => o.remove();
      }
      el.style.position = 'relative'; el.style.zIndex = '1';
      const a = el.animate([{ transform: `translateX(${p.sx * 100}%)` }, { transform: 'none' }], { duration: D, easing: E });
      a.onfinish = a.oncancel = () => { el.style.position = ''; el.style.zIndex = ''; };
      return;
    }
    if (p.dir === 'fwd') { el.style.setProperty('--kit-dx', '26px'); }
    else if (p.dir === 'back') { el.style.setProperty('--kit-dx', '-26px'); }
    else { el.style.setProperty('--kit-dx', '0px'); cascade(el, 0); return; }
    if (el.classList.contains('kit-in')) { el.classList.remove('kit-in'); void el.offsetWidth; }
    el.classList.add('kit-in');
    setTimeout(() => el.classList.remove('kit-in'), 300);
  }
  function cascade(el, delay) {
    if (RM()) return;
    const kids = [];
    for (const c of el.children) { if (kids.length >= 6) break; if (!/^(NAV|SCRIPT|STYLE|DIALOG)$/.test(c.tagName)) kids.push(c); }
    kids.forEach((c, i) => { c.classList.add('kit-c'); if (i) c.style.setProperty('--kit-i', i + delay / 28); });
    if (el.classList.contains('kit-cascade')) { el.classList.remove('kit-cascade'); void el.offsetWidth; }
    el.classList.add('kit-cascade');
    setTimeout(() => { el.classList.remove('kit-cascade'); kids.forEach((c) => { c.classList.remove('kit-c'); c.style.removeProperty('--kit-i'); }); }, 520);
  }


  /* ---------- Osservatore ---------- */
  let queued = false;
  const mine = (n) => n && (n.nodeType === 1 ? n : n.parentElement) && (n.nodeType === 1 ? n : n.parentElement).closest('.kit-field,.kit-sheet,.kit-pad');
  const mo = new MutationObserver((recs) => {
    if (!pending && recs.every((r) => mine(r.target))) return;
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false;
      enhance(document);
      syncAll();
      if (pad_ && padInp && !padInp.isConnected) {
        const nm = padInp.name, id = padInp.id;
        const twin = (id && document.getElementById(id)) || (nm && document.querySelector(`dialog[open] input[name="${CSS.escape(nm)}"]`));
        if (twin && twin.classList.contains('kit-padded')) { twin.classList.add('kit-on'); padInp = twin; } else closePad();
      }
      if (pending) {
        const el = document.querySelector(CFG.page);
        if (el) { const p = pending; pending = null; animatePage(el, p); }
      }
    });
  });

  function init(o) {
    Object.assign(CFG, o || {});
    injectCss();
    document.documentElement.classList.add('kit-press');
    document.addEventListener('touchstart', () => {}, { passive: true });
    /* niente zoom con due dita (Safari ignora user-scalable=no); il doppio tocco lo blocca touch-action */
    ['gesturestart', 'gesturechange', 'gestureend'].forEach((t) => document.addEventListener(t, (ev) => ev.preventDefault(), { passive: false }));
    document.addEventListener('touchmove', (ev) => { if (ev.touches.length > 1 || (ev.scale && ev.scale !== 1)) ev.preventDefault(); }, { passive: false });
    enhance(document);
    mo.observe(document.body, { childList: true, subtree: true });
    const first = document.querySelector(CFG.page);
    if (first) cascade(first, 0);
  }
  window.KIT = { init, ask, confirmSync, enhance, syncAll, sheet: openSheet, closePad, nav: (h, dir) => nav(h.charAt(0) === '#' ? h : '#' + h, dir) };
})();
