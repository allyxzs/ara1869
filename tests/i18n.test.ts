import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { I18N, PAGE } from "../src/pagina.ts";
test("three dictionaries with identical keys", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 25);
});
test("page has selector, localStorage, EN default", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", 'var lang="en"'])
    assert.ok(PAGE.includes(s), s);
});
test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(existsSync(f), f);
  const md = readFileSync("README.md", "utf-8");
  assert.ok(md.includes("README.pt-BR.md") && md.includes("README.es.md"));
  assert.ok(md.includes("assets/demo.gif") && md.includes("assets/print.png") && md.includes("assets/grafico.svg"));
});
