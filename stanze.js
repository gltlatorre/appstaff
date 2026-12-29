/* Gestione stanze Winter Camp dentro Staff PDG Young. FILE GENERATO da tools/build_stanze.py
   a partire da Stanze-Camp/pagine/gestione/index.html: non modificarlo a mano. */
(function(){
const st=document.createElement('style');st.textContent="#stz-wrap,#stz-modal{--z-ink:#16181D;--z-muted:#8A8F98;--z-faint:#C4C8CE;--z-line:#EEEFF1;--z-soft:#F6F7F8;--z-red:#E5484D;--z-redsoft:#FFF0F0;--z-green:#30A46C;--z-amber:#E39B0B;--z-m:#3B82F6;--z-f:#EC4899;--z-fam:#8B5CF6;color:var(--z-ink);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}\n#stz-wrap{background:#fff;border-radius:22px;padding:18px 18px 22px;display:flex;flex-direction:column;gap:20px;min-width:0}\n:is(#stz-wrap,#stz-modal) :is(button,input,select){font:inherit;color:inherit}\n:is(#stz-wrap,#stz-modal) *{box-sizing:border-box}\n#stz-main{display:flex;flex-direction:column;gap:22px;min-width:0}\n#stz-main .stz-v{display:flex;flex-direction:column;gap:22px;min-width:0}\n#stz-wrap .zhead h1{display:none}\n#stz-wrap .zhead .stats{margin-top:0}\n#stz-wrap .pavh h2{text-transform:none;color:var(--z-ink);letter-spacing:-.01em;font-size:19px;font-weight:800;margin:0}\n#stz-wrap .pavh h2::after,#stz-wrap .zhead h1::after{display:none}\n#stz-wrap .stz-top{display:flex;align-items:center;gap:10px}\n#stz-wrap .stz-tabs{flex:1;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;background:var(--z-soft);border-radius:16px;padding:5px}\n#stz-wrap .stz-tabs button{border:0;border-radius:12px;padding:12px 0;background:none;font-size:16px;font-weight:600;cursor:pointer;color:var(--z-muted);display:flex;align-items:center;justify-content:center;gap:7px}\n#stz-wrap .stz-tabs button svg{width:21px;height:21px;vertical-align:0}\n#stz-wrap .stz-tabs button.on{background:#fff;color:var(--z-ink);box-shadow:0 1px 3px rgba(0,0,0,.12)}\n#stz-wrap .stz-sync{flex:none;display:inline-flex;align-items:center;font-size:0}\n#stz-wrap .stz-sync .dot{width:9px;height:9px}\n#stz-wrap .m-only{display:none}\n@media (max-width:760px){#stz-wrap{padding:14px 14px 18px;border-radius:20px}#stz-wrap .m-only{display:inline}#stz-wrap .stz-tabs button{padding:11px 0}}\n#stz-wrap.ro .w-only{display:none!important}\n#stz-modal{z-index:3000!important}\n#stz-modal h2{text-transform:none;color:var(--z-ink);letter-spacing:-.01em;font-size:20px;font-weight:800}\n#stz-modal h2::after{display:none}\n:is(#stz-wrap,#stz-modal) button,:is(#stz-wrap,#stz-modal) input,:is(#stz-wrap,#stz-modal) select{font:inherit;color:inherit}\n:is(#stz-wrap,#stz-modal) .d-{background:var(--z-faint)}\n:is(#stz-wrap,#stz-modal) .zhead{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .stats{display:flex;gap:22px;margin-top:6px;color:var(--z-muted);font-size:13px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .stats b{color:var(--z-ink);font-weight:600;font-variant-numeric:tabular-nums;margin-right:3px}\n:is(#stz-wrap,#stz-modal) .stats b.r{color:var(--z-red)}\n:is(#stz-wrap,#stz-modal) .stats b.a{color:var(--z-amber)}\n:is(#stz-wrap,#stz-modal) svg.i{width:16px;height:16px;flex:none;vertical-align:-3px}\n:is(#stz-wrap,#stz-modal) svg.s{width:14px;height:14px;vertical-align:-2px}\n:is(#stz-wrap,#stz-modal) .muted{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .small{font-size:12px}\n:is(#stz-wrap,#stz-modal) .ztab{font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none}\n:is(#stz-wrap,#stz-modal) .d-M{background:var(--z-m)}\n:is(#stz-wrap,#stz-modal) .d-F{background:var(--z-f)}\n:is(#stz-wrap,#stz-modal) .d-Famiglia{background:var(--z-fam)}\n:is(#stz-wrap,#stz-modal) .cat{display:inline-flex;align-items:center;gap:6px;color:var(--z-muted);font-size:13px}\n:is(#stz-wrap,#stz-modal) .fld{display:flex;flex-direction:column;gap:4px}\n:is(#stz-wrap,#stz-modal) .fld label{font-size:11px;font-weight:500;color:var(--z-muted);text-transform:uppercase;letter-spacing:.05em}\n:is(#stz-wrap,#stz-modal) .in,:is(#stz-wrap,#stz-modal) .sel{height:34px;border:none;background:var(--z-soft);border-radius:8px;padding:0 10px;outline:none}\n:is(#stz-wrap,#stz-modal) .in:focus,:is(#stz-wrap,#stz-modal) .sel:focus{box-shadow:0 0 0 1.5px var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .sel{padding-right:6px;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .row{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .btn{height:34px;border:none;border-radius:8px;background:var(--z-ink);color:#fff;padding:0 14px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:6px}\n:is(#stz-wrap,#stz-modal) .btn.zghost{background:var(--z-soft);color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .lnk{border:none;background:none;padding:0;cursor:pointer;color:var(--z-muted);display:inline-flex;align-items:center;gap:5px;font-size:13px}\n:is(#stz-wrap,#stz-modal) .lnk:hover{color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .lnk.red:hover{color:var(--z-red)}\n:is(#stz-wrap,#stz-modal) .tabs{display:flex;gap:18px;border-bottom:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) .tabs button{border:none;background:none;padding:0 0 10px;cursor:pointer;color:var(--z-muted);border-bottom:1.5px solid transparent;margin-bottom:-1px}\n:is(#stz-wrap,#stz-modal) .tabs button.on{color:var(--z-ink);border-bottom-color:var(--z-ink);font-weight:500}\n:is(#stz-wrap,#stz-modal) .chips{display:flex;gap:4px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .zchip{border:none;background:none;height:28px;padding:0 10px;border-radius:999px;cursor:pointer;color:var(--z-faint);display:inline-flex;align-items:center;gap:6px;font-size:13px}\n:is(#stz-wrap,#stz-modal) .zchip.on{background:var(--z-soft);color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .zchip .dot{opacity:.35}\n:is(#stz-wrap,#stz-modal) .zchip.on .dot{opacity:1}\n:is(#stz-wrap,#stz-modal) table{width:100%;border-collapse:collapse}\n:is(#stz-wrap,#stz-modal) th{text-align:left;font-size:11px;font-weight:500;color:var(--z-muted);text-transform:uppercase;letter-spacing:.05em;padding:0 12px 10px 0;border-bottom:1px solid var(--z-line);white-space:nowrap}\n:is(#stz-wrap,#stz-modal) td{padding:11px 12px 11px 0;border-bottom:1px solid var(--z-line);vertical-align:middle}\n:is(#stz-wrap,#stz-modal) tbody tr:hover td{background:#FBFBFC}\n:is(#stz-wrap,#stz-modal) .sortb{border:none;background:none;padding:0;cursor:pointer;color:inherit;text-transform:inherit;letter-spacing:inherit;font-weight:inherit;display:inline-flex;align-items:center;gap:3px}\n:is(#stz-wrap,#stz-modal) .sortb:hover,:is(#stz-wrap,#stz-modal) .sortb.on{color:var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .colhide{display:none}\n:is(#stz-wrap,#stz-modal) .zpr{border-bottom:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) .phead{display:grid;grid-template-columns:minmax(170px,1fr) minmax(0,2.2fr) 24px 18px;gap:16px;align-items:center;padding:14px 0;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .pname{font-weight:500;display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .pmates{display:flex;flex-wrap:wrap;gap:4px 16px;color:#3A3F47}\n:is(#stz-wrap,#stz-modal) .pmates span{display:inline-flex;align-items:center;gap:4px}\n:is(#stz-wrap,#stz-modal) .badge{font-size:11px;font-weight:500;color:var(--z-amber);background:#FFF6E5;border-radius:999px;padding:1px 7px}\n:is(#stz-wrap,#stz-modal) .pbody{background:var(--z-soft);border-radius:12px;padding:16px 18px;margin:0 0 16px}\n:is(#stz-wrap,#stz-modal) .pbody td{border-bottom-color:#E8E9EC}\n:is(#stz-wrap,#stz-modal) .pbody tbody tr:hover td{background:none}\n:is(#stz-wrap,#stz-modal) .pbody th{border-bottom-color:#E8E9EC}\n:is(#stz-wrap,#stz-modal) input[type=checkbox]{width:16px;height:16px;accent-color:var(--z-ink);margin:0;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .legend span{display:inline-flex;align-items:center;gap:5px}\n:is(#stz-wrap,#stz-modal) .pav{display:flex;flex-direction:column;gap:14px;padding-bottom:28px;border-bottom:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) .pavh{display:flex;align-items:center;gap:14px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .pavh h2{margin:0;font-size:20px;font-weight:700;letter-spacing:-.01em}\n:is(#stz-wrap,#stz-modal) .eposti{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:6px;margin-top:14px}\n:is(#stz-wrap,#stz-modal) .eposti label{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#fff;border-radius:8px;padding:4px 4px 4px 10px;font-weight:600;font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .eposti input{width:44px;height:28px;border:none;background:var(--z-soft);border-radius:6px;text-align:center;outline:none}\n:is(#stz-wrap,#stz-modal) .eposti input:focus{box-shadow:0 0 0 1.5px var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .zedit .zsub{font-size:11px;font-weight:500;color:var(--z-muted);text-transform:uppercase;letter-spacing:.05em;margin-top:16px}\n:is(#stz-wrap,#stz-modal) .pavh .sum{margin-left:auto;font-size:13px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .rooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;align-items:start}\n:is(#stz-wrap,#stz-modal) .room{background:var(--z-soft);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}\n:is(#stz-wrap,#stz-modal) .room.over{background:var(--z-redsoft)}\n:is(#stz-wrap,#stz-modal) .room .rt{display:flex;justify-content:space-between;align-items:center}\n:is(#stz-wrap,#stz-modal) .room .rn{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.1}\n:is(#stz-wrap,#stz-modal) .room .rc{font-size:12px;color:var(--z-muted);font-variant-numeric:tabular-nums;display:inline-flex;align-items:center;gap:4px}\n:is(#stz-wrap,#stz-modal) .room.over .rc{color:var(--z-red);font-weight:600}\n:is(#stz-wrap,#stz-modal) .beds{display:flex;gap:4px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .bed{width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--z-faint)}\n:is(#stz-wrap,#stz-modal) .bed.zx{background:var(--z-red);box-shadow:none}\n:is(#stz-wrap,#stz-modal) .bed.d-M,:is(#stz-wrap,#stz-modal) .bed.d-F,:is(#stz-wrap,#stz-modal) .bed.d-Famiglia{box-shadow:none}\n:is(#stz-wrap,#stz-modal) .room ul{list-style:none;margin:0;padding:0;font-size:12px;color:#3A3F47;line-height:1.6}\n:is(#stz-wrap,#stz-modal) .room .posti{margin-top:auto;display:flex;align-items:center;gap:4px;font-size:12px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .room .posti input{width:16px;border:none;background:transparent;padding:0;font-size:12px;color:var(--z-ink);text-align:left;border-radius:4px;-moz-appearance:textfield}\n:is(#stz-wrap,#stz-modal) .room .posti input::-webkit-inner-spin-button{display:none}\n:is(#stz-wrap,#stz-modal) .room .posti input:focus{outline:1.5px solid var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .zedit{background:var(--z-soft);border-radius:12px;padding:16px}\n:is(#stz-wrap,#stz-modal) .room.shut{background:#fff;box-shadow:inset 0 0 0 1px var(--z-line)}\n:is(#stz-wrap,#stz-modal) .room.shut .rn{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .closed{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:500;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .bed.off{box-shadow:none;background:var(--z-line)}\n:is(#stz-wrap,#stz-modal) .room .posti{justify-content:space-between}\n:is(#stz-wrap,#stz-modal) .lockb{border:none;background:none;padding:0;cursor:pointer;color:var(--z-faint);display:inline-flex;align-items:center;gap:3px;font-size:12px}\n:is(#stz-wrap,#stz-modal) .room:hover .lockb{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .lockb:hover{color:var(--z-ink)!important}\n:is(#stz-wrap,#stz-modal) .lockb svg{width:17px;height:17px}\n:is(#stz-wrap,#stz-modal) .room .rt .lockb{padding:2px}\n:is(#stz-wrap,#stz-modal) .lockb[data-swap]{position:relative;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .lockb[data-swap]::after{content:'';position:absolute;inset:-12px -3px -9px -20px}\n:is(#stz-wrap,#stz-modal) .eposti select{border:none;background:var(--z-soft);border-radius:6px;height:28px;font-size:12px;padding:0 4px;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .zedit .in{background:#fff}\n#stz-modal{position:fixed;inset:0;z-index:60;background:rgba(22,24,29,.35);display:none;align-items:flex-start;justify-content:center;padding:8vh 16px 16px;overflow:auto}\n#stz-modal.show{display:flex}\n#stz-modal .mbox{background:#fff;border-radius:14px;width:100%;max-width:480px;padding:22px;display:flex;flex-direction:column;gap:14px;box-shadow:0 20px 50px rgba(0,0,0,.18)}\n#stz-modal .mbox h2{margin:0;font-size:19px}\n#stz-modal .mbox .in,#stz-modal .mbox .sel{width:100%;box-sizing:border-box}\n#stz-modal .mbox .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n#stz-modal .mbox .acts{display:flex;gap:10px;align-items:center;justify-content:flex-end;flex-wrap:wrap}\n#stz-modal .mbox .zerr{color:var(--z-red);font-size:13px;margin:0}\n#stz-modal .plist{display:flex;flex-direction:column;max-height:46vh;overflow:auto;border:1px solid var(--z-line);border-radius:10px}\n#stz-modal .plist button{display:flex;align-items:center;gap:8px;border:none;border-top:1px solid var(--z-line);background:#fff;padding:10px 12px;text-align:left;cursor:pointer;font:inherit}\n#stz-modal .plist button:first-child{border-top:none}\n#stz-modal .plist button:hover{background:var(--z-soft)}\n#stz-modal .plist small{margin-left:auto;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .abb-b{font-size:12px;text-decoration:underline;margin-left:4px}\n:is(#stz-wrap,#stz-modal) .c-ed{width:30px;text-align:right}\n:is(#stz-wrap,#stz-modal) .sx-bar{display:flex;gap:8px;align-items:center}\n:is(#stz-wrap,#stz-modal) .sx-q{flex:1;min-width:0;max-width:360px;height:38px;border-radius:10px;background:var(--z-soft);display:flex;align-items:center;gap:8px;padding:0 10px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .sx-q input{flex:1;min-width:0;border:none;background:none;outline:none;height:100%;color:var(--z-ink);padding:0}\n:is(#stz-wrap,#stz-modal) .sx-ib{position:relative;width:38px;height:38px;flex:none;border:none;border-radius:50%;background:var(--z-soft);display:inline-grid;place-items:center;cursor:pointer;color:var(--z-ink);padding:0}\n:is(#stz-wrap,#stz-modal) .sx-ib svg{width:18px;height:18px;vertical-align:0}\n:is(#stz-wrap,#stz-modal) .sx-ib.k{background:var(--z-ink);color:#fff}\n:is(#stz-wrap,#stz-modal) .sx-ib.sel{box-shadow:inset 0 0 0 1.5px var(--z-ink)}\n:is(#stz-wrap,#stz-modal) .sx-ib.red{background:var(--z-redsoft);color:var(--z-red)}\n:is(#stz-wrap,#stz-modal) .sx-ib.w{background:#fff}\n:is(#stz-wrap,#stz-modal) .sx-ib .sx-n{position:absolute;top:-3px;right:-3px;min-width:17px;height:17px;border-radius:9px;background:var(--z-ink);color:#fff;font-size:10px;font-weight:600;display:grid;place-items:center;padding:0 4px}\n:is(#stz-wrap,#stz-modal) .sx-pills{display:flex;gap:6px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .sx-pill{border:none;border-radius:999px;padding:7px 12px;background:var(--z-soft);color:#3A3F47;display:inline-flex;align-items:center;gap:6px;font-size:13px;cursor:pointer}\n:is(#stz-wrap,#stz-modal) .sx-pill svg{width:15px;height:15px;vertical-align:0}\n:is(#stz-wrap,#stz-modal) .sx-pill.on{background:var(--z-ink);color:#fff}\n:is(#stz-wrap,#stz-modal) .sx-pill.amb:not(.on){color:var(--z-amber)}\n:is(#stz-wrap,#stz-modal) .sx-pill.off{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .sx-ist{align-items:center}\n:is(#stz-wrap,#stz-modal) .sx-ist>span{display:inline-flex;align-items:center;gap:5px}\n:is(#stz-wrap,#stz-modal) .sx-ist b{margin-right:0}\n:is(#stz-wrap,#stz-modal) .sx-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}\n:is(#stz-wrap,#stz-modal) table.isc td{font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) table.isc .sx-nm{position:sticky;left:0;background:#fff;z-index:1;padding-right:18px}\n:is(#stz-wrap,#stz-modal) table.isc th.sx-nm{display:flex;gap:12px}\n:is(#stz-wrap,#stz-modal) table.isc td.sx-nm{cursor:pointer}\n:is(#stz-wrap,#stz-modal) .sx-who{display:inline-flex;align-items:center;gap:9px;font-weight:500;white-space:nowrap}\n:is(#stz-wrap,#stz-modal) table.isc td.sx-nm:hover .sx-who span:last-child{text-decoration:underline}\n:is(#stz-wrap,#stz-modal) table.isc .sx-c{text-align:center;padding-left:6px;padding-right:6px}\n:is(#stz-wrap,#stz-modal) .sx-rs{position:relative;display:inline-grid;place-items:center;min-width:38px;height:32px;padding:0 7px;border-radius:9px;background:var(--z-soft);font-weight:600;font-size:15px;cursor:pointer;font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .sx-rs.no{color:var(--z-faint);font-weight:400}\n:is(#stz-wrap,#stz-modal) .sx-rs.over{background:var(--z-redsoft);color:var(--z-red)}\n:is(#stz-wrap,#stz-modal) .sx-rs select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:none;font-size:16px}\n:is(#stz-wrap,#stz-modal) .sx-rs select:disabled{cursor:default}\n:is(#stz-wrap,#stz-modal) .sx-rs.big{min-width:46px;height:40px;font-size:19px;background:#fff}\n:is(#stz-wrap,#stz-modal) .sx-pv{font-size:13px;white-space:nowrap}\n:is(#stz-wrap,#stz-modal) .sx-num{display:inline-grid;place-items:center;min-width:30px;height:26px;padding:0 6px;border-radius:8px;background:#fff;font-weight:600;font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .sx-sort{display:flex;gap:16px;align-items:center;font-size:12px;color:var(--z-muted);text-transform:uppercase;letter-spacing:.05em}\n:is(#stz-wrap,#stz-modal) .sx-list{display:flex;flex-direction:column;margin-top:-4px}\n:is(#stz-wrap,#stz-modal) .sx-row{display:flex;align-items:center;gap:12px;padding:13px 2px;border-top:1px solid var(--z-line)}\n:is(#stz-wrap,#stz-modal) .sx-rmain{flex:1;min-width:0;display:flex;align-items:center;gap:12px;border:0;background:none;padding:0;text-align:left;cursor:pointer;color:inherit;font:inherit}\n:is(#stz-wrap,#stz-modal) .sx-rmain .dot{width:10px;height:10px;flex:none}\n:is(#stz-wrap,#stz-modal) .sx-rt{display:flex;flex-direction:column;gap:3px;min-width:0}\n:is(#stz-wrap,#stz-modal) .sx-rt b{font-size:17px;font-weight:700;line-height:1.25;letter-spacing:-.01em}\n:is(#stz-wrap,#stz-modal) .sx-rt small{font-size:13px;color:var(--z-muted);line-height:1.35}\n:is(#stz-wrap,#stz-modal) .sx-rmain:hover .sx-rt b{text-decoration:underline}\n:is(#stz-wrap,#stz-modal) .sx-fg{display:inline-flex;align-items:center;justify-content:center;gap:8px;align-self:flex-start;min-height:44px;padding:0 16px;border-radius:12px;background:var(--z-soft);color:var(--z-ink);font-size:14px;font-weight:600;text-decoration:none}\n:is(#stz-wrap,#stz-modal) .sx-fg svg{width:18px;height:18px}\n@media (max-width:760px){:is(#stz-wrap,#stz-modal) .sx-fg{align-self:stretch}}\n:is(#stz-wrap,#stz-modal) .sx-nota{display:block;flex:0 1 36%;min-width:0;height:38px;margin:0;padding:8px 11px;border:1px solid transparent;border-radius:10px;background:var(--z-soft);font:inherit;font-size:14px;line-height:1.45;color:var(--z-ink);resize:none;overflow:hidden;white-space:pre-wrap;overflow-wrap:anywhere}\n:is(#stz-wrap,#stz-modal) .sx-nota::placeholder{color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) textarea.sx-nota:focus{outline:none;border-color:var(--z-ink);background:#fff}\n:is(#stz-wrap,#stz-modal) .sx-nota.ro{height:auto}\n:is(#stz-wrap,#stz-modal) .sx-nota.big{width:100%;background:#fff}\n@media (max-width:760px){:is(#stz-wrap,#stz-modal) .sx-row{flex-wrap:wrap;row-gap:8px}\n:is(#stz-wrap,#stz-modal) .sx-row .sx-nota{order:9;flex:0 0 calc(100% - 22px);margin-left:22px;font-size:16px}\n:is(#stz-wrap,#stz-modal) .sx-nota.big{font-size:16px}}\n:is(#stz-wrap,#stz-modal) .sx-rpv{font-size:12px;color:var(--z-muted);text-align:right;max-width:96px;line-height:1.2;flex:none}\n:is(#stz-wrap,#stz-modal) .sx-rs.row{min-width:44px;height:38px;font-size:17px;flex:none}\n:is(#stz-wrap,#stz-modal) .sx-dots{display:inline-flex;gap:4px;margin-left:8px;vertical-align:3px}\n:is(#stz-wrap,#stz-modal) .room .rt{gap:6px}\n:is(#stz-wrap,#stz-modal) .room .rc{margin-left:auto}\n:is(#stz-wrap,#stz-modal) .sx-sh{display:flex;flex-direction:column;gap:14px}\n:is(#stz-wrap,#stz-modal) .sx-top{display:flex;align-items:center;gap:12px}\n:is(#stz-wrap,#stz-modal) .sx-top .dot{width:12px;height:12px}\n:is(#stz-wrap,#stz-modal) .sx-top h2{flex:1;margin:0;line-height:1.2}\n:is(#stz-wrap,#stz-modal) .sx-sub{display:block;font-size:13px;color:var(--z-muted);font-weight:400;margin-top:3px;letter-spacing:0}\n:is(#stz-wrap,#stz-modal) .sx-inf{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n:is(#stz-wrap,#stz-modal) .sx-inf div{background:var(--z-soft);border-radius:12px;padding:9px 11px;display:flex;align-items:center;gap:9px;min-width:0}\n:is(#stz-wrap,#stz-modal) .sx-inf svg{width:18px;height:18px;flex:none;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .sx-inf span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n:is(#stz-wrap,#stz-modal) .sx-box{background:var(--z-soft);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:9px}\n:is(#stz-wrap,#stz-modal) .sx-hd{font-size:12px;color:var(--z-muted);display:flex;align-items:center;gap:6px}\n:is(#stz-wrap,#stz-modal) .sx-room{display:flex;align-items:center;gap:10px}\n:is(#stz-wrap,#stz-modal) .sx-room .sx-pv{background:#fff;border-radius:9px;padding:0 10px;height:40px;display:inline-grid;place-items:center;font-weight:500}\n:is(#stz-wrap,#stz-modal) .sx-pl{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n:is(#stz-wrap,#stz-modal) .sx-pl>svg{width:16px;height:16px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .sx-pp{display:inline-flex;align-items:center;gap:6px;background:#fff;border-radius:999px;padding:4px 10px;font-size:13px}\n:is(#stz-wrap,#stz-modal) .sx-note{font-size:12px;color:var(--z-muted)}\n:is(#stz-wrap,#stz-modal) .sx-acts{display:flex;gap:8px}\n:is(#stz-wrap,#stz-modal) .sx-acts .btn{flex:1;height:44px;justify-content:center;border-radius:12px}\n:is(#stz-wrap,#stz-modal) .sx-acts .sx-ib{width:44px;height:44px;border-radius:12px}\n@media (max-width:760px){:is(#stz-wrap,#stz-modal) .stats{gap:6px 14px;font-size:12px}\n:is(#stz-wrap,#stz-modal) .zhead .btn{height:32px}\n:is(#stz-wrap,#stz-modal) .in,:is(#stz-wrap,#stz-modal) .sel,:is(#stz-wrap,#stz-modal) select,:is(#stz-wrap,#stz-modal) input{font-size:16px}\n:is(#stz-wrap,#stz-modal) .row{gap:10px}\n:is(#stz-wrap,#stz-modal) .row .fld{flex:1 1 calc(50% - 10px);min-width:0}\n:is(#stz-wrap,#stz-modal) .row .fld .in,:is(#stz-wrap,#stz-modal) .row .fld .sel,:is(#stz-wrap,#stz-modal) .fld input,:is(#stz-wrap,#stz-modal) .fld select{width:100%!important}\n:is(#stz-wrap,#stz-modal) .row .fld[style*=\"margin-left:auto\"]{margin-left:0!important;flex-basis:100%}\n:is(#stz-wrap,#stz-modal) .chips{overflow-x:auto;flex-wrap:nowrap;-webkit-overflow-scrolling:touch}\n:is(#stz-wrap,#stz-modal) .zchip{flex:none}\n:is(#stz-wrap,#stz-modal) .sx-q{max-width:none}\n#stz-modal{align-items:flex-end;padding:0}\n#stz-modal .mbox{max-width:none;border-radius:22px 22px 0 0;max-height:92vh;overflow:auto;padding-bottom:calc(22px + env(safe-area-inset-bottom))}\n:is(#stz-wrap,#stz-modal) .pbody .row.sx-act .sel{flex:1 1 auto;min-width:0}\n:is(#stz-wrap,#stz-modal) .tabs{overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch}\n:is(#stz-wrap,#stz-modal) .tabs button{flex:none}\n:is(#stz-wrap,#stz-modal) .phead{grid-template-columns:1fr auto auto;gap:6px 10px;padding:12px 0}\n:is(#stz-wrap,#stz-modal) .phead .pmates{grid-column:1/-1;order:5;font-size:13px;gap:2px 12px}\n:is(#stz-wrap,#stz-modal) .pbody{padding:12px;margin:0 -4px 14px}\n:is(#stz-wrap,#stz-modal) .pbody thead{display:none}\n:is(#stz-wrap,#stz-modal) .pbody table,:is(#stz-wrap,#stz-modal) .pbody tbody{display:block}\n:is(#stz-wrap,#stz-modal) .pbody tbody tr{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:10px 0;border-bottom:1px solid #E8E9EC}\n:is(#stz-wrap,#stz-modal) .pbody td{display:block;padding:0;border:none}\n:is(#stz-wrap,#stz-modal) .pbody td:nth-child(2){flex:1 1 auto}\n:is(#stz-wrap,#stz-modal) .pbody td:nth-child(3),:is(#stz-wrap,#stz-modal) .pbody td:nth-child(4){flex-basis:100%;padding-left:26px;font-size:12px}\n:is(#stz-wrap,#stz-modal) .pbody td:nth-child(5){margin-left:auto}\n:is(#stz-wrap,#stz-modal) .pbody .row .sel,:is(#stz-wrap,#stz-modal) .pbody .row .btn{flex:1 1 100%}\n:is(#stz-wrap,#stz-modal) .pbody .row > span[style*=\"flex:1\"]{display:none}\n:is(#stz-wrap,#stz-modal) .legend{gap:6px 12px}\n:is(#stz-wrap,#stz-modal) .pbody td.m-hide{display:none}\n:is(#stz-wrap,#stz-modal) .pavh{gap:8px 10px}\n:is(#stz-wrap,#stz-modal) .pavh h2{flex:1 1 auto;font-size:19px}\n:is(#stz-wrap,#stz-modal) .pavh .sum{margin-left:0}\n:is(#stz-wrap,#stz-modal) .rooms{grid-template-columns:repeat(2,minmax(0,1fr))}\n:is(#stz-wrap,#stz-modal) .zedit .row .fld{flex-basis:100%}\n:is(#stz-wrap,#stz-modal) .zedit .row .btn{flex:1}\n:is(#stz-wrap,#stz-modal) .eposti{grid-template-columns:1fr}}\n:is(#stz-wrap,#stz-modal) .sx-dash{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}\n:is(#stz-wrap,#stz-modal) .sx-dt{background:var(--z-soft);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;min-width:0}\n:is(#stz-wrap,#stz-modal) .sx-dt span{font-size:13px;color:var(--z-muted);display:inline-flex;align-items:center;gap:6px;white-space:nowrap}\n:is(#stz-wrap,#stz-modal) .sx-dt b{font-size:26px;font-weight:700;line-height:1.1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n:is(#stz-wrap,#stz-modal) .sx-dt b small{font-size:13px;font-weight:500;color:var(--z-muted);letter-spacing:0}\n:is(#stz-wrap,#stz-modal) .sx-dt.tot{background:var(--z-ink);color:#fff}\n:is(#stz-wrap,#stz-modal) .sx-dt.tot span{color:rgba(255,255,255,.7)}\n@media (max-width:760px){:is(#stz-wrap,#stz-modal) .sx-dash{grid-template-columns:repeat(2,minmax(0,1fr))}\n:is(#stz-wrap,#stz-modal) .sx-dt.tot{grid-column:1/-1;flex-direction:row;align-items:baseline;justify-content:space-between}\n:is(#stz-wrap,#stz-modal) .sx-dt:last-child:nth-child(even){grid-column:1/-1}}\n#stz-main .room{display:flex;flex-direction:column;gap:10px;border-radius:20px;padding:12px}\n#stz-main .room .rt{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin:0}\n#stz-main .room .rn{font-size:26px;line-height:1;font-weight:900;letter-spacing:-.04em;padding-top:4px;min-width:0}\n#stz-main .room .rn em{display:block;margin-top:6px;font-size:12.5px;line-height:1.15;font-weight:500;letter-spacing:0;color:var(--z-muted)}\n#stz-main .room.over .rn em{color:#C40018}\n#stz-main .rpo{flex:none;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:64px;min-height:48px;padding:6px 9px;border-radius:14px;background:#E6E8EC;color:#0B0B0D}\n#stz-main .rpo b{font-size:19px;line-height:1;font-weight:900;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n#stz-main .rpo small{font-size:14px;font-weight:700;color:inherit!important;opacity:.7}\n#stz-main .rpo i{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;max-width:57px}\n#stz-main .rpo u{width:7px;height:7px;border-radius:50%;border:1.5px solid #7C818A;box-sizing:border-box;text-decoration:none}\n#stz-main .rpo u.si{border-color:currentColor;background:currentColor}\n#stz-main .rpo.libera u.d-M{border-color:#3B82F6;background:#3B82F6}#stz-main .rpo.libera u.d-F{border-color:#EC4899;background:#EC4899}\n#stz-main .rpo.piena{background:#0B0B0D;color:#fff}#stz-main .rpo.over{background:#E0001B;color:#fff}\n#stz-main .room.shut:not(.over) .rpo{opacity:.55}\n#stz-main .room ul{margin:0}\n#stz-main .room .ra{display:flex;justify-content:flex-end;gap:4px;margin-top:auto}\n#stz-main .room.vuota{position:relative}#stz-main .room.vuota .ra{position:absolute;right:80px;top:20px;margin:0}\n#stz-main .room .ra .lockb{width:32px;height:32px;display:grid;place-items:center;border-radius:10px;margin:0}\n";document.head.appendChild(st);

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
  down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.3.1 4 1.6 4.5 4.3"/>',
  heart:'<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  filter:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  foglio:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 12.5h7v5h-7zM12 12.5v5M8.5 15h7"/>',
  cols:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M9.5 5v14M14.5 5v14"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x:'<path d="M7 7l10 10M17 7L7 17"/>',
  bedoff:'<path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><path d="M3 3l18 18"/>',
  swap:'<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
  copy:'<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  tri:'<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2v.1"/>',
  pen:'<path d="M5 19h3.5L19 8.5 15.5 5 5 15.5z"/>',
  church:'<path d="M12 3v4M10 5h4M6 21V11l6-4 6 4v10M10 21v-4a2 2 0 0 1 4 0v4"/>',
  pin:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  aout:'<path d="M7 17L17 7M9 7h8v8"/>',
  ain:'<path d="M17 7L7 17M15 17H7V9"/>'
};
const COL={ok:'var(--z-green)',no:'var(--z-red)',wait:'var(--z-faint)',warn:'var(--z-red)',fix:'var(--z-muted)',ask:'var(--z-amber)'};
const ic=(k,title,cls='s')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="${COL[k]||'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${title?` aria-label="${esc(title)}"`:' aria-hidden="true"'}>${title?`<title>${esc(title)}</title>`:''}${SVG[k]}</svg>`;
const dot=(c,t)=>`<span class="dot d-${c}"${t?` title="${esc(t)}"`:''}></span>`;
/* ---------- dati: arrivano dal foglio Google tramite lo script ---------- */
const CAT={M:'Maschi',F:'Femmine',Famiglia:'Famiglie'};
let ABB=[],iscritti=[],prefs=[],padiglioni=[],stanze=[],padid=0,loaded=false,loadError='',pending=0,lastSync=null,wseq=0,needRender=false;
/* chiave di una persona, uguale a quella dello script */
const pkey=(n,c)=>(String(n||'').trim()+'|'+String(c||'').trim()).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ');
/* ridisegna solo quando non stai scegliendo da un menu o scrivendo: altrimenti aspetta */
function uiBusy(){const a=document.activeElement;return !!(a&&a.closest&&a.closest('#stz-main')&&/INPUT|SELECT|TEXTAREA/.test(a.tagName));}
function softRender(){if(uiBusy()){needRender=true;return;}needRender=false;render();}
document.addEventListener('focusout',()=>setTimeout(()=>{if(needRender&&!uiBusy())softRender();},0));
const ids={};let nextId=0;const idOf=k=>ids[k]||(ids[k]=++nextId); // id stabili tra un aggiornamento e l'altro
const roomById=id=>stanze.find(s=>s.id===String(id));
function applyData(d){
  iscritti=d.iscritti.map(p=>({...p,id:idOf('P:'+p.key)}));
  prefs=d.preferenze.map(p=>({...p,id:idOf('R:'+p.uid)}));
  ABB=d.abbinamenti||[];noteOk=!!d.note;foglioUrl=/^https:\/\/docs\.google\.com\//.test(d.foglio||'')?d.foglio:'';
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
let KEY='',keyError='',RO=false,LOAD=null; /* LOAD: sola visualizzazione, i dati arrivano dall'app senza la chiave del foglio */
function api(payload){
  if(LOAD)return payload?Promise.reject(new Error('Sola visualizzazione')):LOAD();
  const opt=payload?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),redirect:'follow'}:{redirect:'follow'};
  return fetch(payload?API_URL:API_URL+'?api=data&k='+encodeURIComponent(KEY),opt).then(r=>r.json()).then(j=>{if(!j.ok)throw new Error(j.error||'Errore');return j.data;});
}
function badKey(err){if(String((err&&err.message)||err).indexOf('CHIAVE_NON_VALIDA')<0)return false;
  loaded=false;loadError='La chiave del pannello non è più valida: chiedi a Gian di aggiornare lo strumento.';render();return true;}
const ACT={assign:a=>({list:a}),deletePref:a=>({uid:a}),saveStruttura:a=>({struttura:a}),nota:a=>a};
/* La modifica è già visibile; poi arrivano dal foglio i dati aggiornati. */
function server(fn,arg,okMsg){
  pending++;wseq++;status();
  api({action:fn,k:KEY,...ACT[fn](arg)})
    .then(d=>{pending--;if(!pending){applyData(d);softRender();}status();if(okMsg)toast(okMsg);})
    .catch(err=>{pending--;status();if(badKey(err))return;toast('Non salvato: '+((err&&err.message)||err));refresh(true);});
}
function refresh(force){
  if(!KEY)return;
  if(!force&&(pending||editPad!==null||($('#stz-modal')&&$('#stz-modal').classList.contains('show'))||document.hidden||/INPUT|SELECT|TEXTAREA/.test((document.activeElement||{}).tagName||'')))return;
  const w=wseq;
  api().then(d=>{if(pending||w!==wseq)return;applyData(d);softRender();status();})
    .catch(err=>{if(badKey(err))return;loadError=(err&&err.message)||String(err);if(!loaded)render();status();});
}
function status(){
  const e=$('#stz-sync');if(!e)return;
  e.innerHTML=pending?'<span class="dot" style="background:var(--z-amber)"></span>Salvataggio…':loadError&&!loaded?'<span class="dot" style="background:var(--z-red)"></span>Foglio non raggiungibile':
    lastSync?`<span class="dot" style="background:var(--z-green)"></span>Aggiornato alle ${lastSync.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}`:'Carico i dati…';
  e.title=e.textContent;e.setAttribute('aria-label',e.textContent);
}
/* ---------- controllo nomi ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length];}
const tcase=s=>String(s==null?'':s).toLocaleLowerCase('it').replace(/(^|[\s'’\-.(])(\p{L})/gu,(m,a,b)=>a+b.toLocaleUpperCase('it'));
const full=p=>tcase(p.nome+' '+p.cognome); /* nomi sempre con le iniziali maiuscole */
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
  if(sel)return `<option value="${s.id}" data-posti="${n}/${s.posti}" selected>Stanza ${s.id}</option>`; // da chiuso mostra solo il numero
  return `<option value="${s.id}">Stanza ${s.id} · ${n}/${s.posti}${d>s.posti?` · over +${d-s.posti}`:d===s.posti&&inc?' · si riempie':''}</option>`;}
function roomOpts(list,inc,selId){ // raggruppate per padiglione
  return padiglioni.map(p=>{const rs=list.filter(s=>s.pad===p.id);if(!rs.length)return '';
    return `<optgroup label="${esc(p.nome)}">${rs.map(s=>opt(s,s.id===selId?0:inc,s.id===selId)).join('')}</optgroup>`;}).join('');
}
function roomTxt(p){
  if(!p||!p.stanza)return '<span class="muted">—</span>';
  const s=roomById(p.stanza),over=s&&stato(s)==='over';
  return `<span class="sx-num"${over?' style="color:var(--z-red)" title="Stanza in over"':''}>${esc(p.stanza)}</span>`;
}
const roOnly=()=>typeof RO!=='undefined'&&RO;
/* numero della stanza che si cambia toccandolo: sotto c'è il menu con le stanze ammesse */
function roomPick(p,cls=''){
  const s=p.stanza&&roomById(p.stanza),over=s&&stato(s)==='over';
  return `<label class="sx-rs ${cls}${p.stanza?'':' no'}${over?' over':''}" title="${p.stanza?'Stanza '+esc(p.stanza)+(over?' (in over)':''):'Senza stanza'}"><span>${p.stanza?esc(p.stanza):'—'}</span><select class="rsel" data-ass="${p.id}" aria-label="Stanza di ${esc(full(p))}"${roOnly()?' disabled':''}><option value="">Nessuna stanza</option>${roomOpts(ammesse(p),1,p.stanza)}</select></label>`;
}
function assegna(p,v){
  p.stanza=v||null;const s=p.stanza&&roomById(p.stanza);render();
  server('assign',[{nome:p.nome,cognome:p.cognome,stanza:p.stanza||''}],s&&stato(s)==='over'?`Stanza ${s.id} in over: ${occ(s.id).length}/${s.posti}`:p.stanza?`${full(p)} → stanza ${p.stanza}`:'Stanza rimossa');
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
    <div class="stats sx-ist"><span title="Preferenze ricevute">${ic('heart','Ricevute')}<b>${prefs.length}</b></span><span title="Da assegnare">${ic('bedoff','Da assegnare')}<b>${daA}</b></span><span title="Nomi da controllare">${ic('tri','Nomi da controllare')}<b class="${dubT?'a':''}">${dubT}</b></span></div></div></div>
  <div style="display:flex;flex-direction:column;gap:6px">
    <div class="sx-pills" style="margin-bottom:6px">${[['tutte','Tutte',''],['da','Da assegnare','bedoff'],['rec','Reciproche','swap'],['dub','Da controllare','tri'],['dop','Inviate 2 volte','copy']].map(([k,l,i])=>`<button type="button" data-pf="${k}" class="sx-pill${pf===k?' on':''}${k==='dub'&&dubT?' amb':''}">${i?ic(i):''}${l}${k==='dub'&&dubT?' · '+dubT:''}</button>`).join('')}</div>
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
      <div class="row sx-act w-only" style="margin-top:14px;align-items:center;flex-wrap:nowrap;gap:8px">
        <select class="sel selroom" style="background:#fff;height:38px" aria-label="Stanza per i selezionati"><option value="">Stanza…</option>${ref?roomOpts(ammesse(ref),1+x.pr.compagni.length):''}</select>
        <button class="sx-ib k" data-assign="${x.pr.id}" title="Assegna i selezionati" aria-label="Assegna i selezionati">${ic('check')}</button>
        <button class="sx-ib w" data-unassign="${x.pr.id}" title="Togli la stanza ai selezionati" aria-label="Togli la stanza ai selezionati">${ic('bedoff')}</button>
        <button class="sx-ib w" data-del="${x.pr.id}" title="Elimina preferenza" aria-label="Elimina preferenza">${ic('trash')}</button>
      </div>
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
/* Scambio di due stanze: tutte le persone della prima passano nella seconda e viceversa. Posti, stato e padiglione restano della stanza.
   Una sola chiamata «assign» con tutte le persone, così sul foglio lo scambio è unico. */
function controllaScambio(a,b){
  const no=[],avv=[];
  if(!a||!b)return{no,avv};
  if(a.id===b.id)return{no:['Scegli due stanze diverse.'],avv};
  const pa=occ(a.id),pb=occ(b.id);if(!pa.length&&!pb.length)no.push('Sono tutte e due vuote.');
  [[pa,b],[pb,a]].forEach(([chi,dove])=>{if(!chi.length)return;
    if(dove.stato==='Non agibile')no.push(`La stanza ${dove.id} non è agibile.`);
    const tipi=padOf(dove).tipi,fuori=[...new Set(chi.map(p=>p.sesso))].filter(s=>!tipi.includes(s));
    if(fuori.length)no.push(`Il padiglione della ${dove.id} non accetta ${fuori.map(s=>(CAT[s]||'chi è senza sesso').toLowerCase()).join(' e ')}.`);
    if(dove.posti&&chi.length>dove.posti)avv.push(`La ${dove.id} va in over: ${chi.length} persone per ${dove.posti} posti.`);});
  return{no,avv};
}
function scambiaModal(id){
  const opz=padiglioni.map(pad=>`<optgroup label="${esc(pad.nome)}">${stanze.filter(s=>s.pad===pad.id).map(s=>`<option value="${esc(s.id)}">${esc(s.id)} · ${occ(s.id).length}/${s.posti||'?'}</option>`).join('')}</optgroup>`).join('');
  modal(`<h2>Scambia due stanze</h2>
    <form id="sw-f" style="display:flex;flex-direction:column;gap:14px">
      <div class="two"><div class="fld"><label for="sw-a">Stanza</label><select class="sel" id="sw-a"><option value="">Scegli</option>${opz}</select></div>
        <div class="fld"><label for="sw-b">Scambia con</label><select class="sel" id="sw-b"><option value="">Scegli</option>${opz}</select></div></div>
      <div id="sw-p" aria-live="polite" style="display:flex;flex-direction:column;gap:12px"></div>
      <p class="zerr"></p>
      <div class="acts"><button type="button" class="btn zghost" data-mclose>Annulla</button><button class="btn" type="submit">Scambia</button></div>
    </form>`,true);
  const A=$('#sw-a'),B=$('#sw-b'),err=$('#stz-mbox .zerr');[A,B].forEach(s=>s.classList.add('kit-skip'));if(id)A.value=id;
  const vedi=()=>{if(!$('#sw-p'))return;const a=roomById(A.value),b=roomById(B.value),{no,avv}=controllaScambio(a,b);
    const chi=(da,to)=>`<div><b>Nella ${esc(to.id)}</b><br>${occ(da.id).map(p=>esc(full(p))).join(', ')||'<span class="muted">Resta vuota</span>'}</div>`;
    $('#sw-p').innerHTML=a&&b&&!no.length?chi(a,b)+chi(b,a)+avv.map(x=>`<div style="color:var(--z-amber)">${esc(x)}</div>`).join(''):'';
    err.textContent=no.join(' ');};
  A.onchange=B.onchange=vedi;vedi();
  /* occupanti freschi dal foglio, se intanto qualcun altro ha cambiato qualcosa */
  const w=wseq;if(!pending)api().then(d=>{if(pending||w!==wseq)return;applyData(d);vedi();}).catch(()=>{});
  $('#sw-f').onsubmit=e=>{e.preventDefault();const a=roomById(A.value),b=roomById(B.value);
    if(!a||!b){err.textContent='Scegli le due stanze.';return;}
    if(controllaScambio(a,b).no.length)return vedi();
    const pa=occ(a.id),pb=occ(b.id);pa.forEach(p=>p.stanza=b.id);pb.forEach(p=>p.stanza=a.id);chiudiModal();render();
    server('assign',[...pa,...pb].map(p=>({nome:p.nome,cognome:p.cognome,stanza:p.stanza})),pa.length&&pb.length?`Stanze ${a.id} e ${b.id} scambiate`:`Stanza ${pa.length?a.id:b.id} spostata nella ${pa.length?b.id:a.id}`);};
}
function vStanze(){
  const tot=stanze.reduce((a,s)=>a+s.posti,0),o=iscritti.filter(p=>p.stanza).length,over=stanze.filter(s=>stato(s)==='over').length;
  return `
  <div class="zhead"><div><h1>Stanze</h1>
    <div class="stats sx-ist"><span title="Stanze">${ic('bed','Stanze')}<b>${stanze.length}</b></span><span title="Posti occupati">${ic('user','Posti occupati')}<b>${o}<span class="muted" style="font-weight:400">/${tot}</span></b></span><span title="Stanze in over">${ic('tri','In over')}<b class="${over?'r':''}">${over}</b></span><span title="Stanze chiuse">${ic('lock','Chiuse')}<b>${stanze.filter(s=>s.stato).length}</b></span></div></div>
    <button type="button" class="sx-ib w-only" data-swap="" title="Scambia due stanze" aria-label="Scambia due stanze" style="margin-left:auto">${ic('swap')}</button>
    <button class="sx-ib k w-only" id="np-add" title="Nuovo padiglione" aria-label="Nuovo padiglione">${ic('plus')}</button></div>
  ${padiglioni.map(pad=>{
    const rs=stanze.filter(s=>s.pad===pad.id),t=rs.reduce((a,s)=>a+s.posti,0),oc=rs.reduce((a,s)=>a+occ(s.id).length,0);
    const editing=editPad===pad.id;
    return `<section class="pav">
      <div class="pavh"><h2>${esc(pad.nome)}<span class="sx-dots">${pad.tipi.map(t=>dot(t,CAT[t])).join('')}</span></h2>
        <span class="sum ztab">${esc(toRanges(rs.map(s=>+s.id))||'—')} · ${oc}/${t}</span>
        ${editing?'':`<button type="button" class="sx-ib w-only" data-edit="${pad.id}" title="Modifica padiglione" aria-label="Modifica padiglione">${ic('pen')}</button>`}</div>
      ${editing?`<div class="zedit"><div class="zchips" style="margin-bottom:12px">${Object.keys(CAT).map(t=>`<button class="zchip${pad.tipi.includes(t)?' on':''}" data-pad="${pad.id}" data-t="${t}">${dot(t)}${CAT[t]}</button>`).join('')}</div><div class="row">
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
        const lk=s.stato==='Non agibile'?'ban':s.stato?'lock':'unlock';
        const n=p.length,po=s.posti||0,cl=st==='over'?'over':po&&n===po?'piena':'libera';
        const nota=st==='over'?`over +${n-po}`:s.stato==='Non agibile'?'non agibile':po&&n===po?'completa':s.stato?'chiusa':po-n===1&&n?'un posto':'';
        const segni=po&&po<=12?`<i>${Array.from({length:po},(_,i)=>`<u class="${i<n?`si d-${p[i].sesso}`:''}"></u>`).join('')}</i>`:'';
        return `<div class="room${st==='over'?' over':''}${s.stato?' shut':''}${!n&&!nota&&String(s.id).length<3?' vuota':''}">
          <div class="rt"><span class="rn">${esc(s.id)}${nota?`<em>${nota}</em>`:''}</span><span class="rpo ${cl}" aria-label="${n} persone su ${po||'?'} posti"><b>${n}<small>/${po||'?'}</small></b>${segni}</span></div>
          ${n?`<ul>${p.map(x=>`<li>${esc(full(x))}</li>`).join('')}</ul>`:''}
          <div class="ra w-only">${n?`<button type="button" class="lockb" data-swap="${esc(s.id)}" title="Scambia con un’altra stanza" aria-label="Scambia la stanza ${esc(s.id)} con un’altra">${ic('swap')}</button>`:''}<button type="button" class="lockb" data-lock="${esc(s.id)}" title="${s.stato?esc(s.stato)+': tocca per riaprire':'Aperta: tocca per segnarla completa'}" aria-label="${s.stato?'Riapri la stanza '+esc(s.id):'Chiudi la stanza '+esc(s.id)}">${ic(lk)}</button></div>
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
const COLS=[['eta','Età'],['citta','Città'],['chiesa','Chiesa'],['pad','Padiglione'],['note','Note']]; /* info sotto il nome e padiglione accanto alla stanza */
const COLS_STORE='wintercamp.stanze.colonne';
let cols=new Set(['eta','citta','chiesa','pad','note']);try{const c=JSON.parse(localStorage.getItem(COLS_STORE)||'null');if(Array.isArray(c)){cols=new Set(c);
  if(!localStorage.getItem(COLS_STORE+'.note')){cols.add('note');localStorage.setItem(COLS_STORE,JSON.stringify([...cols]));}}localStorage.setItem(COLS_STORE+'.note','1');}catch(e){} /* le note si vedono la prima volta anche a chi aveva già scelto le info */
let foglioUrl=''; /* indirizzo del foglio Google, dal servizio dati (versione 8) */
let noteOk=false; /* il servizio dati sa salvare le note (dalla versione 7) */
const notaOn=()=>noteOk&&cols.has('note');
const notaCampo=(p,cls='')=>roOnly()?(p.nota?`<p class="sx-nota ro ${cls}">${esc(p.nota)}</p>`:''):`<textarea class="sx-nota ${cls}" data-nota="${p.id}" rows="1" maxlength="500" placeholder="Nota" aria-label="Nota su ${esc(full(p))}">${esc(p.nota||'')}</textarea>`;
const notaAlta=t=>{t.style.height='auto';t.style.height=Math.max(38,t.scrollHeight+2)+'px';};
const noteAlte=el=>el.querySelectorAll('textarea.sx-nota').forEach(notaAlta);
function salvaNota(id,v){const p=iscritti.find(x=>x.id===id);v=v.trim();if(!p||v===(p.nota||''))return;p.nota=v;server('nota',{nome:p.nome,cognome:p.cognome,nota:v},v?'Nota salvata':'Nota tolta');}
let fq='',fs='',fc='',fci='',fst='',sk=null,sd=1,showF=false,showC=false;
const CMP={nome:(a,b)=>a.nome.localeCompare(b.nome,'it')||a.cognome.localeCompare(b.cognome,'it'),
  cognome:(a,b)=>a.cognome.localeCompare(b.cognome,'it')||a.nome.localeCompare(b.nome,'it'),eta:(a,b)=>(+a.eta||0)-(+b.eta||0)};
function sortB(k,l){const on=sk===k;return `<button class="sortb${on?' on':''}" data-sort="${k}">${l}${on?ic(sd===1?'up':'down',sd===1?'crescente':'decrescente'):''}</button>`;}
/* Dashboard in cima alla lista iscritti: totale, per sesso, età media, città e chiese diverse */
function dashIscritti(){
  const n=c=>iscritti.filter(p=>p.sesso===c).length,fam=n('Famiglia');
  const eta=iscritti.map(p=>parseFloat(String(p.eta).replace(',','.'))).filter(x=>x>0&&x<120);
  const media=eta.length?(eta.reduce((a,x)=>a+x,0)/eta.length).toFixed(1).replace('.',',').replace(/,0$/,''):'—';
  const diversi=k=>new Set(iscritti.map(p=>norm(p[k]||'')).filter(Boolean)).size;
  const t=(l,v,x='')=>`<div class="sx-dt${x}"><span>${l}</span><b>${v}</b></div>`;
  return `<div class="sx-dash" aria-label="Dashboard iscritti">
    ${t('Iscritti',iscritti.length,' tot')}
    ${t(`${dot('M')} Maschi`,n('M'))}${t(`${dot('F')} Femmine`,n('F'))}${fam?t(`${dot('Famiglia')} Famiglie`,fam):''}
    ${t('Età media',media+(eta.length?' <small>anni</small>':''))}${t('Città',diversi('citta'))}${t('Chiese',diversi('chiesa'))}
  </div>`;
}
function vIscritti(){
  const chiese=[...new Set(iscritti.map(p=>p.chiesa).filter(Boolean))].sort(),citta=[...new Set(iscritti.map(p=>p.citta).filter(Boolean))].sort();
  const L=iscritti.filter(p=>(!fq||norm(full(p)).includes(norm(fq))||(notaOn()&&norm(p.nota||'').includes(norm(fq))))&&(!fs||p.sesso===fs)&&(!fc||p.chiesa===fc)&&(!fci||p.citta===fci)&&(!fst||(fst==='con'?p.stanza:!p.stanza)));
  if(sk)L.sort((a,b)=>CMP[sk](a,b)*sd);
  const sel=(id,cur,first,opts)=>`<select class="sel" id="${id}"><option value="">${first}</option>${opts.map(([v,l])=>`<option value="${esc(v)}"${cur===v?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
  const ass=iscritti.filter(p=>p.stanza).length,nF=[fs,fc,fci,fst].filter(Boolean).length;
  const cnt={};iscritti.forEach(p=>cnt[p.key]=(cnt[p.key]||0)+1);const dup=iscritti.filter(p=>cnt[p.key]>1);
  const noSex=iscritti.filter(p=>!p.sesso);
  return `
  ${foglioUrl?`<a class="sx-fg w-only" href="${esc(foglioUrl)}" target="_blank" rel="noopener">${ic('foglio')}Apri il foglio Google</a>`:''}
  ${dashIscritti()}
  <div class="zhead"><div><h1>Iscritti</h1>
    <div class="stats sx-ist"><span title="Con stanza / iscritti">${ic('bed','Con stanza')}<b>${ass}<span class="muted" style="font-weight:400">/${iscritti.length}</span></b></span>
      ${dup.length?`<span title="Nome ripetuto: ${esc([...new Set(dup.map(full))].join(', '))}" style="color:var(--z-amber)">${ic('ask')} ${dup.length} ripetuti</span>`:''}${noSex.length?`<span title="Senza sesso valido: ${esc(noSex.map(full).join(', '))}" style="color:var(--z-amber)">${ic('ask')} ${noSex.length} senza sesso</span>`:''}</div></div></div>
  <div class="sx-bar"><div class="sx-q">${ic('search')}<input id="fq" placeholder="Cerca" value="${esc(fq)}" aria-label="Cerca per nome o cognome" autocomplete="off"></div>
    <button type="button" class="sx-ib${showF?' sel':''}" data-tog="f" title="Filtri" aria-label="Filtri">${ic('filter')}${nF?`<span class="sx-n">${nF}</span>`:''}</button>
    <button type="button" class="sx-ib${showC?' sel':''}" data-tog="c" title="Info da mostrare" aria-label="Info da mostrare">${ic('cols')}</button>
    <button type="button" class="sx-ib k w-only" id="isc-add" title="Aggiungi iscritto" aria-label="Aggiungi iscritto">${ic('plus')}</button></div>
  ${showF?`<div class="row">
    <div class="fld"><label for="fs">Sesso</label>${sel('fs',fs,'Tutti',Object.keys(CAT).map(t=>[t,CAT[t]]))}</div>
    <div class="fld"><label for="fc">Chiesa</label>${sel('fc',fc,'Tutte',chiese.map(c=>[c,c]))}</div>
    <div class="fld"><label for="fci">Città</label>${sel('fci',fci,'Tutte',citta.map(c=>[c,c]))}</div>
    <div class="fld"><label for="fst">Stanza</label>${sel('fst',fst,'Tutti',[['senza','Senza stanza'],['con','Con stanza']])}</div>
    ${nF?'<button type="button" class="lnk" data-fclear="1" style="height:34px">Azzera filtri</button>':''}</div>`:''}
  ${showC?`<div class="sx-pills">${COLS.filter(([k])=>k!=='note'||noteOk).map(([k,l])=>`<button type="button" class="sx-pill${cols.has(k)?' on':' off'}" data-col="${k}">${cols.has(k)?ic('check'):''}${l}</button>`).join('')}</div>`:''}
  <div class="sx-sort"><span>Ordina</span>${sortB('nome','Nome')}${sortB('cognome','Cognome')}${sortB('eta','Età')}</div>
  <div class="sx-list">${L.map(p=>{const s=p.stanza&&roomById(p.stanza);
    const sub=[cols.has('eta')&&p.eta!==''?p.eta+' anni':'',cols.has('citta')?p.citta:'',cols.has('chiesa')?p.chiesa:''].filter(Boolean);
    return `<div class="sx-row"><button type="button" class="sx-rmain" data-scheda="${p.id}" title="Apri la scheda di ${esc(full(p))}">${dot(p.sesso,catLabel(p.sesso))}<span class="sx-rt"><b>${esc(full(p))}</b>${sub.length?`<small>${esc(sub.join(' · '))}</small>`:''}</span></button>${notaOn()?notaCampo(p):''}${cols.has('pad')&&s?`<span class="sx-rpv">${esc(padOf(s).nome)}</span>`:''}${roomPick(p,'row')}</div>`;}).join('')}</div>
  ${L.length?'':'<p class="muted" style="margin:0">Nessun iscritto con questi filtri.</p>'}
  ${L.length!==iscritti.length?`<p class="small muted" style="margin:0">${L.length} di ${iscritti.length}</p>`:''}`;
}

/* ---------- scheda dell'iscritto ---------- */
function schedaModal(p){
  p=iscritti.find(x=>x.id===p.id);if(!p)return chiudiModal();
  const s=p.stanza&&roomById(p.stanza),altri=s?occ(s.id).filter(x=>x.id!==p.id).length:0,liberi=s&&s.posti?s.posti-occ(s.id).length:null;
  const R=resolved();
  const mie=R.filter(x=>x.s.p&&x.s.p.id===p.id);
  const loHanno=R.filter(x=>!(x.s.p&&x.s.p.id===p.id)&&x.mates.some(m=>m.p&&m.p.id===p.id));
  const pp=m=>`<span class="sx-pp">${m.p?dot(m.p.sesso,catLabel(m.p.sesso)):''}${esc(m.p?full(m.p):m.raw)}${m.st!=='ok'?' '+ic(m.st,m.nota):''}</span>`;
  const recT={ok:'Ricambia',no:'Non ricambia',wait:'Non ha ancora inviato'};
  const mieH=mie.map(x=>`<div class="sx-pl">${ic('aout','Ha chiesto')}${x.mates.map(m=>{const r=reciproca(R,x,m);return pp(m)+(r!=='na'?ic(r,recT[r]):'');}).join('')||'<span class="sx-note">nessun nome</span>'}</div>`).join('');
  const lhH=loHanno.map(x=>{const m=x.mates.find(m=>m.p&&m.p.id===p.id);return `<div class="sx-pl">${ic('ain','L\u2019ha chiesto/a')}${pp(x.s)}${m.st!=='ok'?`<span class="sx-note">scritto «${esc(m.raw)}»${m.man?', abbinato a mano':''}</span>`:''}</div>`;}).join('');
  const info=[['church',p.chiesa,'Chiesa'],['pin',p.citta,'Città']].filter(x=>x[1]);
  modal(`<div class="sx-sh">
    <div class="sx-top">${dot(p.sesso,catLabel(p.sesso))}<h2>${esc(full(p))}<span class="sx-sub">${esc([catLabel(p.sesso),p.eta!==''?p.eta+' anni':''].filter(Boolean).join(' · '))}</span></h2><button type="button" class="sx-ib" data-mclose title="Chiudi" aria-label="Chiudi">${ic('x')}</button></div>
    ${info.length?`<div class="sx-inf">${info.map(([i,v,t])=>`<div title="${t}">${ic(i,t)}<span>${esc(v)}</span></div>`).join('')}</div>`:''}
    <div class="sx-box"><div class="sx-hd">${ic('bed')}Sistemazione</div>
      <div class="sx-room">${s?`<span class="sx-pv">${esc(padOf(s).nome)}</span>`:''}${roomPick(p,'big')}<span class="sx-note" style="flex:1">${s?(altri?`con ${altri} ${altri===1?'altra persona':'altre persone'}`:'da solo/a')+(liberi!==null?` · ${liberi<0?`over di ${-liberi}`:liberi===1?'1 posto libero':liberi+' posti liberi'}`:''):(roOnly()?'Senza stanza':'Senza stanza: tocca il trattino per assegnarla')}</span></div></div>
    ${noteOk&&(p.nota||!roOnly())?`<div class="sx-box"><div class="sx-hd">${ic('pen')}Note</div>${notaCampo(p,'big')}</div>`:''}
    <div class="sx-box"><div class="sx-hd">${ic('heart')}Preferenze</div>
      ${mieH||'<div class="sx-pl">'+ic('aout','Ha chiesto')+'<span class="sx-note">Nessuna preferenza inviata</span></div>'}
      ${lhH||'<div class="sx-pl">'+ic('ain','L\u2019ha chiesto/a')+'<span class="sx-note">Nessuno l\u2019ha indicato/a</span></div>'}</div>
    <div class="sx-acts w-only"><button type="button" class="btn zghost" id="sc-ed">${ic('pen')} Modifica</button><button type="button" class="sx-ib red" id="sc-del" title="Elimina iscritto" aria-label="Elimina iscritto">${ic('trash')}</button></div>
  </div>`,true);
  const box=$('#stz-mbox');
  const nt=box.querySelector('textarea.sx-nota');if(nt){notaAlta(nt);nt.oninput=()=>notaAlta(nt);nt.onchange=()=>{salvaNota(p.id,nt.value);render();};}
  box.querySelector('.rsel').onchange=e=>{assegna(p,e.target.value);schedaModal(p);};
  if(!roOnly()){$('#sc-ed').onclick=()=>iscrittoModal(p);$('#sc-del').onclick=()=>eliminaIscritto(p);}
}
async function eliminaIscritto(p){
  if(inAttesa(p))return;
  if(!(await KIT.ask(`Eliminare ${full(p)}?

${p.stanza?`Perderà la stanza ${p.stanza}. `:''}Nel foglio la riga resta, segnata come «Eliminato».`,{ok:'Elimina'})))return;
  salvaPassi([{action:'deleteIscritto',orig:{row:p.row,key:p.key}}],`${full(p)} eliminato`,()=>{iscritti=iscritti.filter(x=>x!==p);});
}

/* ---------- render & eventi ---------- */
/* ---------- finestre: abbina un nome scritto a un iscritto, aggiungi o modifica un iscritto ---------- */
function modal(html,noFocus){if(!$('#stz-modal'))document.body.insertAdjacentHTML('beforeend','<div class="modal" id="stz-modal" role="dialog" aria-modal="true"><div class="mbox" id="stz-mbox"></div></div>');const m=$('#stz-modal');$('#stz-mbox').innerHTML=html;$('#stz-mbox').querySelectorAll('select').forEach(s=>s.classList.add('kit-skip'));m.classList.add('show');const f=!noFocus&&$('#stz-mbox').querySelector('input,select');if(f)f.focus();}
function chiudiModal(){if(!$('#stz-modal'))return;$('#stz-modal').classList.remove('show');$('#stz-mbox').innerHTML='';}
document.addEventListener('click',e=>{if(e.target.id==='stz-modal'||e.target.closest('#stz-modal [data-mclose]'))chiudiModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&($('#stz-modal')&&$('#stz-modal').classList.contains('show')))chiudiModal();});
/* salva con il servizio dati; più passi uno dopo l'altro (es. aggiungi l'iscritto e poi abbinalo) */
async function salvaPassi(passi,okMsg,locale){
  if(locale){locale();chiudiModal();render();}
  pending++;wseq++;status();
  try{let d;for(const p of passi)d=await api({k:KEY,...p});pending--;if(!pending){applyData(d);softRender();}status();if(!locale)chiudiModal();toast(okMsg);}
  catch(err){pending--;status();if(badKey(err))return chiudiModal();
    if(locale){toast('Non salvato: '+((err&&err.message)||err));return refresh(true);}
    const e=$('#stz-mbox .zerr');if(e)e.textContent=(err&&err.message)||String(err);else toast('Non salvato: '+((err&&err.message)||err));
    const b=$('#stz-mbox [type=submit]');if(b)b.disabled=false;}
}
const abbLocale=(raw,nome,cognome)=>()=>{ABB=ABB.filter(a=>norm(a.scritto)!==norm(raw));if(nome||cognome)ABB.push({scritto:raw,key:pkey(nome,cognome)});};
const inAttesa=p=>{if(p&&p.row==null){toast('Sto ancora salvando questo iscritto: riprova tra un attimo.');return true;}return false;};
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
    salvaPassi([{action:'abbina',scritto:raw,nome:p.nome,cognome:p.cognome}],`«${raw}» abbinato a ${full(p)}`,abbLocale(raw,p.nome,p.cognome));};
  if(cur)$('#abb-del').onclick=()=>salvaPassi([{action:'abbina',scritto:raw,nome:'',cognome:''}],'Abbinamento tolto',abbLocale(raw,'',''));
  $('#abb-new').onclick=()=>{const w=raw.trim().split(/\s+/);iscrittoModal(null,{nome:w[0]||'',cognome:w.slice(1).join(' ')},raw);};
}
function iscrittoModal(p,pre,abbinaA){
  if(inAttesa(p))return;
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
  if(p)$('#isc-del').onclick=()=>eliminaIscritto(p);
  $('#isc-f').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),g=k=>String(f.get(k)||'').trim(),err=$('#stz-mbox .zerr');
    const x={nome:g('nome'),cognome:g('cognome'),sesso:g('sesso'),eta:g('eta'),chiesa:g('chiesa'),citta:g('citta')};
    if(!x.nome||!x.cognome){err.textContent='Scrivi nome e cognome.';return;}
    if(!x.sesso){err.textContent='Scegli il sesso.';return;}
    if(x.eta!==''&&!(+x.eta>=0&&+x.eta<=120)){err.textContent='Età non valida.';return;}
    const k=pkey(x.nome,x.cognome);
    if(iscritti.some(q=>q!==p&&q.key===k)){err.textContent='C\u2019è già un iscritto con questo nome e cognome.';return;}
    e.target.querySelector('[type=submit]').disabled=true;
    const passi=[{action:'saveIscritto',iscritto:x,orig:p?{row:p.row,key:p.key}:null}];
    const abb=abbinaA&&norm(abbinaA)!==norm(x.nome+' '+x.cognome);
    if(abb)passi.push({action:'abbina',scritto:abbinaA,nome:x.nome,cognome:x.cognome});
    const y={...x,eta:x.eta===''?'':+x.eta,key:k};
    salvaPassi(passi,p?'Iscritto aggiornato':'Iscritto aggiunto',()=>{
      if(p)Object.assign(p,y);else iscritti.push({...y,row:null,stanza:null,id:idOf('P:'+k)});
      if(abb)abbLocale(abbinaA,x.nome,x.cognome)();});};
}

let lastHTML='';
function paint(el,html){
  if(html===lastHTML&&el.childElementCount)return;
  const tw=el.querySelector('.sx-tw'),sl=tw?tw.scrollLeft:0;
  el.innerHTML=html;lastHTML=html;noteAlte(el);
  const t2=el.querySelector('.sx-tw');if(t2&&sl)t2.scrollLeft=sl;
}
function render(){
  const r=document.getElementById('stz-main');if(!r)return;
  const tabs=`<div class="stz-top"><div class="stz-tabs" role="tablist">${[['iscritti','Iscritti','users',iscritti.length],['pref','Preferenze','heart',prefs.length],['stanze','Stanze','bed',stanze.length]].filter(x=>!LOAD||x[0]!=='pref').map(([k,l,i,n])=>`<button type="button" role="tab" aria-selected="${view===k}" data-v="${k}" class="${view===k?'on':''}" title="${l}" aria-label="${l}">${ic(i)}${loaded?`<span>${n}</span>`:''}</button>`).join('')}</div><span class="stz-sync" id="stz-sync"></span></div>`;
  if(!loaded){lastHTML='';r.innerHTML=tabs+(loadError?`<p style="margin:0;color:var(--z-z-red)">Dati non raggiungibili: ${esc(loadError)}</p>`:'<p class="muted" style="margin:0">Carico i dati dal foglio…</p>');status();return;}
  paint(r,tabs+'<div class="stz-v">'+(view==='pref'?vPref():view==='stanze'?vStanze():vIscritti())+'</div>');
  r.querySelectorAll('select').forEach(s=>{s.classList.add('kit-skip');if(RO&&(s.matches('.rsel,.selroom')))s.disabled=true;});
  if(RO)r.querySelectorAll('input.selm').forEach(c=>c.disabled=true);
  status();
}
document.addEventListener('click',e=>{
  if(!e.target.closest('#stz-main'))return;
  const t=e.target.closest('button,[data-open],[data-scheda]');if(!t)return;const d=t.dataset;
  if(d.v){view=d.v;return render();}
  if(RO&&!(d.pf!==undefined||d.open||d.sort||d.col||d.scheda||d.tog||d.fclear))return;
  if(d.pf){pf=d.pf;return render();}
  if(d.scheda)return schedaModal(iscritti.find(p=>p.id===+d.scheda));
  if(d.tog){if(d.tog==='f')showF=!showF;else showC=!showC;return render();}
  if(d.fclear){fs=fc=fci=fst='';return render();}
  if(d.abb!==undefined)return abbinaModal(d.abb);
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
  if(d.col){cols.has(d.col)?cols.delete(d.col):cols.add(d.col);try{localStorage.setItem(COLS_STORE,JSON.stringify([...cols]));}catch(err){}return render();}
  if(d.swap!==undefined)return editPad!==null?toast('Salva o annulla prima il padiglione aperto'):scambiaModal(d.swap);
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
  if(d.ass){const p=iscritti.find(x=>x.id===+d.ass);t.blur();return assegna(p,t.value);}
  if(d.nota)return salvaNota(+d.nota,t.value);
  const setters={fs:v=>fs=v,fc:v=>fc=v,fci:v=>fci=v,fst:v=>fst=v};
  if(setters[t.id]){setters[t.id](t.value);render();}
});
document.addEventListener('keydown',e=>{if(e.target.dataset&&e.target.dataset.nota&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();e.target.blur();}}); /* Invio salva, Maiusc+Invio va a capo */
document.addEventListener('input',e=>{if(!e.target.closest('#stz-main'))return;if(e.target.dataset.nota)return notaAlta(e.target);if(e.target.id==='fq'){fq=e.target.value;render();const i=$('#fq');i.focus();i.setSelectionRange(fq.length,fq.length);}});
/* lo strumento dell'app monta il pannello in #stz-main; i dati restano in memoria tra un'apertura e l'altra */
window.StanzeMount=function(o){LOAD=o.load||null;const k=LOAD?'vista':String(o.key||'');if(LOAD&&view==='pref')view='iscritti';if(k!==KEY){KEY=k;loaded=false;loadError='';}RO=!o.edit;
  const w=document.getElementById('stz-wrap');if(w)w.classList.toggle('ro',RO);render();refresh(true);};
setInterval(()=>{if(document.getElementById('stz-main'))refresh();},45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.getElementById('stz-main'))refresh();});

})();
