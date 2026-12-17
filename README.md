# ARA 1105 · Mindful Eating Companion

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1105 demo — lime plate rings filling per meal](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1105 lime plate logo">

**A calm plate for your routine: how present was each meal, and how
close to its planned time?** Local and private, part of family ARA
11xx (People, Care & Well-Being). TypeScript on Node 22+, zero
dependencies, nothing leaves your machine.

> ARA 1105 · Companheiro de Alimentação Consciente — acompanha rotinas
> e cuidados de alimentação consciente (família ARA 11xx)

## What it does

You log each meal — planned and eaten time, hunger before (1–10),
fullness after (1–10), minutes at the table, distractions (a count or
a list like `["tv","phone"]`) and water glasses. The companion turns
that into:

- **Attention score per meal (0–100)** — duration (30 pts: a calm
  15–35 minutes earns full marks), comfortable starting hunger (25:
  full inside 4–6), comfortable ending fullness (25: full inside
  6–8) and few distractions (20: −5 each). Bands: attentive ≥ 80,
  steady ≥ 60, scattered ≥ 40, rushed below.
- **Punctuality** vs the planned time — on time within ±15 minutes,
  earlier or later, with the exact delta.
- **Routine summary** — average attention, best meal, routine
  adherence (% on time), total water, average minutes/distractions.
- **Gentle next care** — small suggestions as codes (`slow_down`,
  `reduce_distractions`, `arrive_less_hungry`, `pause_before_full`,
  `keep_routine_time`, `hydrate_gently`, `keep_going`…), translated
  in the UI and CLI reports.

The web page is a **lime plate on graphite**: one clickable ring per
meal, the arc showing its attention score, glass cards and big
numbers. Interface in **English (default), Portuguese and Spanish**,
with a visible EN/PT/ES selector and the preference saved in
`localStorage`.

## Honest health limits

This companion only reflects the routine you log.

**It does not replace a health or nutrition professional, gives no
diagnosis, no prescribed diet and no calorie targets**, and the
score is a gentle reflection aid — not a medical measure. Persistent symptoms
(digestive, appetite, weight, mood around food)? Please see a
professional.

## Demo (deterministic, fictional meals, 2026-12-17)

```console
$ ./bin/ara1105 demo
ARA 1105 Mindful Eating Companion — demo (fictional meals) (2026-12-17)
Meals: 5 · average attention: 82.2/100 · best meal: Breakfast (100)
routine adherence: 60% (3/5 on time) · water: 5 glasses · avg minutes: 17 · avg distractions: 1

  M1  Breakfast        100/100 attentive   07:35 (22 min, 0 distr.) no_distractions
  M2  Morning snack     75/100 steady      10:40 (8 min, 1 distr.) very_fast, later_than_planned, no_water
  M3  Lunch             89/100 attentive   12:25 (28 min, 1 distr.)
  M4  Afternoon tea     94/100 attentive   16:05 (15 min, 0 distr.) no_distractions
  M5  Dinner            53/100 scattered   20:15 (12 min, 3 distr.) arrived_very_hungry, very_full, many_distractions, later_than_planned

Gentle next care:
  - Give meals a little more time — aim for a calm quarter hour.
  - Try one meal with the phone in another room.
  - A small planned snack may help you not arrive ravenous.
  - Pause halfway and check fullness before finishing.
  - Anchor meals closer to their planned times.
```

![ARA 1105 plate page](assets/print.png)

![Attention score per demo meal](assets/grafico.svg)

## How to run

Requires Node.js 22.18+ (native TypeScript type stripping). No
install step, no dependencies.

```bash
./bin/ara1105 demo                                # offline demo
./bin/ara1105 demo --json                         # demo as JSON
./bin/ara1105 demo --lang pt                      # report in PT (en|pt|es)
./bin/ara1105 analyze exemplo/refeicoes.json      # your meals from JSON
./bin/ara1105 analyze meals.json --json           # full analysis as JSON
./bin/ara1105 grafico                             # deterministic SVG chart
./bin/ara1105 serve                               # http://127.0.0.1:11050/
./bin/ara1105 --version
make test                                         # test suite
make check                                        # tests + chart diff + demo + example
```

Input JSON: an array of meals, or `{"meals":[...]}`. Each meal:
`id`, `name`, `hungerBefore` (1–10), `fullnessAfter` (1–10),
`minutes`, `distractions` (count or list of strings), and optionally
`plannedTime` `"HH:MM"`, `eatenAt` `"HH:MM"`, `waterGlasses`.
Invalid input fails with a clear message (HTTP 400 on the API).

## API (local only, 127.0.0.1:11050)

| Route | What |
|---|---|
| `GET /` | Trilingual plate page (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1105","porta":11050}` |
| `GET /api/demo` | Fictional demo analysis as JSON |
| `POST /api/analyze` | Body `{"meals":[...]}` → scores, summary, next care |

## Tests

`node --test tests/*.test.ts` (or `make test`): score components and
bands, punctuality, notes/next-care, validation errors, deterministic
demo and chart, API contract (health/demo/analyze/400/404), and
trilingual coverage — same dictionary key set in EN/PT/ES, selector +
`localStorage` + English default in the served HTML, health limits
in all three languages, and the three READMEs linked at the top.

## Privacy

Runs only on `127.0.0.1:11050`. No account, no telemetry, no external
network, no CDN. Your meals never leave this machine.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
