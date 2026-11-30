// Valida i dati strutturati di una pagina con il vocabolario di schema.org, scaricato a parte:
//   curl -sL https://schema.org/version/latest/schemaorg-current-https.jsonld -o <file>
// uso: node scripts/verifica-jsonld.mjs dist/index.html <file>
// Controlla che ogni tipo e ogni proprietà esistano, che la proprietà valga per quel tipo (o un suo antenato), che il
// valore sia di un tipo previsto e che ogni riferimento @id esista.
import { readFileSync } from 'node:fs';

const [pagina, vocabolario] = process.argv.slice(2);
const nodi = new Map(JSON.parse(readFileSync(vocabolario, 'utf8'))['@graph'].map((n) => [n['@id'].replace('schema:', ''), n]));
const elenco = (x) => [x ?? []].flat().map((i) => (i['@id'] ?? i).replace('schema:', ''));
const antenati = (t, visti = new Set()) => {
  if (visti.has(t)) return visti;
  visti.add(t);
  for (const p of elenco(nodi.get(t)?.['rdfs:subClassOf'])) antenati(p, visti);
  return visti;
};
const html = readFileSync(pagina, 'utf8');
const blocchi = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const errori = [];
let controllate = 0;
const ids = new Set(blocchi.flatMap((b) => b['@graph'].map((n) => n['@id'])));
function valore(v, attesi, dove) {
  if (v && typeof v === 'object') {
    if (!v['@type']) {
      if (!ids.has(v['@id'])) errori.push(`${dove}: riferimento @id che non esiste`);
      return;
    }
    if (!attesi.some((a) => antenati(v['@type']).has(a))) errori.push(`${dove}: ${v['@type']} non previsto (${attesi})`);
    return nodo(v, dove);
  }
  const semplici = { string: ['Text', 'URL', 'Date', 'DateTime', 'Language', 'CssSelectorType'], number: ['Number', 'Integer'], boolean: ['Boolean'] }[typeof v];
  if (!attesi.some((a) => semplici.includes(a) || [...antenati(a)].some((x) => semplici.includes(x)))) errori.push(`${dove}: valore ${typeof v} non previsto (${attesi})`);
  if (typeof v === 'string' && attesi.join() === 'URL' && !/^https:\/\//.test(v)) errori.push(`${dove}: non è un URL assoluto`);
}
function nodo(n, dove) {
  const tipo = n['@type'];
  if (!nodi.has(tipo)) return errori.push(`${dove}: tipo ${tipo} inesistente`);
  for (const [k, v] of Object.entries(n)) {
    if (k.startsWith('@')) continue;
    controllate++;
    const p = nodi.get(k);
    const qui = `${dove}.${k}`;
    if (!p) { errori.push(`${qui}: proprietà inesistente`); continue; }
    if (!elenco(p['schema:domainIncludes']).some((d) => antenati(tipo).has(d))) errori.push(`${qui}: non vale per ${tipo}`);
    for (const x of [v].flat()) valore(x, elenco(p['schema:rangeIncludes']), qui);
  }
}
for (const b of blocchi) for (const n of b['@graph']) nodo(n, n['@type']);
console.log(`${blocchi.length} blocco, tipi: ${blocchi.flatMap((b) => b['@graph'].map((n) => n['@type'])).join(', ')}. Proprietà controllate: ${controllate}.`);
console.log(errori.length ? `Errori (${errori.length}):\n- ${errori.join('\n- ')}` : 'Nessun errore.');
process.exit(errori.length || !blocchi.length ? 1 : 0);
