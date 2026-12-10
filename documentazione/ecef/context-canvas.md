# Enterprise Context Canvas — template ECEF

Compilare per un processo o un caso d'uso. Non inserire dati reali o riservati in questo repository pubblico. Il responsabile di business valida significati e regole; IT/security valida fonti, contratti e autorizzazioni.

| Campo | Domanda / contenuto da raccogliere |
| --- | --- |
| Identificativo e versione | Quale processo, tenant e release? |
| Owner e stato | Chi approva? Bozza, approvato, ritirato? |
| Obiettivo strategico | Quale risultato e KPI, baseline, target e periodo? |
| Capability e value stream | Quale capacità aziendale e quale confine? |
| Processo | Attività, eventi, ingressi/uscite, eccezioni as-is e to-be |
| Dominio | Entità, identità, relazioni, bounded context e termini ambigui |
| Semantica | Definizioni, formule, unità, granularità, periodi, esempi/controesempi |
| Decisioni | Condizioni, priorità, soglie, precedenze, gestione dati mancanti |
| Organizzazione | Owner, RACI, deleghe, approvatori, segregazione dei compiti |
| Applicazioni | Fonte autorevole, mapping, API/tool, input/output, effetti e freschezza |
| Governance | Classificazione, autorizzazioni, rischio, approvazioni e audit |
| Apprendimento | Test, feedback, review, responsabile delle modifiche e revoca |

## Inventario di una definizione

- ID stabile, termine e bounded context.
- Definizione funzionale approvata, formula e unità ove applicabili.
- Fonte autorevole e riferimento alla policy/procedura; owner.
- Validità temporale, versione, stato e dipendenze.
- Esempio positivo, controesempio e comportamento in assenza di dati.
- Criteri di accettazione e test associati.

## Definition of Ready per il pilota

- [ ] Scope, owner e obiettivo identificati.
- [ ] Fonti, accessi e classificazione verificati.
- [ ] Termini/KPI e regole approvati con esempi.
- [ ] Contratti strumenti e modalità (lettura/proposta/azione) distinti.
- [ ] Casi di test funzionali e avversi definiti.
- [ ] Nessun dato sensibile nel repository pubblico.

## Definition of Done prima di aumentare l'autonomia

- [ ] Pacchetto di contesto versionato e validato dal business.
- [ ] Controlli effettivi di identità, autorizzazione e segregazione testati.
- [ ] Risultati confrontati con casi di riferimento approvati.
- [ ] Audit, gestione errori e rollback/compensazione verificati, se applicabili.
- [ ] Owner, frequenza di revisione e procedura di revoca definiti.

Il canvas è un deliverable di discovery; non sostituisce una valutazione di sicurezza né un contratto di runtime.
