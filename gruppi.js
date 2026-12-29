/* Gruppi del camp dentro Staff PDG Young: dagli iscritti dello strumento Stanze si scelgono i responsabili,
   poi si assegnano i ragazzi a mano o a caso. Gli iscritti stanno sul foglio Google (stesso servizio delle Stanze);
   responsabili e gruppi stanno nel database (funzione staff_gruppi). */
(function(){
'use strict';
const API='https://script.google.com/macros/s/AKfycbx6vMSd84mS0E5ZxvEfgvJ1Uaxycf1swksgZEZqnHQ-ZFZXRgrVqujTwWf3OFY9a7rM/exec';
const st=document.createElement('style');st.textContent=`
@media (min-width:900px){body[data-g] .app:has(#grp){max-width:1240px!important;width:auto}}
#grp{display:flex;flex-direction:column;gap:16px;min-width:0;--gm:#2F6FEB;--gf:#D6409F;--gx:#8B5CF6}
#grp button,#grp select,#grp input{font:inherit;color:inherit}
#grp .g-st{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:15px;color:var(--mute)}#grp .g-st b{color:var(--ink);font-weight:700}
#grp .g-tb{display:flex;gap:4px;background:var(--card);border-radius:16px;padding:5px}
#grp .g-tb button{flex:1;border:0;background:none;border-radius:12px;min-height:44px;font-weight:600;font-size:15px;color:var(--mute);cursor:pointer}
#grp .g-tb button[aria-selected=true]{background:var(--solid);color:var(--onsolid)}
#grp .g-ac{display:flex;gap:8px;flex-wrap:wrap}
#grp .g-b{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:var(--card);font-weight:700;font-size:14px;cursor:pointer}
#grp .g-b.k{background:var(--solid);color:var(--onsolid)}
#grp .g-fl{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
#grp .g-fl input,#grp .g-fl select{width:100%;min-width:0;height:44px;border:0;border-radius:12px;background:var(--card);padding:0 12px;font-size:16px}
#grp .g-fl .q{grid-column:1/-1}
#grp .g-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(88px + env(safe-area-inset-bottom) * .45);width:min(560px,calc(100% - 20px));z-index:41;background:var(--solid);color:var(--onsolid);border-radius:22px;padding:4px 10px 10px;box-shadow:0 14px 34px -8px rgba(0,0,0,.45);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#grp .g-bar p{grid-column:1/-1;margin:0;display:flex;align-items:center;justify-content:space-between;padding-left:8px;font-size:15px;font-weight:700}
#grp .g-bar button{min-height:50px;border:0;border-radius:14px;background:var(--card);color:var(--ink);padding:6px 8px;font-size:14px;line-height:1.15;font-weight:700;cursor:pointer}
#grp .g-bar p button{min-height:44px;background:none;color:inherit;font-weight:600}
#grp.sl{padding-bottom:130px}
body:has(#grp .g-bar) #toast{bottom:calc(224px + env(safe-area-inset-bottom) * .45)!important;z-index:60}
#grp h2{margin:6px 0 -4px;font-size:20px;text-transform:none;letter-spacing:-.01em;color:var(--ink)}#grp h2::after{display:none}#grp .nm.tk{cursor:pointer}
#grp .g-bx{background:var(--card);border-radius:20px;overflow:clip}
#grp .g-t{width:100%;border-collapse:collapse;font-size:15px}
#grp .g-t th{text-align:left;font-weight:600;font-size:13px;color:var(--mute);padding:6px 8px;white-space:nowrap}
#grp .g-t th button{border:0;background:none;padding:8px 0;font-weight:600;color:inherit;cursor:pointer}#grp .g-t th button.on{color:var(--ink)}
#grp .g-t td{padding:4px 8px;border-top:1px solid var(--line);height:48px}
#grp .g-t tr.on{background:var(--trk)}
#grp .g-t .gk{width:46px;padding:0}#grp .gk label{display:flex;width:46px;height:46px;align-items:center;justify-content:center;cursor:pointer}
#grp input[type=checkbox]{width:20px;height:20px;accent-color:var(--ink);margin:0}
#grp .nm{font-weight:600}#grp .nm small{display:none;font-weight:500;color:var(--mute);font-size:13px}
#grp .dt{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--seg);margin-right:8px;flex:none}#grp .dt.M{background:var(--gm)}#grp .dt.F{background:var(--gf)}#grp .dt.Famiglia{background:var(--gx)}
#grp .cp{border:1.5px solid var(--line);background:none;border-radius:10px;min-height:40px;padding:0 10px;font-size:13px;font-weight:600;color:var(--mute);cursor:pointer;white-space:nowrap}
#grp .cp[aria-pressed=true]{background:var(--solid);border-color:var(--solid);color:var(--onsolid)}
#grp .g-t select{height:40px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);padding:0 8px;font-size:14px;width:100%;max-width:190px}
#grp .g-t select.vuoto{color:var(--mute)}
#grp .g-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(270px,100%),1fr));gap:12px;align-items:start}
#grp .g-c{background:var(--card);border-radius:20px;padding:16px 8px 8px;min-width:0}#grp .g-c.giu{outline:2px solid var(--ink)}
#grp .g-h{display:flex;gap:8px;align-items:flex-start;padding:0 8px 8px}#grp .g-h h3{margin:0;font-size:18px;line-height:1.2;overflow-wrap:anywhere}#grp .g-h p{margin:4px 0 0;font-size:13px;color:var(--mute)}#grp .g-h>div{flex:1;min-width:0}
#grp .g-h button{border:0;background:var(--trk);border-radius:10px;min-height:40px;padding:0 12px;font-size:13px;font-weight:600;cursor:pointer}
#grp .g-m{display:flex;align-items:center;width:100%;min-height:44px;border:0;border-top:1px solid var(--line);background:none;padding:6px 8px;text-align:left;font-size:15px;font-weight:600;cursor:pointer}
#grp .g-m span:nth-child(2){flex:1 0 auto;max-width:72%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#grp .g-m small{color:var(--mute);font-weight:500;font-size:13px;margin-left:8px;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#grp .mt{margin:0;color:var(--mute);font-size:14px}#grp .pd{padding:12px 8px}
#grp :focus-visible{outline:2px solid var(--ink);outline-offset:2px}
#dlg .g-pk{display:flex;flex-direction:column;gap:6px}#dlg .g-pk button{display:flex;justify-content:space-between;gap:10px;align-items:center;min-height:48px;border:1.5px solid var(--line);border-radius:12px;background:none;color:inherit;font:inherit;font-weight:600;padding:0 14px;text-align:left;cursor:pointer}#dlg .g-pk button[aria-pressed=true]{border-color:var(--ink)}#dlg .g-pk small{color:var(--mute);font-weight:500}
#dlg .g-ck{display:flex;gap:10px;align-items:center;min-height:44px;font-weight:600;cursor:pointer}#dlg .g-ck input{width:20px;height:20px;flex:none;accent-color:currentColor}
@media (max-width:760px){#grp .g-t thead,#grp .g-t .hs{display:none}#grp .g-t,#grp .g-t tbody{display:block}#grp .g-t tr{display:grid;grid-template-columns:46px minmax(0,1fr) auto;align-items:center;border-top:1px solid var(--line);padding:6px 10px 8px 0}#grp .g-t tr:first-child{border-top:0}#grp .g-t td{border:0;padding:0;height:auto}#grp .g-t .gk{grid-row:1/3}#grp .g-t .gs{grid-column:2/4;padding-top:6px}#grp .g-t select{max-width:none}#grp .nm small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#grp .nm{min-width:0;padding-right:8px!important}}
`;document.head.appendChild(st);

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const tc=s=>String(s||'').toLocaleLowerCase('it').replace(/(^|[\s'’\-.(])(\p{L})/gu,(m,a,b)=>a+b.toLocaleUpperCase('it'));
const pkey=(n,c)=>(String(n||'').trim()+'|'+String(c||'').trim()).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ');
const luogo=s=>tc(s).replace(/\bPdg\b/g,'PDG');
const CAT={M:'Maschi',F:'Femmine',Famiglia:'Famiglie'};
const caso=n=>{const m=Math.floor(4294967296/n)*n,a=new Uint32Array(1);do crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n};
const mescola=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=caso(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};

let O={},KEY='',CARD='',P=[],by={},rip=0,G={},A={},okP=false,okG=false,errore='',attese=0,seq=0;
let vista='lista',q='',f={sx:'',et:'',ch:'',ci:'',gr:''},ord='nome',dir=1;const sel=new Set();
const $=s=>document.querySelector('#grp '+s);
const full=p=>tc(p.nome+' '+p.cognome),nk=k=>by[k]?full(by[k]):tc(k.replace('|',' '));
const chiaro=p=>!!p&&(p.sesso==='M'||p.sesso==='F');
/* Il gruppo è di maschi o di femmine come il suo responsabile; se per lui non è indicato, vale la scelta fatta alla nomina (s) */
/* uno o due responsabili per gruppo (cap, cap2) */
const caps=g=>[g.cap,g.cap2].filter(Boolean),ng=g=>caps(g).map(nk).join(' e ');
const sg=g=>chiaro(by[g.cap])?by[g.cap].sesso:g.s||'';
const gruppi=()=>Object.entries(G).map(([id,g])=>({id,...g,sx:sg(g)})).sort((a,b)=>(a.sx==='F')-(b.sx==='F')||ng(a).localeCompare(ng(b),'it'));
/* maschi solo con maschi, femmine solo con femmine; chi è «Famiglia» o senza sesso si può mettere solo a mano */
const adatto=(p,g)=>!chiaro(p)||sg(g)===p.sesso;
const capDi=k=>{const e=Object.entries(G).find(([,g])=>caps(g).includes(k));return e?e[0]:''};
const membri=id=>P.filter(p=>A[p.key]===id&&!capDi(p.key));
const senza=()=>P.filter(p=>!capDi(p.key)&&!G[A[p.key]]);
const eta=p=>{const n=parseFloat(String(p.eta).replace(',','.'));return n>0&&n<120?n:null};
const conta=l=>{const m=l.filter(p=>p.sesso==='M').length,w=l.filter(p=>p.sesso==='F').length,e=l.map(eta).filter(x=>x!==null);
 return `${l.length} ${l.length===1?'persona':'persone'}${m&&w?` · ${m} M, ${w} F`:''}${e.length?` · età media ${Math.round(e.reduce((a,b)=>a+b,0)/e.length)}`:''}`};

/* ---------- dati ---------- */
async function foglio(body){if(!KEY){if(body||!O.load)throw new Error('Sola visualizzazione');return O.load()}
 const r=await fetch(body?API:API+'?api=data&k='+encodeURIComponent(KEY),body?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...body,k:KEY}),redirect:'follow'}:{redirect:'follow'});
 const j=await r.json();if(!j.ok)throw new Error(/CHIAVE_NON_VALIDA/.test(j.error||'')?'Il collegamento allo strumento Stanze non è più valido.':j.error||'Foglio non raggiungibile.');return j.data}
function persone(d){by={};rip=0;P=[];d.iscritti.forEach(p=>{const k=p.key||pkey(p.nome,p.cognome);if(by[k]){rip++;return}by[k]={...p,key:k};P.push(by[k])});okP=true;[...sel].forEach(k=>by[k]||sel.delete(k))}
const prendi=d=>{G=d.groups||{};A=d.ass||{};okG=true};
async function carica(){const n=seq;const [a,b]=await Promise.allSettled([foglio(),O.rpc('staff_gruppi',{card:CARD})]);
 errore='';if(a.status==='fulfilled')persone(a.value);else if(!okP)errore=a.reason.message;
 if(b.status==='fulfilled'){if(n===seq&&!attese)prendi(b.value)}else if(!okG)errore=b.reason.message;
 disegna()}
/* La modifica si vede subito; al database vanno solo le differenze, in ordine */
let coda=Promise.resolve();
function salva(g,a,msg,annulla){seq++;attese++;Object.entries(g).forEach(([k,v])=>{if(v)G[k]=v;else delete G[k]});Object.entries(a).forEach(([k,v])=>{if(v)A[k]=v;else delete A[k]});
 Object.keys(A).forEach(k=>{if(!G[A[k]]||capDi(k))delete A[k]});disegna();if(msg)O.avviso(msg,annulla);
 return coda=coda.then(async()=>{try{const d=await O.rpc('staff_gruppi',{card:CARD,groups:g,ass:a});attese--;if(!attese){prendi(d);disegna()}}
  catch(e){attese--;O.avviso('Non salvato: '+(e.message||'riprova'));seq++;if(!attese)carica()}})}
const foto=()=>{const g={...G},a={...A};return ()=>{const dg={},da={};new Set([...Object.keys(g),...Object.keys(G)]).forEach(k=>{if(JSON.stringify(g[k])!==JSON.stringify(G[k]))dg[k]=g[k]||null});
 new Set([...Object.keys(a),...Object.keys(A)]).forEach(k=>{if(a[k]!==A[k])da[k]=a[k]||null});salva(dg,da,'Annullato')}};

/* ---------- azioni ---------- */
const nuovoId=()=>'g'+Date.now().toString(36)+caso(46656).toString(36);
/* k entra come secondo responsabile del gruppo id; se guidava da solo un altro gruppo, i suoi ragazzi passano qui */
function affianca(id,k){const u=foto(),h=capDi(k),g={[id]:{...G[id],cap2:k,s:sg(G[id])}},a={[k]:null};
 if(h&&h!==id){const x=caps(G[h]).filter(c=>c!==k);if(x.length)g[h]={cap:x[0],s:sg(G[h])};else{g[h]=null;membri(h).forEach(p=>a[p.key]=id)}}
 sel.clear();salva(g,a,`${ng(G[id])} e ${nk(k)} guidano insieme`,u)}
function insieme([a,b]){const x=capDi(a),y=capDi(b),lib=g=>g&&!G[g].cap2;if(lib(x))return affianca(x,b);if(lib(y))return affianca(y,a);
 const id=nuovoId(),u=foto();sel.clear();salva({[id]:{cap:a,cap2:b}},{[a]:null,[b]:null},`${nk(a)} e ${nk(b)} guidano insieme`,u)}
const puoInsieme=([a,b])=>{const x=capDi(a),y=capDi(b);return chiaro(by[a])&&chiaro(by[b])&&by[a].sesso===by[b].sesso&&(!x||x!==y)&&!(x&&G[x].cap2)&&!(y&&G[y].cap2)};
function scegliNomina(ks){if(ks.length!==2||!puoInsieme(ks))return nomina(ks);const nuovi=ks.filter(k=>!capDi(k)).length;
 O.sheet('Rendi responsabili',`<div class="g-pk"><button type="button" data-n="1"><span>Un gruppo insieme</span><small>Due responsabili</small></button>${nuovi?`<button type="button" data-n="2"><span>${nuovi===2?'Due gruppi separati':'Gruppi separati'}</span><small>Uno a testa</small></button>`:''}</div>`,null,[]);
 const d=document.getElementById('dlg');d.querySelector('.g-pk').onclick=e=>{const b=e.target.closest('[data-n]');if(b){d.close();b.dataset.n==='1'?insieme(ks):nomina(ks)}}}
/* Tolgo la nomina: se nel gruppo c'è un altro responsabile, il gruppo resta a lui */
function togliCapo(k){const id=capDi(k),x=caps(G[id]).filter(c=>c!==k);if(!x.length)return togliGruppo(id);const u=foto();salva({[id]:{cap:x[0],s:sg(G[id])}},{},`${nk(k)} non è più responsabile`,u)}
function nomina(ks){ks=ks.filter(k=>!capDi(k));if(!ks.length){sel.clear();disegna();return O.avviso('Sono già responsabili')}
 const fai=s=>{const g={},a={};ks.forEach(k=>{g[nuovoId()]=s[k]?{cap:k,s:s[k]}:{cap:k};if(A[k])a[k]=null});sel.clear();salva(g,a,ks.length===1?`${nk(ks[0])} è responsabile`:`${ks.length} nuovi responsabili`)};
 const dub=ks.filter(k=>!chiaro(by[k]));if(!dub.length)return fai({});
 setTimeout(()=>O.sheet('Gruppo di maschi o femmine?',`<p style="margin:0;color:var(--mute)">Nella lista ${dub.length===1?'questa persona non è segnata':'queste persone non sono segnate'} come maschio o femmina.</p>${dub.map((k,i)=>`<label class="f"><span>Gruppo di ${esc(nk(k))}</span><select name="s${i}"><option value="">Scegli</option><option value="M">Maschi</option><option value="F">Femmine</option></select></label>`).join('')}`,
 d=>{const s={};dub.forEach((k,i)=>s[k]=String(d.get('s'+i)||''));if(dub.some(k=>!s[k]))return 'Scegli maschi o femmine.';fai(s)}),0)}
function togliGruppo(id){const l=membri(id),fai=()=>{const u=foto(),a={};Object.keys(A).forEach(k=>{if(A[k]===id)a[k]=null});salva({[id]:null},a,`Gruppo di ${ng(G[id])} sciolto`,u)};
 if(!l.length)return fai();setTimeout(()=>O.conferma('Sciogliere il gruppo?',`Il gruppo di ${ng(G[id])} si scioglie e ${l.length===1?'una persona resta':l.length+' persone restano'} senza gruppo.`,fai,'Sciogli il gruppo'),0)}
function sposta(ks,id){const u=foto(),a={};let no=0;ks=ks.filter(k=>!capDi(k)&&(A[k]||'')!==id).filter(k=>{const ok=!id||adatto(by[k],G[id]);if(!ok)no++;return ok});
 if(!ks.length){disegna();if(no)O.avviso(`Il gruppo di ${ng(G[id])} è di ${sg(G[id])==='F'?'femmine':'maschi'}`);return}
 ks.forEach(k=>{a[k]=id||null;sel.delete(k)});const chi=ks.length===1?nk(ks[0]):ks.length+' persone';salva({},a,id?`${chi} → gruppo di ${ng(G[id])}`:`${chi} senza gruppo`,u)}
/* Sorteggio: maschi nei gruppi dei maschi, femmine in quelli delle femmine. Si mescola tutto, poi ognuno va nel gruppo più piccolo;
   a parità conta chi ha meno persone della stessa chiesa, poi la sorte. Chi è già in un gruppo viene risorteggiato. */
function dividi(chi){const via=new Set(chi.map(p=>p.key)),a={},dentro={};Object.keys(G).forEach(g=>dentro[g]=membri(g).filter(p=>!via.has(p.key)));
 ['M','F'].forEach(s=>{const gs=Object.keys(G).filter(g=>sg(G[g])===s);if(!gs.length)return;
  mescola(chi.filter(p=>p.sesso===s&&!capDi(p.key))).forEach(p=>{let best=[],bv=null;gs.forEach(g=>{const x=[dentro[g].length,dentro[g].filter(y=>norm(y.chiesa)===norm(p.chiesa)).length],c=bv?x[0]-bv[0]||x[1]-bv[1]:-1;if(c<0){best=[g];bv=x}else if(!c)best.push(g)});
   const g=best[caso(best.length)];dentro[g].push(p);a[p.key]=g})});return a}
const manca=s=>!Object.values(G).some(g=>sg(g)===s);
/* perché qualcuno resta fuori dal sorteggio */
const fuori=l=>{const o=[],m=l.filter(p=>p.sesso==='M').length,w=l.filter(p=>p.sesso==='F').length,x=l.filter(p=>!chiaro(p)).length;
 if(m&&manca('M'))o.push(`${m} ${m===1?'maschio: manca':'maschi: manca'} un responsabile maschio`);if(w&&manca('F'))o.push(`${w} ${w===1?'femmina: manca':'femmine: manca'} una responsabile femmina`);if(x)o.push(`${x} «Famiglia» o senza sesso: da assegnare a mano`);return o};
function sorteggia(l){const u=foto(),a=dividi(l),k=Object.keys(a).length,no=fuori(l);if(!k){O.avviso(no.length?'Nessuno assegnato. '+no.join('; '):'Nessuno da assegnare');return false}
 Object.keys(a).forEach(x=>sel.delete(x));salva({},a,`${k} ${k===1?'persona assegnata':'persone assegnate'} a caso${no.length?'. Restano fuori '+no.join('; '):''}`,u);return true}
function apriDividi(){if(!Object.keys(G).length)return O.avviso('Scegli prima i responsabili.');
 const s=senza(),t=P.filter(p=>!capDi(p.key)),no=fuori(t),c=s.some(chiaro);
 O.sheet('Dividi a caso',`<p style="margin:0;color:var(--mute)">I maschi vanno nei gruppi dei maschi, le femmine in quelli delle femmine, con gruppi della stessa grandezza. Dopo puoi spostare chi vuoi.</p>
 ${t.length>s.length?`<label class="g-ck"><input type="radio" name="chi" value="senza" ${c?'checked':'disabled'}><span>Solo chi è senza gruppo (${s.filter(chiaro).length})</span></label><label class="g-ck"><input type="radio" name="chi" value="tutti" ${c?'':'checked'}><span>Rimescola tutti (${t.filter(chiaro).length})</span></label>`:'<input type="hidden" name="chi" value="tutti">'}
 ${no.length?`<p style="margin:0;font-weight:600">Restano fuori ${esc(no.join('; '))}.</p>`:''}`,
 d=>{if(!sorteggia(d.get('chi')==='tutti'?t:s))return 'Non c’è nessuno da dividere.';vista='gruppi';disegna()},[],'Dividi')}
/* Assegna a…: le persone selezionate in un gruppo già presente */
function apriAssegna(){const l=[...sel].map(k=>by[k]).filter(p=>p&&!capDi(p.key));if(!l.length)return O.avviso('Hai selezionato solo responsabili.');
 const gs=gruppi().map(g=>({...g,n:l.filter(p=>adatto(p,g)).length})).filter(g=>g.n);
 O.sheet(`Assegna ${l.length===1?full(l[0]):l.length+' persone'}`,`${gs.some(g=>g.n<l.length)?'<p style="margin:0;color:var(--mute)">Hai selezionato maschi e femmine: ogni gruppo prende solo i suoi, gli altri restano selezionati.</p>':''}${gs.length?'':'<p style="margin:0;color:var(--mute)">Non c’è ancora un gruppo adatto: scegli prima un responsabile dello stesso sesso.</p>'}
 <div class="g-pk">${gs.map(g=>`<button type="button" data-g="${g.id}"><span>${esc(ng(g))}</span><small>${g.sx==='F'?'Femmine':'Maschi'} · ${membri(g.id).length}${g.n<l.length?` (+${g.n})`:''}</small></button>`).join('')}${l.some(p=>G[A[p.key]])?'<button type="button" data-g=""><span>Togli dal gruppo</span></button>':''}</div>`,null,[]);
 const d=document.getElementById('dlg');d.querySelector('.g-pk').onclick=e=>{const b=e.target.closest('[data-g]');if(b){d.close();sposta(l.map(p=>p.key),b.dataset.g)}}}
function apriPersona(k){const p=by[k];if(!p)return;const cur=A[k]||'';
 O.sheet(full(p),`<p style="margin:0;color:var(--mute)">${esc([CAT[p.sesso]?p.sesso==='M'?'Maschio':p.sesso==='F'?'Femmina':'Famiglia':'',p.eta!==''&&p.eta!=null?p.eta+' anni':'',luogo(p.chiesa),tc(p.citta)].filter(Boolean).join(' · '))}</p>
 <div class="g-pk">${gruppi().filter(g=>adatto(p,g)||g.id===cur).map(g=>`<button type="button" data-g="${g.id}" aria-pressed="${g.id===cur}"><span>${esc(ng(g))}</span><small>${membri(g.id).length}</small></button>`).join('')}<button type="button" data-g="" aria-pressed="${!cur}"><span>Senza gruppo</span></button></div>`,null,[]);
 const d=document.getElementById('dlg');d.querySelector('.g-pk').onclick=e=>{const b=e.target.closest('[data-g]');if(b){d.close();sposta([k],b.dataset.g)}}}
function apriGruppo(id){const g=G[id];if(!g)return;const ord=(a,b)=>full(a).localeCompare(full(b),'it'),l=P.filter(p=>!capDi(p.key)&&adatto(p,g)).sort(ord),altri=P.filter(p=>{const h=capDi(p.key);return h&&h!==id&&!G[h].cap2&&adatto(p,g)}).sort(ord);
 const o=(p,x='')=>`<option value="${esc(p.key)}">${esc(full(p))}${x}</option>`,io=k=>k?`<option value="${esc(k)}" selected>${esc(nk(k))}</option>`:'';
 O.sheet('Gruppo di '+ng(g),`<label class="f"><span>Responsabile</span><select name="cap">${io(g.cap)}${l.map(p=>o(p)).join('')}</select></label>
 <label class="f"><span>Secondo responsabile (facoltativo)</span><select name="cap2">${io(g.cap2)}<option value="">Nessuno</option>${l.map(p=>o(p)).join('')}${altri.map(p=>o(p,' (guida già un gruppo)')).join('')}</select></label>
 <p style="margin:0;color:var(--mute);font-size:13px">I ragazzi restano nel gruppo e chi non è più responsabile torna senza gruppo. Se scegli chi guida già un gruppo, i due gruppi si uniscono.</p>`,
 d=>{const c=String(d.get('cap')||''),c2=String(d.get('cap2')||'');if(c===c2)return 'Scegli due persone diverse.';if(c===g.cap&&c2===(g.cap2||''))return;
  const u=foto(),h=c2&&capDi(c2),a={[c]:null},n={cap:c,s:sg(g)},dg={[id]:n};if(c2){n.cap2=c2;a[c2]=null}if(h&&h!==id){dg[h]=null;membri(h).forEach(p=>a[p.key]=id)}
  salva(dg,a,c2?`${nk(c)} e ${nk(c2)} guidano insieme`:`Ora il responsabile è ${nk(c)}`,u)},[{l:'Sciogli il gruppo',danger:true,fn:()=>togliGruppo(id)}])}
function apriNuovo(){const dl=(k,i)=>`<datalist id="${i}">${[...new Set(P.map(p=>luogo(p[k])).filter(Boolean))].sort().map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`,c=(l,n,x='')=>`<label class="f"><span>${l}</span><input name="${n}" autocomplete="off" maxlength="80" ${x}></label>`;
 O.sheet('Nuova persona',`${c('Nome','nome')}${c('Cognome','cognome')}<label class="f"><span>Sesso</span><select name="sesso"><option value="">Scegli</option><option value="M">Maschio</option><option value="F">Femmina</option><option value="Famiglia">Famiglia</option></select></label>${c('Età','eta','type="number" min="0" max="120" inputmode="numeric"')}${c('Chiesa','chiesa','list="g-dc"')}${c('Città','citta','list="g-dt"')}${dl('chiesa','g-dc')}${dl('citta','g-dt')}
 <label class="g-ck"><input type="checkbox" name="cap"><span>È un responsabile</span></label><p style="margin:0;color:var(--mute);font-size:13px">Entra nella lista degli iscritti, quindi compare anche nello strumento Stanze.</p>`,
 async d=>{const v=k=>String(d.get(k)||'').trim(),x={nome:v('nome'),cognome:v('cognome'),sesso:v('sesso'),eta:v('eta'),chiesa:v('chiesa'),citta:v('citta')};
  if(!x.nome||!x.cognome)return 'Scrivi nome e cognome.';if(!x.sesso)return 'Scegli il sesso.';if(x.eta!==''&&!(+x.eta>=0&&+x.eta<=120))return 'Età non valida.';
  const k=pkey(x.nome,x.cognome);if(by[k])return 'C’è già una persona con questo nome e cognome.';
  const r=await foglio({action:'saveIscritto',iscritto:x,orig:null});persone(r);if(d.get('cap')&&by[k])nomina([k]);else{disegna();O.avviso(`${tc(x.nome+' '+x.cognome)} aggiunto alla lista`)}},[],'Aggiungi')}

/* ---------- copia e stampa ---------- */
const riga=p=>full(p)+(eta(p)!==null?` (${Math.round(eta(p))})`:'');
const perNome=(a,b)=>full(a).localeCompare(full(b),'it');
async function copia(){const t=gruppi().map(g=>`*Gruppo di ${ng(g)}*\n`+membri(g.id).sort(perNome).map(p=>'- '+riga(p)).join('\n')).join('\n\n');
 try{await navigator.clipboard.writeText(t);O.avviso('Elenco copiato: puoi incollarlo su WhatsApp')}catch(e){O.avviso('Non riesco a copiare da qui.')}}
function foglioGruppi(){const W=3508,H=2480,M=110,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),F="'Inter Tight','Helvetica Neue',Arial,sans-serif",font=(w,s)=>c.font=`${w} ${s}px ${F}`;
 c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#0A0A0A';font(800,100);c.fillText('Gruppi Winter Camp 2026',M,M+80);
 const gs=gruppi().map(g=>({t:caps(g).map(nk),l:membri(g.id).sort(perNome).map(riga)})),n=gs.length,Y=M+170,gx=56,gy=60,due=gs.some(g=>g.t.length>1)?1.4:0,tst=2.3+due;let best=null;
 for(let col=1;col<=Math.min(n,8);col++){const rg=Math.ceil(n/col),cw=(W-2*M-gx*(col-1))/col,alt=[];for(let r=0;r<rg;r++)alt.push(Math.max(...gs.slice(r*col,r*col+col).map(g=>g.l.length)));
  let s=Math.min(60,(H-Y-M-gy*(rg-1))/alt.reduce((a,x)=>a+x*1.34+tst,0));font(600,100);const w=Math.max(...gs.flatMap(g=>g.l.map(x=>c.measureText(x).width)),1);s=Math.min(s,cw/w*100);if(!best||s>best.s)best={s,col,cw,alt}}
 const {s,col,cw,alt}=best;const taglia=(t,w)=>{if(c.measureText(t).width<=w)return t;while(t.length>1&&c.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'};
 let y=Y;alt.forEach((h,r)=>{gs.slice(r*col,r*col+col).forEach((g,i)=>{const x=M+i*(cw+gx);c.fillStyle='#0A0A0A';let k=s*1.25;font(800,k);while(Math.max(...g.t.map(z=>c.measureText(z).width))>cw&&k>s*.7)font(800,--k);g.t.forEach((z,i)=>c.fillText(taglia(z,cw),x,y+s*(1.2+i*1.4)));c.fillRect(x,y+s*(1.65+due),cw,6);font(500,s);g.l.forEach((t,j)=>c.fillText(taglia(t,cw),x,y+s*(3.0+due+j*1.34)))});y+=s*(h*1.34+tst)+gy});
 return cv}
async function stampa(){const SP=window.StampaProg;if(!SP)return;try{await Promise.all([500,600,800].map(w=>document.fonts.load(`${w} 40px 'Inter Tight'`)))}catch(e){}
 const cv=foglioGruppi(),file=new File([await SP.pdf(cv)],'Gruppi Winter Camp 2026.pdf',{type:'application/pdf'}),url=cv.toDataURL('image/png'),tocco=matchMedia('(pointer:coarse)').matches;
 const scarica=()=>{const a=document.createElement('a'),u=URL.createObjectURL(file);a.href=u;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)};
 O.sheet('Stampa i gruppi',`<img src="${url}" alt="Anteprima del foglio con i gruppi" style="display:block;width:100%;border-radius:10px;box-shadow:0 0 0 1px rgba(0,0,0,.14)"><p style="margin:0;color:var(--mute);font-size:13px">Un foglio A4 orizzontale.</p>`,
 async()=>{if(tocco){if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')scarica()}}else scarica();return}
  const i=document.createElement('iframe');i.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';i.srcdoc=SP.pagina(url);i.onload=()=>{const m=i.contentDocument.images[0],via=()=>{i.contentWindow.focus();i.contentWindow.print();setTimeout(()=>i.remove(),6e4)};m.complete?via():m.onload=via};document.body.appendChild(i)},
 tocco?[]:[{l:'Scarica PDF',fn:scarica}],tocco?'Stampa o condividi':'Stampa')}

/* ---------- pagina ---------- */
const FASCE={'0-13':'Fino a 13 anni','14-15':'14-15 anni','16-17':'16-17 anni','18-20':'18-20 anni','21-119':'21 e oltre'};
function filtrati(){const n=norm(q),r=f.et&&f.et!=='no'?f.et.split('-').map(Number):null;
 const l=P.filter(p=>(!n||norm(full(p)).includes(n))&&(!f.sx||(f.sx==='no'?!p.sesso:p.sesso===f.sx))&&(!f.et||(f.et==='no'?eta(p)===null:eta(p)>=r[0]&&eta(p)<r[1]+1&&eta(p)!==null))&&(!f.ch||norm(p.chiesa)===f.ch)&&(!f.ci||norm(p.citta)===f.ci)
  &&(!f.gr||(f.gr==='cap'?capDi(p.key):f.gr==='no'?!capDi(p.key)&&!G[A[p.key]]:A[p.key]===f.gr||capDi(p.key)===f.gr)));
 const v={nome:full,eta:p=>eta(p)===null?999:eta(p),sesso:p=>p.sesso||'~',chiesa:p=>norm(p.chiesa)||'~',citta:p=>norm(p.citta)||'~',gruppo:p=>{const g=capDi(p.key)||A[p.key];return G[g]?norm(ng(G[g])):'~'}}[ord];
 return l.sort((a,b)=>{const x=v(a),y=v(b);return (typeof x==='number'?x-y:x.localeCompare(y,'it'))*dir||perNome(a,b)})}
const op=(l,v)=>l.map(([k,t])=>`<option value="${esc(k)}"${k===v?' selected':''}>${esc(t)}</option>`).join('');
const valori=k=>{const m={};P.forEach(p=>{const n=norm(p[k]);if(n)m[n]=luogo(p[k])});return Object.entries(m).sort((a,b)=>a[1].localeCompare(b[1],'it'))};
function lista(gs){const L=filtrati(),ed=O.edit,th=(k,t,c='')=>`<th class="${c}" ${ord===k?`aria-sort="${dir>0?'ascending':'descending'}"`:''}><button type="button" data-ord="${k}" class="${ord===k?'on':''}">${t}${ord===k?(dir>0?' ↑':' ↓'):''}</button></th>`;
 return `<div class="g-fl"><input class="q kit-skip" id="g-q" type="search" placeholder="Cerca per nome" aria-label="Cerca per nome" value="${esc(q)}" autocomplete="off">
 ${[['sx','Sesso',[['','Tutti i sessi'],...Object.entries(CAT),['no','Senza sesso']]],['et','Età',[['','Tutte le età'],...Object.entries(FASCE),['no','Senza età']]],['ch','Chiesa',[['','Tutte le chiese'],...valori('chiesa')]],['ci','Città',[['','Tutte le città'],...valori('citta')]],['gr','Gruppo',[['','Tutti i gruppi'],['no','Senza gruppo'],['cap','Responsabili'],...gs.map(g=>[g.id,ng(g)])]]].map(([k,l,o])=>`<select class="kit-skip" data-f="${k}" aria-label="${l}">${op(o,f[k])}</select>`).join('')}</div>
 <p class="mt">${L.length===P.length?`${P.length} persone`:`${L.length} di ${P.length}`}${ed&&L.length?` · <button type="button" data-a="tutti" style="border:0;background:none;padding:10px 0;font-weight:700;text-decoration:underline;cursor:pointer;color:var(--ink)">${L.every(p=>sel.has(p.key))?'Deseleziona':'Seleziona'} questi</button>`:''}${rip?` · ${rip===1?'un nome è ripetuto e compare':rip+' nomi sono ripetuti e compaiono'} una volta sola`:''}</p>
 ${L.length?`<div class="g-bx"><table class="g-t"><thead><tr>${ed?'<th class="gk"></th>':''}${th('nome','Nome')}${th('sesso','Sesso')}${th('eta','Età')}${th('chiesa','Chiesa')}${th('citta','Città')}<th>Ruolo</th>${th('gruppo','Gruppo')}</tr></thead><tbody>${L.map(p=>{const k=esc(p.key),cg=capDi(p.key),g=G[A[p.key]]?A[p.key]:'';
  return `<tr class="${sel.has(p.key)?'on':''}">${ed?`<td class="gk"><label><input type="checkbox" class="kit-skip" data-ck="${k}" aria-label="Seleziona ${esc(full(p))}" ${sel.has(p.key)?'checked':''}></label></td>`:''}<td class="nm ${ed?'tk':''}" data-tk="${k}"><span class="dt ${esc(p.sesso)}"></span>${esc(full(p))}<small>${esc([p.eta!==''&&p.eta!=null?p.eta+' anni':'',luogo(p.chiesa),tc(p.citta)].filter(Boolean).join(' · '))}</small></td><td class="hs">${p.sesso==='Famiglia'?'Fam.':esc(p.sesso)}</td><td class="hs">${esc(p.eta)}</td><td class="hs">${esc(luogo(p.chiesa))}</td><td class="hs">${esc(tc(p.citta))}</td>
  <td>${ed?`<button type="button" class="cp" data-cp="${k}" aria-pressed="${!!cg}">Responsabile</button>`:cg?'Responsabile':''}</td><td class="gs">${cg?`<span class="mt">${G[cg].cap2?'Guida con '+esc(nk(caps(G[cg]).find(x=>x!==p.key))):'Guida il suo gruppo'}</span>`:ed?gs.length?`<select class="kit-skip ${g?'':'vuoto'}" data-mv="${k}" aria-label="Gruppo di ${esc(full(p))}">${op([['','Senza gruppo'],...gs.filter(x=>adatto(p,x)||x.id===g).map(x=>[x.id,ng(x)])],g)}</select>`:'':g?esc(ng(G[g])):'<span class="mt">Senza gruppo</span>'}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="mt">Nessuno con questi filtri.</p>'}`}
function schede(gs){const s=senza().sort(perNome),ed=O.edit,m=l=>l.map(p=>`<div class="g-m" data-p="${esc(p.key)}" ${ed?'role="button" tabindex="0" draggable="true"':''}><span class="dt ${esc(p.sesso)}"></span><span>${esc(full(p))}</span><small>${esc([p.eta,luogo(p.chiesa)].filter(x=>x!==''&&x!=null).join(' · '))}</small></div>`).join('');
 if(!gs.length)return '<p class="mt">Non ci sono ancora gruppi. Nella scheda Iscritti segna chi è responsabile: ognuno apre il suo gruppo.</p>';
 const sch=l=>`<div class="g-gr">${l.map(g=>{const l=membri(g.id).sort(perNome);return `<section class="g-c" data-d="${g.id}"><div class="g-h"><div><h3>${caps(g).map(k=>esc(nk(k))).join(' e<br>')}</h3><p>${caps(g).filter(k=>!by[k]).map(k=>esc(nk(k))+' non è più tra gli iscritti · ').join('')}${conta(l)}</p></div>${ed?`<button type="button" data-gr="${g.id}">Modifica</button>`:''}</div>${m(l)||'<p class="mt pd">Gruppo vuoto</p>'}</section>`}).join('')}</div>`;
 return [['M','Maschi'],['F','Femmine'],['','Da definire']].map(([k,h])=>[h,gs.filter(g=>g.sx===k)]).filter(x=>x[1].length).map(([h,l])=>`<h2>${h}</h2>${sch(l)}`).join('')+(s.length?`<h2>Senza gruppo</h2><section class="g-c" data-d=""><div class="g-h"><div><h3>Da assegnare</h3><p>${conta(s)}</p></div></div>${m(s)}</section>`:'')}
function disegna(){const r=document.getElementById('grp');if(!r)return;
 if(!okP||!okG){r.innerHTML=errore?`<p class="mt">${esc(errore)}</p><div class="g-ac"><button type="button" class="g-b" data-a="riprova">Riprova</button></div>`:'<p class="mt">Carico gli iscritti…</p>';return}
 const at=document.activeElement,fq=at&&at.id==='g-q'?[at.selectionStart,at.selectionEnd]:null,y=window.scrollY,gs=gruppi(),s=senza().length,barra=!!(sel.size&&O.edit&&vista==='lista');
 r.innerHTML=`<div class="g-st"><span><b>${P.length}</b> iscritti</span><span><b>${gs.reduce((n,g)=>n+caps(g).length,0)}</b> responsabili</span><span><b>${gs.length}</b> gruppi</span><span><b>${s}</b> senza gruppo</span></div>
 <div class="g-ac">${O.edit?'<button type="button" class="g-b k" data-a="dividi">Dividi a caso</button>'+(KEY?'<button type="button" class="g-b" data-a="nuovo">Aggiungi persona</button>':''):''}${gs.length?'<button type="button" class="g-b" data-a="copia">Copia elenco</button><button type="button" class="g-b" data-a="stampa">Stampa</button>':''}</div>
 <div class="g-tb" role="tablist"><button type="button" role="tab" aria-selected="${vista==='lista'}" data-v="lista">Iscritti</button><button type="button" role="tab" aria-selected="${vista==='gruppi'}" data-v="gruppi">Gruppi</button></div>
 ${vista==='lista'?lista(gs):schede(gs)}
 ${barra?`<div class="g-bar" role="toolbar" aria-label="Persone selezionate"><p><span aria-live="polite">${sel.size} ${sel.size===1?'selezionato':'selezionati'}</span><button type="button" data-a="desel">Deseleziona</button></p><button type="button" data-a="nomina">Rendi responsabile</button><button type="button" data-a="assegna">Assegna a…</button><button type="button" data-a="caso">Assegna a caso</button></div>`:''}`;r.classList.toggle('sl',barra);
 if(fq){const i=$('#g-q');if(i){i.focus();try{i.setSelectionRange(fq[0],fq[1])}catch(e){}}}
 if(window.scrollY!==y)window.scrollTo(0,y)}
const qui=e=>e.target.closest&&e.target.closest('#grp');
document.addEventListener('click',e=>{if(!qui(e))return;const tk=O.edit&&e.target.closest('[data-tk]');if(tk){const k=tk.dataset.tk;sel.has(k)?sel.delete(k):sel.add(k);return disegna()}
 const b=e.target.closest('button,[data-p]');if(!b)return;const d=b.dataset;
 if(d.v){vista=d.v;return disegna()}
 if(d.ord){if(ord===d.ord)dir=-dir;else{ord=d.ord;dir=1}return disegna()}
 if(d.a==='riprova'){errore='';disegna();return carica()}if(d.a==='copia')return copia();if(d.a==='stampa')return stampa();
 if(!O.edit)return;
 if(d.a==='dividi')return apriDividi();if(d.a==='nuovo')return apriNuovo();if(d.a==='desel'){sel.clear();return disegna()}if(d.a==='nomina')return scegliNomina([...sel].filter(k=>by[k]));if(d.a==='assegna')return apriAssegna();
 if(d.a==='caso'){const l=[...sel].map(k=>by[k]).filter(p=>p&&!capDi(p.key));return l.length?sorteggia(l):O.avviso('Hai selezionato solo responsabili.')}
 if(d.a==='tutti'){const l=filtrati(),t=l.every(p=>sel.has(p.key));l.forEach(p=>t?sel.delete(p.key):sel.add(p.key));return disegna()}
 if(d.cp){const g=capDi(d.cp);return g?togliCapo(d.cp):nomina([d.cp])}
 if(d.p)return apriPersona(d.p);if(d.gr)return apriGruppo(d.gr)});
document.addEventListener('change',e=>{if(!qui(e))return;const t=e.target,d=t.dataset;
 if(d.f){f[d.f]=t.value;return disegna()}if(!O.edit)return;
 if(d.ck){t.checked?sel.add(d.ck):sel.delete(d.ck);return disegna()}
 if(d.mv)return sposta([d.mv],t.value)});
document.addEventListener('input',e=>{if(qui(e)&&e.target.id==='g-q'){q=e.target.value;disegna()}});
document.addEventListener('keydown',e=>{if(qui(e)&&e.target.dataset.p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click()}});
/* al computer si può anche trascinare */
let tr='';const zona=e=>qui(e)&&e.target.closest('[data-d]'),luce=z=>document.querySelectorAll('#grp .giu').forEach(x=>x!==z&&x.classList.remove('giu'));
document.addEventListener('dragstart',e=>{const b=qui(e)&&e.target.closest('[data-p]');tr=b?b.dataset.p:'';if(tr){e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',nk(tr))}});
document.addEventListener('dragover',e=>{if(!tr)return;const z=zona(e);luce(z);if(z){e.preventDefault();z.classList.add('giu')}});
document.addEventListener('drop',e=>{const z=tr&&zona(e);if(z){e.preventDefault();const k=tr;tr='';luce();sposta([k],z.dataset.d)}});
document.addEventListener('dragend',()=>{tr='';luce()});
const occupato=()=>{const a=document.activeElement,d=document.getElementById('dlg');return attese||tr||(d&&d.open)||(a&&a.closest&&a.closest('#grp')&&/SELECT|INPUT/.test(a.tagName))};

/* o = { key: chiave del foglio (vuota = sola lettura del foglio con load), card: id dello strumento, edit, rpc, avviso, conferma, sheet } */
window.GruppiMount=o=>{O=o;if(o.card!==CARD||o.key!==KEY){CARD=o.card;KEY=o.key;okP=okG=false;errore='';sel.clear()}disegna();if(!attese)carica()};
window.GruppiTest={dividi,stato:()=>({P,G,A}),foglio:foglioGruppi};
setInterval(()=>{if(document.getElementById('grp')&&okP&&!document.hidden&&!occupato())carica()},45000);
})();
