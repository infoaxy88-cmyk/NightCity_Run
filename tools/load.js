// Loads a chapter's scene data (SCENES, ENDINGS, OUT) into plain objects for tools.
const fs = require("fs");
const path = require("path");
module.exports = function load(dir) {
  const meta = JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8"));
  const src = meta.files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
  const fn = new Function(`const SCENES = {}, ENDINGS = {};\n${src}\nreturn { SCENES, ENDINGS };`);
  const { SCENES, ENDINGS } = fn();
  return { meta, SCENES, ENDINGS, src };
};
