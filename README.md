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
