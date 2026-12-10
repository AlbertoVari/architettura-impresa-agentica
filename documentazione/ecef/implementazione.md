# ECEF — implementazione di riferimento

Requisito: Node.js 20 o superiore. Nessuna dipendenza npm.

```sh
npm test
npm run validate
```

Il validatore supporta le parole chiave utilizzate dallo schema ECEF corrente, non tutti i vocabolari JSON Schema. Controlla inoltre i riferimenti, le date, gli ID e la coerenza degli stati. Non sostituisce la review funzionale né una policy di runtime. I dati sono sintetici.

## Versione 1.0.0

| Comando | Risultato |
| --- | --- |
| npm test | Suite Node di regressione |
| npm run validate | Validità strutturale e riferimenti del pacchetto |
| npm run discover | Bozza e dimensioni mancanti |
| npm run demo | Analisi sintetica ordine-incasso |
| npm run platform | Discovery, validazione, report, coda e feedback dimostrativi |
| npm run --silent mcp | Server locale stdio di sola lettura |

I ruoli demo-supervisor e demo-operator sono stringhe di simulazione, non identità autenticate. Il ledger è volatile; approvare una proposta non esegue azioni. L'ERP non è modificabile. L'adattatore LLM è opzionale e non configurato. La v1.0.0 è un reference implementation, non un prodotto enterprise validato. Per uso reale occorrono autenticazione, separazione tenant effettiva, policy server-side, persistenza, review funzionale, test indipendenti e piloti.
