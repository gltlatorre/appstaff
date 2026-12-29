/* =========================================================
   SCHEDE: stile «Dal tasto» per tutte le schede in sovrapposizione (nato in App Gian, src/schede.js)
   - bianca di giorno, nera con il tema scuro, rossa se si elimina; colori in schede.css
   - la scheda si apre dal punto toccato; ogni campo semplice diventa una riga
   - un pannello del colore opposto modifica il valore (data, orario, elenco, testo, importo con calcolatrice)
   - i campi veri restano nella scheda, nascosti: salvataggi e controlli dell'app non cambiano
   ========================================================= */
(function () {
  if (window.SCHEDE) return;
  const I = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
  const X = I('M6 6l12 12M18 6L6 18'), V = I('M5 12.500l4.500 4.500L19 7.500'), F = I('M9 5l7 7-7 7'), FS = I('M15 5l-7 7 7 7'), C = I('M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4');
  const h = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const p2 = (n) => String(n).padStart(2, '0');
  const isoOf = (y, m, d) => `${y}-${p2(m + 1)}-${p2(d)}`;
  const dt = (s) => new Date(`${s}T12:00`);
  const fmt = (s, o) => new Intl.DateTimeFormat('it-IT', o).format(dt(s));
  const oggi = () => { const d = new Date(); return isoOf(d.getFullYear(), d.getMonth(), d.getDate()); };
  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fire = (el) => { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };

  /* ---------- Da dove si apre ---------- */
  let px = innerWidth / 2, py = innerHeight - 60;
  document.addEventListener('pointerdown', (ev) => { px = ev.clientX; py = ev.clientY; }, true);
  function punto(d, el) {
    let x = px, y = py;
    if (el) { const q = el.getBoundingClientRect(); x = q.left + q.width / 2; y = q.top + q.height / 2; }
    const r = d.getBoundingClientRect();
    d._px = Math.max(0, Math.min(r.width, x - r.left)); d._py = Math.max(0, Math.min(r.height, y - r.top));
  }
  /* L'apertura è un cerchio di colore che cresce con la sola «scala»: lo muove la scheda grafica e resta fluido.
     (Ritagliare tutta la scheda a ogni fotogramma, come prima, sull'iPhone andava a scatti.) */
  const LATO = 240;
  const colore = (d) => getComputedStyle(d).getPropertyValue('--s').trim() || '#fff';
  function cerchio(d, r) {
    const x = d._px == null ? r.width / 2 : d._px, y = d._py == null ? r.height : d._py, c = document.createElement('i');
    c.className = 'dt-cerchio'; c.setAttribute('aria-hidden', 'true');
    c.style.cssText = `left:${x - LATO / 2}px;top:${y - LATO / 2}px;width:${LATO}px;height:${LATO}px;background:${colore(d)}`;
    return [c, (Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) * 2.04) / LATO];
  }
  const CURVA = 'cubic-bezier(.32,.06,.14,1)';
  let altra = null; /* finestra aperta che non è un <dialog> */
  function entra(d, el) {
    punto(d, el);
    if (d.tagName !== 'DIALOG') { altra = d; d._r = d.getBoundingClientRect(); d._s = colore(d); }
    if (RM() || !d.animate) { barra(); return; }
    if (d._fine) d._fine();
    const [c, s] = cerchio(d, d.getBoundingClientRect());
    d.classList.add('dt-in'); d.prepend(c);
    const an = [c.animate([{ transform: 'scale(.12)' }, { transform: `scale(${s})` }], { duration: 440, easing: CURVA, fill: 'both' })];
    [...d.children].forEach((e) => { if (e !== c && e.animate) an.push(e.animate([{ opacity: 0, transform: 'translate3d(0,22px,0)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 230, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); });
    d._fine = () => { d._fine = null; an[0].onfinish = null; c.remove(); d.classList.remove('dt-in'); };
    an[0].onfinish = () => { if (d._fine) d._fine(); };
    barra();
  }
  /* In uscita si chiude subito la scheda vera e resta solo il cerchio di colore che torna al punto di partenza. */
  function esce(d) {
    setTimeout(barra, 360);
    if (altra === d) altra = null;
    if (RM() || (d.tagName === 'DIALOG' && !d.open) || !d.animate) return;
    if (d._fine) d._fine();
    const r = d._r || d.getBoundingClientRect(), g = document.createElement('div'), [c, s] = cerchio(d, r);
    if (d._s) c.style.background = d._s;
    g.className = 'dt-via'; g.setAttribute('aria-hidden', 'true');
    g.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(d).borderRadius}`;
    g.appendChild(c);
    /* Il pannello nero si chiude sopra la scheda arancio, che sta nello strato più alto: il cerchio va messo lì dentro */
    const sotto = d.classList.contains('dt') || d.tagName !== 'DIALOG' ? null : [...document.querySelectorAll('dialog.dt[open]')].pop();
    if (sotto) { const q = sotto.getBoundingClientRect(); g.style.left = `${r.left - q.left}px`; g.style.top = `${r.top - q.top}px`; }
    (sotto || document.body).appendChild(g);
    c.animate([{ transform: `scale(${s})` }, { transform: 'scale(0)' }], { duration: 320, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }).onfinish = () => g.remove();
    setTimeout(() => g.remove(), 600);
  }
  /* La scheda si ferma sotto l'orologio, con gli angoli tondi: quella zona resta del colore della pagina.
     iOS 26 la tinge copiando ciò che trova sul bordo alto, e lo fa in ritardo: la fascia tiene fermo il colore giusto. */
  function barra() {
    const su = innerWidth < 700 && (document.querySelector('dialog.dt[open],dialog.dt-ed[open],dialog.kit-ask[open]') || (altra && altra.isConnected && altra.getClientRects().length ? altra : null));
    let e = document.querySelector('.dt-fascia');
    if (su && !e) {
      e = document.createElement('div'); e.className = 'dt-fascia'; e.setAttribute('aria-hidden', 'true');
      e.style.backgroundColor = getComputedStyle(document.body).backgroundColor;
      document.body.appendChild(e);
    } else if (!su && e) e.remove();
  }

  /* Voci con i posti («Stanza 46 · 2/3 · si riempie»): nome, nota in corsivo e riquadro con un segno per ogni posto.
     Riquadro grigio = c'è posto, pieno = completa, rosso = over. */
  const POSTI = /^(.*?) · (\d+)\/(\d+|\?)(?: · (.+))?$/;
  function posti(t) {
    const m = POSTI.exec(t); if (!m) return null;
    const n = +m[2], p = +m[3] || 0, st = p && n > p ? 'over' : p && n === p ? 'piena' : 'libera';
    const segni = p && p <= 12 ? `<i>${Array.from({ length: p }, (_, i) => `<u${i < n ? ' class="si"' : ''}></u>`).join('')}</i>` : '';
    return { nome: m[1], nota: m[4] || (st === 'piena' ? 'completa' : ''), box: `<span class="dt-po ${st}" aria-label="${n} persone su ${m[3]} posti"><b>${n}<small>/${m[3]}</small></b>${segni}</span>` };
  }

  /* ---------- Righe ---------- */
  const TESTI = ['text', 'tel', 'email', 'url']; /* le ricerche restano aperte: filtrano mentre si scrive */
  function tipo(el) {
    if (el.tagName === 'SELECT') return el.multiple ? '' : 'lista';
    if (el.tagName !== 'INPUT' || el.readOnly) return '';
    if (el.type === 'date') return 'data';
    if (el.type === 'time') return 'ora';
    if (el.closest('.money-field')) return 'soldi';
    if (el.type === 'number' || el.dataset.kitWasNumber || el.inputMode === 'numeric' || el.dataset.kitMode === 'numeric') return 'numero';
    if (el.inputMode === 'decimal' || el.dataset.kitMode === 'decimal') return 'conto';
    return TESTI.includes(el.type) && !el.classList.contains('coord-search') ? 'testo' : '';
  }
  function leggi(c) {
    if (c.t === 'coppia') { const [a, b] = c.els.map((e) => e.value); return a && b ? `${a}–${b}` : a ? `dalle ${a}` : b ? `fino alle ${b}` : ''; }
    const el = c.els[0], v = el.value;
    if (c.t === 'lista') { const o = el.options[el.selectedIndex]; return o ? o.textContent.trim() : ''; }
    if (!v) return '';
    if (c.t === 'data') { const y = v.slice(0, 4) !== oggi().slice(0, 4); return fmt(v, y ? { day: 'numeric', month: 'short', year: 'numeric' } : { weekday: 'short', day: 'numeric', month: 'short' }); }
    if (c.t === 'soldi') return `${v} €`;
    return v.replace(/^(https?|webcal):\/\/(www\.)?/i, '');
  }
  const etichetta = (box) => { const s = box.querySelector(':scope > span'); return s ? s.textContent.trim() : 'Scegli'; };
  function sincro(root) {
    root.querySelectorAll('.dt-ro').forEach((b) => {
      const c = b._dt; if (!c) return;
      const v = leggi(c), o = b.querySelector('b'), t = v || (c.t === 'data' || c.t === 'lista' ? 'Scegli' : c.t === 'ora' || c.t === 'coppia' ? 'Nessuno' : 'Aggiungi');
      if (o.dataset.t !== t) { o.dataset.t = t; const q = posti(t); if (q) o.innerHTML = `${h(q.nome)}${q.box}`; else o.textContent = t; o.classList.toggle('dt-conposti', !!q); }
      const box = b.parentNode, nome = box.classList.contains('f') ? etichetta(box) : c.n; if (nome !== c.n) { c.n = nome; b.querySelector('span').textContent = nome; }
      b.classList.toggle('dt-vuoto', !v);
      b.disabled = c.els.every((e) => e.disabled);
    });
    root.querySelectorAll('button.dt-tt').forEach((b) => {
      const v = leggi(b._dt), t = v || b._dt.n;
      if (b.textContent !== t) b.textContent = t;
      b.classList.toggle('dt-vuoto', !v); b.dataset.l = t.length > 60 ? 3 : t.length > 34 ? 2 : t.length > 18 ? 1 : 0;
      b.setAttribute('aria-label', `${b._dt.n}: ${v || 'vuoto'}. Modifica`);
    });
  }
  function riga(c) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dt-ro'; b._dt = c; c.riga = b;
    b.innerHTML = `<span${c.n[0] === '\u200b' ? ' class="dt-solo"' : ''}>${h(c.n)}</span><b></b>${F}`;
    return b;
  }
  const nascondi = (el) => { el.dataset.kit = '1'; el.classList.add('kit-skip', 'dt-vero'); el.tabIndex = -1; };
  function decora(root) {
    root.querySelectorAll('.two-f').forEach((w) => {
      if (w.dataset.dt) return;
      const t = [...w.querySelectorAll('input[type=time]')];
      if (t.length !== 2 || t[0].name !== 'start' || t[1].name !== 'end' || w.querySelectorAll('input,select,textarea').length !== 2) return;
      w.dataset.dt = '1'; t.forEach(nascondi);
      w.querySelectorAll('.f').forEach((f) => { f.dataset.dt = '1'; f.hidden = true; });
      w.appendChild(riga({ t: 'coppia', n: 'Orario', els: t }));
      w.classList.add('dt-largo');
    });
    root.querySelectorAll('.f').forEach((f) => {
      if (f.dataset.dt) return;
      const els = [...f.querySelectorAll('input,select,textarea')];
      if (els.length !== 1 || f.querySelector('a,details,button:not(.calc-btn):not(.kit-field)')) { f.dataset.dt = '1'; return; }
      const t = tipo(els[0]);
      f.dataset.dt = '1';
      if (!t) { f.classList.add('dt-aperto'); return; }
      const c = { t, n: etichetta(f), els };
      nascondi(els[0]);
      f.classList.add('dt-campo');
      f.appendChild(riga(c));
      const w = f.closest('.two-f'); if (w) w.classList.add('dt-largo');
    });
    sincro(root);
  }
  /* Il titolo gigante è il dato principale (titolo o importo); se non c'è, è il nome della scheda. */
  const EROI = ['title', 'name', 'text'];
  function eroe(d) {
    const hd = d.querySelector('.sh-h > span'), righe = [...d.querySelectorAll('.dt-campo > .dt-ro')];
    const r = righe.slice(0, 2).find((x) => EROI.includes(x._dt.els[0].name) && ['testo', 'soldi'].includes(x._dt.t) && !/^oppure/i.test(x._dt.n));
    const box = document.createElement('div'); box.className = 'dt-titolo';
    if (r) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dt-tt'; b._dt = r._dt; r._dt.eroe = b;
      r.closest('.dt-campo').classList.add('dt-eroe');
      box.appendChild(b);
      if (leggi(r._dt) === hd.textContent.trim()) hd.textContent = r._dt.n; /* non ripetere due volte lo stesso nome */
    } else {
      const t = document.createElement('p'); t.className = 'dt-tt'; t.textContent = hd.textContent;
      t.dataset.l = hd.textContent.length > 60 ? 3 : hd.textContent.length > 34 ? 2 : hd.textContent.length > 18 ? 1 : 0;
      t.setAttribute('aria-hidden', 'true'); hd.classList.add('dt-nascosto');
      box.appendChild(t);
    }
    d.querySelector('.sh-h').after(box);
  }
  let oss = null;
  function pronta(d, giaAperta) {
    d.classList.add('dt');
    const fi = document.createElement('i'); fi.className = 'dt-fi';
    d.setAttribute('aria-label', (d.querySelector('.sh-h > span') || {}).textContent || 'Scheda');
    decora(d); eroe(d); d.querySelector('.dt-titolo').appendChild(fi); sincro(d);
    d.classList.toggle('dt-lunga', d.querySelectorAll('.dt-campo,.dt-aperto,.ck,.as-r,.sch-r,.bd,.g-pk button').length > 6);
    if (!oss) {
      const chiudiVera = d.close.bind(d); d.close = () => { esce(d); chiudiVera(); }; /* ogni d.close() dell'app passa dall'animazione */
      d.addEventListener('close', () => setTimeout(barra, 360));
      oss = new MutationObserver((l) => { if (l.some((m) => ![...m.addedNodes, ...m.removedNodes].every((n) => n.nodeType === 1 && /dt-(cerchio|via|fascia)/.test(n.className)) && !(m.target.closest && m.target.closest('.dt-ro,.dt-titolo,.dt-via')))) decora(d); });
      oss.observe(d, { childList: true, subtree: true });
      ['input', 'change', 'click'].forEach((t) => d.addEventListener(t, () => setTimeout(() => { if (d.open) sincro(d); }, 0)));
      d.addEventListener('click', (ev) => {
        const b = ev.target.closest('.dt-ro,.dt-tt');
        if (b && b._dt) { ev.preventDefault(); apriPannello(b._dt, b, false); }
      });
    }
    if (!giaAperta) entra(d);
  }

  /* ---------- Calcolo degli importi: niente eval, stesse regole dell'app ---------- */
  function calcola(s) {
    const k = s.replace(/−/g, '-').match(/\d+(?:,\d*)?|[-+×÷()]/g) || []; let i = 0;
    const e = () => { let v = m(); while (k[i] === '+' || k[i] === '-') { const o = k[i++], w = m(); v = o === '+' ? v + w : v - w; } return v; };
    const m = () => { let v = a(); while (k[i] === '×' || k[i] === '÷') { const o = k[i++], w = a(); v = o === '×' ? v * w : v / w; } return v; };
    const a = () => { const t = k[i++]; if (t === '-') return -a(); if (t === '(') { const v = e(); if (k[i++] !== ')') throw new Error('par'); return v; } if (!/^\d/.test(t || '')) throw new Error('num'); return +t.replace(',', '.'); };
    try { const v = e(); return i === k.length && Number.isFinite(v) ? Math.round(v * 100) : null; } catch (x) { return null; }
  }
  const chiudiP = (s) => { const t = s.replace(/[+−×÷(]+$/, ''); return t + ')'.repeat(Math.max(0, t.split('(').length - t.split(')').length)); };
  const num = (c) => `${c < 0 ? '−' : ''}${(Math.abs(c) / 100).toFixed(2).replace('.', ',')}`;
  const èConto = (s) => /[+×÷()]|.−/.test(s);

  /* ---------- Pannello nero ---------- */
  let ed = null, b = null;
  const corto = (v) => v.replace(',00', '');
  function pannello() {
    if (ed) return ed;
    ed = document.createElement('dialog');
    ed.className = 'dt-ed';
    document.body.appendChild(ed);
    ed.addEventListener('cancel', (ev) => { ev.preventDefault(); chiudi(false); });
    ed.addEventListener('click', clic);
    ed.addEventListener('input', (ev) => { if (ev.target.matches('.dt-in-t')) { b.v = ev.target.value; suggerisci(); } if (ev.target.matches('.dt-cerca')) filtra(ev.target.value); });
    ed.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && ev.target.matches('.dt-in-t')) { ev.preventDefault(); if (b.giro) avanti(); else chiudi(true); return; }
      if ((b.c.t === 'soldi' || b.c.t === 'conto' || b.c.t === 'numero') && !ev.metaKey && !ev.ctrlKey) {
        const k = { '.': ',', '*': '×', '/': '÷', '-': '−', Backspace: 'c' }[ev.key] || ev.key;
        if (/^[\d,+−×÷()=c]$/.test(k)) { ev.preventDefault(); tasto(k); }
        else if (ev.key === 'Enter' && !ev.target.closest('button')) { ev.preventDefault(); chiudi(true); }
      }
    });
    return ed;
  }
  const visibile = (r) => r && !r.closest('[hidden]');
  function prossimo(c) {
    if (!c.riga || !c.riga.isConnected) return null;
    const s = c.riga.closest('#dlg,#stz-mbox') || document.getElementById('dlg');
    const tutte = [...s.querySelectorAll('.dt-ro')].filter((r) => (visibile(r) || r._dt === c) && !r.disabled);
    const e = tutte.findIndex((r) => r._dt.eroe);
    if (e > 0) tutte.unshift(tutte.splice(e, 1)[0]);
    const i = tutte.findIndex((r) => r._dt === c);
    return i >= 0 && tutte[i + 1] ? tutte[i + 1]._dt : null;
  }
  const P = {
    data() {
      const { y, m } = b, n = new Date(y, m + 1, 0).getDate(), s = (new Date(y, m, 1).getDay() + 6) % 7, el = b.c.els[0], og = oggi();
      const gg = b.v ? fmt(b.v, b.v.slice(0, 4) === og.slice(0, 4) ? { weekday: 'short', day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' }) : 'Scegli il giorno';
      const a0 = Math.max(new Date().getFullYear() + 5, y);
      return `<div class="dt-gr">${gg}</div><div class="dt-cm"><button type="button" data-e="anni" aria-expanded="${!!b.anni}">${fmt(isoOf(y, m, 1), { month: 'long', year: 'numeric' })}</button><button type="button" class="dt-f" data-e="m-1" aria-label="Mese precedente">${FS}</button><button type="button" class="dt-f" data-e="m1" aria-label="Mese successivo">${F}</button></div>${b.anni
        ? `<div class="dt-an">${Array.from({ length: 105 }, (_, i) => a0 - i).map((a) => `<button type="button" data-y="${a}" aria-pressed="${a === y}">${a}</button>`).join('')}</div>`
        : `<div class="dt-gi">${['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'].map((x) => `<span>${x}</span>`).join('')}${'<i></i>'.repeat(s)}${Array.from({ length: n }, (_, i) => { const q = isoOf(y, m, i + 1); return `<button type="button" data-g="${q}" aria-pressed="${q === b.v}" class="${q === og ? 'dt-og' : ''}" ${(el.min && q < el.min) || (el.max && q > el.max) ? 'disabled' : ''} aria-label="${fmt(q, { day: 'numeric', month: 'long' })}">${i + 1}</button>`; }).join('')}</div>`}
        <div class="dt-pi"><button type="button" data-g="${og}">Oggi</button>${el.required ? '' : '<button type="button" data-e="vuoto">Nessuna data</button>'}</div>`;
    },
    coppia() {
      return `<div class="dt-oh">${['Dalle', 'Alle'].map((x, i) => `<button type="button" data-w="${i}" aria-pressed="${b.w === i}">${x}<b>${b.v[i] || '–'}</b></button>`).join('')}</div>${rulli()}<div class="dt-pi">${b.v[1] ? '<button type="button" data-e="senzafine">Senza fine</button>' : ''}${b.v[0] || b.v[1] ? '<button type="button" data-e="senzaora">Senza orario</button>' : ''}</div><p class="dt-er" role="alert"></p>`;
    },
    ora() { return `<div class="dt-gr">${b.v[0] || 'Nessuna'}</div>${rulli()}<div class="dt-pi">${b.v[0] ? '<button type="button" data-e="senzaora">Nessun orario</button>' : ''}</div>`; },
    lista() {
      const el = b.c.els[0]; let r = '';
      const voce = (o) => { const q = posti(o.textContent.trim() + (o.dataset.posti ? ` · ${o.dataset.posti}` : '')); return q ? `<button type="button" class="dt-vp" data-o="${o.index}" aria-pressed="${o.selected}" ${o.disabled ? 'disabled' : ''}><span>${h(q.nome)}${q.nota ? ` <em>${h(q.nota)}</em>` : ''}</span>${V}${q.box}</button>` : semplice(o); };
      const semplice = (o) => `<button type="button" data-o="${o.index}" aria-pressed="${o.selected}" ${o.disabled ? 'disabled' : ''}><span>${h(o.textContent.trim())}</span>${V}</button>`;
      [...el.children].forEach((c) => { if (c.tagName === 'OPTGROUP') { r += `<p class="dt-gp">${h(c.label)}</p>`; [...c.children].forEach((o) => { r += voce(o); }); } else r += voce(c); });
      const n = el.options.length, lungo = [...el.options].some((o) => o.textContent.trim().length > 22);
      return `${n > 14 ? '<input class="dt-cerca" type="search" placeholder="Cerca" aria-label="Cerca nell’elenco" autocomplete="off">' : ''}<div class="dt-op${n > 7 || lungo ? ' dt-fitto' : ''}">${r}</div>`;
    },
    testo() { const el = b.c.els[0]; return `<textarea class="dt-in-t" rows="1" aria-label="${h(b.c.n)}" placeholder="${h(el.placeholder || 'Scrivi qui')}" enterkeyhint="${prossimo(b.c) && b.giro ? 'next' : 'done'}" inputmode="${el.type === 'tel' ? 'tel' : el.type === 'email' ? 'email' : el.type === 'url' || el.inputMode === 'url' ? 'url' : 'text'}" autocapitalize="${el.getAttribute('autocapitalize') || (['email', 'url'].includes(el.type) ? 'off' : 'sentences')}" ${el.maxLength > 0 ? `maxlength="${el.maxLength}"` : ''}>${h(b.v)}</textarea><div class="dt-sg"></div>`; },
    soldi() { return calc(['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', ',', '0', 'c', '=']); },
    conto() { return calc(['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', ',', '0', 'c', '=']); },
    numero() { return calc(['7', '8', '9', '4', '5', '6', '1', '2', '3', 'C', '0', 'c'], 'dt-tre'); },
  };
  const NOMI = { C: 'Azzera', '÷': 'diviso', '×': 'per', '−': 'meno', '+': 'più', '(': 'apri parentesi', ')': 'chiudi parentesi', c: 'Cancella ultima cifra', '=': 'uguale' };
  const calc = (k, cl) => `<p class="dt-cl" aria-label="Calcolo"></p><div class="dt-gr" aria-live="polite"></div><div class="dt-ta ${cl || ''}">${k.map((x) => `<button type="button" data-n="${x}"${NOMI[x] ? ` aria-label="${NOMI[x]}"` : ''} class="${/[C÷×−+()]/.test(x) ? 'dt-p' : x === '=' ? 'dt-q' : ''}">${x === 'c' ? C : x}</button>`).join('')}</div><p class="dt-er" role="alert"></p>`;
  const minuti = () => { const s = new Set(Array.from({ length: 12 }, (_, i) => i * 5)); b.v.forEach((v) => { if (v) s.add(+v.slice(3, 5)); }); return [...s].sort((x, y) => x - y); };
  const rulli = () => { b.min = minuti(); return `<div class="dt-ru"><div data-u="0" aria-label="Ore">${Array.from({ length: 24 }, (_, i) => `<button type="button">${p2(i)}</button>`).join('')}</div><div data-u="1" aria-label="Minuti">${b.min.map((x) => `<button type="button">${p2(x)}</button>`).join('')}</div></div>`; };
  const inMin = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
  const daMin = (m) => `${p2(Math.floor(m / 60) % 24)}:${p2(m % 60)}`;
  function muovi() {
    const v = b.v[b.w] || (b.w && b.v[0] ? daMin(Math.min(1435, inMin(b.v[0]) + 60)) : '09:00');
    ed.querySelectorAll('[data-u]').forEach((u, j) => {
      u.scrollTop = 60 * (j ? Math.max(0, b.min.indexOf(+v.slice(3, 5))) : +v.slice(0, 2));
      let ini = u.scrollTop;
      u.onscroll = () => {
        if (!b || Math.abs(u.scrollTop - ini) < 2) return; ini = -99;
        const i = Math.max(0, Math.min(u.children.length - 1, Math.round(u.scrollTop / 60)));
        const z = (b.v[b.w] || v).split(':'); z[j] = p2(j ? b.min[i] : i); nuovaOra(z.slice(0, 2).join(':'));
      };
    });
  }
  function nuovaOra(t) {
    if (t === b.v[b.w]) return;
    if (b.c.t === 'coppia' && b.w === 0 && b.v[0] && b.v[1] && inMin(b.v[1]) > inMin(b.v[0])) b.v[1] = daMin(Math.min(1435, inMin(t) + inMin(b.v[1]) - inMin(b.v[0])));
    b.v[b.w] = t;
    if (b.c.t === 'ora') ed.querySelector('.dt-gr').textContent = t;
    else ed.querySelectorAll('.dt-oh b').forEach((e, i) => { e.textContent = b.v[i] || '–'; });
    controlla();
  }
  function controlla() {
    const e = ed.querySelector('.dt-er'); if (!e || b.c.t !== 'coppia') return;
    e.textContent = b.v[0] && b.v[1] && b.v[1] <= b.v[0] ? 'La fine viene prima dell’inizio' : '';
  }
  const cent = () => calcola(chiudiP(b.v) || '0');
  function importo() {
    const c = cent(), k = èConto(b.v), u = b.c.t === 'soldi' ? ' €' : '';
    ed.querySelector('.dt-cl').textContent = k ? b.v : '';
    ed.querySelector('.dt-gr').textContent = (k ? (c === null ? '–' : corto(num(c))) : b.v || '0') + u;
    ed.querySelectorAll('.dt-ok,.dt-av').forEach((x) => { x.disabled = c === null; });
    ed.querySelector('.dt-er').textContent = c === null ? 'Il calcolo non torna' : '';
  }
  function tasto(n) {
    let v = b.v; const u = v.slice(-1), cifre = v.match(/[\d,]*$/)[0];
    if (b.c.t === 'numero' && !/^[\dCc]$/.test(n)) return;
    if (n === 'C') v = '';
    else if (n === 'c') v = v.slice(0, -1);
    else if (n === '=') { if (cent() === null) return; v = corto(num(cent())); }
    else if (/[+−×÷]/.test(n)) { if (!v || u === '(') { if (n !== '−') return; v += n; } else v = /[+−×÷]/.test(u) ? (v.length === 1 ? v : v.slice(0, -1) + n) : v + n; }
    else if (n === '(') { if (b.nuovo) v = ''; if (/[\d,)]/.test(v.slice(-1))) v += '×'; v += '('; }
    else if (n === ')') { if (v.split('(').length <= v.split(')').length || !/[\d)]/.test(u)) return; v += ')'; }
    else {
      let q = cifre; if (b.nuovo) { v = ''; q = ''; }
      if (v.slice(-1) === ')') v += '×';
      if (n === ',') { if (q.includes(',')) return; v += q ? ',' : '0,'; }
      else { if ((q.split(',')[1] || '').length > 1 || (!q.includes(',') && q.length > 6)) return; v = (q === '0' ? v.slice(0, -1) : v) + n; }
    }
    if (v.length > 60) return;
    b.v = v; b.nuovo = n === '='; importo();
  }
  function suggerisci() {
    const el = b.c.els[0], box = ed.querySelector('.dt-sg'); if (!box || !el.list) return;
    const q = b.v.trim().toLowerCase();
    box.innerHTML = [...el.list.options].map((o) => o.value).filter((x) => x && x.toLowerCase() !== q && x.toLowerCase().includes(q)).slice(0, 8).map((x) => `<button type="button" data-s="${h(x)}">${h(x)}</button>`).join('');
  }
  function filtra(q) { const t = q.trim().toLowerCase(); ed.querySelectorAll('.dt-op button').forEach((x) => { x.hidden = !!t && !x.textContent.toLowerCase().includes(t); }); ed.querySelectorAll('.dt-gp').forEach((x) => { x.hidden = !!t; }); }
  function corpo() {
    ed.querySelector('.dt-co').innerHTML = P[b.c.t]();
    if (b.c.t === 'coppia' || b.c.t === 'ora') { muovi(); controlla(); }
    if (['soldi', 'conto', 'numero'].includes(b.c.t)) importo();
    if (b.c.t === 'testo') suggerisci();
    const s = ed.querySelector('.dt-an [aria-pressed=true],.dt-op [aria-pressed=true]');
    if (s) { const q = s.parentNode; q.scrollTop = s.offsetTop - q.offsetTop - q.clientHeight / 2 + 30; }
  }
  function apriPannello(c, da, giro) {
    const d = pannello(), el = c.els[0];
    let v = el.value;
    if (c.t === 'coppia' || c.t === 'ora') v = c.els.map((e) => e.value.slice(0, 5));
    if (['soldi', 'conto', 'numero'].includes(c.t)) v = String(v).replace(/[€\s]/g, '').replace(/^-/, '−');
    if (c.t === 'soldi' && v.includes(',')) v = v.replace(/\./g, ''); else if (c.t !== 'numero' && c.t !== 'data' && c.t !== 'testo' && typeof v === 'string') v = v.replace('.', ',');
    b = { c, v, w: 0, nuovo: true, giro, da };
    if (c.t === 'data') { const q = v ? dt(v) : new Date(); b.y = q.getFullYear(); b.m = q.getMonth(); }
    const n = prossimo(c);
    d.setAttribute('aria-label', c.n);
    d.innerHTML = `<div class="dt-to"><span>${h(c.n)}</span><button type="button" class="dt-x" data-x aria-label="Annulla la modifica">${X}</button></div><div class="dt-co"></div><div class="dt-pd">${n ? `<button type="button" class="dt-av" data-av><span><small>Avanti</small>${h(n.n)}</span>${F}</button>` : ''}${c.t === 'lista' && !giro ? '' : `<button type="button" class="dt-ok" data-ok aria-label="Conferma">${V}</button>`}</div>`;
    d.classList.remove('dt-sw');
    if (window.KIT) KIT.closePad();
    if (!d.open) { d.showModal(); entra(d, da && da.querySelector('b') ? da.querySelector('b') : da); } else { void d.offsetWidth; d.classList.add('dt-sw'); if (da) punto(d, da.querySelector('b') || da); }
    corpo();
    const t = d.querySelector('.dt-in-t');
    if (t) { t.focus({ preventScroll: true }); t.setSelectionRange(t.value.length, t.value.length); } else d.querySelector('.dt-x').focus({ preventScroll: true });
  }
  function salva() {
    const { c } = b; let v = b.v;
    if (c.t === 'coppia' || c.t === 'ora') { c.els.forEach((e, i) => { if (e.value !== v[i]) { e.value = v[i]; fire(e); } }); }
    else {
      const el = c.els[0];
      if (c.t === 'lista') { if (b.i != null && el.selectedIndex !== b.i) { el.selectedIndex = b.i; fire(el); } }
      else {
        if (c.t === 'soldi' || c.t === 'conto') v = v === '' ? '' : corto(num(cent())).replace('−', '-');
        if (el.type === 'number') v = v.replace(',', '.');
        if (c.t === 'testo') v = v.replace(/\s*\n\s*/g, ' ');
        if (el.value !== v) { el.value = v; fire(el); }
      }
    }
    const s = b.c.riga ? b.c.riga.closest('#dlg,#stz-mbox') : document.getElementById('dlg'); if (s) sincro(s);
    if (window.KIT) KIT.syncAll();
  }
  function avanti() {
    salva();
    const n = prossimo(b.c);
    if (!n) { chiudi(false); return; }
    n.riga.scrollIntoView({ block: 'center' });
    apriPannello(n, n.eroe || n.riga, true);
  }
  function chiudi(si) {
    if (!b) return;
    if (si) salva();
    const da = b.c.eroe || b.c.riga || b.da; b = null;
    esce(ed); ed.close();
    if (da && da.isConnected) { da.focus({ preventScroll: true }); if (si) { da.classList.remove('dt-nu'); void da.offsetWidth; da.classList.add('dt-nu'); setTimeout(() => da.classList.remove('dt-nu'), 700); } }
  }
  function clic(ev) {
    if (!b) return;
    const q = (s) => { const e = ev.target.closest(s); return e && ed.contains(e) ? e : null; }; let t; /* solo dentro il pannello: body ha già data-g */
    if (ev.target === ed && innerWidth >= 700) { const r = ed.getBoundingClientRect(); if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) { chiudi(false); return; } }
    if (q('[data-x]')) { chiudi(false); return; }
    if (q('[data-ok]')) { chiudi(true); return; }
    if (q('[data-av]')) { avanti(); return; }
    if ((t = q('[data-o]'))) { const mio = b; b.i = +t.dataset.o; ed.querySelectorAll('[data-o]').forEach((x) => x.setAttribute('aria-pressed', x === t)); if (b.giro) { avanti(); return; } setTimeout(() => { if (b === mio) chiudi(true); }, 170); return; }
    if ((t = q('[data-g]'))) { b.v = t.dataset.g; const d = dt(b.v); b.y = d.getFullYear(); b.m = d.getMonth(); b.anni = false; corpo(); return; }
    if ((t = q('[data-y]'))) { b.y = +t.dataset.y; b.anni = false; corpo(); return; }
    if ((t = q('[data-w]'))) { b.w = +t.dataset.w; if (!b.v[b.w]) b.v[b.w] = b.w && b.v[0] ? daMin(Math.min(1435, inMin(b.v[0]) + 60)) : '09:00'; corpo(); return; }
    if ((t = q('.dt-ru button'))) { const u = t.parentNode, i = [...u.children].indexOf(t); if (!b.v[b.w]) nuovaOra('09:00'); u.scrollTo({ top: 60 * i, behavior: RM() ? 'auto' : 'smooth' }); return; }
    if ((t = q('[data-n]'))) { tasto(t.dataset.n); return; }
    if ((t = q('[data-s]'))) { b.v = t.dataset.s; if (b.giro) avanti(); else chiudi(true); return; }
    if ((t = q('[data-e]'))) {
      const a = t.dataset.e;
      if (a === 'anni') b.anni = !b.anni;
      else if (a === 'vuoto') b.v = '';
      else if (a === 'senzafine') { b.v[1] = ''; b.w = 0; }
      else if (a === 'senzaora') { b.v = b.v.map(() => ''); b.w = 0; }
      else { const d = new Date(b.y, b.m + +a.slice(1), 1); b.y = d.getFullYear(); b.m = d.getMonth(); b.anni = false; }
      corpo();
    }
  }
  /* Tendine, date e orari fuori dalle schede: stesso pannello nero */
  function modifica(el, n, da) { const t = tipo(el); if (!t) return false; apriPannello({ t, n: n || 'Scegli', els: [el] }, da || (el.nextElementSibling && el.nextElementSibling.classList.contains('kit-field') ? el.nextElementSibling : null), false); return true; }
  /* Con la tastiera aperta la scheda si accorcia: «Avanti», la spunta e «Salva» restano visibili */
  const vv = window.visualViewport;
  function misura() {
    const tasti = vv && innerWidth < 700 && innerHeight - vv.height > 120 && vv.scale < 1.05;
    [ed, document.getElementById('dlg')].forEach((d) => { if (!d) return; d.style.height = tasti ? `${Math.round(vv.height) - 10}px` : ''; d.style.top = tasti ? `${Math.round(vv.offsetTop) + 10}px` : ''; d.style.bottom = tasti ? 'auto' : ''; d.classList.toggle('dt-tasti', !!tasti); });
  }
  if (vv) { vv.addEventListener('resize', misura); vv.addEventListener('scroll', misura); }
  /* ---------- Finestre dello strumento Stanze (stanze.js le disegna in #stz-mbox) ---------- */
  function vesti(m) {
    m.querySelectorAll('.fld').forEach((f) => {
      if (f.dataset.dt) return; f.dataset.dt = '1';
      const els = [...f.querySelectorAll('input,select')], l = f.querySelector('label'); if (els.length !== 1 || !l) return;
      const t = tipo(els[0]); if (!t) return;
      const c = { t, n: l.textContent.trim(), els };
      nascondi(els[0]); f.classList.add('dt-campo'); f.appendChild(riga(c));
      const w = f.closest('.two'); if (w) w.classList.add('dt-largo');
    });
    const t = m.querySelector('h2'); if (t && !t.dataset.l) { const n = (t.firstChild && t.firstChild.textContent || '').length; t.dataset.l = n > 34 ? 2 : n > 18 ? 1 : 0; }
    if (!m.querySelector('[data-mclose].sx-ib,.dt-xz')) m.insertAdjacentHTML('afterbegin', `<button type="button" class="dt-xz" data-mclose aria-label="Chiudi">${X}</button>`);
    sincro(m);
  }
  function seguiStanze(m) {
    const w = m.parentNode; let su = false;
    const vedi = () => {
      const ora = w.classList.contains('show') && m.childNodes.length > 0;
      if (ora) vesti(m);
      if (ora && !su) { su = true; entra(m); } else if (!ora && su) { su = false; esce(m); }
    };
    m.addEventListener('click', (ev) => {
      const b = ev.target.closest('.dt-ro'); if (b && b._dt) { ev.preventDefault(); apriPannello(b._dt, b, false); return; }
      const s = ev.target.closest('.sx-rs'), sel = s && s.querySelector('select'); if (sel && !sel.disabled) { ev.preventDefault(); apriPannello({ t: 'lista', n: 'Stanza', els: [sel] }, s, false); }
    });
    ['input', 'change'].forEach((t) => m.addEventListener(t, () => setTimeout(() => sincro(m), 0)));
    new MutationObserver(vedi).observe(w, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver((l) => { if (l.some((x) => [...x.addedNodes, ...x.removedNodes].some((n) => !(n.nodeType === 1 && /dt-(cerchio|fascia|xz)/.test(n.className || ''))))) vedi(); }).observe(m, { childList: true });
    vedi();
  }
  new MutationObserver((l) => l.forEach((x) => x.addedNodes.forEach((n) => { if (n.id === 'stz-modal') seguiStanze(n.querySelector('#stz-mbox')); }))).observe(document.body || document.documentElement, { childList: true });
  /* Il tasto indietro/Esc: prima il pannello, poi la finestra */
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && b) { ev.stopImmediatePropagation(); ev.preventDefault(); chiudi(false); } }, true);

  window.SCHEDE = { pronta, esce, entra, modifica };
})();
