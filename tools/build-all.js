// Builds every chapter and the index.html hub.
const fs = require("fs"), path = require("path"), cp = require("child_process");
const root = path.join(__dirname, "..");
const base = path.join(root, "src", "chapters");
const dirs = fs.readdirSync(base).filter((d) => /^ch\d+$/.test(d)).sort((a, b) => a.slice(2) - b.slice(2));
const items = [];
for (const d of dirs) {
  const mm = JSON.parse(fs.readFileSync(path.join(base, d, "meta.json"), "utf8"));
  if (!mm.files.every((f) => fs.existsSync(path.join(base, d, f)))) { console.log("skip " + d + " (incomplete)"); continue; }
  cp.execFileSync("node", [path.join(__dirname, "build.js"), path.join(base, d)], { stdio: "inherit" });
  const m = JSON.parse(fs.readFileSync(path.join(base, d, "meta.json"), "utf8"));
  items.push(m);
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Night City Run</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap">
<style>:root{--bg:#090a10;--panel:#13131c;--line:#2b2b3a;--ink:#e9e4da;--muted:#9a97a8;--red:#ff3355;--cyan:#38e1ff;--display:"Chakra Petch",system-ui,sans-serif}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 "IBM Plex Sans",system-ui,sans-serif;padding:32px max(16px,env(safe-area-inset-left,0px))}main{max-width:560px;margin:auto}
h1{margin:0;font:700 1.6rem/1 var(--display);letter-spacing:.05em}h1 span{color:var(--red);margin-left:.3em}
.sub{margin:6px 0 24px;color:var(--muted);font-size:.78rem;letter-spacing:.14em;text-transform:uppercase}.sub b{color:var(--red);font-weight:600}
a{display:block;padding:16px;margin:12px 0;border:1px solid var(--line);border-top:3px solid var(--red);border-radius:4px;background:var(--panel);color:var(--ink);text-decoration:none;font:600 1.05rem var(--display)}a:hover{border-color:var(--red)}
small{display:block;margin-top:2px;color:var(--muted);font:400 .85rem "IBM Plex Sans",sans-serif}</style></head>
<body><main><h1>NIGHT CITY<span>RUN</span></h1><p class="sub">Avventura testuale per <b>Cyberpunk RED</b></p>
${items.map((m) => `<a href="ch${m.number}.html">Capitolo ${m.number}: ${esc(m.title)}<small>${esc(m.blurb || "")}</small></a>`).join("\n")}
</main></body></html>`;
fs.writeFileSync(path.join(root, "index.html"), html);
console.log("wrote index.html");
// Optional artifact hub: ARTIFACT_LINKS='{"1":"https://...","2":...}' HUB_FRAGMENT_OUT=file
if (process.env.HUB_FRAGMENT_OUT) {
  const links = JSON.parse(process.env.ARTIFACT_LINKS || "{}");
  let frag = html.replace(/^<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport"[^>]*>/, '<meta name="claude:viewport-fit-sides" content="cover">')
    .replace("</head>\n<body><main>", "<main>").replace("</main></body></html>", "</main>");
  frag = frag.replace(/href="ch(\d+)\.html"/g, (m, n) => (links[n] ? `href="${links[n]}"` : m));
  fs.writeFileSync(process.env.HUB_FRAGMENT_OUT, frag);
}
