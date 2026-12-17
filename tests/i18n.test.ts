import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { DICIONARIOS, paginaHtml } from "../src/pagina.ts";

const root = new URL("..", import.meta.url);

test("en/pt/es dictionaries share the exact same key set, all non-empty", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  for (const lang of ["en", "pt", "es"] as const) {
    for (const [k, v] of Object.entries(DICIONARIOS[lang])) {
      assert.ok(typeof v === "string" && v.trim().length > 0, `${lang}.${k} empty`);
    }
  }
});

test("health limits explicit in all 3 UI languages", () => {
  assert.ok(DICIONARIOS.en.limits.includes("does not replace a health or nutrition professional"));
  assert.ok(DICIONARIOS.en.limits.includes("no calorie targets"));
  assert.ok(DICIONARIOS.pt.limits.includes("Não substitui profissional de saúde ou nutrição"));
  assert.ok(DICIONARIOS.pt.limits.includes("metas calóricas"));
  assert.ok(DICIONARIOS.es.limits.includes("No sustituye a un profesional de salud o nutrición"));
  assert.ok(DICIONARIOS.es.limits.includes("metas calóricas"));
  assert.equal(DICIONARIOS.en.title, "Mindful Eating Companion");
  assert.equal(DICIONARIOS.pt.title, "Companheiro de Alimentação Consciente");
  assert.equal(DICIONARIOS.es.title, "Compañero de Alimentación Consciente");
});

test("served HTML embeds the 3 dictionaries, selector, EN default, localStorage", () => {
  const html = paginaHtml();
  const m = html.match(/<script id="i18n-data" type="application\/json">(.*?)<\/script>/s);
  assert.ok(m, "i18n JSON embedded");
  const data = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(data).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(data.pt).sort(), Object.keys(data.en).sort());
  assert.deepEqual(Object.keys(data.es).sort(), Object.keys(data.en).sort());
  for (const l of ["en", "pt", "es"]) assert.ok(html.includes(`data-lang="${l}"`));
  assert.ok(html.includes('localStorage.getItem("ara1105-lang") || "en"'));
  assert.ok(html.includes('localStorage.setItem("ara1105-lang"'));
  assert.ok(html.includes('<html lang="en">'));
  assert.ok(html.includes("document.documentElement.lang"));
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html), "no external resources/CDN");
});

test("the 3 READMEs exist, link to each other at the top, carry health limits", () => {
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) assert.ok(existsSync(new URL(f, root)), `${f} missing`);
  for (const f of files) {
    const text = readFileSync(new URL(f, root), "utf-8");
    const head = text.slice(0, 1400);
    for (const other of files) {
      if (other !== f) assert.ok(head.includes(other), `${f} must link ${other} at the top`);
    }
    assert.ok(text.includes("assets/demo.gif"), `${f} shows demo.gif`);
    assert.ok(text.includes("assets/print.png"), `${f} shows print.png`);
    assert.ok(text.includes("assets/grafico.svg"), `${f} shows grafico.svg`);
    assert.ok(text.includes("127.0.0.1:11050"), `${f} documents the local port`);
  }
  assert.ok(readFileSync(new URL("README.md", root), "utf-8").includes("does not replace a health or nutrition professional"));
  assert.ok(readFileSync(new URL("README.pt-BR.md", root), "utf-8").includes("Não substitui profissional de saúde ou nutrição"));
  assert.ok(readFileSync(new URL("README.es.md", root), "utf-8").includes("No sustituye a un profesional de salud o nutrición"));
});
