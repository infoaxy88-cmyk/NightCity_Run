// Loads a chapter's data (SCENES, ENDINGS, INTROS, START, CHAR) into plain objects for tools.
const fs = require("fs");
const path = require("path");
module.exports = function load(dir) {
  const meta = JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8"));
  const src = meta.files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
  const fn = new Function(`const SCENES = {}, ENDINGS = {}, INTROS = {}, START = [], PATHS = {};\nlet CHAR = null, TYPHOON = null, BRIEF = null;\n${src}\nreturn { SCENES, ENDINGS, INTROS, START, PATHS, CHAR, TYPHOON };`);
  return Object.assign({ meta, src }, fn());
};
