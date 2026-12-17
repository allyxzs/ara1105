import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1105", porta: 11050 });
});

test("GET /api/demo returns the fictional routine", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.mealCount, 5);
  assert.equal(d.summary.averageScore, 82.2);
  assert.ok(d.summary.nextCare.length > 0);
});

test("POST /api/analyze scores a user meal", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ meals: [{ id: "U1", name: "Lunch", plannedTime: "12:30", eatenAt: "12:40",
      hungerBefore: 6, fullnessAfter: 7, minutes: 24, distractions: 1, waterGlasses: 1 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.meals[0].attentionScore, 95);
  assert.equal(d.meals[0].punctuality, "on_time");
});

test("POST /api/analyze rejects invalid JSON and invalid meals with 400", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ meals: [{ id: "Z", name: "X", hungerBefore: 99, fullnessAfter: 7, minutes: 20, distractions: 0 }] }),
  });
  assert.equal(bad2.status, 400);
  const body = await bad2.json();
  assert.ok(String(body.error).includes("hungerBefore"));
});

test("GET / serves the trilingual plate page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1105"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  assert.ok(html.includes('id="plate"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
