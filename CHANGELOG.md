# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1105 Mindful Eating Companion (Companheiro de
  Alimentação Consciente), family 11xx Pessoas, Cuidado & Bem-Estar.
- Attention score per meal (0–100: duration, comfortable starting
  hunger, comfortable ending fullness, few distractions), punctuality
  vs the planned time, routine summary (average, best meal, adherence,
  total water) and gentle next-care codes.
- CLI: `demo`, `analyze <meals.json>`, `grafico`, `serve`,
  `--version`, `--lang en|pt|es` for reports.
- Local API on 127.0.0.1:11050 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual lime-plate page (EN default,
  PT, ES) with clickable meal rings and a saved language preference.
- Honest health limits in the UI and all READMEs: no diagnosis, no
  prescribed diet, no calorie targets; does not replace a health or
  nutrition professional.
- Deterministic demo (5 fictional meals, 2026-12-17) and chart.
