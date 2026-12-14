#!/usr/bin/env node
// Checks structure, outcome texts, reachability of every scene/ending and of the typhoon (Acid Rain 100%).
const path = require("path");
const load = require("./load");
const dir = path.resolve(process.argv[2] || path.join(__dirname, "../src/chapters/ch1"));
const { meta, SCENES, ENDINGS, INTROS, START, PATHS } = load(dir);
const errs = [];
const edges = (s) => [...s.ch.map((c) => [c[1], c[2]]), [s.cs[1], s.cs[2]], [s.cf[1], s.cf[2]]];
for (const [id, s] of Object.entries(SCENES)) {
  if (s.ch.length !== 4) errs.push(`${id}: ${s.ch.length} choices (expected 4)`);
  s.ch.forEach((c, i) => { if (!c[3]) errs.push(`${id}: choice ${i + 1} has no outcome text`); });
  for (const [to, d] of edges(s)) {
    if (!SCENES[to] && !ENDINGS[to]) errs.push(`${id} -> missing scene ${to}`);
    if (typeof d !== "number") errs.push(`${id}: bad acid delta`);
  }
  if (s.txt.split(/\s+/).length > 160) errs.push(`${id}: scene text longer than 160 words`);
}
for (const x of START) if (x.path && !PATHS[x.path]) errs.push(`start ${x.intro}: path ${x.path} missing`);
for (const [name, p] of Object.entries(PATHS)) for (const [id, q] of Object.entries(p)) {
  const o = SCENES[id] || ENDINGS[id] || INTROS[id];
  if (!o) { errs.push(`path ${name}: unknown id ${id}`); continue; }
  for (const k of Object.keys(q)) if (!["t", "txt", "loc", "time", "ch", "cs", "cf"].includes(k)) errs.push(`path ${name}/${id}: unsupported field ${k}`);
  for (const i of Object.keys(q.ch || {})) if (!o.ch || !o.ch[i] || q.ch[i].length !== 2) errs.push(`path ${name}/${id}: bad choice patch ${i}`);
}
const seen = new Set(), scenes = new Set(), ends = new Set();
let typhoon = false;
const starts = START.length ? START.map((x) => [x.intro, x.acid]) : [[meta.start, 0]];
for (const x of START) if (!INTROS[x.intro]) errs.push(`start ${x.intro} missing`);
for (const [id, e] of Object.entries(INTROS)) if (!SCENES[e.to]) errs.push(`intro ${id} -> missing ${e.to}`);
const stack = starts.slice();
while (stack.length) {
  const [id, a] = stack.pop();
  const k = id + ":" + a;
  if (seen.has(k)) continue;
  seen.add(k);
  if (ENDINGS[id]) { ends.add(id); continue; }
  if (INTROS[id]) { stack.push([INTROS[id].to, a]); continue; }
  scenes.add(id);
  for (const [to, d] of edges(SCENES[id])) {
    const na = Math.max(0, a + d);
    if (na >= 100) { typhoon = true; continue; }
    stack.push([to, na]);
  }
}
const unreachable = Object.keys(SCENES).filter((i) => !scenes.has(i)).concat(Object.keys(ENDINGS).filter((i) => !ends.has(i)));
let cur = START.length ? INTROS[START[0].intro].to : meta.start, acid = START.length ? START[0].acid : 0; const ideal = [];
while (SCENES[cur]) { ideal.push(cur); acid = Math.max(0, acid + SCENES[cur].ch[0][2]); cur = SCENES[cur].ch[0][1]; }
console.log(`chapter ${meta.number}: ${Object.keys(SCENES).length} scenes, ${Object.keys(ENDINGS).length} endings`);
console.log(`ideal path (choice A every time): ${ideal.join(" > ")} > ${cur}, Acid Rain ${acid}%`);
console.log(`typhoon reachable: ${typhoon}; unreachable nodes: ${unreachable.join(", ") || "none"}`);
if (errs.length) { console.error("ERRORS:\n" + errs.join("\n")); process.exit(1); }
console.log("OK");
