const { CHAVE, TOTAL, HABITOS, vazio, validar, dia, temRegistro, lerTempo, escreverTempo, resumo, exportar } = Diario;
const $ = (id) => document.getElementById(id);
const cria = (tag, props = {}, ...filhos) => { const no = Object.assign(document.createElement(tag), props); no.append(...filhos); return no; };
const dias = (n) => (n === 1 ? "1 dia" : n + " dias");
const calmo = matchMedia("(prefers-reduced-motion: reduce)");

let estado = carregar();
let aberto = proximo(estado);
let anterior = null;

/** Onde o diário abre: se o último dia visto já foi concluído, no seguinte. */
function proximo({ current, days }) { return days[current]?.done && current < TOTAL ? current + 1 : current; }
function carregar() {
  let bruto = null;
  try {
    bruto = localStorage.getItem(CHAVE);
    const limpo = validar(JSON.parse(bruto));
    if (limpo) return limpo;
  } catch { /* cai na cópia de segurança abaixo */ }
  // Registro ilegível nunca é jogado fora: fica guardado em outra chave.
  if (bruto) try { localStorage.setItem(CHAVE + "-ilegivel", bruto); } catch { /* sem espaço ou bloqueado */ }
  return vazio();
}
let relogio;
function avisar(texto, desfazer) {
  $("aviso").replaceChildren(texto);
  if (desfazer) {
    const botao = cria("button", { type: "button", className: "link", textContent: "Desfazer" });
    botao.onclick = () => { estado = anterior; aberto = estado.current; salvar("Registros de volta."); desenhar(); };
    $("aviso").append(" ", botao);
  }
  clearTimeout(relogio);
  if (!desfazer) relogio = setTimeout(() => $("aviso").replaceChildren(), 4000);
}
function salvar(texto) {
  estado.current = aberto;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
    if (texto) avisar(texto);
    return true;
  } catch {
    avisar("Este navegador não deixou salvar. Exporta teus registros antes de fechar a página.");
    return false;
  }
}
function abrir(n, rolar) {
  aberto = Math.min(TOTAL, Math.max(1, n));
  salvar();
  desenhar();
  if (rolar) { $("dia").scrollIntoView({ behavior: calmo.matches ? "auto" : "smooth", block: "start" }); $("titulo").focus({ preventScroll: true }); }
}

function desenhar() {
  const comecou = Object.values(estado.days).some(temRegistro);
  document.documentElement.classList.toggle("comecou", comecou);

  // O dia
  const d = DIAS[aberto - 1];
  const registro = dia(estado, aberto);
  $("numero").textContent = `Dia ${aberto} de 21`;
  $("titulo").textContent = d.t;
  $("ref").textContent = d.ref;
  $("reflexao").textContent = d.r;
  $("missao").textContent = d.m;
  $("treino").textContent = d.tr;
  for (const campo of document.querySelectorAll("#checks input")) campo.checked = registro[campo.dataset.k];
  $("tempo").value = registro.tempo;
  $("valor").value = registro.valor;
  $("nota").value = registro.nota;
  conferirTempo();
  $("concluir").textContent = registro.done ? "Reabrir este dia" : "Concluir o dia";
  $("concluir").classList.toggle("vazado", registro.done);
  $("feito").hidden = !registro.done || aberto === TOTAL;
  $("voltar").disabled = aberto === 1;
  $("avancar").disabled = aberto === TOTAL;

  desenharMapa();
}

/** Tudo que resume os registros. Não mexe nos campos, então pode rodar enquanto a pessoa escreve. */
function desenharMapa() {
  const r = resumo(estado);
  const situacao = (n) => (estado.days[n]?.done ? "concluído" : temRegistro(estado.days[n]) ? "com registro" : "em aberto");

  // Trilha: os 21 dias sempre à mão.
  $("trilha").replaceChildren(...DIAS.map((d, i) => {
    const n = i + 1;
    const botao = cria("button", { type: "button", textContent: n, className: estado.days[n]?.done ? "feito" : temRegistro(estado.days[n]) ? "parcial" : "" });
    botao.setAttribute("aria-label", `Dia ${n}, ${d.t}, ${situacao(n)}`);
    if (n === aberto) botao.setAttribute("aria-current", "true");
    botao.onclick = () => { abrir(n); $("trilha").children[i].firstChild.focus({ preventScroll: true }); };
    return cria("li", {}, botao);
  }));
  const marcado = $("trilha").children[aberto - 1];
  $("trilha").scrollTo({ left: marcado.offsetLeft - ($("trilha").clientWidth - marcado.clientWidth) / 2, behavior: calmo.matches ? "auto" : "smooth" });
  $("placar").textContent = r.concluidos ? `${r.concluidos} de 21 concluídos, sequência de ${dias(r.sequencia)}` : "Nenhum dia concluído ainda";

  // As três semanas. No celular, só a do dia aberto começa expandida.
  const antes = [...$("semanas").children].map((semana) => semana.open);
  const larga = matchMedia("(min-width: 56rem)").matches;
  $("semanas").replaceChildren(...[0, 7, 14].map((inicio, s) => cria("details", { open: larga || antes[s] || Math.ceil(aberto / 7) === s + 1 }, cria("summary", {}, cria("h3", { textContent: `Semana ${s + 1}` })), cria("ol", { start: inicio + 1 }, ...DIAS.slice(inicio, inicio + 7).map((item, i) => {
    const n = inicio + i + 1;
    const botao = cria("button", { type: "button" }, cria("span", { className: "n", textContent: n }), cria("span", { textContent: item.t }), cria("small", { textContent: situacao(n) === "em aberto" ? "" : situacao(n) }));
    botao.onclick = () => abrir(n, true);
    return cria("li", { className: estado.days[n]?.done ? "feito" : "" }, botao);
  })))));

  desenharProgresso(r);
}

function desenharProgresso(r) {
  $("fato-dias").textContent = r.concluidos;
  $("fato-melhor").textContent = r.melhor;
  $("fato-gasto").textContent = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(r.gasto);
  $("fato-tela").textContent = r.media === null ? "sem registro" : escreverTempo(r.media);

  // Quadro de hábitos: uma linha por hábito, uma coluna por dia.
  $("quadro").replaceChildren(...Object.entries(HABITOS).map(([k, nome]) => cria("tr", {},
    cria("th", { scope: "row", textContent: nome }),
    ...DIAS.map((_, i) => {
      const feito = estado.days[i + 1]?.[k] === true;
      return cria("td", { className: (feito ? "sim" : "") + (i + 1 === aberto ? " agora" : "") }, cria("span", { className: "so-leitor", textContent: feito ? "sim" : "não" }));
    }),
    cria("td", { className: "soma", textContent: r.habitos[k] }))));

  // Tempo de tela
  const registrados = r.tempos.filter((t) => t !== null);
  const teto = Math.ceil(Math.max(60, ...registrados) / 60) * 60;
  $("grafico").hidden = !registrados.length;
  $("teto").textContent = escreverTempo(teto);
  $("barras").replaceChildren(...r.tempos.map((t, i) => {
    const barra = cria("i");
    barra.style.transform = `scaleY(${t === null ? 0 : t / teto})`;
    const coluna = cria("div", { title: `Dia ${i + 1}: ${t === null ? "sem registro" : escreverTempo(t)}`, className: i + 1 === aberto ? "agora" : "" }, barra);
    return coluna;
  }));
  if (r.media !== null) $("media").style.bottom = `${(r.media / teto) * 100}%`;
  $("barras").setAttribute("aria-label", "Tempo de tela por dia. " + r.tempos.map((t, i) => (t === null ? "" : `Dia ${i + 1}: ${escreverTempo(t)}. `)).join(""));
  const [primeira, segunda, terceira] = r.semanas;
  const ultima = terceira ?? segunda;
  let leitura = "Anota o tempo de tela no dia e o gráfico aparece aqui.";
  if (registrados.length) leitura = `Média de ${escreverTempo(r.media)} em ${dias(registrados.length)} com registro.`;
  if (primeira !== null && ultima !== null) {
    const diferenca = Math.round(primeira - ultima);
    leitura += ` Na semana 1 foram ${escreverTempo(primeira)} por dia; na semana ${terceira !== null ? 3 : 2}, ${escreverTempo(ultima)}` + (diferenca > 0 ? `: ${escreverTempo(diferenca)} a menos.` : diferenca < 0 ? `: ${escreverTempo(-diferenca)} a mais.` : ", igual.");
  }
  $("leitura").textContent = leitura;
  $("fim").hidden = r.concluidos < TOTAL;
  $("exportar").disabled = $("recomecar").disabled = !Object.values(estado.days).some(temRegistro);
}

function conferirTempo() {
  const escrito = $("tempo").value.trim();
  const ruim = escrito !== "" && lerTempo(escrito) === null;
  $("tempo-ajuda").textContent = ruim ? "Não entendi. Escreve como 2h30 ou 45min para entrar no gráfico." : "Está em Configurações, Bem-estar digital ou Tempo de Uso.";
  $("tempo").setAttribute("aria-invalid", String(ruim));
}

for (const campo of document.querySelectorAll("#checks input")) campo.onchange = () => { dia(estado, aberto)[campo.dataset.k] = campo.checked; salvar("Salvo neste navegador."); desenharMapa(); };
for (const [id, k] of [["tempo", "tempo"], ["valor", "valor"], ["nota", "nota"]]) {
  $(id).oninput = (e) => { dia(estado, aberto)[k] = e.target.value; salvar(); conferirTempo(); desenharMapa(); };
  // Só o aviso: redesenhar aqui troca os botões no meio do toque que tirou o foco do campo, e o toque se perde.
  $(id).onchange = () => salvar("Salvo neste navegador.");
}
$("concluir").onclick = () => {
  const registro = dia(estado, aberto);
  registro.done = !registro.done;
  salvar(!registro.done ? "Dia reaberto." : aberto === TOTAL ? "Dia 21 concluído. Tu terminou." : `Dia ${aberto} concluído. Até amanhã.`);
  desenhar();
};
$("voltar").onclick = () => abrir(aberto - 1, true);
$("avancar").onclick = () => abrir(aberto + 1, true);
$("comecar").onclick = () => abrir(resumo(estado).aberto, true);

/* Levar os registros para outro navegador */
$("exportar").onclick = () => {
  const url = URL.createObjectURL(new Blob([exportar(estado)], { type: "application/json" }));
  cria("a", { href: url, download: `21-dias-${new Date().toLocaleDateString("sv-SE")}.json` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  avisar("Arquivo gerado. Guarda em um lugar seguro: ele tem tuas notas.");
};
$("importar").onclick = () => $("arquivo").click();
$("arquivo").onchange = async (e) => {
  const [arquivo] = e.target.files;
  e.target.value = "";
  if (!arquivo) return;
  let novo = null;
  try { if (arquivo.size < 2_000_000) novo = validar(JSON.parse(await arquivo.text())); } catch { /* tratado abaixo */ }
  if (!novo) return avisar("Esse arquivo não é um diário exportado daqui. Nada foi alterado.");
  const [daqui, dela] = [estado, novo].map((x) => Object.values(x.days).filter(temRegistro).length);
  const trocar = () => { anterior = estado; estado = novo; aberto = novo.current; if (salvar()) avisar(`${dias(dela)} com registro importados.`, true); desenhar(); };
  if (!daqui) return trocar();
  perguntar("Trocar os registros?", `Este navegador tem ${dias(daqui)} com registro. O arquivo tem ${dias(dela)} e vai entrar no lugar.`, "Trocar", trocar);
};
$("recomecar").onclick = () => perguntar("Recomeçar do zero?", "Os checks, notas e gastos deste navegador serão apagados. Se quiser guardar, exporta antes.", "Apagar tudo", () => {
  anterior = estado; estado = vazio(); aberto = 1;
  if (salvar()) avisar("Zerado. Bora de novo, um dia por vez.", true);
  desenhar();
});
function perguntar(titulo, texto, acao, sim) {
  $("pergunta-titulo").textContent = titulo;
  $("pergunta-texto").textContent = texto;
  $("pergunta-sim").textContent = acao;
  $("pergunta").returnValue = "";
  $("pergunta").onclose = () => { if ($("pergunta").returnValue === "sim") sim(); };
  $("pergunta").showModal();
}

// Outra aba salvou: usa o que ela gravou em vez de sobrescrever.
addEventListener("storage", (e) => { if (e.key === CHAVE) { estado = carregar(); desenhar(); } });

const raiz = document.documentElement;
$("tema").onclick = () => {
  const escuro = raiz.dataset.tema ? raiz.dataset.tema === "escuro" : matchMedia("(prefers-color-scheme: dark)").matches;
  raiz.dataset.tema = escuro ? "claro" : "escuro";
  try { localStorage.setItem("21dias-tema", raiz.dataset.tema); } catch { /* vale só nesta visita */ }
};
try { raiz.dataset.tema = localStorage.getItem("21dias-tema") ?? ""; } catch { /* segue o sistema */ }

// Abrindo direto do disco não há service worker, e o diário já está no aparelho.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => { $("offline").hidden = false; }, () => { /* segue só com internet */ });
}

// Os 21 dias em papel. Só aparece na impressão.
$("papel").replaceChildren(cria("h1", { textContent: "21 dias sem celular" }), cria("p", { textContent: "Um dia por vez. Marca o que fez e anota o tempo de tela. O celular pode ficar em outro cômodo." }),
  ...DIAS.map((d, i) => cria("article", {}, cria("h2", { textContent: `${i + 1}. ${d.t}` }), cria("p", { textContent: `${d.ref}. ${d.m}` }), cria("p", { textContent: `Treino: ${d.tr}` }), cria("p", { className: "marcar", textContent: "☐ Palavra   ☐ Treino   ☐ Missão   ☐ Gasto   Tela: ________   Nota: ______________________________" }))));
for (const botao of document.querySelectorAll(".imprimir")) botao.onclick = () => print();

const hoje = new Date();
$("frase").textContent = FRASES[Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 864e5) % FRASES.length];
desenhar();
