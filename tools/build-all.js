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
const mk = (pwa) => `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Night City Run</title>
${pwa ? `<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#090a10"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Night City Run">` : ""}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap">
<style>:root{--bg:#090a10;--panel:rgba(19,19,28,.7);--line:#2b2b3a;--ink:#e9e4da;--muted:#9a97a8;--red:#ff3355;--cyan:#38e1ff;--display:"Chakra Petch",system-ui,sans-serif}
#art{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;opacity:.85;z-index:0;pointer-events:none}#shade{position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(9,10,16,.15),rgba(9,10,16,.55))}main{position:relative;z-index:1}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 "IBM Plex Sans",system-ui,sans-serif;padding:32px max(16px,env(safe-area-inset-left,0px))}main{max-width:560px;margin:auto}
h1{margin:0;font:700 1.6rem/1 var(--display);letter-spacing:.05em}h1 span{color:var(--red);margin-left:.3em}
.sub{margin:6px 0 24px;color:var(--muted);font-size:.78rem;letter-spacing:.14em;text-transform:uppercase}.sub b{color:var(--red);font-weight:600}
a{display:block;padding:16px;margin:12px 0;border:1px solid var(--line);border-top:3px solid var(--red);border-radius:4px;background:var(--panel);color:var(--ink);text-decoration:none;font:600 1.05rem var(--display)}a:hover{border-color:var(--red)}
#inst{margin:12px 0}#inst button{display:block;width:100%;padding:14px 16px;border:1px solid var(--red);border-radius:4px;background:var(--red);color:#19040a;font:600 1rem var(--display);letter-spacing:.04em;cursor:pointer}#instHelp{margin:10px 0 0;padding:12px 14px;border:1px solid var(--line);border-left:3px solid var(--cyan);border-radius:4px;background:var(--panel);color:var(--muted);font-size:.9rem}small{display:block;margin-top:2px;color:var(--muted);font:400 .85rem "IBM Plex Sans",sans-serif}</style></head>
<body><canvas id="art" aria-hidden="true"></canvas><div id="shade"></div><main><h1>NIGHT CITY<span>RUN</span></h1><p class="sub">Avventura testuale per <b>Cyberpunk RED</b></p>
${pwa ? `<div id="inst" hidden><button id="instBtn" type="button">Installa come app</button><p id="instHelp" hidden></p></div>` : ""}
${items.map((m) => `<a href="ch${m.number}.html">Capitolo ${m.number}: ${esc(m.title)}<small>${esc(m.blurb || "")}</small></a>`).join("\n")}
</main><script>
${fs.readFileSync(path.join(__dirname, "art.js"), "utf8")}
try{ART.draw(document.getElementById("art"),"hub","hub","Strade di Night City","Night City Run")}catch(e){}
</script>${pwa ? `<script>
${fs.readFileSync(path.join(__dirname, "pwa-hub.js"), "utf8")}
</script>` : ""}</body></html>`;
const html = mk(false);
fs.writeFileSync(path.join(root, "index.html"), mk(true));
console.log("wrote index.html");
// Optional artifact hub: ARTIFACT_LINKS='{"1":"https://...","2":...}' HUB_FRAGMENT_OUT=file
if (process.env.HUB_FRAGMENT_OUT) {
  const links = JSON.parse(process.env.ARTIFACT_LINKS || "{}");
  let frag = html.replace(/^<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport"[^>]*>/, '<meta name="claude:viewport-fit-sides" content="cover">')
    .replace("</head>\n<body>", "").replace("</body></html>", "");
  frag = frag.replace(/href="ch(\d+)\.html"/g, (m, n) => (links[n] ? `href="${links[n]}"` : m));
  fs.writeFileSync(process.env.HUB_FRAGMENT_OUT, frag);
}

// Service worker: precaches the pages and serves them offline (network first, cache fallback).
{
  const crypto = require("crypto");
  const files = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"]
    .concat(items.map((m) => `ch${m.number}.html`));
  const h = crypto.createHash("sha1");
  files.filter((f) => f !== "./").forEach((f) => h.update(fs.readFileSync(path.join(root, f))));
  const ver = h.digest("hex").slice(0, 10);
  fs.writeFileSync(path.join(root, "sw.js"), `// Generated by tools/build-all.js. Do not edit.
const CACHE = "ncrun-${ver}";
const FILES = ${JSON.stringify(files)};
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((m) => m || caches.match("index.html"))));
});
`);
  console.log("wrote sw.js " + ver);
}
