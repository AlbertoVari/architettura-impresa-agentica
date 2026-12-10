# Enterprise Context Repository — reference structure

Questo spazio contiene il contratto iniziale ECEF. La struttura logica non impone un unico database o una specifica piattaforma.

- [Schema del pacchetto](schema/context-package.schema.json): formato v0.1 illustrativo.
- [Pacchetto ordine-incasso](../esempi/ordine-incasso/context-package.json): esempio sintetico in bozza.
- [Casi di valutazione](../valutazioni/scenari/ordine-incasso-ecef.json): risultati attesi, non risultati di esecuzione.

Le dieci dimensioni sono organizzate nel pacchetto. Quando la conoscenza cresce, separare capability, processi, semantica, decisioni, policy, integrazioni e valutazioni in moduli con ID stabili e riferimenti espliciti. Mantenere le definizioni versionate; dati operativi, segreti e credenziali restano fuori da Git.

## Validazione

Lo schema JSON verifica la struttura. Un futuro validatore di repository deve verificare anche:
- unicità degli ID, risoluzione di sourceRefs/testRefs;
- coerenza delle versioni, delle date e degli stati;
- approvazione delle definizioni usate e assenza di fonti ritirate;
- controlli effettivi di accesso e classificazione al runtime.

Il pacchetto di esempio è una bozza e non autorizza alcuna azione reale. Un motore di esecuzione non è ancora implementato.
