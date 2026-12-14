#!/usr/bin/env node
// Generates docs/albero-capitolo-N.md from the chapter data: map, tables, rules.
const fs = require("fs");
const path = require("path");
const load = require("./load");
const dir = path.resolve(process.argv[2] || path.join(__dirname, "../src/chapters/ch1"));
const { meta, SCENES, ENDINGS, INTROS, START, PATHS } = load(dir);
const K = ["A", "B", "C", "D"];
const sg = (n) => (n > 0 ? "+" + n : String(n));
const label = (id) => (SCENES[id] ? SCENES[id].t : ENDINGS[id].t);
const kind = (id) => (SCENES[id] ? (id[0] === "s" ? "spine" : "dev") : "end");
let ideal = [], cur = START.length ? INTROS[START[0].intro].to : meta.start;
while (SCENES[cur]) { ideal.push(cur); cur = SCENES[cur].ch[0][1]; }
ideal.push(cur);
let o = `# Capitolo ${meta.number}: ${meta.title}\n\nMappa dell'albero delle scelte. File generato da \`tools/gen-tree.js\`, non modificare a mano: i contenuti stanno in \`src/chapters/ch${meta.number}/\`.\n\n`;
o += `## Regole del sistema\n\n- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.\n- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.\n- A **100%** scatta il tifone su Night City: game over.\n- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.\n- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (\`ch[i][3]\` nei dati) prima della scena successiva.\n\n`;
if (START.length) {
  o += `## Prologo: come è finito il capitolo precedente\n\n| Finale precedente | Prologo | Acid Rain di partenza |\n|---|---|---|\n`;
  for (const x of START) o += `| ${x.t} | \`${x.intro}\` ${INTROS[x.intro].t} → \`${INTROS[x.intro].to}\` | ${x.acid}% |\n`;
  o += "\n";
}
o += `## Serie ideale\n\n${ideal.map((i) => `\`${i}\` ${label(i)}`).join(" → ")}\n\n`;
o += `## Diagramma\n\n\`\`\`mermaid\nflowchart TD\n`;
for (const [id, s] of Object.entries(SCENES)) o += `  ${id}["${id}: ${s.t.replace(/"/g, "")}"]\n`;
for (const [id, e] of Object.entries(ENDINGS)) o += `  ${id}(["${id}: ${e.t.replace(/"/g, "")}"])\n`;
for (const [id, s] of Object.entries(SCENES)) {
  const seen = new Set();
  s.ch.forEach((c, i) => {
    const k = id + c[1];
    if (seen.has(k)) return; seen.add(k);
    o += `  ${id} ${i === 0 ? "==>" : "-->"}|"${K[i]} ${sg(c[2])}"| ${c[1]}\n`;
  });
}
o += "```\n\nLinea doppia = serie ideale. I rami critici sono nelle tabelle sotto.\n\n";
o += `## Scene\n\n`;
for (const [id, s] of Object.entries(SCENES)) {
  o += `### \`${id}\` ${s.t}\n\n${kind(id) === "spine" ? "Tronco principale." : "Deviazione."} ${s.time}, ${s.loc}.\n\n| | Scelta | Va a | Acid Rain |\n|---|---|---|---|\n`;
  s.ch.forEach((c, i) => { o += `| ${K[i]} | ${c[0]} | \`${c[1]}\` ${label(c[1])} | ${sg(c[2])}% |\n`; });
  o += `| 10 | *Successo critico* | \`${s.cs[1]}\` ${label(s.cs[1])} | ${sg(s.cs[2])}% |\n| 1 | *Fallimento critico* | \`${s.cf[1]}\` ${label(s.cf[1])} | ${sg(s.cf[2])}% |\n\n`;
}
o += `## Finali\n\n| Id | Tipo | Titolo |\n|---|---|---|\n`;
for (const [id, e] of Object.entries(ENDINGS)) o += `| \`${id}\` | ${e.kind === "good" ? "ideale" : e.kind === "mid" ? "alternativo" : "tragico"} | ${e.t} |\n`;
if (Object.keys(PATHS).length) {
  o += `\n## Varianti di percorso\n\nIl prologo scelto attiva varianti di testo (destinazioni e Acid Rain restano invariati).\n\n`;
  for (const [name, p] of Object.entries(PATHS)) {
    o += `### \`${name}\`\n\nAttivata da: ${START.filter((x) => x.path === name).map((x) => x.t).join(", ")}.\n\n`;
    for (const [id, q] of Object.entries(p)) {
      const parts = Object.keys(q).map((k) => (k === "ch" ? "scelte " + Object.keys(q.ch).map((i) => K[i]).join(", ") : k === "txt" ? "testo" : k === "t" ? "titolo" : k === "cs" ? "successo critico" : k === "cf" ? "fallimento critico" : k));
      o += `- \`${id}\` ${label(id)}: ${parts.join(", ")}\n`;
    }
    o += "\n";
  }
}
o += `\nIl finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.\n\n## Per i capitoli successivi\n\n- I finali \`e1\`-\`e4\` sono i punti di ingresso del Capitolo ${meta.number + 1}. \n- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).\n`;
fs.mkdirSync(path.join(__dirname, "../docs"), { recursive: true });
const out = path.join(__dirname, `../docs/albero-capitolo-${meta.number}.md`);
fs.writeFileSync(out, o);
console.log("wrote", out);
