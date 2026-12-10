# Pilota ECEF — eccezioni ordine-incasso

Questo è il primo caso d'uso già proposto nel [README principale](../../README.md), ora espresso come pacchetto di contesto. I dati, le regole e i ruoli sono sintetici e illustrativi. La v1.0.0 include un motore deterministico locale sulla fixture ERP sintetica; non esegue transazioni reali né interpreta richieste arbitrarie.

## Domanda

Quali ordini bloccati mettono maggiormente a rischio il fatturato? Spiega cause, evidenze e proposte, senza modificare l'ERP.

## Perimetro minimo

- Data di osservazione: 2026-12-10; orizzonte: 14 giorni inclusi, senza ordini già scaduti in questa specifica metrica (da definire separatamente).
- Valore residuo netto in EUR: importo non ancora evaso, al netto IVA. La somma è una proxy dell'esposizione, non una previsione di ricavo perso.
- Solo ordini bloccati del tenant e delle unità autorizzate; ordini non valutabili segnalati senza stimare importi.
- Ordinamento: valore decrescente, consegna crescente, ID crescente.
- Proposte: verifica credito, verifica materiale, verifica dati. Nessuna scrittura, nessun invio automatico, nessun impegno di spesa.
- Il filtro autorizzativo avviene prima del recupero delle informazioni da parte del modello.

## Artifact

- [Context package v0.1.0 (draft)](context-package.json): dieci dimensioni ECEF.
- [Fixture e risultati attesi](../../valutazioni/scenari/ordine-incasso-ecef.json): casi funzionali e avversi.
- [Schema JSON](../../contesto-aziendale/schema/context-package.schema.json): struttura del pacchetto.

## Passaggio successivo

Costruire un ERP simulato e un servizio di lettura autorizzato, un resolver del contesto e un calcolo deterministico della metrica. Il modello linguistico prepara spiegazioni e proposte su dati già filtrati. Eseguire i test di regressione prima di passare a proposte con approvazione. La validazione funzionale richiede il responsabile del processo e il controller.

La fase futura di azione richiederà contratti distinti, approvazioni autentiche, verifica dello stato al momento dell'esecuzione, idempotenza e strategie di compensazione. Non è abilitata dal presente pacchetto.

## Esecuzione v1.0.0

Dal root: `npm run demo`, `npm run platform`, `npm test`. Nessuna azione reale abilitata.
