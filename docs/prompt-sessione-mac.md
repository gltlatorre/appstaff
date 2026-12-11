# Prompt per la sessione Mac (da incollare in Claude sul Mac di Gian)

Ciao. Devi fare due cose negli script Google di Gian, dal browser del Mac. Il cloud non può farle.

## 1. App Gian: nuovo Codice.gs
1. Prendi `Codice.gs` dal repo `gltlatorre/appgian`, ramo `claude/area-staff` (commit 80eb5db). Contiene la versione con i calendari Apple più la protezione per le spunte dell'Area Staff.
2. Apri il progetto Apps Script "App Gian" (ID `1RODM5cuoZBRkbBsYRnJ4Q6UPk5OWh2ymtKTlb_NC6FVxNkXjInJ8vq1b`), sostituisci tutto il file Codice.gs, salva.
3. Esegui il deployment → Gestisci deployment → matita sulla distribuzione esistente → Versione: **Nuova versione** → Esegui il deployment. L'URL non cambia.
4. Apri App Gian e controlla che carichi i dati normalmente.

## 2. Area Staff: script del foglio
1. Apri il foglio **Area Staff – Accessi**: https://docs.google.com/spreadsheets/d/1BE2AdjNdC_vI2tWW4lWmjimU1p0xxaPPQWktnXlo0iI/edit
2. Estensioni → Apps Script. Rinomina il progetto "Area Staff". Sostituisci Codice.gs con `apps-script/Code.gs` del repo `gltlatorre/appstaff`. Salva.
3. Scegli la funzione `setup` → Esegui → autorizza (Drive e Fogli). Nel registro deve comparire "Trovato app-gian-dati.json: N persone, eventi: …". Se invece dà errore, fermati e riporta il messaggio.
4. Esegui il deployment → Nuovo deployment → tipo **App web** · Esegui come: **Me** · Chi ha accesso: **Chiunque** → Esegui il deployment. Copia l'URL che finisce con `/exec`.
5. Apri l'URL nel browser: deve mostrare `{"ok":true,"msg":"Area Staff: servizio attivo"}`.
6. Nel repo `gltlatorre/appstaff`, in `index.html`, metti quell'URL in `const API_URL='';`. Commit "Collega il sito allo script Area Staff" e push su main.
7. Apri il sito (https://gltlatorre.github.io/appstaff/) e fai un primo accesso di prova con il nome e cognome di Gian come sono in App Gian. Poi cancella quella riga dalla scheda Accessi, se Gian non vuole tenerla.

Alla fine scrivi a Gian cosa è fatto e cosa no, con l'URL /exec.
