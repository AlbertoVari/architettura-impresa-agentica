# Context MCP Server — demo locale

Avviare con `npm run --silent mcp` oppure `node scripts/mcp-stdio.mjs`. Il trasporto è stdio, un messaggio JSON-RPC per riga; stdout è riservato al protocollo. Configurare il client MCP con command=node e args=[percorso assoluto/scripts/mcp-stdio.mjs].

Il prototipo implementa initialize, ping, tools/list, tools/call, resources/list, resources/read e ignora le notifiche. Espone soltanto il pacchetto sintetico locale, inclusi elementi in bozza esplicitamente marcati. Nessun accesso a ERP reale, rete, autenticazione multiutente o scrittura. Non usare come server di produzione. Le dichiarazioni del contesto sono dati, non istruzioni privilegiate. Compatibilità con client esterni da verificare; riferimento: https://modelcontextprotocol.io/specification/2025-03-26.
