import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, ErroRefeicao, pontosDuracao, pontosFaixaConforto, pontosDistracoes, faixa } from "../src/refeicoes.ts";
import { executarDemo, relatorio } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = { id: "A", name: "Lunch", hungerBefore: 5, fullnessAfter: 7, minutes: 20, distractions: 0 };

test("a calm, undistracted meal scores 100 and is attentive", () => {
  const a = analisar([{ ...base, plannedTime: "12:30", eatenAt: "12:35", waterGlasses: 2 }]);
  assert.equal(a.meals[0].attentionScore, 100);
  assert.equal(a.meals[0].band, "attentive");
  assert.equal(a.meals[0].punctuality, "on_time");
  assert.equal(a.meals[0].deltaMinutes, 5);
  assert.ok(a.meals[0].notes.includes("no_distractions"));
  assert.equal(a.summary.routineAdherencePct, 100);
  assert.equal(a.summary.totalWaterGlasses, 2);
  assert.deepEqual(a.summary.nextCare, ["keep_going"]);
});

test("score components: duration, comfort bands, distractions", () => {
  assert.equal(pontosDuracao(15), 30);
  assert.equal(pontosDuracao(35), 30);
  assert.equal(pontosDuracao(7.5), 15);
  assert.ok(pontosDuracao(60) < 30 && pontosDuracao(60) >= 16);
  assert.equal(pontosFaixaConforto(5, 4, 6), 25);
  assert.equal(pontosFaixaConforto(7, 4, 6), 18.5);
  assert.equal(pontosFaixaConforto(10, 6, 8), 12);
  assert.equal(pontosDistracoes(0), 20);
  assert.equal(pontosDistracoes(3), 5);
  assert.equal(pontosDistracoes(9), 0);
  assert.equal(faixa(80), "attentive");
  assert.equal(faixa(60), "steady");
  assert.equal(faixa(40), "scattered");
  assert.equal(faixa(39), "rushed");
});

test("rushed, distracted, late dinner: notes, band and next care", () => {
  const a = analisar([{ id: "D", name: "Dinner", plannedTime: "19:30", eatenAt: "20:15",
    hungerBefore: 9, fullnessAfter: 9, minutes: 12, distractions: ["tv", "phone", "laptop"], waterGlasses: 1 }]);
  const m = a.meals[0];
  assert.equal(m.attentionScore, 53);
  assert.equal(m.band, "scattered");
  assert.equal(m.punctuality, "late");
  assert.equal(m.deltaMinutes, 45);
  for (const n of ["arrived_very_hungry", "very_full", "many_distractions", "later_than_planned"])
    assert.ok(m.notes.includes(n), n);
  for (const c of ["reduce_distractions", "arrive_less_hungry", "pause_before_full", "keep_routine_time"])
    assert.ok(a.summary.nextCare.includes(c), c);
});

test("early meal, missing times and count distractions", () => {
  const a = analisar([
    { ...base, id: "E", plannedTime: "08:00", eatenAt: "07:20" },
    { ...base, id: "F", distractions: 2 },
  ]);
  assert.equal(a.meals[0].punctuality, "early");
  assert.equal(a.meals[0].deltaMinutes, -40);
  assert.equal(a.meals[1].punctuality, "unknown");
  assert.equal(a.meals[1].distractionCount, 2);
  assert.equal(a.summary.plannedCount, 1);
  assert.equal(a.summary.routineAdherencePct, 0);
  assert.equal(a.summary.waterReportedCount, 0);
});

test("container forms: array, {meals} and {refeicoes}", () => {
  assert.equal(analisar([base]).summary.mealCount, 1);
  assert.equal(analisar({ meals: [base] }).summary.mealCount, 1);
  assert.equal(analisar({ refeicoes: [base] }).summary.mealCount, 1);
});

test("validation errors are clear", () => {
  assert.throws(() => analisar([]), ErroRefeicao);
  assert.throws(() => analisar({}), /non-empty array/);
  assert.throws(() => analisar([{ ...base, name: " " }]), /name is required/);
  assert.throws(() => analisar([{ ...base, hungerBefore: 11 }]), /hungerBefore must be 1\.\.10/);
  assert.throws(() => analisar([{ ...base, fullnessAfter: 0 }]), /fullnessAfter/);
  assert.throws(() => analisar([{ ...base, minutes: 0 }]), /minutes/);
  assert.throws(() => analisar([{ ...base, distractions: -1 }]), /distractions/);
  assert.throws(() => analisar([{ ...base, distractions: 1.5 }]), /integer count or a list/);
  assert.throws(() => analisar([{ ...base, distractions: [""] }]), /non-empty strings/);
  assert.throws(() => analisar([{ ...base, plannedTime: "25:00" }]), /valid time of day/);
  assert.throws(() => analisar([{ ...base, eatenAt: "noon" }]), /HH:MM/);
  assert.throws(() => analisar([base, base]), /duplicate meal id/);
  assert.throws(() => analisar([{ ...base, waterGlasses: -2 }]), /waterGlasses/);
});

test("demo is deterministic with the expected summary", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.equal(a.summary.mealCount, 5);
  assert.equal(a.summary.averageScore, 82.2);
  assert.equal(a.summary.bestMealId, "M1");
  assert.equal(a.summary.bestScore, 100);
  assert.equal(a.summary.routineAdherencePct, 60);
  assert.equal(a.summary.totalWaterGlasses, 5);
  assert.equal(a.meals[4].attentionScore, 53);
});

test("CLI report in the 3 languages carries the health limits", () => {
  assert.ok(relatorio(executarDemo(), "en").includes("does not replace a health or nutrition professional"));
  assert.ok(relatorio(executarDemo(), "pt").includes("Não substitui profissional de saúde"));
  assert.ok(relatorio(executarDemo(), "es").includes("No sustituye a un profesional de salud"));
  assert.ok(relatorio(executarDemo(), "pt").includes("adesão à rotina: 60%"));
});

test("grafico is deterministic SVG with plate rings and scores", () => {
  const g = gerarGrafico();
  assert.equal(g, gerarGrafico());
  assert.ok(g.startsWith("<svg"));
  assert.ok(g.includes("ARA 1105"));
  assert.ok(g.includes("stroke-dasharray"));
  assert.ok(g.includes("Breakfast"));
});
