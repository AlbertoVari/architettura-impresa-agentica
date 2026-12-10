# Context Discovery Toolkit

1. Definire obiettivo e owner con il Canvas.
2. Intervistare process owner, controller e IT: distinguere processo dichiarato, osservato e atteso.
3. Per ogni dimensione registrare ID, nome, dichiarazione, owner e riferimenti alle fonti; separare fatti, ipotesi e policy.
4. Importare un JSON con id, owner, environment=synthetic, sources e dimensions secondo lo schema ECEF. Il comando produce una bozza e le dimensioni mancanti.
5. Completare le lacune e sottoporre la bozza a validazione strutturale e review umana.

```sh
npm run discover
npm run discover -- percorso/input.json
``

Il prototipo non estrae automaticamente documenti o ERP, non effettua interviste e non approva contenuti. Accetta solo dati dichiarati sintetici e fonti classificate public: l'operatore deve comunque verificare che non contengano informazioni riservate. Usare il template Context Canvas per la rilevazione reale in un ambiente privato.
