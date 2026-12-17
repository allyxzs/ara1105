// pagina.ts — trilingual page (EN default, PT, ES): a lime plate on
// graphite, one clickable ring per meal. Every UI string comes from
// DICIONARIOS; all three languages share the exact same key set
// (enforced by tests/i18n.test.ts). Preference saved in localStorage.

export const DICIONARIOS = {
  en: {
    title: "Mindful Eating Companion",
    subtitle: "A calm plate for your routine: how present was each meal, and how close to its planned time?",
    pill: "Lime plate · local only",
    plateTitle: "Today's plate",
    plateHint: "Each ring is a meal — click a ring (or a card) to see its detail. The arc is the attention score.",
    summary: "Routine summary",
    avgScore: "Average attention",
    bestMeal: "Best meal",
    adherence: "Routine adherence",
    water: "Water",
    glasses: "glasses",
    meals: "Meals",
    detail: "Meal detail",
    planned: "Planned",
    eaten: "Eaten at",
    hunger: "Hunger before (1–10)",
    fullness: "Fullness after (1–10)",
    minutes: "Minutes at the table",
    distractions: "Distractions",
    score: "Attention score",
    onTimeOf: "on time",
    band_attentive: "Attentive", band_steady: "Steady", band_scattered: "Scattered", band_rushed: "Rushed",
    punct_on_time: "On time", punct_early: "Earlier than planned", punct_late: "Later than planned", punct_unknown: "No planned time",
    note_very_fast: "Very fast meal", note_long_meal: "Long, unhurried meal",
    note_arrived_very_hungry: "Arrived very hungry", note_barely_hungry: "Barely hungry at the start",
    note_very_full: "Ended very full", note_still_hungry: "Ended still hungry",
    note_many_distractions: "Many distractions", note_no_distractions: "No distractions — nicely present",
    note_later_than_planned: "Later than planned", note_earlier_than_planned: "Earlier than planned",
    note_no_water: "No water logged",
    nextCare: "Gentle next care",
    care_slow_down: "Give meals a little more time — aim for a calm quarter hour.",
    care_reduce_distractions: "Try one meal with the phone in another room.",
    care_arrive_less_hungry: "A small planned snack may help you not arrive ravenous.",
    care_pause_before_full: "Pause halfway and check fullness before finishing.",
    care_keep_routine_time: "Anchor meals closer to their planned times.",
    care_hydrate_gently: "Keep a glass of water beside the plate.",
    care_keep_going: "This rhythm is working — keep going, gently.",
    care_one_small_step: "Pick one small step for the next meal.",
    loadDemo: "Reload demo meals",
    addTitle: "Log your own meal",
    addHint: "Describe one meal you had; nothing leaves this machine.",
    fName: "Name", fPlanned: "Planned time", fEaten: "Eaten at",
    fHunger: "Hunger before (1–10)", fFullness: "Fullness after (1–10)",
    fMinutes: "Minutes", fDistractions: "Distractions (count)", fWater: "Water (glasses)",
    analyze: "Score this meal",
    result: "Result",
    error: "Could not score. Check the values and try again.",
    loading: "Loading demo meals…",
    limits: "Honest limits: this companion only reflects the routine you log. It does not replace a health or nutrition professional, gives no diagnosis, no prescribed diet and no calorie targets. Persistent symptoms? Please see a professional.",
    footer: "ARA 1105 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Companheiro de Alimentação Consciente",
    subtitle: "Um prato calmo para a sua rotina: quão presente foi cada refeição, e quão perto do horário planejado?",
    pill: "Prato verde-lima · só local",
    plateTitle: "Prato de hoje",
    plateHint: "Cada anel é uma refeição — clique num anel (ou num cartão) para ver o detalhe. O arco é o score de atenção.",
    summary: "Resumo da rotina",
    avgScore: "Atenção média",
    bestMeal: "Melhor refeição",
    adherence: "Adesão à rotina",
    water: "Água",
    glasses: "copos",
    meals: "Refeições",
    detail: "Detalhe da refeição",
    planned: "Planejado",
    eaten: "Comeu às",
    hunger: "Fome antes (1–10)",
    fullness: "Saciedade depois (1–10)",
    minutes: "Minutos à mesa",
    distractions: "Distrações",
    score: "Score de atenção",
    onTimeOf: "no horário",
    band_attentive: "Atenta", band_steady: "Tranquila", band_scattered: "Dispersa", band_rushed: "Apressada",
    punct_on_time: "No horário", punct_early: "Antes do planejado", punct_late: "Depois do planejado", punct_unknown: "Sem horário planejado",
    note_very_fast: "Refeição muito rápida", note_long_meal: "Refeição longa, sem pressa",
    note_arrived_very_hungry: "Chegou com muita fome", note_barely_hungry: "Quase sem fome no início",
    note_very_full: "Terminou muito cheio(a)", note_still_hungry: "Terminou ainda com fome",
    note_many_distractions: "Muitas distrações", note_no_distractions: "Sem distrações — bem presente",
    note_later_than_planned: "Depois do planejado", note_earlier_than_planned: "Antes do planejado",
    note_no_water: "Sem água registrada",
    nextCare: "Próximos cuidados gentis",
    care_slow_down: "Dê um pouco mais de tempo às refeições — mire um quarto de hora calmo.",
    care_reduce_distractions: "Experimente uma refeição com o celular em outro cômodo.",
    care_arrive_less_hungry: "Um lanche planejado pode ajudar a não chegar faminto.",
    care_pause_before_full: "Pause no meio e perceba a saciedade antes de terminar.",
    care_keep_routine_time: "Ancore as refeições mais perto dos horários planejados.",
    care_hydrate_gently: "Deixe um copo de água ao lado do prato.",
    care_keep_going: "Esse ritmo está funcionando — continue, com gentileza.",
    care_one_small_step: "Escolha um passo pequeno para a próxima refeição.",
    loadDemo: "Recarregar refeições da demo",
    addTitle: "Registre sua refeição",
    addHint: "Descreva uma refeição que você fez; nada sai desta máquina.",
    fName: "Nome", fPlanned: "Horário planejado", fEaten: "Comeu às",
    fHunger: "Fome antes (1–10)", fFullness: "Saciedade depois (1–10)",
    fMinutes: "Minutos", fDistractions: "Distrações (quantidade)", fWater: "Água (copos)",
    analyze: "Pontuar esta refeição",
    result: "Resultado",
    error: "Não foi possível pontuar. Confira os valores e tente de novo.",
    loading: "Carregando refeições da demo…",
    limits: "Limites honestos: este companheiro só reflete a rotina que você registra. Não substitui profissional de saúde ou nutrição, não dá diagnóstico, dieta prescrita nem metas calóricas. Sintomas persistentes? Procure um profissional.",
    footer: "ARA 1105 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Compañero de Alimentación Consciente",
    subtitle: "Un plato tranquilo para tu rutina: ¿cuán presente fue cada comida y cuán cerca de su horario planificado?",
    pill: "Plato verde lima · solo local",
    plateTitle: "Plato de hoy",
    plateHint: "Cada anillo es una comida: haz clic en un anillo (o en una tarjeta) para ver su detalle. El arco es la puntuación de atención.",
    summary: "Resumen de la rutina",
    avgScore: "Atención media",
    bestMeal: "Mejor comida",
    adherence: "Adherencia a la rutina",
    water: "Agua",
    glasses: "vasos",
    meals: "Comidas",
    detail: "Detalle de la comida",
    planned: "Planificado",
    eaten: "Comió a las",
    hunger: "Hambre antes (1–10)",
    fullness: "Saciedad después (1–10)",
    minutes: "Minutos en la mesa",
    distractions: "Distracciones",
    score: "Puntuación de atención",
    onTimeOf: "a tiempo",
    band_attentive: "Atenta", band_steady: "Tranquila", band_scattered: "Dispersa", band_rushed: "Apresurada",
    punct_on_time: "A tiempo", punct_early: "Antes de lo planificado", punct_late: "Después de lo planificado", punct_unknown: "Sin horario planificado",
    note_very_fast: "Comida muy rápida", note_long_meal: "Comida larga, sin prisa",
    note_arrived_very_hungry: "Llegó con mucha hambre", note_barely_hungry: "Casi sin hambre al inicio",
    note_very_full: "Terminó muy lleno(a)", note_still_hungry: "Terminó aún con hambre",
    note_many_distractions: "Muchas distracciones", note_no_distractions: "Sin distracciones: bien presente",
    note_later_than_planned: "Después de lo planificado", note_earlier_than_planned: "Antes de lo planificado",
    note_no_water: "Sin agua registrada",
    nextCare: "Próximos cuidados amables",
    care_slow_down: "Dale un poco más de tiempo a las comidas: un cuarto de hora tranquilo.",
    care_reduce_distractions: "Prueba una comida con el teléfono en otra habitación.",
    care_arrive_less_hungry: "Una merienda planificada puede ayudar a no llegar famélico.",
    care_pause_before_full: "Pausa a mitad y percibe la saciedad antes de terminar.",
    care_keep_routine_time: "Ancla las comidas más cerca de sus horarios planificados.",
    care_hydrate_gently: "Deja un vaso de agua junto al plato.",
    care_keep_going: "Este ritmo funciona: sigue así, con amabilidad.",
    care_one_small_step: "Elige un paso pequeño para la próxima comida.",
    loadDemo: "Recargar comidas de la demo",
    addTitle: "Registra tu comida",
    addHint: "Describe una comida que hiciste; nada sale de esta máquina.",
    fName: "Nombre", fPlanned: "Horario planificado", fEaten: "Comió a las",
    fHunger: "Hambre antes (1–10)", fFullness: "Saciedad después (1–10)",
    fMinutes: "Minutos", fDistractions: "Distracciones (cantidad)", fWater: "Agua (vasos)",
    analyze: "Puntuar esta comida",
    result: "Resultado",
    error: "No se pudo puntuar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando comidas de la demo…",
    limits: "Límites honestos: este compañero solo refleja la rutina que registras. No sustituye a un profesional de salud o nutrición, no da diagnóstico, dieta prescrita ni metas calóricas. ¿Síntomas persistentes? Busca a un profesional.",
    footer: "ARA 1105 · corre solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1105 · Mindful Eating Companion</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#eef7dc;
    background:radial-gradient(900px 520px at 18% -10%,#2c3a1c 0,transparent 60%),
               radial-gradient(800px 500px at 110% 10%,#243015 0,transparent 55%),#141713;min-height:100vh}
  .wrap{max-width:1120px;margin:0 auto;padding:26px 18px 40px}
  header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
  .pill{display:inline-block;padding:5px 13px;border:1px solid #4d6428;border-radius:999px;
    color:#bef264;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;background:rgba(163,230,53,.08)}
  h1{margin:10px 0 6px;font-size:clamp(28px,4.6vw,44px);line-height:1.08}
  .sub{color:#b7c69c;max-width:640px;margin:0;font-size:16px;line-height:1.5}
  .langs{display:flex;gap:6px;background:rgba(255,255,255,.05);border:1px solid #39422e;
    border-radius:999px;padding:5px;backdrop-filter:blur(8px)}
  .langs button{border:0;background:transparent;color:#cfe3ae;padding:7px 16px;border-radius:999px;
    font-weight:700;cursor:pointer;font-size:14px}
  .langs button.on{background:linear-gradient(135deg,#a3e635,#65a30d);color:#16210a}
  .grid{display:grid;grid-template-columns:minmax(300px,460px) 1fr;gap:18px;margin-top:24px}
  @media(max-width:820px){.grid{grid-template-columns:1fr}}
  .card{background:rgba(255,255,255,.045);border:1px solid rgba(190,242,100,.16);border-radius:24px;
    padding:20px;backdrop-filter:blur(10px);box-shadow:0 18px 44px rgba(0,0,0,.35)}
  .card h2{margin:0 0 6px;font-size:19px}
  .hint{color:#a9bc8d;font-size:13.5px;line-height:1.5;margin:0 0 10px}
  #plate{width:100%;height:auto;display:block}
  .ring{cursor:pointer;transition:opacity .15s}
  .ring:hover{opacity:.82}
  .ring.sel{filter:drop-shadow(0 0 7px rgba(163,230,53,.85))}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:12px;margin-top:14px}
  .stat{background:rgba(0,0,0,.24);border:1px solid rgba(190,242,100,.13);border-radius:18px;padding:14px}
  .stat .v{font-size:31px;font-weight:800;color:#bef264;line-height:1.05;overflow-wrap:anywhere}
  .stat .k{color:#a9bc8d;font-size:12.5px;margin-top:4px}
  .meal{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;
    width:100%;text-align:left;background:rgba(0,0,0,.22);border:1px solid rgba(190,242,100,.13);
    border-radius:18px;padding:13px 16px;margin-top:10px;color:inherit;cursor:pointer;font:inherit}
  .meal.sel{border-color:#a3e635;box-shadow:0 0 0 1px #a3e635 inset}
  .meal .nm{font-weight:750;font-size:16px}
  .meal .meta{color:#a9bc8d;font-size:13px}
  .badge{padding:4px 11px;border-radius:999px;font-size:12.5px;font-weight:700;
    background:rgba(163,230,53,.14);color:#d9f99d;border:1px solid rgba(163,230,53,.4)}
  .meal .sc{font-size:24px;font-weight:800;color:#bef264}
  .notes{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
  .note{padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.06);
    border:1px solid #39422e;font-size:12.5px;color:#dcebC2}
  ul.care{margin:8px 0 0;padding-left:20px;color:#dcebc2;line-height:1.65}
  .detail-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:12px}
  form .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}
  label{display:block;font-size:13px;color:#b7c69c;margin-bottom:12px}
  input{width:100%;margin-top:5px;padding:10px 12px;border-radius:12px;border:1px solid #39422e;
    background:rgba(0,0,0,.3);color:#eef7dc;font:inherit}
  .btn{border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px;
    background:linear-gradient(135deg,#bef264,#65a30d);color:#16210a}
  .btn.ghost{background:transparent;color:#bef264;border:1px solid #4d6428}
  .limits{margin-top:18px;border:1px solid rgba(250,204,21,.45);background:rgba(250,204,21,.07);
    border-radius:18px;padding:15px 18px;color:#fde68a;line-height:1.6;font-size:14.5px}
  footer{color:#82966a;font-size:13px;margin-top:22px;text-align:center}
  .err{color:#fca5a5}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="pill" data-i18n="pill"></span>
      <h1>ARA 1105 · <span data-i18n="title"></span></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <div class="grid">
    <section class="card">
      <h2 data-i18n="plateTitle"></h2>
      <p class="hint" data-i18n="plateHint"></p>
      <svg id="plate" viewBox="0 0 420 420" role="img" aria-label="plate"></svg>
      <div class="stats" id="stats"></div>
    </section>
    <section class="card">
      <h2 data-i18n="meals"></h2>
      <div id="meals"><p class="hint" data-i18n="loading"></p></div>
      <h2 style="margin-top:22px" data-i18n="detail"></h2>
      <div id="detail"></div>
      <h2 style="margin-top:22px" data-i18n="nextCare"></h2>
      <ul class="care" id="care"></ul>
      <p style="margin-top:16px"><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>
    </section>
  </div>

  <section class="card" style="margin-top:18px">
    <h2 data-i18n="addTitle"></h2>
    <p class="hint" data-i18n="addHint"></p>
    <form id="form">
      <div class="row">
        <label><span data-i18n="fName"></span><input name="name" required value="Lunch"></label>
        <label><span data-i18n="fPlanned"></span><input name="plannedTime" type="time" value="12:30"></label>
        <label><span data-i18n="fEaten"></span><input name="eatenAt" type="time" value="12:40"></label>
        <label><span data-i18n="fHunger"></span><input name="hungerBefore" type="number" min="1" max="10" step="1" required value="6"></label>
        <label><span data-i18n="fFullness"></span><input name="fullnessAfter" type="number" min="1" max="10" step="1" required value="7"></label>
        <label><span data-i18n="fMinutes"></span><input name="minutes" type="number" min="1" max="600" required value="24"></label>
        <label><span data-i18n="fDistractions"></span><input name="distractions" type="number" min="0" max="50" step="1" required value="1"></label>
        <label><span data-i18n="fWater"></span><input name="waterGlasses" type="number" min="0" max="30" step="0.5" value="1"></label>
      </div>
      <button class="btn" type="submit" data-i18n="analyze"></button>
      <p id="form-result" aria-live="polite"></p>
    </form>
  </section>

  <div class="limits" data-i18n="limits"></div>
  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
var DIC = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1105-lang") || "en";
if (!DIC[lang]) lang = "en";
var data = null, selected = null;
var CORES = ["#a3e635","#84cc16","#bef264","#65a30d","#d9f99d","#4d7c0f"];
function t(k){ return DIC[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1105 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach(function(b){
    b.classList.toggle("on", b.dataset.lang === lang);
  });
  if (data) render();
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){
    lang = b.dataset.lang;
    localStorage.setItem("ara1105-lang", lang);
    applyLang();
  });
});
function render(){
  var s = data.summary;
  // Plate: graphite disc, one clickable lime ring per meal.
  var cx = 210, cy = 210, svg = "";
  svg += '<circle cx="'+cx+'" cy="'+cy+'" r="196" fill="#1d211a" stroke="#3a4033" stroke-width="2"/>';
  svg += '<circle cx="'+cx+'" cy="'+cy+'" r="178" fill="none" stroke="#2c3324" stroke-width="1.5"/>';
  data.meals.forEach(function(m, i){
    var r = 158 - i * 27, circ = 2 * Math.PI * r, arc = circ * m.attentionScore / 100;
    svg += '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#2a2f26" stroke-width="16"/>';
    svg += '<circle class="ring'+(m.id===selected?" sel":"")+'" data-meal="'+esc(m.id)+'" cx="'+cx+'" cy="'+cy+'" r="'+r+
      '" fill="none" stroke="'+CORES[i%CORES.length]+'" stroke-width="16" stroke-linecap="round" stroke-dasharray="'+
      arc.toFixed(1)+" "+circ.toFixed(1)+'" transform="rotate(-90 '+cx+" "+cy+')"><title>'+
      esc(m.name)+" · "+m.attentionScore+"</title></circle>";
  });
  svg += '<circle cx="'+cx+'" cy="'+cy+'" r="36" fill="#22271e" stroke="#a3e635" stroke-width="1.5"/>';
  svg += '<text x="'+cx+'" y="'+(cy+3)+'" fill="#f2fbe4" font-size="26" font-weight="bold" text-anchor="middle">'+s.averageScore+"</text>";
  svg += '<text x="'+cx+'" y="'+(cy+21)+'" fill="#9db38a" font-size="10.5" text-anchor="middle">'+esc(t("avgScore"))+"</text>";
  document.getElementById("plate").innerHTML = svg;
  document.querySelectorAll(".ring").forEach(function(el){
    el.addEventListener("click", function(){ selected = el.dataset.meal; render(); });
  });
  var adh = s.routineAdherencePct === null ? "—" : s.routineAdherencePct + "%";
  document.getElementById("stats").innerHTML =
    stat(s.averageScore + "/100", t("avgScore")) +
    stat(esc(s.bestMealName) + " · " + s.bestScore, t("bestMeal")) +
    stat(adh, t("adherence") + " (" + s.onTimeCount + "/" + s.plannedCount + " " + t("onTimeOf") + ")") +
    stat(s.totalWaterGlasses + " " + t("glasses"), t("water"));
  document.getElementById("meals").innerHTML = data.meals.map(function(m, i){
    return '<button type="button" class="meal'+(m.id===selected?" sel":"")+'" data-meal="'+esc(m.id)+'">' +
      '<span><span class="nm" style="color:'+CORES[i%CORES.length]+'">'+esc(m.name)+'</span><br>' +
      '<span class="meta">'+(m.eatenAt||"--:--")+" · "+m.minutes+" min · "+m.distractionCount+" "+esc(t("distractions").toLowerCase())+
      " · "+esc(t("punct_"+m.punctuality))+"</span></span>" +
      '<span class="badge">'+esc(t("band_"+m.band))+'</span><span class="sc">'+m.attentionScore+"</span></button>";
  }).join("");
  document.querySelectorAll(".meal").forEach(function(el){
    el.addEventListener("click", function(){ selected = el.dataset.meal; render(); });
  });
  var m = data.meals.filter(function(x){ return x.id === selected; })[0] || data.meals[0];
  document.getElementById("detail").innerHTML =
    '<div class="detail-grid">' +
    stat(m.attentionScore + "/100", t("score") + " · " + t("band_" + m.band)) +
    stat((m.plannedTime||"—") + " → " + (m.eatenAt||"—"), t("planned") + " / " + t("eaten")) +
    stat(m.hungerBefore + " → " + m.fullnessAfter, t("hunger") + " / " + t("fullness")) +
    stat(m.minutes + " min", t("minutes")) +
    stat(m.distractionCount + (m.distractions.length ? " ("+esc(m.distractions.join(", "))+")" : ""), t("distractions")) +
    stat(m.waterGlasses === null ? "—" : m.waterGlasses + " " + t("glasses"), t("water")) +
    "</div>" +
    '<div class="notes">' + m.notes.map(function(n){
      return '<span class="note">'+esc(t("note_"+n))+"</span>"; }).join("") + "</div>";
  document.getElementById("care").innerHTML = s.nextCare.map(function(c){
    return "<li>"+esc(t("care_"+c))+"</li>"; }).join("");
}
function stat(v, k){
  return '<div class="stat"><div class="v">'+v+'</div><div class="k">'+esc(k)+"</div></div>";
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){
    data = d; selected = d.summary.bestMealId; render();
  }).catch(function(){
    document.getElementById("meals").innerHTML = '<p class="err">'+esc(t("error"))+"</p>";
  });
}
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var f = new FormData(ev.target), meal = { id: "U1" };
  ["name","plannedTime","eatenAt"].forEach(function(k){ if (f.get(k)) meal[k] = f.get(k); });
  ["hungerBefore","fullnessAfter","minutes","distractions","waterGlasses"].forEach(function(k){
    if (f.get(k) !== "") meal[k] = Number(f.get(k)); });
  fetch("/api/analyze", { method: "POST", headers: {"content-type":"application/json"},
    body: JSON.stringify({ meals: [meal] }) })
    .then(function(r){ return r.json().then(function(d){ return { ok: r.ok, d: d }; }); })
    .then(function(res){
      var out = document.getElementById("form-result");
      if (!res.ok) { out.innerHTML = '<span class="err">'+esc(t("error"))+" "+esc(res.d.error||"")+"</span>"; return; }
      var m = res.d.meals[0];
      out.textContent = t("result") + ": " + m.name + " · " + m.attentionScore + "/100 · " +
        t("band_" + m.band) + " · " + t("punct_" + m.punctuality) +
        (m.notes.length ? " · " + m.notes.map(function(n){ return t("note_"+n); }).join("; ") : "");
    })
    .catch(function(){
      document.getElementById("form-result").innerHTML = '<span class="err">'+esc(t("error"))+"</span>";
    });
});
applyLang();
loadDemo();
</script>
</body>
</html>
`;
}
