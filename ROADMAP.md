# Percorso di sviluppo

## Fase 0 — Linguaggio comune

- definire i sei strati e i relativi confini;
- pubblicare i due diagrammi architetturali;
- definire il glossario minimo;
- documentare ruoli, responsabilità e principali rischi.

## Fase 1 — Agente in sola lettura

- creare un ERP simulato per ordini, clienti, fatture e magazzino;
- definire il modello dati canonico;
- implementare strumenti di interrogazione autorizzati;
- mostrare fonti, filtri applicati e livello di confidenza;
- costruire una prima serie di valutazioni ripetibili.

## Fase 2 — Proposte con approvazione

- introdurre il caso d'uso ordine-incasso;
- generare piani d'azione motivati;
- aggiungere una coda di approvazione umana;
- registrare proposte, modifiche, approvazioni e rifiuti;
- misurare tempi, qualità e valore economico protetto.

## Fase 3 — Azioni controllate

- consentire soltanto azioni reversibili e a basso rischio;
- introdurre regole preventive, limiti economici e segregazione dei compiti;
- aggiungere arresto immediato, annullamento e gestione degli incidenti;
- verificare continuamente autorizzazioni, audit e qualità degli output.

## Fase 4 — Orchestrazione tra funzioni

- estendere l'architettura ai processi acquisto-pagamento e chiusura contabile;
- coordinare agenti specializzati con responsabilità separate;
- collegare indicatori operativi e risultati del modello di business;
- pubblicare modelli di adozione riutilizzabili per settore e dimensione aziendale.


## Integrazione ECEF — milestone trasversali

La [metodologia ECEF](documentazione/ecef/README.md) estende le fasi esistenti senza sostituirle.

| Milestone | Deliverable / gate | Stato nella revisione v0.1 |
| --- | --- | --- |
| M0 — Context Discovery | Canvas, dieci dimensioni, mappa dei sei strati | Template pubblicati; workshop da eseguire |
| M1 — Context Modeling | Schema, pacchetto sintetico, fonti e regole | Bozza documentale disponibile |
| M2 — Context Validation | Validatore schema/riferimenti, metriche deterministiche, fixture e test automatici | Fixture disponibili; runner e validazione business da implementare |
| M3 — Agent Enablement | ERP simulato, accesso in sola lettura, context resolver e audit | Da implementare |
| M4 — Proposte governate | Coda approvazioni, policy server-side, controlli di stato | Da implementare dopo M2/M3 |
| M5 — Context evolution | Feedback, versioni, revoca e riuso anche per coding agents | Da implementare |

Priorità: completare un solo caso d'uso ordine-incasso, verificabile end-to-end, prima di estendere il framework ad altri processi o piattaforme. Nessuna azione reale prima dei gate di sicurezza e della validazione con gli owner.

## Stato implementazione v1.0.0

| Versione | Deliverable | Stato |
| --- | --- | --- |
| v0.2.0 | Context Validation Engine | Implementazione locale e controlli funzionali |
| v0.3.0 | Context Discovery Toolkit | Import strutturato, lacune e bozza |
| v0.4.0 | Context MCP Server | Stdio locale, sola lettura, protocollo parziale |
| v0.5.0 | Order-to-Cash | Motore deterministico e fixture sintetiche |
| v1.0.0 | Reference Platform | Flusso integrato, review/audit in memoria e feedback |

I gate di produzione rimangono aperti: validazione con process owner, integrazione ERP, identità autentica, autorizzazioni persistenti, LLM e client MCP reali, audit durevole, gestione incidenti, test di sicurezza e piloti. Nessun aggiornamento ERP è abilitato. Le milestone precedenti descrivono il percorso originario.
