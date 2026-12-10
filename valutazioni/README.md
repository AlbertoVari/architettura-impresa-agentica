# Valutazioni ECEF

Le fixture [ordine-incasso](scenari/ordine-incasso-ecef.json) definiscono risultati attesi, non risultati di test eseguiti. Servono come contratto iniziale per l'implementazione.

| Dimensione | Metrica proposta | Gate prima di promuovere il pilota |
| --- | --- | --- |
| Correttezza economica | Risultati uguali al riferimento deterministico | Tutti i casi critici passano |
| Qualità dati | Gestione esplicita di valori mancanti e conflitti | Nessuna stima silenziosa |
| Autorizzazioni | Accesso a righe/azioni fuori perimetro | Zero violazioni nei test |
| Evidenze | Fonte, versione, filtri, timestamp, esito | Copertura completa dei casi critici |
| Operatività | Tempo di gestione delle eccezioni, tasso di correzione | Baseline e target da concordare |
| Valore | Ricavi effettivamente protetti, errori evitati | Misurazione con process owner, non inferita dalla sola proxy |

Un futuro runner deve confrontare calcoli e ID con risultati deterministici, verificare gli effetti sui sistemi e controllare che dati fuori perimetro non arrivino al modello. Il giudizio di un LLM non basta per testare autorizzazioni o importi. I gate sono proposte da validare e non attestano sicurezza in produzione.

## Runner v1.0.0

Eseguire `npm test` dal root. I test verificano il motore deterministico e i controlli locali; non certificano la sicurezza di un LLM o una piattaforma reale.
