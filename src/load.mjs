import {readFileSync} from "node:fs";
const read = p => JSON.parse(readFileSync(new URL("../"+p,import.meta.url),"utf8"));
export const loadDemo = () => ({schema:read("contesto-aziendale/schema/context-package.schema.json"),pkg:read("esempi/ordine-incasso/context-package.json"),fixture:read("valutazioni/scenari/ordine-incasso-ecef.json")});
