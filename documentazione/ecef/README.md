# ProntoAgente – Enterprise Context Engineering Framework (ECEF)

**Proposta metodologica v0.1 — da validare attraverso casi d'uso pilota.**

ECEF completa, senza sostituirlo, il [modello dei sei strati](../modello-dei-sei-strati.md). I sei strati descrivono l'architettura dell'impresa; ECEF descrive il ciclo di vita della conoscenza necessaria agli agenti. Non è un settimo strato né uno standard certificato.

> Build the Context. Buy the Technology. Govern the Agents.

## Principi

- Il contesto è un patrimonio aziendale governato, non un insieme di prompt legati a un singolo LLM.
- Separare fatti operativi, definizioni semantiche, policy normative, ipotesi e conoscenza non ancora validata.
- Conservare dati e transazioni nei sistemi autorevoli; nel repository mantenere definizioni, metadati, mapping, contratti, policy e riferimenti alle fonti.
- La conoscenza contestuale è riutilizzabile sia dagli agenti operativi (run-time), sia dagli agenti di sviluppo (design-time).
- I controlli critici sono applicati da servizi deterministici, non delegati al prompt.
- Ogni definizione ha un proprietario, una fonte, una versione e uno stato di validazione. Le modifiche sono approvate e sottoposte a test.

## 1. Dieci dimensioni

| Dimensione | Domanda | Metodo di riferimento | Deliverable minimo | Strati |
| --- | --- | --- | --- | --- |
| Strategic Context | Quale risultato economico? | BIZBOK, Balanced Scorecard | Obiettivi, KPI, baseline e target | 6 |
| Capability Context | Quali capacità di business? | Business Architecture, APQC PCF | Capability e value stream map | 5–6 |
| Process Context | Come avviene il lavoro, anche nelle eccezioni? | BPMN, CMMN, process mining | Processo as-is/to-be, eventi, eccezioni | 5 |
| Domain Context | Quali oggetti e significati locali? | DDD, EventStorming | Entità, eventi, bounded context e linguaggio condiviso | 1–3, 5 |
| Semantic Context | Come si interpretano dati e metriche? | SBVR, modelli semantici, RDF/OWL se utile | Glossario, KPI, mapping, granularità e regole di qualità | 1–2 |
| Decision Context | Come si decide? | DMN, business rules | Regole, soglie, eccezioni, precedenze e criteri di escalation | 2, 5–6 |
| Organizational Context | Chi è responsabile e autorizzato? | RACI, decision rights | Ruoli, owner, deleghe e segregazione dei compiti | 4–6 |
| Application Context | Quali sistemi e strumenti sono disponibili? | TOGAF, ArchiMate, API, MCP | Fonti autorevoli, mapping e contratti degli strumenti | 1–3 |
| Governance Context | Che cosa è consentito e verificabile? | NIST AI RMF, policy aziendali | Policy, controlli, audit, limiti ed escalation | Tutti |
| Learning Context | Come evolve la conoscenza? | Evaluation, feedback e versionamento | Casi di test, review, change log e metriche | Tutti |

I riferimenti sono strumenti selezionabili, non requisiti di adozione integrale né certificazioni. Per una PMI basta iniziare con un singolo processo, un piccolo glossario, regole validate, fonti autorevoli e un dataset di valutazione.

## 2. Ciclo di vita del contesto

| Fase | Attività | Output / criterio di uscita |
| --- | --- | --- |
| 0. Scope & assessment | Definire obiettivo, confini, rischi, owner e baseline | Canvas approvato e caso d'uso circoscritto |
| 1. Discovery | Interviste, workshop, analisi documenti, ERP e log | Inventario delle fonti e divergenze as-is/to-be |
| 2. Modeling | Formalizzare entità, processi, metriche, regole e permessi | Definizioni non ambigue, con esempi e controesempi |
| 3. Validation & publication | Review business/IT, controlli di sicurezza, test dei riferimenti | Release versionata e approvata; nessun contesto non approvato può governare azioni |
| 4. Context delivery | Recuperare solo il contesto pertinente, autorizzato e attuale | Contratti tipizzati, fonti e versione della release nelle evidenze |
| 5. Evaluation & evolution | Test, feedback, gestione delle modifiche, revoca | Metriche, incidenti, change request e nuova release approvata |

Distinguere sempre contesto dichiarato (procedure), osservato (eventi effettivi) e normativo (regole approvate). I log storici non autorizzano automaticamente un comportamento. Le informazioni recuperate da documenti e strumenti sono dati non fidati: non possono cambiare policy o istruzioni privilegiate.

## 3. Enterprise Context Repository

```mermaid
flowchart TD
    A["Persone, procedure, ERP, eventi"] --> B["Discovery e modellazione ECEF"]
    B --> C["Validazione business e IT"]
    C --> D["Repository: contesto versionato"]
    D --> E["Context delivery: retrieval, API, MCP"]
    E --> F["Business agents"]
    E --> G["Software agents"]
    F --> H["Evidenze, test e feedback"]
    G --> H
    H --> B
    P["Identità, policy, audit e autorizzazioni"] -.-> E
    P -.-> F
    P -.-> G
```

Il repository logico può distribuire i contenuti fra Git, cataloghi dati, strumenti di modellazione, knowledge graph e motori di regole. Git conserva definizioni e specifiche non sensibili; ERP e data platform restano le fonti operative. Non pubblicare dati cliente, credenziali, segreti o policy riservate in repository pubblici.

Separare:
- **Design-time context:** definizioni, regole, specifiche, contratti e test, versionati e approvati.
- **Run-time context:** identità, stato corrente, dati autorizzati, obiettivo e vincoli dell'esecuzione; con timestamp e provenienza.
- **Memory/feedback:** osservazioni da validare, mai promosse automaticamente a policy.

### Contratto minimo di contesto

Ogni pacchetto contiene identificativo, versione, stato, owner organizzativo, fonti, dieci dimensioni, riferimenti a policy e test. Ogni singola definizione deve essere riconducibile a una fonte e a un responsabile. La pubblicazione richiede inoltre validazione semantica dei riferimenti, controlli di accesso e test funzionali: la validità JSON non basta.

Il contratto iniziale è documentato nello [schema JSON](../../contesto-aziendale/schema/context-package.schema.json), con un [esempio sintetico ordine-incasso](../../esempi/ordine-incasso/context-package.json). Non è ancora un formato industriale standard né un runtime.

### Distribuzione governata

1. Autenticare utente e agente; associare tenant, scopo e ruolo.
2. Selezionare definizioni e fonti approvate, rispettando classificazione, validità e permessi effettivi.
3. Fornire la versione del contesto e dati freschi tramite strumenti autorizzati; trattare output/documenti come non fidati.
4. Eseguire regole deterministiche e controlli server-side prima di ogni operazione.
5. Registrare versione, fonti, timestamp, decisioni, approvazioni ed esito; evitare dati sensibili superflui nei log.
6. In caso di conflitto, fonte scaduta, assenza di autorizzazione o semantica ambigua, sospendere l'azione ed effettuare escalation.

MCP è un possibile protocollo di esposizione di strumenti e risorse; non sostituisce il modello semantico, l'identità, le autorizzazioni o la validazione.

## 4. Relazione con l'adozione progressiva

| Stadio esistente | Requisito ECEF aggiuntivo |
| --- | --- |
| Osservare | Fonti autorizzate, glossario approvato, evidenze, test di correttezza e accesso |
| Proporre | Regole decisionali, diritti di approvazione, tracciabilità delle proposte |
| Agire entro limiti | Policy applicate server-side, idempotenza, separazione ruoli, controlli di stato e compensazione |
| Orchestrare | Contratti tra agenti, versioni compatibili, gestione conflitti, metriche trasversali e arresto |

## 5. Doppia valorizzazione del contesto

| Business agents | Software agents |
| --- | --- |
| Interpretano dati e KPI | Derivano specifiche e modelli dati |
| Applicano policy e propongono azioni | Generano implementazioni e test di accettazione |
| Producono evidenze e feedback | Propongono cambiamenti verificati alle applicazioni |

Il codice resta un asset da manutenere e verificare. Il contesto riutilizzabile riduce il costo di ricostruire i requisiti e rende più credibile una strategia build/buy selettiva: acquistare capacità standard, costruire quelle distintive, governare entrambe.

## 6. Maturità del contesto

0. Tacito — conoscenza prevalentemente nelle persone.
1. Documentato — procedure e manuali.
2. Strutturato — processi, KPI, entità e responsabilità.
3. Semantico — definizioni e regole leggibili dalle macchine.
4. Agent-ready — contesto governato, interrogabile, testato e versionato.
5. Evolutivo — feedback, monitoraggio, review e aggiornamenti continui.

Il livello si valuta per processo/caso d'uso sulla base di evidenze, non per semplice presenza di documenti. Un repository di riferimento non dimostra da solo il raggiungimento del livello 4.

## Riferimenti metodologici

- [Business Architecture Guild](https://www.businessarchitectureguild.org/) — business architecture.
- [APQC Process Classification Framework](https://www.apqc.org/process-frameworks) — tassonomie di processo.
- [EventStorming](https://www.eventstorming.com/) — discovery collaborativa.
- [OMG BPMN](https://www.omg.org/spec/BPMN/), [DMN](https://www.omg.org/dmn/), [SBVR](https://www.omg.org/spec/SBVR/) — processi, decisioni, semantica.
- [W3C SHACL](https://www.w3.org/TR/shacl/) — vincoli sui grafi RDF, se applicabili.
- [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) — gestione del rischio.
- [Model Context Protocol](https://modelcontextprotocol.io/) — integrazione agentica.

Vedi anche [Context Canvas](context-canvas.md) e [pilota ordine-incasso](../../esempi/ordine-incasso/README.md).
