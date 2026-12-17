# ARA 1105 · Compañero de Alimentación Consciente

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo de ARA 1105 — anillos del plato verde lima por comida](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="Logo del plato verde lima de ARA 1105">

**Un plato tranquilo para tu rutina: ¿cuán presente fue cada comida
y cuán cerca de su horario planificado?** Local y privado, de la
familia ARA 11xx (Personas, Cuidado y Bienestar). TypeScript en
Node 22+, cero dependencias, nada sale de tu máquina.

> ARA 1105 · Companheiro de Alimentação Consciente — acompanha rotinas
> e cuidados de alimentação consciente (família ARA 11xx)

## Qué hace

Registras cada comida: horario planificado y real, hambre antes
(1–10), saciedad después (1–10), minutos en la mesa, distracciones
(cantidad o lista como `["tv","teléfono"]`) y vasos de agua. El
compañero lo convierte en:

- **Puntuación de atención por comida (0–100)** — duración (30 pts:
  15–35 minutos tranquilos valen nota completa), hambre inicial
  cómoda (25: completa entre 4–6), saciedad final cómoda (25:
  completa entre 6–8) y pocas distracciones (20: −5 cada una).
  Bandas: atenta ≥ 80, tranquila ≥ 60, dispersa ≥ 40, apresurada
  por debajo.
- **Puntualidad** vs el horario planificado — a tiempo dentro de
  ±15 minutos, antes o después, con el delta exacto.
- **Resumen de la rutina** — atención media, mejor comida,
  adherencia a la rutina (% a tiempo), hidratación total, minutos y
  distracciones medios.
- **Próximos cuidados amables** — sugerencias pequeñas en códigos
  (`slow_down`, `reduce_distractions`, `arrive_less_hungry`,
  `pause_before_full`, `keep_routine_time`, `hydrate_gently`,
  `keep_going`…), traducidas en la interfaz y en los informes CLI.

La página web es un **plato circular verde lima sobre grafito**: un
anillo clicable por comida, el arco mostrando su puntuación de
atención, tarjetas de vidrio y números grandes. Interfaz en
**inglés (predeterminado), portugués y español**, con selector
EN/PT/ES visible y preferencia guardada en `localStorage`.

## Límites honestos de salud

Este compañero solo refleja la rutina que registras.

**No sustituye a un profesional de salud o nutrición, no da
diagnóstico, dieta prescrita ni metas calóricas**, y la puntuación
es un apoyo amable de reflexión, no una medida médica. ¿Síntomas persistentes
(digestivos, apetito, peso, ánimo en torno a la comida)? Busca a un
profesional.

## Demo (determinista, comidas ficticias, 2026-12-17)

```console
$ ./bin/ara1105 demo --lang es
ARA 1105 Compañero de Alimentación Consciente — demo (comidas ficticias) (2026-12-17)
Comidas: 5 · atención media: 82.2/100 · mejor comida: Breakfast (100)
adherencia a la rutina: 60% (3/5 a tiempo) · agua: 5 vasos · minutos medios: 17 · distracciones medias: 1

  M1  Breakfast        100/100 atenta      07:35 (22 min, 0 distr.) no_distractions
  M2  Morning snack     75/100 tranquila   10:40 (8 min, 1 distr.) very_fast, later_than_planned, no_water
  M3  Lunch             89/100 atenta      12:25 (28 min, 1 distr.)
  M4  Afternoon tea     94/100 atenta      16:05 (15 min, 0 distr.) no_distractions
  M5  Dinner            53/100 dispersa    20:15 (12 min, 3 distr.) arrived_very_hungry, very_full, many_distractions, later_than_planned

Próximos cuidados amables:
  - Dale un poco más de tiempo a las comidas: un cuarto de hora tranquilo.
  - Prueba una comida con el teléfono en otra habitación.
  - Una merienda planificada puede ayudar a no llegar famélico.
  - Pausa a mitad y percibe la saciedad antes de terminar.
  - Ancla las comidas más cerca de sus horarios planificados.
```

![Página del plato de ARA 1105](assets/print.png)

![Puntuación de atención por comida de la demo](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin
instalación, sin dependencias.

```bash
./bin/ara1105 demo                                # demo sin conexión
./bin/ara1105 demo --json                         # demo en JSON
./bin/ara1105 demo --lang es                      # informe en ES (en|pt|es)
./bin/ara1105 analyze exemplo/refeicoes.json      # tus comidas en JSON
./bin/ara1105 analyze comidas.json --json         # análisis completo en JSON
./bin/ara1105 grafico                             # gráfico SVG determinista
./bin/ara1105 serve                               # http://127.0.0.1:11050/
./bin/ara1105 --version
make test                                         # suite de pruebas
make check                                        # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: un arreglo de comidas, o `{"meals":[...]}`. Cada
comida: `id`, `name`, `hungerBefore` (1–10), `fullnessAfter` (1–10),
`minutes`, `distractions` (cantidad o lista de textos) y,
opcionalmente, `plannedTime` `"HH:MM"`, `eatenAt` `"HH:MM"`,
`waterGlasses`. La entrada inválida falla con un mensaje claro
(HTTP 400 en la API).

## API (solo local, 127.0.0.1:11050)

| Ruta | Qué |
|---|---|
| `GET /` | Página trilingüe del plato (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1105","porta":11050}` |
| `GET /api/demo` | Análisis de la demo ficticia en JSON |
| `POST /api/analyze` | Cuerpo `{"meals":[...]}` → puntuaciones, resumen, cuidados |

## Pruebas

`node --test tests/*.test.ts` (o `make test`): componentes de la
puntuación y bandas, puntualidad, notas/cuidados, errores de
validación, demo y gráfico deterministas, contrato de la API
(health/demo/analyze/400/404) y cobertura trilingüe — mismo conjunto
de claves EN/PT/ES, selector + `localStorage` + inglés
predeterminado en el HTML servido, límites de salud en los tres
idiomas y los tres README enlazados arriba.

## Privacidad

Corre solo en `127.0.0.1:11050`. Sin cuenta, sin telemetría, sin red
externa, sin CDN. Tus comidas nunca salen de esta máquina.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
