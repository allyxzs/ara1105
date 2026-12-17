// main.ts — CLI of ARA 1105 Mindful Eating Companion.
//
//   bin/ara1105 demo [--json] [--lang en|pt|es]
//   bin/ara1105 analyze exemplo/refeicoes.json [--json] [--lang en|pt|es]
//   bin/ara1105 grafico [file.svg]
//   bin/ara1105 serve [--porta 11050]
//   bin/ara1105 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroRefeicao } from "./refeicoes.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1105 · Mindful Eating Companion ${VERSAO}
Companheiro de Alimentação Consciente — local and private.

Follows mindful-eating routines you log: each meal (planned/eaten
time, hunger before 1-10, fullness after 1-10, minutes at the table,
distractions, water glasses) becomes an attention score (0-100),
punctuality vs the planned time, a routine summary and gentle
next-care suggestions.

Honest limits: it does not replace a health or nutrition
professional, gives no diagnosis, no prescribed diet and no calorie
targets. Persistent symptoms? Please see a professional.

Usage:
  ./bin/ara1105 demo                              offline demo (fictional meals)
  ./bin/ara1105 demo --json                       the same demo as JSON
  ./bin/ara1105 demo --lang pt                    report in Portuguese (en|pt|es)
  ./bin/ara1105 analyze exemplo/refeicoes.json    analyze meals from a JSON file
  ./bin/ara1105 analyze file.json --json          full analysis as JSON
  ./bin/ara1105 grafico                           print assets/grafico.svg
  ./bin/ara1105 grafico out.svg                   write the chart to out.svg
  ./bin/ara1105 serve                             plate at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1105 --version                         version
  ./bin/ara1105 help                              this help

Input JSON: an array of meals, or {"meals":[...]}. Each meal:
  id, name, hungerBefore (1-10), fullnessAfter (1-10), minutes,
  distractions (count or list of strings), and optionally
  plannedTime "HH:MM", eatenAt "HH:MM", waterGlasses.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroRefeicao("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1105 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2)
        : relatorio(demo, langDe(rest)).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroRefeicao("usage: ara1105 analyze <meals.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroRefeicao(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2)
        : relatorio(analise, langDe(rest), `analysis of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroRefeicao("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
