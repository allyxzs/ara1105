// refeicoes.ts — core of ARA 1105 Mindful Eating Companion.
// Attention score per meal (0–100) from duration, starting hunger,
// ending fullness and distractions; punctuality vs the planned time;
// routine summary and gentle next-care codes. It reasons only over
// numbers you provide: no diagnosis, no prescribed diet, no calorie
// targets — and it does not replace a health/nutrition professional.

export class ErroRefeicao extends Error {}

export interface RefeicaoEntrada {
  id: string;
  name: string;
  plannedTime?: string;
  eatenAt?: string;
  hungerBefore: number;   // 1 (not hungry) .. 10 (ravenous)
  fullnessAfter: number;  // 1 (still empty) .. 10 (stuffed)
  minutes: number;
  distractions: number | string[];
  waterGlasses?: number;
}

export type Faixa = "attentive" | "steady" | "scattered" | "rushed";
export type Pontualidade = "on_time" | "early" | "late" | "unknown";

export interface RefeicaoAnalisada {
  id: string;
  name: string;
  plannedTime: string | null;
  eatenAt: string | null;
  hungerBefore: number;
  fullnessAfter: number;
  minutes: number;
  distractionCount: number;
  distractions: string[];
  waterGlasses: number | null;
  attentionScore: number;
  band: Faixa;
  components: { duration: number; hunger: number; fullness: number; distractions: number };
  punctuality: Pontualidade;
  deltaMinutes: number | null; // eatenAt - plannedTime
  notes: string[];
}

export interface Analise {
  meals: RefeicaoAnalisada[];
  summary: {
    referenceDate: string;
    mealCount: number;
    averageScore: number;
    bestMealId: string;
    bestMealName: string;
    bestScore: number;
    bands: Record<Faixa, number>;
    plannedCount: number;
    onTimeCount: number;
    routineAdherencePct: number | null;
    totalWaterGlasses: number;
    waterReportedCount: number;
    totalMinutes: number;
    averageMinutes: number;
    averageDistractions: number;
    nextCare: string[];
  };
}

const round1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// "HH:MM" (also accepts an ISO-ish string containing T HH:MM).
export function minutosDoDia(valor: unknown, campo: string, rotulo: string): number {
  if (typeof valor !== "string") throw new ErroRefeicao(`${rotulo}: ${campo} must be a "HH:MM" string`);
  const m = valor.trim().match(/(?:^|T)(\d{1,2}):(\d{2})(?::\d{2})?/);
  if (!m) throw new ErroRefeicao(`${rotulo}: ${campo} must be "HH:MM" (got ${JSON.stringify(valor)})`);
  const h = Number(m[1]), min = Number(m[2]);
  if (h > 23 || min > 59) throw new ErroRefeicao(`${rotulo}: ${campo} is not a valid time of day`);
  return h * 60 + min;
}
const fmtHora = (mins: number) =>
  `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

function numero(v: unknown, campo: string, rotulo: string, lo: number, hi: number): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroRefeicao(`${rotulo}: ${campo} must be a number ${lo}..${hi}`);
  if (v < lo || v > hi) throw new ErroRefeicao(`${rotulo}: ${campo} must be ${lo}..${hi} (got ${v})`);
  return v;
}

// Duration (max 30): a calm 15–35 min meal earns full marks; shorter
// scales down linearly, much longer decays gently (never to zero).
export function pontosDuracao(minutes: number): number {
  if (minutes >= 15 && minutes <= 35) return 30;
  if (minutes < 15) return round1((30 * minutes) / 15);
  return round1(Math.max(16, 30 - (minutes - 35) * 0.4));
}
// Comfort band (max 25): full inside [lo,hi], -6.5 per step outside.
export function pontosFaixaConforto(v: number, lo: number, hi: number): number {
  const dist = v < lo ? lo - v : v > hi ? v - hi : 0;
  return round1(Math.max(0, 25 - 6.5 * dist));
}
// Distractions (max 20): -5 each.
export function pontosDistracoes(n: number): number {
  return Math.max(0, 20 - 5 * n);
}

export function faixa(score: number): Faixa {
  return score >= 80 ? "attentive" : score >= 60 ? "steady" : score >= 40 ? "scattered" : "rushed";
}

function analisarUma(bruta: unknown, indice: number): RefeicaoAnalisada {
  if (typeof bruta !== "object" || bruta === null || Array.isArray(bruta))
    throw new ErroRefeicao(`meal #${indice + 1}: must be an object`);
  const m = bruta as Record<string, unknown>;
  const id = typeof m.id === "string" && m.id.trim() ? m.id.trim() : `M${indice + 1}`;
  const rotulo = `meal ${id}`;
  if (typeof m.name !== "string" || !m.name.trim())
    throw new ErroRefeicao(`${rotulo}: name is required (non-empty string)`);
  const hungerBefore = numero(m.hungerBefore, "hungerBefore", rotulo, 1, 10);
  const fullnessAfter = numero(m.fullnessAfter, "fullnessAfter", rotulo, 1, 10);
  const minutes = numero(m.minutes, "minutes", rotulo, 1, 600);
  let distractions: string[] = [];
  let distractionCount: number;
  if (Array.isArray(m.distractions)) {
    distractions = m.distractions.map((d) => {
      if (typeof d !== "string" || !d.trim())
        throw new ErroRefeicao(`${rotulo}: distractions list items must be non-empty strings`);
      return d.trim();
    });
    distractionCount = distractions.length;
  } else {
    distractionCount = numero(m.distractions, "distractions", rotulo, 0, 50);
    if (!Number.isInteger(distractionCount))
      throw new ErroRefeicao(`${rotulo}: distractions must be an integer count or a list`);
  }
  const waterGlasses = m.waterGlasses === undefined || m.waterGlasses === null
    ? null : numero(m.waterGlasses, "waterGlasses", rotulo, 0, 30);
  const planned = m.plannedTime === undefined || m.plannedTime === null
    ? null : minutosDoDia(m.plannedTime, "plannedTime", rotulo);
  const eaten = m.eatenAt === undefined || m.eatenAt === null
    ? null : minutosDoDia(m.eatenAt, "eatenAt", rotulo);

  const components = {
    duration: pontosDuracao(minutes),
    hunger: pontosFaixaConforto(hungerBefore, 4, 6),
    fullness: pontosFaixaConforto(fullnessAfter, 6, 8),
    distractions: pontosDistracoes(distractionCount),
  };
  const attentionScore = Math.round(clamp(
    components.duration + components.hunger + components.fullness + components.distractions, 0, 100));

  let deltaMinutes: number | null = null;
  let punctuality: Pontualidade = "unknown";
  if (planned !== null && eaten !== null) {
    deltaMinutes = eaten - planned;
    if (deltaMinutes > 720) deltaMinutes -= 1440;
    if (deltaMinutes < -720) deltaMinutes += 1440;
    punctuality = Math.abs(deltaMinutes) <= 15 ? "on_time" : deltaMinutes < 0 ? "early" : "late";
  }

  const notes: string[] = [];
  if (minutes < 10) notes.push("very_fast");
  if (minutes > 45) notes.push("long_meal");
  if (hungerBefore >= 8) notes.push("arrived_very_hungry");
  if (hungerBefore <= 2) notes.push("barely_hungry");
  if (fullnessAfter >= 9) notes.push("very_full");
  if (fullnessAfter <= 4) notes.push("still_hungry");
  if (distractionCount >= 3) notes.push("many_distractions");
  if (distractionCount === 0) notes.push("no_distractions");
  if (punctuality === "late") notes.push("later_than_planned");
  if (punctuality === "early") notes.push("earlier_than_planned");
  if (waterGlasses === 0) notes.push("no_water");

  return {
    id, name: m.name.trim(),
    plannedTime: planned === null ? null : fmtHora(planned),
    eatenAt: eaten === null ? null : fmtHora(eaten),
    hungerBefore, fullnessAfter, minutes, distractionCount, distractions,
    waterGlasses, attentionScore, band: faixa(attentionScore), components,
    punctuality, deltaMinutes, notes,
  };
}

export function analisar(entrada: unknown, referenceDate = "2026-12-17"): Analise {
  let lista: unknown;
  if (Array.isArray(entrada)) lista = entrada;
  else if (typeof entrada === "object" && entrada !== null) {
    const o = entrada as Record<string, unknown>;
    lista = o.meals ?? o.refeicoes;
  }
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroRefeicao('input must be a non-empty array of meals, or {"meals":[...]}');
  if (lista.length > 200) throw new ErroRefeicao("at most 200 meals per analysis");
  const meals = lista.map(analisarUma);
  const ids = new Set<string>();
  for (const m of meals) {
    if (ids.has(m.id)) throw new ErroRefeicao(`duplicate meal id: ${m.id}`);
    ids.add(m.id);
  }
  const bands: Record<Faixa, number> = { attentive: 0, steady: 0, scattered: 0, rushed: 0 };
  for (const m of meals) bands[m.band]++;
  const best = meals.reduce((a, b) => (b.attentionScore > a.attentionScore ? b : a));
  const planned = meals.filter((m) => m.punctuality !== "unknown");
  const onTime = planned.filter((m) => m.punctuality === "on_time");
  const water = meals.filter((m) => m.waterGlasses !== null);
  const totalWater = water.reduce((s, m) => s + (m.waterGlasses ?? 0), 0);
  const avgScore = round1(meals.reduce((s, m) => s + m.attentionScore, 0) / meals.length);
  const avgMinutes = round1(meals.reduce((s, m) => s + m.minutes, 0) / meals.length);
  const avgDistr = round1(meals.reduce((s, m) => s + m.distractionCount, 0) / meals.length);

  const nextCare: string[] = [];
  if (meals.some((m) => m.minutes < 10) || avgMinutes < 15) nextCare.push("slow_down");
  if (avgDistr >= 2 || meals.some((m) => m.distractionCount >= 3)) nextCare.push("reduce_distractions");
  if (meals.some((m) => m.hungerBefore >= 8)) nextCare.push("arrive_less_hungry");
  if (meals.some((m) => m.fullnessAfter >= 9)) nextCare.push("pause_before_full");
  if (planned.length > 0 && onTime.length / planned.length < 0.7) nextCare.push("keep_routine_time");
  if (water.length > 0 && totalWater / water.length < 1) nextCare.push("hydrate_gently");
  if (nextCare.length === 0) nextCare.push(avgScore >= 75 ? "keep_going" : "one_small_step");

  return {
    meals,
    summary: {
      referenceDate,
      mealCount: meals.length,
      averageScore: avgScore,
      bestMealId: best.id, bestMealName: best.name, bestScore: best.attentionScore,
      bands,
      plannedCount: planned.length,
      onTimeCount: onTime.length,
      routineAdherencePct: planned.length ? Math.round((100 * onTime.length) / planned.length) : null,
      totalWaterGlasses: round1(totalWater),
      waterReportedCount: water.length,
      totalMinutes: meals.reduce((s, m) => s + m.minutes, 0),
      averageMinutes: avgMinutes,
      averageDistractions: avgDistr,
      nextCare,
    },
  };
}
