#!/usr/bin/env node
// Usage: node tools/build.js [chapterDir]   (default: src/chapters/ch1)
// Writes ch<N>.html (standalone page). If FRAGMENT_OUT is set, also writes the bare fragment used for Claude artifacts.
const fs = require("fs");
const path = require("path");
const load = require("./load");
const root = path.join(__dirname, "..");
const dir = path.resolve(process.argv[2] || path.join(root, "src/chapters/ch1"));
const { meta, src } = load(dir);
let t = fs.readFileSync(path.join(root, "src/template.html"), "utf8");
t = t.replace("/*DATA*/", () => src);
t = t.replace("/*FEATURES*/{}", () => JSON.stringify(meta.features || {}));
t = t.replace("{{TITLE}}", meta.pageTitle || "Night City Run");
t = t.replace("{{CHAPTER}}", `Capitolo ${meta.number} &middot; ${meta.title}`);
t = t.replace("{{HUB}}", process.env.HUB_URL || "index.html");
t = t.replace("/*ART*/", () => fs.readFileSync(path.join(root, "tools/art.js"), "utf8"));
t = t.replace("{{NUM}}", String(meta.number));
t = t.replace("{{NEXT}}", String(meta.number + 1));
t = t.replace('const KEY = "ncrun.ch1.v1";', `const KEY = "${meta.storageKey}";`);
t = t.split('scene: "s1"').join(`scene: "${meta.start}"`);
const full = '<!doctype html>\n<html lang="it">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#090a10">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n</head>\n<body>\n' + t + "\n<script>if (\"serviceWorker\" in navigator && /^https?:$/.test(location.protocol)) window.addEventListener(\"load\", function () { navigator.serviceWorker.register(\"sw.js\").catch(function () {}); });</script>\n</body>\n</html>\n";
const out = path.join(root, `ch${meta.number}.html`);
fs.writeFileSync(out, full);
if (process.env.FRAGMENT_OUT) fs.writeFileSync(process.env.FRAGMENT_OUT, t);
new Function(t.match(/<script>\n([\s\S]*)<\/script>/)[1]); // syntax check
console.log(`built ${path.basename(out)} (${full.length} bytes): chapter ${meta.number}, ${meta.title}`);
