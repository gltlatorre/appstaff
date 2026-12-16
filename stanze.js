/* Gestione stanze Winter Camp dentro Staff PDG Young. FILE GENERATO da tools/build_stanze.py
   a partire da Stanze-Camp/pagine/gestione/index.html: non modificarlo a mano. */
(function(){
const st=document.createElement('style');st.textContent="#stz-wrap,#stz-modal{--z-ink:#16181D;--z-muted:#8A8F98;--z-faint:#C4C8CE;--z-line:#EEEFF1;--z-soft:#F6F7F8;--z-red:#E5484D;--z-redsoft:#FFF0F0;--z-green:#30A46C;--z-amber:#E39B0B;--z-m:#3B82F6;--z-f:#EC4899;--z-fam:#8B5CF6;color:var(--z-ink);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}\n#stz-wrap{background:#fff;border-radius:22px;padding:18px 18px 22px;display:flex;flex-direction:column;gap:20px;min-width:0}\n:is(#stz-wrap,#stz-modal) :is(button,input,select){font:inherit;color:inherit}\n:is(#stz-wrap,#stz-modal) *{box-sizing:border-box}\n#stz-main{display:flex;flex-direction:column;gap:22px;min-width:0}\n#stz-main .stz-v{display:flex;flex-direction:column;gap:22px;min-width:0}\n#stz-wrap .zhead h1{display:none}\n#stz-wrap .zhead .stats{margin-top:0}\n#stz-wrap .pavh h2{text-transform:none;color:var(--z-ink);letter-spacing:-.01em;font-size:19px;font-weight:800;margin:0}\n#stz-wrap .pavh h2::after,#stz-wrap .zhead h1::after{display:none}\n#stz-wrap .stz-tabs{display:flex;gap:6px;align-items:center;flex-wrap:wrap}\n#stz-wrap .stz-tabs button{border:0;border-radius:999px;padding:8px 14px;background:var(--z-soft);font-weight:600;cursor:pointer}\n#stz-wrap .stz-tabs button.on{background:var(--z-ink);color:#fff}\n#stz-wrap .stz-tabs button span{opacity:.6;font-weight:500;margin-left:2px}\n#stz-wrap .stz-sync{margin-left:auto;font-size:12px;color:var(--z-muted);display:inline-flex;align-items:center;gap:6px}\n#stz-wrap .m-only{display:none}\n@media (max-width:760px){#stz-wrap{padding:14px 14px 18px;border-radius:20px}#stz-wrap .m-only{display:inline}#stz-wrap .stz-sync{flex-basis:100%;margin-left:2px}}\n#stz-wrap.ro .w-only{display:none!important}\n#stz-modal{z-index:3000!important}\n#stz-modal h2{text-transform:none;color:var(--z-ink);letter-spacing:-.01em;font-size:20px;font-weight:800}\n#stz-modal h2::after{display:none}\n:is(#stz-wrap,#stz-modal) button,:is(#stz-wrap,#stz-modal) input,:is(#stz-wrap,#stz-modal) select{font:inherit;color:inherit}\n:is(#stz-wrap,#stz-modal) .d-{background:var(--z-faint)}\n:is(#stz-wrap,#stz-modal) .zhead{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .stats{display:flex;gap:22px;margin-top:6px;color:var(--z-muted);font-size:13px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .stats b{color:var(--z-ink);font-weight:600;font-variant-numeric:tabular-nums;margin-right:3px}\n:is(#stz-wrap,#stz-modal) .stats b.r{color:var(--z-red)}\n:is(#stz-wrap,#stz-modal) .stats b.a{color:var(--z-amber)}\n:is(#stz-wrap,#stz-modal) svg.i{width:16px;height:16px;flex:none;vertical-align:-3px}\n:is(#stz-wrap,#stz-modal) svg.s{width:14px;height:14px;vertical-align:-2px}\n:is(#stz-wrap,#stz-modal) .muted{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .small{font-size:12px}\n:is(#stz-wrap,#stz-modal) .ztab{font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none}\n:is(#stz-wrap,#stz-modal) .d-M{background:var(--z-m)}\n:is(#stz-wrap,#stz-modal) .d-F{background:var(--z-f)}\n:is(#stz-wrap,#stz-modal) .d-Famiglia{background:var(--z-fam)}\n:is(#stz-wrap,#stz-modal) .cat{display:inline-flex;align-items:center;gap:6px;color:var(--z-muted);font-size:13px}\n:is(#stz-wrap,#stz-modal) .fld{display:flex;flex-direction:column;gap:4px}\n:is(#stz-wrap,#stz-modal) .fld label{font-size:11px;font-weight:500;color:var(--z-muted);text-transform:uppercase;letter-spacing:.05em}\n:is(#stz-wrap,#stz-modal) .in,:is(#stz-wrap,#stz-modal) .sel{height:34px;border:none;background:var(--z-soft);border-radius:8px;padding:0 10px;outline:none}\n:is(#stz-wrap,#stz-modal) .in:focus,:is(#stz-wrap,#stz-modal) .sel:focus{box-shadow:0 0 0 1.5px var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .sel{padding-right:6px;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .row{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .btn{height:34px;border:none;border-radius:8px;background:var(--z-ink);color:#fff;padding:0 14px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:6px}\n:is(#stz-wrap,#stz-modal) .btn.zghost{background:var(--z-soft);color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .lnk{border:none;background:none;padding:0;cursor:pointer;color:var(--z-muted);display:inline-flex;align-items:center;gap:5px;font-size:13px}\n:is(#stz-wrap,#stz-modal) .lnk:hover{color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .lnk.red:hover{color:var(--z-red)}\n:is(#stz-wrap,#stz-modal) .tabs{display:flex;gap:18px;border-bottom:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) .tabs button{border:none;background:none;padding:0 0 10px;cursor:pointer;color:var(--z-muted);border-bottom:1.5px solid transparent;margin-bottom:-1px}\n:is(#stz-wrap,#stz-modal) .tabs button.on{color:var(--z-ink);border-bottom-color:var(--z-ink);font-weight:500}\n:is(#stz-wrap,#stz-modal) .chips{display:flex;gap:4px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .zchip{border:none;background:none;height:28px;padding:0 10px;border-radius:999px;cursor:pointer;color:var(--z-faint);display:inline-flex;align-items:center;gap:6px;font-size:13px}\n:is(#stz-wrap,#stz-modal) .zchip.on{background:var(--z-soft);color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .zchip .dot{opacity:.35}\n:is(#stz-wrap,#stz-modal) .zchip.on .dot{opacity:1}\n:is(#stz-wrap,#stz-modal) table{width:100%;border-collapse:collapse}\n:is(#stz-wrap,#stz-modal) th{text-align:left;font-size:11px;font-weight:500;color:var(--z-muted);text-transform:uppercase;letter-spacing:.05em;padding:0 12px 10px 0;border-bottom:1px solid var(--z-line);white-space:nowrap}\n:is(#stz-wrap,#stz-modal) td{padding:11px 12px 11px 0;border-bottom:1px solid var(--z-line);vertical-align:middle}\n:is(#stz-wrap,#stz-modal) tbody tr:hover td{background:#FBFBFC}\n:is(#stz-wrap,#stz-modal) .sortb{border:none;background:none;padding:0;cursor:pointer;color:inherit;text-transform:inherit;letter-spacing:inherit;font-weight:inherit;display:inline-flex;align-items:center;gap:3px}\n:is(#stz-wrap,#stz-modal) .sortb:hover,:is(#stz-wrap,#stz-modal) .sortb.on{color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .rsel{border:none;background:transparent;cursor:pointer;padding:4px 6px;margin-left:-6px;border-radius:6px;font-variant-numeric:tabular-nums;width:104px}\n:is(#stz-wrap,#stz-modal) .rsel:hover{background:var(--z-soft)}\n:is(#stz-wrap,#stz-modal) .rsel.empty{color:var(--z-faint)}\n:is(#stz-wrap,#stz-modal) .colhide{display:none}\n:is(#stz-wrap,#stz-modal) .zpr{border-bottom:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) .phead{display:grid;grid-template-columns:minmax(170px,1fr) minmax(0,2.2fr) 24px 18px;gap:16px;align-items:center;padding:14px 0;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .pname{font-weight:500;display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .pmates{display:flex;flex-wrap:wrap;gap:4px 16px;color:#3A3F47}\n:is(#stz-wrap,#stz-modal) .pmates span{display:inline-flex;align-items:center;gap:4px}\n:is(#stz-wrap,#stz-modal) .badge{font-size:11px;font-weight:500;color:var(--z-amber);background:#FFF6E5;border-radius:999px;padding:1px 7px}\n:is(#stz-wrap,#stz-modal) .pbody{background:var(--z-soft);border-radius:12px;padding:16px 18px;margin:0 0 16px}\n:is(#stz-wrap,#stz-modal) .pbody td{border-bottom-color:#E8E9EC}\n:is(#stz-wrap,#stz-modal) .pbody tbody tr:hover td{background:none}\n:is(#stz-wrap,#stz-modal) .pbody th{border-bottom-color:#E8E9EC}\n:is(#stz-wrap,#stz-modal) input[type=checkbox]{width:16px;height:16px;accent-color:var(--z-ink);margin:0;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .legend span{display:inline-flex;align-items:center;gap:5px}\n:is(#stz-wrap,#stz-modal) .pav{display:flex;flex-direction:column;gap:14px;padding-bottom:28px;border-bottom:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) .pavh{display:flex;align-items:center;gap:14px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .pavh h2{margin:0;font-size:20px;font-weight:700;letter-spacing:-.01em}\n:is(#stz-wrap,#stz-modal) .eposti{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:6px;margin-top:14px}\n:is(#stz-wrap,#stz-modal) .eposti label{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#fff;border-radius:8px;padding:4px 4px 4px 10px;font-weight:600;font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .eposti input{width:44px;height:28px;border:none;background:var(--z-soft);border-radius:6px;text-align:center;outline:none}\n:is(#stz-wrap,#stz-modal) .eposti input:focus{box-shadow:0 0 0 1.5px var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .zedit .zsub{font-size:11px;font-weight:500;color:var(--z-muted);text-transform:uppercase;letter-spacing:.05em;margin-top:16px}\n:is(#stz-wrap,#stz-modal) .pavh .sum{margin-left:auto;font-size:13px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .rooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;align-items:start}\n:is(#stz-wrap,#stz-modal) .room{background:var(--z-soft);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}\n:is(#stz-wrap,#stz-modal) .room.over{background:var(--z-redsoft)}\n:is(#stz-wrap,#stz-modal) .room .rt{display:flex;justify-content:space-between;align-items:center}\n:is(#stz-wrap,#stz-modal) .room .rn{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .room .rc{font-size:12px;color:var(--z-muted);font-variant-numeric:tabular-nums;display:inline-flex;align-items:center;gap:4px}\n:is(#stz-wrap,#stz-modal) .room.over .rc{color:var(--z-red);font-weight:600}\n:is(#stz-wrap,#stz-modal) .beds{display:flex;gap:4px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .bed{width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--z-faint)}\n:is(#stz-wrap,#stz-modal) .bed.zx{background:var(--z-red);box-shadow:none}\n:is(#stz-wrap,#stz-modal) .bed.d-M,:is(#stz-wrap,#stz-modal) .bed.d-F,:is(#stz-wrap,#stz-modal) .bed.d-Famiglia{box-shadow:none}\n:is(#stz-wrap,#stz-modal) .room ul{list-style:none;margin:0;padding:0;font-size:12px;color:#3A3F47;line-height:1.6}\n:is(#stz-wrap,#stz-modal) .room .posti{margin-top:auto;display:flex;align-items:center;gap:4px;font-size:12px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .room .posti input{width:16px;border:none;background:transparent;padding:0;font-size:12px;color:var(--z-ink);text-align:left;border-radius:4px;-moz-appearance:textfield}\n:is(#stz-wrap,#stz-modal) .room .posti input::-webkit-inner-spin-button{display:none}\n:is(#stz-wrap,#stz-modal) .room .posti input:focus{outline:1.5px solid var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .zedit{background:var(--z-soft);border-radius:12px;padding:16px}\n:is(#stz-wrap,#stz-modal) .room.shut{background:#fff;box-shadow:inset 0 0 0 1px var(--z-line)}\n:is(#stz-wrap,#stz-modal) .room.shut .rn{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .closed{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:500;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .bed.off{box-shadow:none;background:var(--z-line)}\n:is(#stz-wrap,#stz-modal) .room .posti{justify-content:space-between}\n:is(#stz-wrap,#stz-modal) .lockb{border:none;background:none;padding:0;cursor:pointer;color:var(--z-faint);display:inline-flex;align-items:center;gap:3px;font-size:12px}\n:is(#stz-wrap,#stz-modal) .room:hover .lockb{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .lockb:hover{color:var(--z-ink)!important}\n:is(#stz-wrap,#stz-modal) .eposti select{border:none;background:var(--z-soft);border-radius:6px;height:28px;font-size:12px;padding:0 4px;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .zedit .in{background:#fff}\n#stz-modal{position:fixed;inset:0;z-index:60;background:rgba(22,24,29,.35);display:none;align-items:flex-start;justify-content:center;padding:8vh 16px 16px;overflow:auto}\n#stz-modal.show{display:flex}\n#stz-modal .mbox{background:#fff;border-radius:14px;width:100%;max-width:480px;padding:22px;display:flex;flex-direction:column;gap:14px;box-shadow:0 20px 50px rgba(0,0,0,.18)}\n#stz-modal .mbox h2{margin:0;font-size:19px}\n#stz-modal .mbox .in,#stz-modal .mbox .sel{width:100%;box-sizing:border-box}\n#stz-modal .mbox .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n#stz-modal .mbox .acts{display:flex;gap:10px;align-items:center;justify-content:flex-end;flex-wrap:wrap}\n#stz-modal .mbox .zerr{color:var(--z-red);font-size:13px;margin:0}\n#stz-modal .plist{display:flex;flex-direction:column;max-height:46vh;overflow:auto;border:1px solid var(--z-line);border-radius:10px}\n#stz-modal .plist button{display:flex;align-items:center;gap:8px;border:none;border-top:1px solid var(--z-line);background:#fff;padding:10px 12px;text-align:left;cursor:pointer;font:inherit}\n#stz-modal .plist button:first-child{border-top:none}\n#stz-modal .plist button:hover{background:var(--z-soft)}\n#stz-modal .plist small{margin-left:auto;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .abb-b{font-size:12px;text-decoration:underline;margin-left:4px}\n:is(#stz-wrap,#stz-modal) .c-ed{width:30px;text-align:right}\n@media (max-width:760px){:is(#stz-wrap,#stz-modal) .stats{gap:6px 14px;font-size:12px}\n:is(#stz-wrap,#stz-modal) .zhead .btn{height:32px}\n:is(#stz-wrap,#stz-modal) .in,:is(#stz-wrap,#stz-modal) .sel,:is(#stz-wrap,#stz-modal) select,:is(#stz-wrap,#stz-modal) input{font-size:16px}\n:is(#stz-wrap,#stz-modal) .row{gap:10px}\n:is(#stz-wrap,#stz-modal) .row .fld{flex:1 1 calc(50% - 10px);min-width:0}\n:is(#stz-wrap,#stz-modal) .row .fld .in,:is(#stz-wrap,#stz-modal) .row .fld .sel,:is(#stz-wrap,#stz-modal) .fld input,:is(#stz-wrap,#stz-modal) .fld select{width:100%!important}\n:is(#stz-wrap,#stz-modal) .row .fld[style*=\"margin-left:auto\"]{margin-left:0!important;flex-basis:100%}\n:is(#stz-wrap,#stz-modal) .chips{overflow-x:auto;flex-wrap:nowrap;-webkit-overflow-scrolling:touch}\n:is(#stz-wrap,#stz-modal) .zchip{flex:none}\n:is(#stz-wrap,#stz-modal) table.isc thead{display:block;margin-bottom:2px}\n:is(#stz-wrap,#stz-modal) table.isc thead tr{display:flex;gap:16px}\n:is(#stz-wrap,#stz-modal) table.isc thead th{border:none;padding:0 0 8px}\n:is(#stz-wrap,#stz-modal) table.isc thead th:not(.sth){display:none}\n:is(#stz-wrap,#stz-modal) table.isc thead th.colhide{display:none}\n:is(#stz-wrap,#stz-modal) table.isc tbody{display:block}\n:is(#stz-wrap,#stz-modal) table.isc tbody tr{display:flex;flex-wrap:wrap;align-items:center;column-gap:6px;row-gap:2px;padding:12px 0;border-bottom:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) table.isc tbody tr::after{content:\"\";flex-basis:100%;order:5}\n:is(#stz-wrap,#stz-modal) table.isc td{display:block;padding:0;border:none;background:none!important}\n:is(#stz-wrap,#stz-modal) table.isc td.colhide{display:none}\n:is(#stz-wrap,#stz-modal) table.isc .c-dot{order:1;width:14px}\n:is(#stz-wrap,#stz-modal) table.isc .c-nome{order:2;font-size:15px}\n:is(#stz-wrap,#stz-modal) table.isc .c-stanza{order:4;margin-left:auto}\n:is(#stz-wrap,#stz-modal) table.isc tbody tr::before{content:\"\";order:6;width:14px}\n:is(#stz-wrap,#stz-modal) table.isc .c-info{order:7;font-size:12px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) table.isc .c-info+.c-info::before{content:\"· \"}\n:is(#stz-wrap,#stz-modal) table.isc .c-empty{display:none}\n:is(#stz-wrap,#stz-modal) .rsel{width:auto;max-width:150px;text-align:right}\n:is(#stz-wrap,#stz-modal) .tabs{overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch}\n:is(#stz-wrap,#stz-modal) .tabs button{flex:none}\n:is(#stz-wrap,#stz-modal) .phead{grid-template-columns:1fr auto auto;gap:6px 10px;padding:12px 0}\n:is(#stz-wrap,#stz-modal) .phead .pmates{grid-column:1/-1;order:5;font-size:13px;gap:2px 12px}\n:is(#stz-wrap,#stz-modal) .pbody{padding:12px;margin:0 -4px 14px}\n:is(#stz-wrap,#stz-modal) .pbody thead{display:none}\n:is(#stz-wrap,#stz-modal) .pbody table,:is(#stz-wrap,#stz-modal) .pbody tbody{display:block}\n:is(#stz-wrap,#stz-modal) .pbody tbody tr{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:10px 0;border-bottom:1px solid #E8E9EC}\n:is(#stz-wrap,#stz-modal) .pbody td{display:block;padding:0;border:none}\n:is(#stz-wrap,#stz-modal) .pbody td:nth-child(2){flex:1 1 auto}\n:is(#stz-wrap,#stz-modal) .pbody td:nth-child(3),:is(#stz-wrap,#stz-modal) .pbody td:nth-child(4){flex-basis:100%;padding-left:26px;font-size:12px}\n:is(#stz-wrap,#stz-modal) .pbody td:nth-child(5){margin-left:auto}\n:is(#stz-wrap,#stz-modal) .pbody .row .sel,:is(#stz-wrap,#stz-modal) .pbody .row .btn{flex:1 1 100%}\n:is(#stz-wrap,#stz-modal) .pbody .row > span[style*=\"flex:1\"]{display:none}\n:is(#stz-wrap,#stz-modal) .legend{gap:6px 12px}\n:is(#stz-wrap,#stz-modal) .pbody td.m-hide{display:none}\n:is(#stz-wrap,#stz-modal) .pavh{gap:8px 10px}\n:is(#stz-wrap,#stz-modal) .pavh h2{flex-basis:100%;font-size:19px}\n:is(#stz-wrap,#stz-modal) .pavh .sum{margin-left:0}\n:is(#stz-wrap,#stz-modal) .rooms{grid-template-columns:repeat(2,minmax(0,1fr))}\n:is(#stz-wrap,#stz-modal) .zedit .row .fld{flex-basis:100%}\n:is(#stz-wrap,#stz-modal) .zedit .row .btn{flex:1}\n:is(#stz-wrap,#stz-modal) .eposti{grid-template-columns:1fr}}";document.head.appendChild(st);

/* ---------- icone ---------- */
const SVG={
  ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  no:'<path d="M7 7l10 10M17 7L7 17"/>',
  wait:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',
  warn:'<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2v.1"/>',
  fix:'<path d="M5 19h3.5L19 8.5 15.5 5 5 15.5z"/>',
  ask:'<circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .8-1 1.5v.4M12 16.6v.1"/>',
  chev:'<path d="M8 10l4 4 4-4"/>',
  trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
  bed:'<path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11" r="1.8"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/>',
  ban:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
  down:'<path d="M12 5v14M6 13l6 6 6-6"/>'
};
const COL={ok:'var(--z-green)',no:'var(--z-red)',wait:'var(--z-faint)',warn:'var(--z-red)',fix:'var(--z-muted)',ask:'var(--z-amber)'};
const ic=(k,title,cls='s')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="${COL[k]||'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${title?` aria-label="${esc(title)}"`:' aria-hidden="true"'}>${title?`<title>${esc(title)}</title>`:''}${SVG[k]}</svg>`;
const dot=(c,t)=>`<span class="dot d-${c}"${t?` title="${esc(t)}"`:''}></span>`;
/* ---------- dati: arrivano dal foglio Google tramite lo script ---------- */
const CAT={M:'Maschi',F:'Femmine',Famiglia:'Famiglie'};
let ABB=[],iscritti=[],prefs=[],padiglioni=[],stanze=[],padid=0,loaded=false,loadError='',pending=0,lastSync=null;
const ids={};let nextId=0;const idOf=k=>ids[k]||(ids[k]=++nextId); // id stabili tra un aggiornamento e l'altro
const roomById=id=>stanze.find(s=>s.id===String(id));
function applyData(d){
  iscritti=d.iscritti.map(p=>({...p,id:idOf('P:'+p.key)}));
  prefs=d.preferenze.map(p=>({...p,id:idOf('R:'+p.uid)}));
  ABB=d.abbinamenti||[];
  padiglioni=d.padiglioni.map((p,i)=>({id:i+1,nome:p.nome,tipi:p.tipi}));
  d.stanze.forEach(s=>{if(s.pad&&!padiglioni.some(p=>p.nome===s.pad))padiglioni.push({id:padiglioni.length+1,nome:s.pad,tipi:[]});});
  padid=padiglioni.length;
  stanze=d.stanze.filter(s=>s.pad).map(s=>({id:s.id,pad:padiglioni.find(p=>p.nome===s.pad).id,posti:s.posti,stato:s.stato||''}));
  loaded=true;loadError='';lastSync=new Date();
}
const struttura=()=>({padiglioni:padiglioni.map(p=>({nome:p.nome,tipi:p.tipi})),stanze:stanze.map(s=>({id:s.id,pad:padiglioni.find(p=>p.id===s.pad).nome,posti:s.posti,stato:s.stato||''}))});
/* Chiamata allo script: la modifica è già visibile, poi arrivano i dati aggiornati dal foglio. */
/* ---------- collegamento al servizio dati (Apps Script) ---------- */
const API_URL='https://script.google.com/macros/s/AKfycbx6vMSd84mS0E5ZxvEfgvJ1Uaxycf1swksgZEZqnHQ-ZFZXRgrVqujTwWf3OFY9a7rM/exec';
let KEY='',keyError='',RO=false;
function api(payload){
  const opt=payload?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),redirect:'follow'}:{redirect:'follow'};
  return fetch(payload?API_URL:API_URL+'?api=data&k='+encodeURIComponent(KEY),opt).then(r=>r.json()).then(j=>{if(!j.ok)throw new Error(j.error||'Errore');return j.data;});
}
function badKey(err){if(String((err&&err.message)||err).indexOf('CHIAVE_NON_VALIDA')<0)return false;
  loaded=false;loadError='La chiave del pannello non è più valida: chiedi a Gian di aggiornare lo strumento.';render();return true;}
const ACT={assign:a=>({list:a}),deletePref:a=>({uid:a}),saveStruttura:a=>({struttura:a})};
/* La modifica è già visibile; poi arrivano dal foglio i dati aggiornati. */
function server(fn,arg,okMsg){
  pending++;status();
  api({action:fn,k:KEY,...ACT[fn](arg)})
    .then(d=>{pending--;if(!pending){applyData(d);render();}status();if(okMsg)toast(okMsg);})
    .catch(err=>{pending--;if(badKey(err))return;toast('Non salvato: '+((err&&err.message)||err));refresh(true);});
}
function refresh(force){
  if(!KEY)return;
  if(!force&&(pending||editPad!==null||($('#stz-modal')&&$('#stz-modal').classList.contains('show'))||document.hidden||/INPUT|SELECT/.test((document.activeElement||{}).tagName||'')))return;
  api().then(d=>{if(pending&&!force)return;applyData(d);render();status();})
    .catch(err=>{if(badKey(err))return;loadError=(err&&err.message)||String(err);if(!loaded)render();status();});
}
function status(){
  const e=$('#stz-sync');if(!e)return;
  e.innerHTML=pending?'<span class="dot" style="background:var(--z-amber)"></span>Salvataggio…':loadError&&!loaded?'<span class="dot" style="background:var(--z-red)"></span>Foglio non raggiungibile':
    lastSync?`<span class="dot" style="background:var(--z-green)"></span>Aggiornato alle ${lastSync.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}`:'Carico i dati…';
}
/* ---------- controllo nomi ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length];}
const full=p=>p.nome+' '+p.cognome;
function match(raw){
  const q=norm(raw);
  const ab=ABB.find(a=>norm(a.scritto)===q),pa=ab&&iscritti.find(x=>x.key===ab.key);
  if(pa)return{st:'fix',p:pa,raw,man:true,nota:`Scritto “${raw}”, abbinato a mano`};
  const keys=iscritti.map(p=>({p,a:norm(p.nome+' '+p.cognome),b:norm(p.cognome+' '+p.nome)}));
  const ex=keys.filter(k=>k.a===q||k.b===q);
  if(ex.length===1){const p=ex[0].p;return raw.trim().toLowerCase()===full(p).toLowerCase()?{st:'ok',p,raw}:{st:'fix',p,raw,nota:`Scritto “${raw}”, corretto automaticamente`};}
  if(!q.includes(' ')){const c=iscritti.filter(p=>norm(p.nome)===q);
    if(c.length===1)return{st:'ask',p:c[0],raw,nota:`Scritto solo “${raw}”: probabilmente ${full(c[0])}`};
    if(c.length>1)return{st:'ask',p:null,raw,nota:`“${raw}” è ambiguo: ${c.map(full).join(' o ')}`};}
  const sc=keys.map(k=>({p:k.p,d:Math.min(lev(q,k.a),lev(q,k.b))})).sort((x,y)=>x.d-y.d);
  if(sc[0]&&sc[0].d<=2&&(!sc[1]||sc[1].d>sc[0].d)){
    if(sc[0].d===1)return{st:'fix',p:sc[0].p,raw,nota:`Scritto “${raw}”, corretto automaticamente`};
    return{st:'ask',p:sc[0].p,raw,nota:`Scritto “${raw}”: forse ${full(sc[0].p)}`};}
  return{st:'warn',raw,nota:`“${raw}” non risulta tra gli iscritti`};
}
const nameHtml=m=>`${esc(m.p?full(m.p):m.raw)}${m.st!=='ok'?' '+ic(m.st,m.nota):''}`;

/* ---------- logica ---------- */
const resolved=()=>prefs.map(pr=>({pr,s:match(pr.nome+' '+pr.cognome),mates:pr.compagni.map(match)}));
function reciproca(R,x,m){
  if(!m.p||!x.s.p)return 'na';
  const theirs=R.filter(y=>y.s.p&&y.s.p.id===m.p.id);
  if(!theirs.length)return 'wait';
  return theirs.some(y=>y.mates.some(z=>z.p&&z.p.id===x.s.p.id))?'ok':'no';
}
const occ=sid=>iscritti.filter(p=>p.stanza===sid);
const stato=s=>{const n=occ(s.id).length;if(s.posti&&n>s.posti)return 'over';if(s.stato)return 'chiusa';if(!s.posti)return n?'part':'free';return n===0?'free':n<s.posti?'part':n===s.posti?'full':'over';};
function ammesse(p){
  return stanze.filter(s=>(!s.stato||p.stanza===s.id)&&padiglioni.find(x=>x.id===s.pad).tipi.includes(p.sesso)&&occ(s.id).every(o=>o.id===p.id||o.sesso===p.sesso));
}
const padOf=s=>padiglioni.find(x=>x.id===s.pad);
function opt(s,inc,sel){const n=occ(s.id).length,d=n+inc;if(s.stato&&!sel)return '';if(!s.posti)return `<option value="${s.id}"${sel?' selected':''}>Stanza ${s.id}${sel?'':` · ${n}/?`}</option>`;
  if(sel)return `<option value="${s.id}" selected>Stanza ${s.id}</option>`; // da chiuso mostra solo il numero
  return `<option value="${s.id}">Stanza ${s.id} · ${n}/${s.posti}${d>s.posti?` · over +${d-s.posti}`:d===s.posti&&inc?' · si riempie':''}</option>`;}
function roomOpts(list,inc,selId){ // raggruppate per padiglione
  return padiglioni.map(p=>{const rs=list.filter(s=>s.pad===p.id);if(!rs.length)return '';
    return `<optgroup label="${esc(p.nome)}">${rs.map(s=>opt(s,s.id===selId?0:inc,s.id===selId)).join('')}</optgroup>`;}).join('');
}
function roomTxt(p){
  if(!p||!p.stanza)return '<span class="muted">—</span>';
  const s=roomById(p.stanza);
  return stato(s)==='over'?`<span style="color:var(--z-red);font-weight:500">${ic('warn','Stanza in over')} ${esc(p.stanza)}</span>`:`${ic('bed','',`s`)} ${esc(p.stanza)}`;
}
const $=s=>document.querySelector(s);
function toast(t){if(typeof window.avviso==='function')window.avviso(t);}
const catLabel=c=>({M:'Maschio',F:'Femmina',Famiglia:'Famiglia'}[c]||c);

/* ---------- vista: preferenze ---------- */
let view='iscritti',pf='tutte';const open=new Set();
function vPref(){
  const R=resolved();
  const invii={};R.forEach(x=>{if(x.s.p)invii[x.s.p.id]=(invii[x.s.p.id]||0)+1;});
  const rows=R.map(x=>{
    const rec=x.mates.map(m=>reciproca(R,x,m));
    const dub=[x.s,...x.mates].filter(m=>m.st==='ask'||m.st==='warn').length;
    const membri=[x.s,...x.mates].filter(m=>m.p).map(m=>m.p);
    return{...x,rec,dub,membri,tutteOk:rec.every(r=>r==='ok'),libere:membri.filter(p=>!p.stanza).length,doppio:x.s.p&&invii[x.s.p.id]>1};
  });
  const shown=rows.filter(x=>pf==='tutte'||(pf==='da'&&x.libere)||(pf==='rec'&&x.tutteOk)||(pf==='dub'&&x.dub)||(pf==='dop'&&x.doppio));
  const dubT=rows.reduce((a,x)=>a+x.dub,0),daA=rows.filter(x=>x.libere).length;
  return `
  <div class="zhead"><div><h1>Preferenze</h1>
    <div class="stats"><span><b>${prefs.length}</b>ricevute</span><span><b>${daA}</b>da assegnare</span><span><b class="${dubT?'a':''}">${dubT}</b>nomi da controllare</span></div></div></div>
  <div>
    <div class="tabs">${[['tutte','Tutte'],['da','Da assegnare'],['rec','Reciproche'],['dub','Nomi da controllare'],['dop','Inviate 2 volte']].map(([k,l])=>`<button data-pf="${k}" class="${pf===k?'on':''}">${l}</button>`).join('')}</div>
    <div class="legend" style="padding:12px 0 4px">
      <span>${ic('ok')} ricambia</span><span>${ic('no')} non ricambia</span><span>${ic('wait')} non ha inviato</span>
      <span>${ic('fix')} corretto</span><span>${ic('ask')} da verificare</span><span>${ic('warn')} non iscritto</span></div>
    ${shown.map(prRow).join('')||'<p class="muted">Nessuna preferenza con questo filtro.</p>'}
  </div>`;
}
const recTitle={ok:'Ha indicato anche il mittente',no:'Non ha indicato il mittente',wait:'Non ha ancora inviato una preferenza'};
function prRow(x){
  const o=open.has(x.pr.id),cat=x.s.p?x.s.p.sesso:x.pr.sesso;
  const mates=x.mates.map((m,j)=>`<span>${nameHtml(m)}${x.rec[j]==='na'?'':' '+ic(x.rec[j],recTitle[x.rec[j]])}</span>`).join('');
  const done=x.membri.length&&!x.libere;
  let body='';
  if(o){
    const all=[{m:x.s,r:null,ruolo:'mittente'},...x.mates.map((m,j)=>({m,r:x.rec[j],ruolo:''}))];
    const ref=x.membri.find(p=>!p.stanza)||x.membri[0];
    body=`<div class="pbody">
      <table><thead><tr><th style="width:28px"></th><th>Persona</th><th>Ricambia</th><th>Nome</th><th>Stanza</th></tr></thead><tbody>
      ${all.map(({m,r,ruolo})=>`<tr>
        <td>${m.p?`<input type="checkbox" class="selm" data-id="${m.p.id}" ${m.p.stanza?'':'checked'}>`:''}</td>
        <td><span style="display:inline-flex;align-items:center;gap:8px">${m.p?dot(m.p.sesso,catLabel(m.p.sesso)):''}<b style="font-weight:500">${esc(m.p?full(m.p):m.raw)}</b>${ruolo?`<span class="muted small">${ruolo}</span>`:''}</span></td>
        <td${!r||r==='na'?' class="m-hide"':''}>${!r||r==='na'?'<span class="muted">—</span>':r==='ok'?ic('ok')+' Sì':r==='no'?`${ic('no')} <span style="color:var(--z-red)">Non ha indicato ${esc(x.s.p?x.s.p.nome:x.pr.nome)}</span>`:`${ic('wait')} <span class="muted">Non ha inviato</span>`}</td>
        <td class="small${m.st==='ok'?' m-hide':''}">${m.st==='ok'?'<span class="muted">Ok</span>':ic(m.st)+' '+esc(m.nota)}${m.st!=='ok'?` <button class="lnk abb-b w-only" data-abb="${esc(m.raw)}">${m.man?'Cambia':'Abbina'}</button>`:''}</td>
        <td${m.p&&m.p.stanza?'':' class="m-hide"'}>${m.p?roomTxt(m.p):'<span class="muted">—</span>'}</td></tr>`).join('')}
      </tbody></table>
      <div class="row w-only" style="margin-top:14px;align-items:center">
        <select class="sel selroom" style="background:#fff"><option value="">Scegli stanza</option>${ref?roomOpts(ammesse(ref),1+x.pr.compagni.length):''}</select>
        <button class="btn" data-assign="${x.pr.id}">Assegna selezionati</button>
        <button class="btn zghost" data-unassign="${x.pr.id}" style="background:#fff">Togli stanza</button>
        <span style="flex:1"></span>
        <button class="lnk red" data-del="${x.pr.id}">${ic('trash')} Elimina preferenza</button>
      </div>
      <p class="small muted" style="margin:10px 0 0">Gruppo di ${1+x.pr.compagni.length}. Il menu mostra solo le stanze ammesse per ${(CAT[cat]||'').toLowerCase()}, con l'occupazione attuale e l'eventuale over se ci entra tutto il gruppo.</p>
    </div>`;
  }
  return `<div class="zpr">
    <div class="phead" data-open="${x.pr.id}">
      <div><div class="pname">${dot(cat,catLabel(cat))}${nameHtml(x.s)}${x.doppio?'<span class="badge">2 invii</span>':''}</div>
        <div class="small muted" style="padding-left:16px">${esc(x.pr.ts)}</div></div>
      <div class="pmates">${mates}</div>
      <div title="${done?'Tutti assegnati':''}" style="color:${done?'var(--z-green)':'var(--z-faint)'}">${done?ic('bed','Tutti assegnati','i'):''}</div>
      <div style="color:var(--z-muted);transform:rotate(${o?180:0}deg)">${ic('chev')}</div>
    </div>${body}</div>`;
}

/* ---------- vista: stanze ---------- */
let editPad=null;
function toRanges(nums){nums=[...nums].sort((x,y)=>x-y);const out=[];
  for(let i=0;i<nums.length;i++){let j=i;while(j+1<nums.length&&nums[j+1]===nums[j]+1)j++;out.push(j>i?`${nums[i]}–${nums[j]}`:`${nums[i]}`);i=j;}return out.join(', ');}
function parseRanges(t){const out=new Set();
  for(const part of t.replace(/–/g,'-').split(/[,;\s]+/).filter(Boolean)){const m=part.match(/^(\d+)(?:-(\d+))?$/);if(!m)return null;
    const x=+m[1],y=m[2]?+m[2]:x;if(y<x||y-x>200)return null;for(let n=x;n<=y;n++)out.add(n);}return out;}
function vStanze(){
  const tot=stanze.reduce((a,s)=>a+s.posti,0),o=iscritti.filter(p=>p.stanza).length,over=stanze.filter(s=>stato(s)==='over').length;
  return `
  <div class="zhead"><div><h1>Stanze</h1>
    <div class="stats"><span><b>${stanze.length}</b>stanze</span><span><b>${o}/${tot}</b>posti occupati</span><span><b class="${over?'r':''}">${over}</b>in over</span><span><b>${stanze.filter(s=>s.stato).length}</b>chiuse</span></div></div>
    <button class="btn w-only" id="np-add">${ic('plus')} Padiglione</button></div>
  <div class="legend"><span>${dot('M')} maschi</span><span>${dot('F')} femmine</span><span>${dot('Famiglia')} famiglie</span><span><span class="bed"></span> posto libero</span><span><span class="bed zx"></span> oltre i posti</span><span>${ic('lock')} completa</span><span>${ic('ban')} non agibile</span></div>
  ${padiglioni.map(pad=>{
    const rs=stanze.filter(s=>s.pad===pad.id),t=rs.reduce((a,s)=>a+s.posti,0),oc=rs.reduce((a,s)=>a+occ(s.id).length,0);
    const editing=editPad===pad.id;
    return `<section class="pav">
      <div class="pavh"><h2>${esc(pad.nome)}</h2>
        <div class="zchips">${Object.keys(CAT).map(t=>`<button class="zchip${pad.tipi.includes(t)?' on':''}" data-pad="${pad.id}" data-t="${t}">${dot(t)}${CAT[t]}</button>`).join('')}</div>
        <span class="sum ztab">${esc(toRanges(rs.map(s=>+s.id))||'—')} · ${oc}/${t} posti${rs.some(s=>s.stato)?` · ${rs.filter(s=>s.stato).length} chiuse`:''}</span>
        ${editing?'':`<button class="lnk w-only" data-edit="${pad.id}">${ic('fix')} Modifica</button>`}</div>
      ${editing?`<div class="zedit"><div class="row">
          <div class="fld"><label>Nome</label><input class="in" id="ep-nome" value="${esc(pad.nome)}" style="width:250px"></div>
          <div class="fld"><label>Stanze</label><input class="in" id="ep-stanze" value="${esc(toRanges(rs.map(s=>+s.id)))}" placeholder="es. 1-15 oppure 1-10, 12" style="width:220px"></div>
          <div class="fld"><label>Posti per tutte</label><div style="display:flex;gap:6px"><input class="in" id="ep-posti" type="number" min="1" placeholder="—" style="width:70px"><button class="btn zghost" data-fillall="1" style="background:#fff">Applica</button></div></div>
          <button class="btn" data-save="${pad.id}">Salva</button><button class="btn zghost" data-cancel="1" style="background:#fff">Annulla</button>
          <span style="flex:1"></span><button class="lnk red" data-delpad="${pad.id}" style="height:34px">${ic('trash')} Elimina padiglione</button>
        </div>
        <div class="zsub">Posti e stato di ogni stanza</div>
        <div class="eposti">${rs.map(r=>`<label>${esc(r.id)}<input type="number" min="1" value="${r.posti||''}" data-ep="${r.id}" aria-label="Posti stanza ${esc(r.id)}"><select data-es="${r.id}" aria-label="Stato stanza ${esc(r.id)}">${['','Completa','Non agibile'].map(v=>`<option value="${v}"${(r.stato||'')===v?' selected':''}>${v||'Aperta'}</option>`).join('')}</select></label>`).join('')}</div>
        <p class="small muted" style="margin:10px 0 0">Le stanze nuove aggiunte nel campo Stanze prendono i “posti per tutte” (se vuoto, 4): le modifichi dopo aver salvato.</p>
      </div>`:''}
      <div class="rooms">${rs.map(s=>{
        const p=occ(s.id),st=stato(s);
        const beds=Array.from({length:Math.max(s.posti,p.length)},(_,i)=>i<p.length?(!s.posti||i<s.posti?`<span class="bed d-${p[i].sesso}"></span>`:'<span class="bed zx"></span>'):`<span class="bed${s.stato?' off':''}"></span>`).join('');
        const chiusa=s.stato?`<span class="closed">${ic(s.stato==='Non agibile'?'ban':'lock')} ${esc(s.stato)}</span>`:'';
        return `<div class="room${st==='over'?' over':''}${s.stato?' shut':''}">
          <div class="rt"><span class="rn">${esc(s.id)}</span><span class="rc">${st==='over'?ic('warn','Over'):''}${p.length}/${s.posti}</span></div>${chiusa}
          <div class="beds">${beds}</div>
          ${p.length?`<ul>${p.map(x=>`<li>${esc(full(x))}</li>`).join('')}</ul>`:''}
          <div class="posti"><span>${s.posti?s.posti+' posti':'posti da impostare'}</span><button class="lockb w-only" data-lock="${esc(s.id)}" title="${s.stato?'Riapri la stanza':'Segna come completa: non si assegna più nessuno'}">${ic(s.stato?'unlock':'lock')}${s.stato?'Riapri':'Chiudi'}</button></div>
        </div>`;}).join('')||'<p class="muted">Nessuna stanza. Usa “Modifica” per aggiungerle.</p>'}</div>
    </section>`;}).join('')}`;
}
function savePad(id){
  const pad=padiglioni.find(p=>p.id===id);
  const nome=$('#ep-nome').value.trim();if(!nome)return toast('Inserisci il nome del padiglione');
  const nums=parseRanges($('#ep-stanze').value);if(!nums)return toast('Stanze non valide: usa numeri e intervalli, es. 1-15, 18');
  const clash=[...nums].filter(n=>{const r=roomById(n);return r&&r.pad!==id;});
  if(clash.length)return toast(`Stanze già in un altro padiglione: ${toRanges(clash)}`);
  const removed=stanze.filter(s=>s.pad===id&&!nums.has(+s.id)),occupate=removed.filter(s=>occ(s.id).length);
  if(occupate.length&&!confirm(`Le stanze ${occupate.map(s=>s.id).join(', ')} hanno persone assegnate: verranno tolte dalla stanza. Continuare?`))return;
  const svuota=[];removed.forEach(s=>{occ(s.id).forEach(p=>{p.stanza=null;svuota.push(p);});stanze.splice(stanze.indexOf(s),1);});
  const posti=+$('#ep-posti').value;
  document.querySelectorAll('[data-ep]').forEach(i=>{const r=roomById(i.dataset.ep);const v=parseInt(i.value,10);if(r&&r.pad===id)r.posti=v>0?v:0;}); // posti stanza per stanza
  document.querySelectorAll('[data-es]').forEach(i=>{const r=roomById(i.dataset.es);if(r&&r.pad===id)r.stato=i.value;});
  nums.forEach(n=>{if(!roomById(n))stanze.push({id:String(n),pad:id,posti:posti||4,stato:''});});
  if(padiglioni.some(p=>p.id!==id&&p.nome===nome))return toast('Esiste già un padiglione con questo nome');
  stanze.sort((x,y)=>+x.id-+y.id);pad.nome=nome;pad.nuovo=false;editPad=null;render();
  if(svuota.length)server('assign',svuota.map(p=>({nome:p.nome,cognome:p.cognome,stanza:''})));
  server('saveStruttura',struttura(),'Padiglione salvato');
}

/* ---------- vista: iscritti ---------- */
const COLS=[['eta','Età'],['chiesa','Chiesa'],['citta','Città'],['stanza','Stanza'],['pad','Padiglione']];
const cols=new Set(COLS.map(c=>c[0]));let fq='',fs='',fc='',fci='',fst='',sk=null,sd=1;
const CMP={nome:(a,b)=>a.nome.localeCompare(b.nome,'it')||a.cognome.localeCompare(b.cognome,'it'),
  cognome:(a,b)=>a.cognome.localeCompare(b.cognome,'it')||a.nome.localeCompare(b.nome,'it'),eta:(a,b)=>a.eta-b.eta};
function sortTh(k,l,cls=''){const on=sk===k;
  return `<th class="sth ${cls}"><button class="sortb${on?' on':''}" data-sort="${k}">${l}${on?ic(sd===1?'up':'down',sd===1?'crescente':'decrescente'):''}</button></th>`;}
function vIscritti(){
  const chiese=[...new Set(iscritti.map(p=>p.chiesa))].sort(),citta=[...new Set(iscritti.map(p=>p.citta))].sort();
  const L=iscritti.filter(p=>(!fq||norm(full(p)).includes(norm(fq)))&&(!fs||p.sesso===fs)&&(!fc||p.chiesa===fc)&&(!fci||p.citta===fci)&&(!fst||(fst==='con'?p.stanza:!p.stanza)));
  if(sk)L.sort((a,b)=>CMP[sk](a,b)*sd);
  const h=k=>cols.has(k)?'':'colhide';
  const sel=(id,cur,first,opts)=>`<select class="sel" id="${id}"><option value="">${first}</option>${opts.map(([v,l])=>`<option value="${esc(v)}"${cur===v?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
  const ass=iscritti.filter(p=>p.stanza).length;
  const cnt={};iscritti.forEach(p=>cnt[p.key]=(cnt[p.key]||0)+1);const dup=iscritti.filter(p=>cnt[p.key]>1);
  const noSex=iscritti.filter(p=>!p.sesso);
  return `
  <div class="zhead"><div><h1>Iscritti</h1>
    <div class="stats"><span><b>${iscritti.length}</b>iscritti</span><span><b>${ass}</b>con stanza</span><span><b>${iscritti.length-ass}</b>senza stanza</span>
      ${dup.length?`<span title="${esc([...new Set(dup.map(full))].join(', '))}" style="color:var(--z-amber)">${ic('ask')} ${dup.length} con nome ripetuto</span>`:''}${noSex.length?`<span title="${esc(noSex.map(full).join(', '))}" style="color:var(--z-amber)">${ic('ask')} ${noSex.length} senza sesso valido</span>`:''}<span>${['M','F','Famiglia'].map(c=>`<span class="cat" style="margin-right:12px">${dot(c)}${iscritti.filter(p=>p.sesso===c).length}</span>`).join('')}</span></div></div><button class="btn w-only" id="isc-add">${ic('plus')} Iscritto</button></div>
  <div class="row">
    <div class="fld"><label for="fq">Cerca</label><input class="in" id="fq" placeholder="Nome o cognome" value="${esc(fq)}" style="width:200px"></div>
    <div class="fld"><label for="fs">Sesso</label>${sel('fs',fs,'Tutti',Object.keys(CAT).map(t=>[t,CAT[t]]))}</div>
    <div class="fld"><label for="fc">Chiesa</label>${sel('fc',fc,'Tutte',chiese.map(c=>[c,c]))}</div>
    <div class="fld"><label for="fci">Città</label>${sel('fci',fci,'Tutte',citta.map(c=>[c,c]))}</div>
    <div class="fld"><label for="fst">Stanza</label>${sel('fst',fst,'Tutti',[['senza','Senza stanza'],['con','Con stanza']])}</div>
    <div class="fld" style="margin-left:auto"><label>Colonne</label><div class="zchips">${COLS.map(([k,l])=>`<button class="zchip${cols.has(k)?' on':''}" data-col="${k}">${l}</button>`).join('')}</div></div>
  </div>
  <div style="overflow-x:auto"><table class="isc">
    <thead><tr><th style="width:18px"></th>${sortTh('nome','Nome')}${sortTh('cognome','Cognome')}${sortTh('eta','Età',h('eta'))}<th class="${h('chiesa')}">Chiesa</th><th class="${h('citta')}">Città</th><th class="${h('stanza')}">Stanza</th><th class="${h('pad')}">Padiglione</th><th style="width:30px"></th></tr></thead>
    <tbody>${L.map(p=>{const s=p.stanza&&roomById(p.stanza);const over=s&&stato(s)==='over';
      return `<tr><td class="c-dot">${dot(p.sesso,catLabel(p.sesso))}</td><td class="c-nome" style="font-weight:500">${esc(p.nome)}</td><td class="c-nome">${esc(p.cognome)}</td>
      <td class="c-info ztab ${h('eta')}">${p.eta}${p.eta!==''?'<span class="m-only"> anni</span>':''}</td><td class="c-info ${h('chiesa')}">${esc(p.chiesa)}</td><td class="c-info ${h('citta')}">${esc(p.citta)}</td>
      <td class="c-stanza ${h('stanza')}" style="white-space:nowrap"><select class="rsel${p.stanza?'':' empty'}" data-ass="${p.id}" style="${over?'color:var(--z-red);font-weight:500':''}"><option value="">—</option>${roomOpts(ammesse(p),1,p.stanza)}</select>${over?ic('warn','Stanza in over'):''}</td>
      <td class="c-info ${h('pad')}${s?'':' c-empty'}">${s?esc(padOf(s).nome):'<span class="muted">—</span>'}</td><td class="c-ed"><button class="lnk w-only" data-editisc="${p.id}" title="Modifica ${esc(full(p))}" aria-label="Modifica ${esc(full(p))}">${ic('fix')}</button></td></tr>`;}).join('')}</tbody></table></div>
  ${L.length?'':'<p class="muted">Nessun iscritto con questi filtri.</p>'}
  <p class="small muted" style="margin:0">${L.length} di ${iscritti.length} · ${dot('M')} maschio &nbsp; ${dot('F')} femmina &nbsp; ${dot('Famiglia')} famiglia</p>`;
}

/* ---------- render & eventi ---------- */
/* ---------- finestre: abbina un nome scritto a un iscritto, aggiungi o modifica un iscritto ---------- */
function modal(html){if(!$('#stz-modal'))document.body.insertAdjacentHTML('beforeend','<div class="modal" id="stz-modal" role="dialog" aria-modal="true"><div class="mbox" id="stz-mbox"></div></div>');const m=$('#stz-modal');$('#stz-mbox').innerHTML=html;$('#stz-mbox').querySelectorAll('select').forEach(s=>s.classList.add('kit-skip'));m.classList.add('show');const f=$('#stz-mbox').querySelector('input,select');if(f)f.focus();}
function chiudiModal(){if(!$('#stz-modal'))return;$('#stz-modal').classList.remove('show');$('#stz-mbox').innerHTML='';}
document.addEventListener('click',e=>{if(e.target.id==='stz-modal'||e.target.closest('#stz-modal [data-mclose]'))chiudiModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&($('#stz-modal')&&$('#stz-modal').classList.contains('show')))chiudiModal();});
/* salva con il servizio dati; più passi uno dopo l'altro (es. aggiungi l'iscritto e poi abbinalo) */
async function salvaPassi(passi,okMsg){
  pending++;status();
  try{let d;for(const p of passi)d=await api({k:KEY,...p});pending--;applyData(d);render();status();chiudiModal();toast(okMsg);}
  catch(err){pending--;status();if(badKey(err))return chiudiModal();const e=$('#stz-mbox .zerr');if(e)e.textContent=(err&&err.message)||String(err);else toast('Non salvato: '+((err&&err.message)||err));
    const b=$('#stz-mbox [type=submit]');if(b)b.disabled=false;}
}
function abbinaModal(raw){
  const cur=ABB.find(a=>norm(a.scritto)===norm(raw)),q0=norm(raw);
  const lista=q=>{const n=norm(q);const L=iscritti.map(p=>({p,d:n?Math.min(lev(n,norm(full(p))),lev(n,norm(p.cognome+' '+p.nome)))-(norm(full(p)).includes(n)?50:0):0}))
      .sort((a,b)=>a.d-b.d||full(a.p).localeCompare(full(b.p),'it')).slice(0,40);
    return L.length?L.map(({p})=>`<button type="button" data-pick="${p.id}">${dot(p.sesso,catLabel(p.sesso))}<span>${esc(full(p))}</span><small>${esc([p.eta!==''?p.eta+' anni':'',p.citta].filter(Boolean).join(' · '))}</small></button>`).join(''):'<p class="muted" style="margin:12px">Nessun iscritto.</p>'};
  modal(`<h2>Abbina «${esc(raw)}»</h2>
    <p class="muted small" style="margin:0">Scegli l’iscritto a cui corrisponde questo nome scritto nelle preferenze. Varrà per tutte le preferenze in cui compare scritto così.</p>
    <input class="in" id="abb-q" placeholder="Cerca un iscritto" value="${esc(raw)}">
    <div class="plist" id="abb-l">${lista(raw)}</div><p class="zerr"></p>
    <div class="acts">${cur?'<button type="button" class="lnk red" id="abb-del">Togli abbinamento</button><span style="flex:1"></span>':''}<button type="button" class="lnk" id="abb-new">${ic('plus')} Non c’è: aggiungilo agli iscritti</button><button type="button" class="btn zghost" data-mclose>Annulla</button></div>`);
  $('#abb-q').oninput=e=>{$('#abb-l').innerHTML=lista(e.target.value);};
  $('#abb-l').onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;const p=iscritti.find(x=>x.id===+b.dataset.pick);
    salvaPassi([{action:'abbina',scritto:raw,nome:p.nome,cognome:p.cognome}],`«${raw}» abbinato a ${full(p)}`);};
  if(cur)$('#abb-del').onclick=()=>salvaPassi([{action:'abbina',scritto:raw,nome:'',cognome:''}],'Abbinamento tolto');
  $('#abb-new').onclick=()=>{const w=raw.trim().split(/\s+/);iscrittoModal(null,{nome:w[0]||'',cognome:w.slice(1).join(' ')},raw);};
}
function iscrittoModal(p,pre,abbinaA){
  const v=p||{nome:'',cognome:'',sesso:'',eta:'',chiesa:'',citta:'',...(pre||{})};
  const opts=arr=>[...new Set(arr.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'it')).map(x=>`<option value="${esc(x)}">`).join('');
  modal(`<h2>${p?'Modifica iscritto':'Nuovo iscritto'}</h2>
    <form id="isc-f" style="display:flex;flex-direction:column;gap:12px">
      <div class="two"><div class="fld"><label for="i-n">Nome</label><input class="in" id="i-n" name="nome" value="${esc(v.nome)}" maxlength="60" autocomplete="off"></div>
        <div class="fld"><label for="i-c">Cognome</label><input class="in" id="i-c" name="cognome" value="${esc(v.cognome)}" maxlength="60" autocomplete="off"></div></div>
      <div class="two"><div class="fld"><label for="i-s">Sesso</label><select class="sel" id="i-s" name="sesso"><option value="">Scegli</option>${Object.keys(CAT).map(t=>`<option value="${t}"${v.sesso===t?' selected':''}>${catLabel(t)}</option>`).join('')}</select></div>
        <div class="fld"><label for="i-e">Età</label><input class="in" id="i-e" name="eta" type="number" min="0" max="120" inputmode="numeric" value="${esc(v.eta)}"></div></div>
      <div class="two"><div class="fld"><label for="i-ch">Chiesa</label><input class="in" id="i-ch" name="chiesa" list="dl-ch" value="${esc(v.chiesa)}" maxlength="80" autocomplete="off"></div>
        <div class="fld"><label for="i-ci">Città</label><input class="in" id="i-ci" name="citta" list="dl-ci" value="${esc(v.citta)}" maxlength="80" autocomplete="off"></div></div>
      <datalist id="dl-ch">${opts(iscritti.map(x=>x.chiesa))}</datalist><datalist id="dl-ci">${opts(iscritti.map(x=>x.citta))}</datalist>
      ${p&&p.stanza?`<p class="small muted" style="margin:0">Ha la stanza ${esc(p.stanza)}: se cambi nome o cognome la stanza resta assegnata.</p>`:''}
      ${abbinaA?`<p class="small muted" style="margin:0">Dopo il salvataggio, «${esc(abbinaA)}» nelle preferenze verrà abbinato a questo iscritto.</p>`:''}
      <p class="small muted" style="margin:0">Si salva nel foglio, nella scheda Iscritti. Se reincolli la lista dal sito della chiesa, ricorda che sostituisce anche le righe aggiunte o corrette qui.</p>
      <p class="zerr"></p>
      <div class="acts">${p?'<button type="button" class="lnk red" id="isc-del">'+ic('trash')+' Elimina iscritto</button><span style="flex:1"></span>':''}<button type="button" class="btn zghost" data-mclose>Annulla</button><button class="btn" type="submit">Salva</button></div>
    </form>`);
  if(p)$('#isc-del').onclick=()=>{
    if(!confirm(`Eliminare ${full(p)} dagli iscritti?${p.stanza?` Perderà la stanza ${p.stanza}.`:''} Nel foglio la riga resta, segnata come «Eliminato».`))return;
    salvaPassi([{action:'deleteIscritto',orig:{row:p.row,key:p.key}}],`${full(p)} eliminato`);};
  $('#isc-f').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),g=k=>String(f.get(k)||'').trim(),err=$('#stz-mbox .zerr');
    const x={nome:g('nome'),cognome:g('cognome'),sesso:g('sesso'),eta:g('eta'),chiesa:g('chiesa'),citta:g('citta')};
    if(!x.nome||!x.cognome){err.textContent='Scrivi nome e cognome.';return;}
    if(!x.sesso){err.textContent='Scegli il sesso.';return;}
    e.target.querySelector('[type=submit]').disabled=true;
    const passi=[{action:'saveIscritto',iscritto:x,orig:p?{row:p.row,key:p.key}:null}];
    if(abbinaA&&norm(abbinaA)!==norm(x.nome+' '+x.cognome))passi.push({action:'abbina',scritto:abbinaA,nome:x.nome,cognome:x.cognome});
    salvaPassi(passi,p?'Iscritto aggiornato':'Iscritto aggiunto');};
}

function render(){
  const r=document.getElementById('stz-main');if(!r)return;
  const tabs=`<div class="stz-tabs">${[['iscritti','Iscritti',iscritti.length],['pref','Preferenze',prefs.length],['stanze','Stanze',stanze.length]].map(([k,l,n])=>`<button type="button" data-v="${k}" class="${view===k?'on':''}">${l}${loaded?`<span>${n}</span>`:''}</button>`).join('')}<span class="stz-sync" id="stz-sync"></span></div>`;
  if(!loaded){r.innerHTML=tabs+(loadError?`<p style="margin:0;color:var(--z-z-red)">Dati non raggiungibili: ${esc(loadError)}</p>`:'<p class="muted" style="margin:0">Carico i dati dal foglio…</p>');status();return;}
  r.innerHTML=tabs+'<div class="stz-v">'+(view==='pref'?vPref():view==='stanze'?vStanze():vIscritti())+'</div>';
  r.querySelectorAll('select').forEach(s=>{s.classList.add('kit-skip');if(RO&&(s.matches('.rsel,.selroom')))s.disabled=true;});
  if(RO)r.querySelectorAll('input.selm').forEach(c=>c.disabled=true);
  status();
}
document.addEventListener('click',e=>{
  if(!e.target.closest('#stz-main'))return;
  const t=e.target.closest('button,[data-open]');if(!t)return;const d=t.dataset;
  if(d.v){view=d.v;return render();}
  if(RO&&!(d.pf!==undefined||d.open||d.sort||d.col))return;
  if(d.pf){pf=d.pf;return render();}
  if(d.abb!==undefined)return abbinaModal(d.abb);
  if(d.editisc)return iscrittoModal(iscritti.find(p=>p.id===+d.editisc));
  if(t.id==='isc-add')return iscrittoModal(null);
  if(d.open){const i=+d.open;open.has(i)?open.delete(i):open.add(i);return render();}
  if(d.del){if(confirm('Eliminare questa preferenza? Nel foglio resterà segnata come «Eliminata».')){const i=prefs.findIndex(p=>p.id===+d.del);const uid=prefs[i].uid;prefs.splice(i,1);render();server('deletePref',uid,'Preferenza eliminata');}return;}
  if(d.assign||d.unassign){
    const box=t.closest('.pbody'),ids=[...box.querySelectorAll('.selm:checked')].map(c=>+c.dataset.id);
    if(!ids.length)return toast('Seleziona almeno una persona');
    const ps=ids.map(id=>iscritti.find(p=>p.id===id));
    if(d.unassign){ps.forEach(p=>p.stanza=null);render();return server('assign',ps.map(p=>({nome:p.nome,cognome:p.cognome,stanza:''})),'Stanza rimossa');}
    const sid=box.querySelector('.selroom').value;if(!sid)return toast('Scegli una stanza');
    const bad=ps.filter(p=>!ammesse(p).some(s=>s.id===sid));
    if(bad.length)return toast(`${bad.map(full).join(', ')}: stanza non ammessa`);
    ps.forEach(p=>p.stanza=sid);const s=roomById(sid);render();
    return server('assign',ps.map(p=>({nome:p.nome,cognome:p.cognome,stanza:sid})),stato(s)==='over'?`Stanza ${sid} in over: ${occ(sid).length}/${s.posti}`:`Assegnati alla stanza ${sid}`);
  }
  if(d.sort){if(sk!==d.sort){sk=d.sort;sd=1;}else if(sd===1)sd=-1;else sk=null;return render();} // 1° clic ↑, 2° ↓, 3° reset
  if(d.pad){const p=padiglioni.find(x=>x.id===+d.pad);p.tipi=p.tipi.includes(d.t)?p.tipi.filter(x=>x!==d.t):[...p.tipi,d.t];render();if(!p.nuovo)server('saveStruttura',struttura());return;}
  if(d.col){cols.has(d.col)?cols.delete(d.col):cols.add(d.col);return render();}
  if(d.lock){const r=roomById(d.lock);r.stato=r.stato?'':'Completa';render();return server('saveStruttura',struttura(),r.stato?`Stanza ${r.id} segnata come completa`:`Stanza ${r.id} riaperta`);}
  if(d.edit){editPad=+d.edit;return render();}
  if(d.cancel){const p=padiglioni.find(x=>x.id===editPad);if(p&&p.nuovo)padiglioni.splice(padiglioni.indexOf(p),1);editPad=null;return render();}
  if(d.save)return savePad(+d.save);
  if(d.fillall){const v=+$('#ep-posti').value;if(!v)return toast('Scrivi prima il numero di posti');document.querySelectorAll('[data-ep]').forEach(i=>i.value=v);return;}
  if(d.delpad){const id=+d.delpad,rs=stanze.filter(s=>s.pad===id);
    if(!confirm(`Eliminare il padiglione e le sue ${rs.length} stanze? Chi è assegnato resterà senza stanza.`))return;
    const svuota=[];rs.forEach(s=>{occ(s.id).forEach(p=>{p.stanza=null;svuota.push(p);});stanze.splice(stanze.indexOf(s),1);});
    const nuovo=padiglioni.find(p=>p.id===id).nuovo;padiglioni.splice(padiglioni.findIndex(p=>p.id===id),1);editPad=null;render();
    if(svuota.length)server('assign',svuota.map(p=>({nome:p.nome,cognome:p.cognome,stanza:''})));if(!nuovo)server('saveStruttura',struttura(),'Padiglione eliminato');return;}
  if(t.id==='np-add'){if(editPad!==null)return toast('Salva o annulla prima il padiglione aperto');const p={id:++padid,nome:'Nuovo padiglione',tipi:[],nuovo:true};padiglioni.push(p);editPad=p.id;render();$('#ep-nome').select();}
});
document.addEventListener('change',e=>{
  if(!e.target.closest('#stz-main'))return;
  const t=e.target,d=t.dataset;
  if(RO&&d.ass)return;
  if(d.ass){const p=iscritti.find(x=>x.id===+d.ass);p.stanza=t.value||null;const s=p.stanza&&roomById(p.stanza);t.blur();render();
    return server('assign',[{nome:p.nome,cognome:p.cognome,stanza:p.stanza||''}],s&&stato(s)==='over'?`Stanza ${s.id} in over: ${occ(s.id).length}/${s.posti}`:p.stanza?`${full(p)} → stanza ${p.stanza}`:'Stanza rimossa');}
  const setters={fs:v=>fs=v,fc:v=>fc=v,fci:v=>fci=v,fst:v=>fst=v};
  if(setters[t.id]){setters[t.id](t.value);render();}
});
document.addEventListener('input',e=>{if(!e.target.closest('#stz-main'))return;if(e.target.id==='fq'){fq=e.target.value;render();const i=$('#fq');i.focus();i.setSelectionRange(fq.length,fq.length);}});
/* lo strumento dell'app monta il pannello in #stz-main; i dati restano in memoria tra un'apertura e l'altra */
window.StanzeMount=function(o){const k=String(o.key||'');if(k!==KEY){KEY=k;loaded=false;loadError='';}RO=!o.edit;
  const w=document.getElementById('stz-wrap');if(w)w.classList.toggle('ro',RO);render();refresh(true);};
setInterval(()=>{if(document.getElementById('stz-main'))refresh();},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.getElementById('stz-main'))refresh();});

})();
