// Builds every chapter and the index.html hub.
const fs = require("fs"), path = require("path"), cp = require("child_process");
const root = path.join(__dirname, "..");
const base = path.join(root, "src", "chapters");
const dirs = fs.readdirSync(base).filter((d) => /^ch\d+$/.test(d)).sort((a, b) => a.slice(2) - b.slice(2));
const items = [];
for (const d of dirs) {
  cp.execFileSync("node", [path.join(__dirname, "build.js"), path.join(base, d)], { stdio: "inherit" });
  const m = JSON.parse(fs.readFileSync(path.join(base, d, "meta.json"), "utf8"));
  items.push(m);
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Night City Run</title>
<style>body{margin:0;background:#0b0d12;color:#dfe6ee;font:16px/1.5 system-ui,sans-serif;padding:32px 16px}main{max-width:560px;margin:auto}h1{letter-spacing:.08em;text-transform:uppercase;font-size:1.6rem}a{display:block;padding:16px;margin:12px 0;border:1px solid #2b3442;border-radius:6px;color:#7fe3d6;text-decoration:none}a:hover{border-color:#7fe3d6}small{display:block;color:#8895a7}</style></head>
<body><main><h1>Night City Run</h1><p>Avventura testuale per Cyberpunk RED. Scegli un capitolo.</p>
${items.map((m) => `<a href="ch${m.number}.html">Capitolo ${m.number}: ${esc(m.title)}<small>${m.number === 1 ? "Il deck di Teo al Molo 9" : "Qualche settimana dopo, con Nox potenziata"}</small></a>`).join("\n")}
</main></body></html>`;
fs.writeFileSync(path.join(root, "index.html"), html);
console.log("wrote index.html");
