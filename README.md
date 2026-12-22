# Preventivatore MBA di Assicurazioni Pititto

Eseguire `npm run build` con Node 20 o successivo per verificare la logica e creare `dist`. Su Cloudflare Pages la cartella di output è `dist` e la funzione `/api/richiesta` è definita in `functions`. Per una prova locale con Wrangler usare `npx wrangler pages dev dist`.

## Richieste di contatto

Senza configurazione completa il cliente deve inviare la bozza dalla propria app email. Il testo è disponibile anche per la copia manuale. Il sito non registra le richieste in un database.

Per attivare l’invio automatico impostare nel progetto Pages **mba**, nell’ambiente desiderato, tutte e quattro le variabili e ridistribuire il progetto.

| Variabile | Valore |
| --- | --- |
| RESEND_API_KEY | Segreto Resend con permesso di invio |
| RESEND_FROM | Mittente autorizzato sul dominio verificato in Resend |
| TURNSTILE_SITE_KEY | Chiave pubblica del widget autorizzato sul dominio del preventivatore |
| TURNSTILE_SECRET_KEY | Segreto dello stesso widget Cloudflare Turnstile |

Non inserire segreti nel repository. Per sviluppo locale usare `.dev.vars`. La funzione GET restituisce solo la chiave pubblica o null. La POST verifica Turnstile e ricalcola il preventivo. Il destinatario è fissato a assicurazionipititto@gmail.com. Il cliente è impostato come indirizzo di risposta.

Prima di promuovere la pagina controllare con l’agenzia che l’informativa collegata copra il modulo e i servizi utilizzati. Dopo l’attivazione verificare con un invio concordato che la mail arrivi e che la risposta sia diretta al cliente. La conferma a schermo indica l’accettazione da parte di Resend.

Per collegare il questionario dal sito principale usare [Confronta le coperture MBA](https://mba-9d7.pages.dev/#questionario).
