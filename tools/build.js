#!/usr/bin/env node
// Usage: node tools/build.js [chapterDir]   (default: src/chapters/ch1)
// Writes index.html (standalone page) and, if FRAGMENT_OUT is set, the bare fragment used for Claude artifacts.
const fs = require("fs");
const path = require("path");
const load = require("./load");
const root = path.join(__dirname, "..");
const dir = path.resolve(process.argv[2] || path.join(root, "src/chapters/ch1"));
const { meta, src } = load(dir);
let t = fs.readFileSync(path.join(root, "src/template.html"), "utf8");
t = t.replace("/*DATA*/", () => src);
t = t.replace("{{CHAPTER}}", `Capitolo ${meta.number} &middot; ${meta.title}`);
t = t.replace('const KEY = "ncrun.ch1.v1";', `const KEY = "${meta.storageKey}";`);
t = t.replace('scene: "s1"', `scene: "${meta.start}"`);
const full = '<!doctype html>\n<html lang="it">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n' + t + "\n</body>\n</html>\n";
fs.writeFileSync(path.join(root, "index.html"), full);
if (process.env.FRAGMENT_OUT) fs.writeFileSync(process.env.FRAGMENT_OUT, t);
const js = t.match(/<script>\n([\s\S]*)<\/script>/)[1];
new Function(js); // syntax check
console.log(`built index.html (${full.length} bytes) for chapter ${meta.number}: ${meta.title}`);
