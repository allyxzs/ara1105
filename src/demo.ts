// demo.ts — deterministic offline demo: 5 fictional meals, fixed date,
// plus the trilingual CLI report (--lang en|pt|es; English default).
import { analisar } from "./refeicoes.ts";
import type { Analise, RefeicaoEntrada } from "./refeicoes.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Lang = "en" | "pt" | "es";

export const REFEICOES_DEMO: RefeicaoEntrada[] = [
  { id: "M1", name: "Breakfast", plannedTime: "07:30", eatenAt: "07:35", hungerBefore: 6, fullnessAfter: 7, minutes: 22, distractions: [], waterGlasses: 1 },
  { id: "M2", name: "Morning snack", plannedTime: "10:00", eatenAt: "10:40", hungerBefore: 4, fullnessAfter: 5, minutes: 8, distractions: ["phone"], waterGlasses: 0 },
  { id: "M3", name: "Lunch", plannedTime: "12:30", eatenAt: "12:25", hungerBefore: 7, fullnessAfter: 8, minutes: 28, distractions: ["conversation"], waterGlasses: 2 },
  { id: "M4", name: "Afternoon tea", plannedTime: "16:00", eatenAt: "16:05", hungerBefore: 3, fullnessAfter: 6, minutes: 15, distractions: 0, waterGlasses: 1 },
  { id: "M5", name: "Dinner", plannedTime: "19:30", eatenAt: "20:15", hungerBefore: 9, fullnessAfter: 9, minutes: 12, distractions: ["tv", "phone", "laptop"], waterGlasses: 1 },
];

export function executarDemo(): Analise {
  return analisar(REFEICOES_DEMO, DATA_REFERENCIA);
}

const T: Record<Lang, Record<string, string>> = {
  en: {
    title: "ARA 1105 Mindful Eating Companion", demo: "demo (fictional meals)",
    meals: "Meals", avg: "average attention", best: "best meal", adherence: "routine adherence",
    onTime: "on time", water: "water", glasses: "glasses", avgMin: "avg minutes",
    avgDistr: "avg distractions", nextCare: "Gentle next care",
    band_attentive: "attentive", band_steady: "steady", band_scattered: "scattered", band_rushed: "rushed",
    care_slow_down: "Give meals a little more time — aim for a calm quarter hour.",
    care_reduce_distractions: "Try one meal with the phone in another room.",
    care_arrive_less_hungry: "A small planned snack may help you not arrive ravenous.",
    care_pause_before_full: "Pause halfway and check fullness before finishing.",
    care_keep_routine_time: "Anchor meals closer to their planned times.",
    care_hydrate_gently: "Keep a glass of water beside the plate.",
    care_keep_going: "This rhythm is working — keep going, gently.",
    care_one_small_step: "Pick one small step for the next meal.",
    limits: "Honest limits: this companion only reflects the routine you log. It does not replace a health or nutrition professional, gives no diagnosis, no prescribed diet and no calorie targets. Persistent symptoms? Please see a professional.",
  },
  pt: {
    title: "ARA 1105 Companheiro de Alimentação Consciente", demo: "demo (refeições fictícias)",
    meals: "Refeições", avg: "atenção média", best: "melhor refeição", adherence: "adesão à rotina",
    onTime: "no horário", water: "água", glasses: "copos", avgMin: "minutos médios",
    avgDistr: "distrações médias", nextCare: "Próximos cuidados gentis",
    band_attentive: "atenta", band_steady: "tranquila", band_scattered: "dispersa", band_rushed: "apressada",
    care_slow_down: "Dê um pouco mais de tempo às refeições — mire um quarto de hora calmo.",
    care_reduce_distractions: "Experimente uma refeição com o celular em outro cômodo.",
    care_arrive_less_hungry: "Um lanche planejado pode ajudar a não chegar faminto.",
    care_pause_before_full: "Pause no meio e perceba a saciedade antes de terminar.",
    care_keep_routine_time: "Ancore as refeições mais perto dos horários planejados.",
    care_hydrate_gently: "Deixe um copo de água ao lado do prato.",
    care_keep_going: "Esse ritmo está funcionando — continue, com gentileza.",
    care_one_small_step: "Escolha um passo pequeno para a próxima refeição.",
    limits: "Limites honestos: este companheiro só reflete a rotina que você registra. Não substitui profissional de saúde ou nutrição, não dá diagnóstico, dieta prescrita nem metas calóricas. Sintomas persistentes? Procure um profissional.",
  },
  es: {
    title: "ARA 1105 Compañero de Alimentación Consciente", demo: "demo (comidas ficticias)",
    meals: "Comidas", avg: "atención media", best: "mejor comida", adherence: "adherencia a la rutina",
    onTime: "a tiempo", water: "agua", glasses: "vasos", avgMin: "minutos medios",
    avgDistr: "distracciones medias", nextCare: "Próximos cuidados amables",
    band_attentive: "atenta", band_steady: "tranquila", band_scattered: "dispersa", band_rushed: "apresurada",
    care_slow_down: "Dale un poco más de tiempo a las comidas: un cuarto de hora tranquilo.",
    care_reduce_distractions: "Prueba una comida con el teléfono en otra habitación.",
    care_arrive_less_hungry: "Una merienda planificada puede ayudar a no llegar famélico.",
    care_pause_before_full: "Pausa a mitad y percibe la saciedad antes de terminar.",
    care_keep_routine_time: "Ancla las comidas más cerca de sus horarios planificados.",
    care_hydrate_gently: "Deja un vaso de agua junto al plato.",
    care_keep_going: "Este ritmo funciona: sigue así, con amabilidad.",
    care_one_small_step: "Elige un paso pequeño para la próxima comida.",
    limits: "Límites honestos: este compañero solo refleja la rutina que registras. No sustituye a un profesional de salud o nutrición, no da diagnóstico, dieta prescrita ni metas calóricas. ¿Síntomas persistentes? Busca a un profesional.",
  },
};

export function relatorio(a: Analise = executarDemo(), lang: Lang = "en", titulo?: string): string {
  const t = T[lang], s = a.summary;
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.meals}: ${s.mealCount} · ${t.avg}: ${s.averageScore}/100 · ${t.best}: ${s.bestMealName} (${s.bestScore})`,
    `${t.adherence}: ${s.routineAdherencePct === null ? "—" : s.routineAdherencePct + "%"} (${s.onTimeCount}/${s.plannedCount} ${t.onTime}) · ${t.water}: ${s.totalWaterGlasses} ${t.glasses} · ${t.avgMin}: ${s.averageMinutes} · ${t.avgDistr}: ${s.averageDistractions}`,
    "",
    ...a.meals.map((m) =>
      `  ${m.id.padEnd(3)} ${m.name.padEnd(16)} ${String(m.attentionScore).padStart(3)}/100 ${(t["band_" + m.band] ?? m.band).padEnd(11)} ${m.eatenAt ?? "--:--"} (${m.minutes} min, ${m.distractionCount} distr.) ${m.notes.join(", ")}`),
    "",
    `${t.nextCare}:`,
    ...s.nextCare.map((c) => `  - ${t["care_" + c] ?? c}`),
    "",
    t.limits,
  ];
  return lines.join("\n") + "\n";
}
