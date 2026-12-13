# Prompt per la sessione Mac: mettere online "Staff PDG Young"

Ciao. Devi mettere online "Staff PDG Young", il sito per lo staff di Gian, e collegarlo ai dati di App Gian.
Lavora in autonomia, in italiano. Alla fine scrivi a Gian cosa è fatto e cosa resta.

## Contesto
- Il codice è nel repo `gltlatorre/appgian`, ramo `claude/area-staff`, cartella `appstaff/`:
  `index.html` (il sito), `apps-script/Code.gs` (lo script Google), `README.md` (come funziona), `docs/`.
  Leggi prima `appstaff/README.md` e `docs/handoff.md` (sezione "2b") dello stesso ramo.
- Dati: staff, ruoli generali (Componenti → Ruoli), eventi, programma e to-do vengono da `app-gian-dati.json`
  nella cartella Drive "App Gian". Le credenziali sono nel foglio "Area Staff – Accessi":
  https://docs.google.com/spreadsheets/d/1BE2AdjNdC_vI2tWW4lWmjimU1p0xxaPPQWktnXlo0iI/edit
  La scheda Accessi contiene già Gianluca Latorre (responsabile, password già impostata e cifrata) e
  Alessandra Comandè (responsabile, farà il primo accesso). Non toccare quelle righe.

## 1. Repository e sito
- Crea il repository pubblico `gltlatorre/appstaff` (vuoto, senza README).
- Copia alla radice il contenuto di `appstaff/` del ramo `claude/area-staff` di appgian: `index.html`, `README.md`, `apps-script/`, `docs/`.
- Commit "Staff PDG Young: primo caricamento" e push su main.
- Attiva GitHub Pages: Settings → Pages → Deploy from a branch → main, cartella / (root).
  Il sito sarà su https://gltlatorre.github.io/appstaff/

## 2. App Gian: Codice.gs aggiornato
- Il `Codice.gs` del ramo `claude/area-staff` è quello del ramo `claude/lucid-mayer-lwfqp0` (commit e1f9ab0)
  più 8 righe in `loadState` e `saveState` (proprietà `dataWritten`): impediscono ad App Gian di sovrascrivere
  le modifiche fatte dal sito. Prima di incollarlo controlla che `Codice.gs` in `claude/lucid-mayer-lwfqp0`
  non sia cambiato dopo e1f9ab0. Se è cambiato, parti dalla versione nuova e riapplica le stesse 8 righe.
- Apri il progetto Apps Script "App Gian" (ID `1RODM5cuoZBRkbBsYRnJ4Q6UPk5OWh2ymtKTlb_NC6FVxNkXjInJ8vq1b`),
  sostituisci tutto Codice.gs, salva.
- Esegui il deployment → Gestisci deployment → matita sulla distribuzione esistente → Nuova versione. L'URL non cambia.
- Apri App Gian e controlla che carichi i dati come prima.

## 3. Script del foglio Accessi
- Apri il foglio "Area Staff – Accessi" → Estensioni → Apps Script. Rinomina il progetto "Staff PDG Young",
  sostituisci Codice.gs con `apps-script/Code.gs`, salva.
- Esegui la funzione `setup` e autorizza (Drive, Fogli e connessione a servizi esterni: serve per leggere il Censimento dallo script «Inserimento Grace Lab»). Crea anche la scheda «Letture». Nel registro deve comparire
  "Trovato app-gian-dati.json: N persone, eventi: …". Se dà errore, fermati e riporta il messaggio esatto.
- Esegui il deployment → Nuovo deployment → App web · Esegui come: Me · Chi ha accesso: Chiunque. Copia l'URL /exec.
- Apri quell'URL: deve rispondere `{"ok":true,"msg":"Staff PDG Young: servizio attivo"}`.

## 4. Collega il sito
- In `index.html` di `gltlatorre/appstaff` metti l'URL /exec in `const API_URL='';`
- Commit "Collega il sito allo script" e push su main.

## 5. Prova
- Apri https://gltlatorre.github.io/appstaff/ (aspetta un paio di minuti dopo il push).
- Chiedi a Gian di entrare con il suo nome utente e la sua password (non chiedergliela in chat) e di dirti se
  vede Home, Eventi e Ruoli con i dati veri. Se la sezione Ruoli → Generale è vuota, controlla che in
  app-gian-dati.json ci sia `staffRoles`.
- Fai un "Primo accesso" di prova con nome e cognome di una persona dello staff e credenziali di prova:
  controlla profilo (Ruolo ed Evento), eventi e le card Programma, Staff e ruoli, To do.
  Aggiungi un to-do (scegliendo il tipo), verifica in App Gian che compaia, poi eliminalo dal sito.
- Cancella dalla scheda Accessi la riga di prova.

## Regole
- Non mettere mai password, token o dati personali nel repository o in chat.
- Non toccare il ramo main di appgian e non pubblicare file "app-gian-codice".
- Commit con le righe di attribuzione richieste dalla sessione.
- Alla fine: elenco di cosa è fatto, cosa no e perché, URL /exec e URL del sito.
- Ricorda a Gian di cambiare subito la sua password dal sito (icona a forma di chiave).
