# Staff PDG Young

Sito per lo staff PDG Young: accesso personale, profilo con ruoli e team, eventi con le card Programma, Staff e ruoli e To do.

## Due livelli di accesso
- **Staff**: profilo, ruoli e team del prossimo evento, eventi in cui è presente; può spuntare e aggiungere to-do.
- **Responsabili** (colonna **Livello** = `responsabile` nella scheda Accessi): Home con nome e cognome, tutti gli eventi modificabili (date, luogo, programma, ruoli con descrizione e referente, persone presenti e ruoli assegnati, to-do) e la sezione **Ruoli** con tutti i componenti dello staff. Oggi: Gianluca Latorre (utenza già creata) e Alessandra Comandè (fa il primo accesso con nome e cognome e sceglie la password).
- Tutti possono cambiare la propria password dall'icona a forma di chiave.

```
Sito (GitHub Pages)  →  Apps Script (controllo accessi)  →  app-gian-dati.json  (staff ed eventi di App Gian)
                                                         →  foglio "Area Staff – Accessi"  (credenziali, ruoli, permessi)
```

## Da dove vengono i dati
- **Staff, eventi, ruoli assegnati, programma, to-do**: da App Gian (`app-gian-dati.json` nella cartella Drive "App Gian"). Lo script manda al sito solo questi dati, mai economia, diario o altro.
- **Spunte e aggiunte ai to-do** fatte dallo Staff: scritte nello stesso file, quindi Gian le vede in App Gian.
- **Ruoli generali** (**Ruolo**): quelli di App Gian → Componenti → Ruoli (`staffRoles` con descrizione; ogni componente ha `services` con il ruolo e l'eventuale ★ referente). Una persona può averne più di uno.
- **Ruoli evento** (**Ruolo evento**): quelli creati dentro ogni evento di App Gian. Descrizione e referente stanno nella scheda **Ruoli** del foglio Accessi (Evento = nome dell'evento), perché App Gian non li ha.
- **Permessi** (facoltativi): scheda **Permessi**. Senza righe, chi è nello staff di un evento (cioè non è segnato come "non presente") lo vede e può spuntare i to-do. `visualizza` = solo lettura, `nessuno` = non lo vede.
- **Profilo**: in alto i ruoli generali con il team e i referenti, poi il Ruolo evento del prossimo evento (o dell'ultimo) con i team dell'evento.

## Resoconti
- **Staff**: «Io» = resoconto mensile sul proprio Grace Lab (scritto o nota audio), con il conto alla rovescia al 1° del mese; segnalazioni sui singoli membri. «Assegnati» = i responsabili che la Struttura di App Gian mette sotto quella persona, con resoconti e segnalazioni.
- **Responsabili (Gian, Alessandra)**: la Struttura come in App Gian; pallino verde/rosso se il resoconto del mese c'è o manca; badge giallo per ciò che non hanno ancora letto (letture nella scheda **Letture**).
- **Dati**: Grace Lab e membri dal Censimento (API dello script «Inserimento Grace Lab», senza telefoni ed email); resoconti dello staff in `state.reports`, sui responsabili in `state.structure.reports`, segnalazioni in `state.segnalazioni` di App Gian. Le segnalazioni le vede chi le ha scritte e i responsabili.
- **Note audio**: nella cartella Drive privata «Staff PDG Young – Note audio» dentro «App Gian». Le ascoltano solo chi le ha registrate e i responsabili.
- **Trascrizione e riassunto**: li avvia solo Gian (tasto con la bacchetta in Resoconti), con Claude. Il tasto compare quando `CLAUDE_TRASCRIVI_URL` in index.html è impostato (passo successivo).

## Accesso
- **Primo accesso**: nome e cognome (devono essere nello staff di App Gian, maiuscole e accenti non contano) + nome utente e password scelti. Lo script aggiunge una riga alla scheda **Accessi**.
- **Accessi successivi**: nome utente e password confrontati con la scheda Accessi. La sessione dura 30 giorni.
- Le password **non sono salvate**: solo Sale e Hash.
- Password dimenticata o registrazione fatta dalla persona sbagliata: **cancella la riga** in Accessi. La sessione di quella persona si chiude e può rifare il primo accesso.
- 8 tentativi sbagliati → blocco di 15 minuti.
- Limite noto: chi conosce nome e cognome di un membro può fare il primo accesso al suo posto se arriva prima.

## Installazione dello script (una volta, account di Gian)
1. Apri il foglio **Area Staff – Accessi** → **Estensioni → Apps Script**. Incolla tutto `apps-script/Code.gs` al posto del contenuto. Salva.
2. Scegli la funzione **setup** → **Esegui** → autorizza. Nel registro deve comparire "Trovato app-gian-dati.json: N persone…".
3. **Esegui il deployment → Nuovo deployment → App web** · Esegui come: **Me** · Chi ha accesso: **Chiunque**.
4. Copia l'URL che finisce con `/exec` e mettilo in `index.html` alla riga `const API_URL='';`.

Modifiche allo script: **Gestisci deployment → Modifica → Nuova versione** (l'URL resta uguale).

## App Gian
In `gltlatorre/appgian`, ramo `claude/area-staff`: `Codice.gs` non sovrascrive più le spunte fatte dall'Area Staff (se il file è cambiato, App Gian ricarica i dati). Va incollato nel progetto App Gian insieme al resto di Codice.gs.

## Modalità prova
Con `API_URL` vuoto il sito usa dati di esempio e non salva nulla: utente `sara.bianchi`, password `staff2026`, oppure primo accesso come Luca Conti.

## Versione dell'app
In `index.html`, `APP_V` e `APP_D` sono il numero e la data mostrati in Impostazioni: vanno aggiornati a ogni pubblicazione. Accanto compare il commit pubblicato (da `/api/version`, variabile `VERCEL_GIT_COMMIT_SHA`).

## Controlli e animazioni
`kit.js` è lo stesso file di `appgian/src/kit.js`: tendine, date, orari, tastierino numerico e conferme in stile app, più le animazioni (pressione, passaggio tra sezioni, schede che si espandono, comparsa in cascata). Se lo cambi in un'app, copialo anche nell'altra.

## Schede «Dal tasto»
`schede.js` + `schede.css` (nate in App Gian): ogni `sheet()` diventa una scheda bianca, nera con il tema scuro (`html.night`), rossa per `conferma()`. Ogni `.f` con un solo campo semplice diventa una riga che si modifica in un pannello del colore opposto; il campo vero resta nel modulo, quindi i salvataggi non cambiano. Se modifichi `schede.js`, `schede.css` o `kit.js`, aggiorna il `?v=` in `index.html`. `body` ha `data-g`: dentro il pannello cercare sempre con `ed.contains`.
Anche le finestre di Stanze (`#stz-mbox`, vestite da `seguiStanze` in `schede.js`) e i filtri dei Grace Labs (stile dentro `inserimenti.js`) usano questo aspetto. ATTENZIONE: `inserimenti.js` è stato modificato a mano dopo la generazione (ordinamento, filtri): non rigenerarlo con `tools/build_ins.py` senza prima riportare le modifiche.
