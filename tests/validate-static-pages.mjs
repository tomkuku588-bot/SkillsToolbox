import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

function read(path) {
  const file = join(root, path);
  assert.ok(existsSync(file), `${path} should exist`);
  return readFileSync(file, "utf8");
}

const files = {
  index: read("index.html"),
  privacy: read("privacy-policy.html"),
  agreement: read("user-agreement.html"),
  css: read("assets/site.css"),
  js: read("assets/i18n.js"),
  pagesWorkflow: read(".github/workflows/pages.yml"),
};

for (const [name, html] of Object.entries({
  index: files.index,
  privacy: files.privacy,
  agreement: files.agreement,
})) {
  assert.match(html, /lang="zh-CN"/, `${name} should default to Simplified Chinese`);
  assert.match(html, /data-lang-switcher/, `${name} should expose a language switcher`);
  assert.match(html, /tomkuku588@gmail\.com/, `${name} should include the contact email`);
  assert.match(html, /assets\/site\.css/, `${name} should load the shared stylesheet`);
  assert.match(html, /assets\/i18n\.js/, `${name} should load the language script`);
}

for (const [name, html] of Object.entries({
  privacy: files.privacy,
  agreement: files.agreement,
})) {
  assert.match(html, /data-lang="zh"/, `${name} should include Chinese content`);
  assert.match(html, /data-lang="en"/, `${name} should include English content`);
  assert.match(html, /2026-05-19-v1/, `${name} should preserve the documented version`);
  assert.match(html, /com\.xmgod\.skills/, `${name} should preserve the package name`);
  assert.match(html, /mailto:tomkuku588@gmail\.com/, `${name} should expose a mail link`);
}

assert.match(files.index, /privacy-policy\.html/, "index should link to the privacy page");
assert.match(files.index, /user-agreement\.html/, "index should link to the agreement page");
assert.match(files.css, /prefers-reduced-motion/, "stylesheet should respect reduced motion");
assert.match(files.js, /localStorage/, "language choice should persist locally");
assert.match(files.js, /URLSearchParams/, "language can be selected through the query string");
assert.match(files.pagesWorkflow, /actions\/upload-pages-artifact@/, "workflow should upload a Pages artifact");
assert.match(files.pagesWorkflow, /actions\/deploy-pages@/, "workflow should deploy to GitHub Pages");
assert.match(files.pagesWorkflow, /branches:\s*\[\s*main\s*\]/, "workflow should deploy pushes from main");

console.log("Static legal pages look ready.");
