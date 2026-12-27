import test from "node:test";
import assert from "node:assert/strict";
import "../diario.js";

const { validar, lerTempo, escreverTempo, resumo, exportar, vazio } = globalThis.Diario;
const cheio = { orei: true, treinei: false, missao: true, gasto: false, tempo: "2h30", valor: "12.5", nota: "foi bem", done: true };

test("lê o que a versão anterior salvou, sem perder nada", () => {
  const antigo = { days: { 1: cheio, 2: { ...cheio, done: false } }, current: 2 };
  assert.deepEqual(validar(JSON.parse(JSON.stringify(antigo))), antigo);
});

test("exportar e importar devolve os mesmos registros", () => {
  const estado = { days: { 1: cheio, 21: { ...cheio, nota: 'aspas "e" \n linha' } }, current: 21 };
  assert.deepEqual(validar(JSON.parse(exportar(estado))), estado);
});

test("recusa o que não é um diário e limpa campos estranhos", () => {
  for (const ruim of [null, 3, [], {}, { days: [] }, { dados: { days: "x" } }]) assert.equal(validar(ruim), null);
  const limpo = validar({ days: { 1: { done: "sim", nota: { a: 1 }, valor: "12,50", tempo: 90 }, 22: cheio, x: cheio }, current: 99 });
  assert.deepEqual(Object.keys(limpo.days), ["1"]);
  assert.deepEqual([limpo.days[1].done, limpo.days[1].nota, limpo.days[1].valor, limpo.days[1].tempo, limpo.current], [false, "", "12.50", "90", 1]);
});

test("entende os jeitos comuns de escrever tempo", () => {
  for (const [escrito, minutos] of [["2h30", 150], ["2h", 120], ["2:05", 125], ["1,5h", 90], ["45min", 45], ["45 m", 45], ["1h 5min", 65], ["3", 180], ["90", 90], ["", null], ["muito", null]]) assert.equal(lerTempo(escrito), minutos, escrito);
  assert.equal(escreverTempo(59.7), "1h");
  assert.equal(escreverTempo(125), "2h05");
});

test("resumo conta sequências, dia em aberto e médias por semana", () => {
  const estado = vazio();
  for (const n of [1, 2, 4]) estado.days[n] = { ...cheio };
  estado.days[8] = { ...cheio, done: false, tempo: "1h" };
  const r = resumo(estado);
  assert.deepEqual([r.concluidos, r.aberto, r.sequencia, r.melhor, r.habitos.orei, r.gasto], [3, 3, 1, 2, 4, 50]);
  assert.deepEqual(r.semanas, [150, 60, null]);
  assert.equal(resumo(vazio()).aberto, 1);
});
