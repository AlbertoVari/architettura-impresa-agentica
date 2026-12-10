# Changelog ECEF

## v1.0.0 — Reference Platform

- Integrazione discovery, validazione, contesto, MCP, motore Order-to-Cash, proposta/review dimostrativa, arresto, audit in memoria e feedback in bozza.
- 41 controlli delle funzioni (11 validazione, 3 discovery, 7 MCP, 10 ordini, 1 adapter, 9 governance) verificati in ambiente JavaScript isolato durante lo sviluppo; runner Node disponibile.
- v1.0.0 identifica il perimetro di riferimento riproducibile, non una piattaforma pronta per produzione o validata presso aziende. Restano da verificare integrazioni, client MCP esterni, LLM reali, identità, persistenza e sicurezza.

## v0.5.0 — Agentic Reference Implementation

- Agente deterministico Order-to-Cash, filtri per tenant/unità, metrica in centesimi, proposte e fonti.
- 10 controlli funzionali e avversi e adapter opzionale per una spiegazione linguistica non autorevole.
- Strumento MCP order_exposure in sola lettura; nessuna integrazione ERP reale.

## v0.4.0 — Context MCP Server

- Server locale stdio JSON-RPC/MCP, risorsa contestuale e strumento di lettura sintetico.
- Nessuna rete, nessun accesso ai dati reali, nessuna scrittura; filtro delle fonti non pubbliche.
- Implementazione dimostrativa del sottoinsieme MCP 2025-03-26, non certificata per interoperabilità.

## v0.3.0 — Context Discovery Toolkit

- Import strutturato di note sintetiche, generazione di una bozza nelle dieci dimensioni e rilevazione delle lacune.
- Rilevazione guidata con checklist, nessuna promozione automatica a contesto approvato.

## v0.2.0 — Context Validation Engine

- CLI di validazione del pacchetto ECEF, riferimenti, versioni, date e stati.
- 11 scenari di regressione implementati; funzioni testate in ambiente JavaScript isolato prima della pubblicazione.
- Validatore del sottoinsieme JSON Schema usato dal contratto, non implementazione generica completa dello standard.

## v0.1.0 — Framework metodologico

Sei strati, dieci dimensioni, Canvas, contratto e fixture sintetiche.
