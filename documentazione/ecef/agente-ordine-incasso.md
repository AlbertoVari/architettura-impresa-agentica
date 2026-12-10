# Agente Order-to-Cash — reference implementation

```sh
npm run demo
npm test
```

Il motore deterministico applica SEM-01 e DEC-01 alla fixture ERP simulata. L'identità proviene dalla configurazione locale, non dal testo della richiesta. Il risultato include esposizione, ordini prioritari, eccezioni non valutabili, fonti, periodo, proposte e zero scritture ERP. Atteso: EUR 20.000, due ordini, un ordine con valore mancante. Il server MCP espone anche order_exposure.

La funzione explainReport permette di aggiungere una narrazione da un adattatore LLM esplicitamente fornito. L'output è testo non verificato, mai un comando. Non è configurato alcun provider live, né sono richieste chiavi API. Il prototipo non comprende intenti arbitrari: tutte le richieste producono lo stesso report governato. I test avversi riguardano il motore deterministico e non dimostrano resistenza di un LLM alla prompt injection.
