# ARA 1105 · Companheiro de Alimentação Consciente

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo do ARA 1105 — anéis do prato verde-lima por refeição](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="Logo do prato verde-lima do ARA 1105">

**Um prato calmo para a sua rotina: quão presente foi cada refeição,
e quão perto do horário planejado?** Local e privado, da família ARA
11xx (Pessoas, Cuidado & Bem-Estar). TypeScript em Node 22+, zero
dependências, nada sai da sua máquina.

> ARA 1105 · Companheiro de Alimentação Consciente — acompanha rotinas
> e cuidados de alimentação consciente (família ARA 11xx)

## O que faz

Você registra cada refeição — horário planejado e o que comeu, fome
antes (1–10), saciedade depois (1–10), minutos à mesa, distrações
(quantidade ou lista como `["tv","celular"]`) e copos de água. O
companheiro transforma isso em:

- **Score de atenção por refeição (0–100)** — duração (30 pts: 15–35
  minutos calmos valem nota cheia), fome inicial confortável (25:
  cheia entre 4–6), saciedade final confortável (25: cheia entre
  6–8) e poucas distrações (20: −5 cada). Faixas: atenta ≥ 80,
  tranquila ≥ 60, dispersa ≥ 40, apressada abaixo.
- **Pontualidade** vs horário planejado — no horário dentro de
  ±15 minutos, antes ou depois, com o delta exato.
- **Resumo da rotina** — atenção média, melhor refeição, adesão à
  rotina (% no horário), hidratação total, minutos/distrações médios.
- **Próximos cuidados gentis** — sugestões pequenas em códigos
  (`slow_down`, `reduce_distractions`, `arrive_less_hungry`,
  `pause_before_full`, `keep_routine_time`, `hydrate_gently`,
  `keep_going`…), traduzidas na interface e nos relatórios da CLI.

A página web é um **prato circular verde-lima sobre grafite**: um
anel clicável por refeição, o arco mostrando o score de atenção,
cartões de vidro e números grandes. Interface em **inglês (padrão),
português e espanhol**, com seletor EN/PT/ES visível e preferência
salva em `localStorage`.

## Limites honestos de saúde

Este companheiro só reflete a rotina que você registra.

**Não substitui profissional de saúde ou nutrição, não dá diagnóstico,
dieta prescrita nem metas calóricas**, e o score é um apoio gentil de
reflexão — não uma medida médica. Sintomas persistentes (digestivos,
apetite, peso, humor em torno da comida)? Procure um profissional.

## Demo (determinística, refeições fictícias, 2026-12-17)

```console
$ ./bin/ara1105 demo --lang pt
ARA 1105 Companheiro de Alimentação Consciente — demo (refeições fictícias) (2026-12-17)
Refeições: 5 · atenção média: 82.2/100 · melhor refeição: Breakfast (100)
adesão à rotina: 60% (3/5 no horário) · água: 5 copos · minutos médios: 17 · distrações médias: 1

  M1  Breakfast        100/100 atenta      07:35 (22 min, 0 distr.) no_distractions
  M2  Morning snack     75/100 tranquila   10:40 (8 min, 1 distr.) very_fast, later_than_planned, no_water
  M3  Lunch             89/100 atenta      12:25 (28 min, 1 distr.)
  M4  Afternoon tea     94/100 atenta      16:05 (15 min, 0 distr.) no_distractions
  M5  Dinner            53/100 dispersa    20:15 (12 min, 3 distr.) arrived_very_hungry, very_full, many_distractions, later_than_planned

Próximos cuidados gentis:
  - Dê um pouco mais de tempo às refeições — mire um quarto de hora calmo.
  - Experimente uma refeição com o celular em outro cômodo.
  - Um lanche planejado pode ajudar a não chegar faminto.
  - Pause no meio e perceba a saciedade antes de terminar.
  - Ancore as refeições mais perto dos horários planejados.
```

![Página do prato do ARA 1105](assets/print.png)

![Score de atenção por refeição da demo](assets/grafico.svg)

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem
instalação, sem dependências.

```bash
./bin/ara1105 demo                                # demo offline
./bin/ara1105 demo --json                         # demo em JSON
./bin/ara1105 demo --lang pt                      # relatório em PT (en|pt|es)
./bin/ara1105 analyze exemplo/refeicoes.json      # suas refeições em JSON
./bin/ara1105 analyze refeicoes.json --json       # análise completa em JSON
./bin/ara1105 grafico                             # gráfico SVG determinístico
./bin/ara1105 serve                               # http://127.0.0.1:11050/
./bin/ara1105 --version
make test                                         # suíte de testes
make check                                        # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: array de refeições, ou `{"meals":[...]}`. Cada
refeição: `id`, `name`, `hungerBefore` (1–10), `fullnessAfter`
(1–10), `minutes`, `distractions` (quantidade ou lista de textos) e,
opcionalmente, `plannedTime` `"HH:MM"`, `eatenAt` `"HH:MM"`,
`waterGlasses`. Entrada inválida falha com mensagem clara (HTTP 400
na API).

## API (só local, 127.0.0.1:11050)

| Rota | O quê |
|---|---|
| `GET /` | Página trilíngue do prato (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1105","porta":11050}` |
| `GET /api/demo` | Análise da demo fictícia em JSON |
| `POST /api/analyze` | Corpo `{"meals":[...]}` → scores, resumo, cuidados |

## Testes

`node --test tests/*.test.ts` (ou `make test`): componentes do score
e faixas, pontualidade, notas/cuidados, erros de validação, demo e
gráfico determinísticos, contrato da API (health/demo/analyze/400/
404) e cobertura trilíngue — mesmo conjunto de chaves EN/PT/ES,
seletor + `localStorage` + inglês padrão no HTML servido, limites de
saúde nos três idiomas e os três READMEs linkados no topo.

## Privacidade

Roda só em `127.0.0.1:11050`. Sem conta, sem telemetria, sem rede
externa, sem CDN. Suas refeições nunca saem desta máquina.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
