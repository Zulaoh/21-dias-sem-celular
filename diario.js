// Regras do diário, sem DOM. Script clássico para a página também abrir direto do disco.
globalThis.Diario = (() => {
  const CHAVE = "21dias-sem-celular-v1";
  const TOTAL = 21;
  const HABITOS = { orei: "Oração", treinei: "Treino", missao: "Missão", gasto: "Gasto anotado" };
  const objeto = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const texto = (v, limite) => (typeof v === "string" || typeof v === "number" ? String(v).slice(0, limite) : "");
  const vazio = () => ({ days: {}, current: 1 });

  /** Aceita o que já está salvo no navegador ou um arquivo exportado. Devolve null se não for um diário. */
  function validar(entrada) {
    const dados = objeto(entrada) && objeto(entrada.dados) ? entrada.dados : entrada;
    if (!objeto(dados) || !objeto(dados.days)) return null;
    const limpo = vazio();
    for (let n = 1; n <= TOTAL; n++) {
      const d = dados.days[n];
      if (!objeto(d)) continue;
      const valor = texto(d.valor, 20).replace(",", ".");
      limpo.days[n] = {
        orei: d.orei === true, treinei: d.treinei === true, missao: d.missao === true, gasto: d.gasto === true,
        tempo: texto(d.tempo, 40), valor: valor !== "" && Number.isFinite(Number(valor)) ? valor : "",
        nota: texto(d.nota, 20000), done: d.done === true,
      };
    }
    if (Number.isInteger(dados.current) && dados.current >= 1 && dados.current <= TOTAL) limpo.current = dados.current;
    return limpo;
  }

  function dia(estado, n) {
    return (estado.days[n] ??= { orei: false, treinei: false, missao: false, gasto: false, tempo: "", valor: "", nota: "", done: false });
  }
  const temRegistro = (d) => Boolean(d && (d.done || d.tempo || d.valor || d.nota || Object.keys(HABITOS).some((k) => d[k])));

  /** Minutos a partir do jeito que a pessoa escreve: 2h30, 2:30, 45min, 1,5h. */
  function lerTempo(entrada) {
    const s = String(entrada ?? "").trim().toLowerCase().replace(",", ".");
    let m = s.match(/^(\d+):([0-5]\d)$/);
    if (m) return Number(m[1]) * 60 + Number(m[2]);
    m = s.match(/(\d+(?:\.\d+)?)\s*h(?:\D*(\d+))?/);
    if (m) return Number(m[1]) * 60 + (m[2] ? Number(m[2]) : 0);
    m = s.match(/(\d+)\s*m/);
    if (m) return Number(m[1]);
    m = s.match(/^\d+(?:\.\d+)?$/);
    return m ? (Number(s) <= 12 ? Number(s) * 60 : Number(s)) : null;
  }
  function escreverTempo(minutos) {
    const total = Math.round(minutos);
    const [h, m] = [Math.floor(total / 60), total % 60];
    return h ? `${h}h${m ? String(m).padStart(2, "0") : ""}` : `${m}min`;
  }

  function resumo(estado) {
    const dias = Array.from({ length: TOTAL }, (_, i) => estado.days[i + 1] ?? {});
    let sequencia = 0, melhor = 0, atual = 0;
    for (const d of dias) {
      if (d.done) { atual += 1; sequencia = atual; } else atual = 0;
      melhor = Math.max(melhor, atual);
    }
    const tempos = dias.map((d) => lerTempo(d.tempo));
    const media = (lista) => { const v = lista.filter((t) => t !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
    const aberto = dias.findIndex((d) => !d.done);
    return {
      concluidos: dias.filter((d) => d.done).length,
      aberto: aberto < 0 ? TOTAL : aberto + 1,
      sequencia, melhor, tempos,
      habitos: Object.fromEntries(Object.keys(HABITOS).map((k) => [k, dias.filter((d) => d[k]).length])),
      gasto: dias.reduce((soma, d) => soma + (Number(d.valor) || 0), 0),
      media: media(tempos),
      semanas: [0, 7, 14].map((i) => media(tempos.slice(i, i + 7))),
    };
  }

  const exportar = (estado, agora = new Date()) => JSON.stringify({ app: "21-dias-sem-celular", versao: 1, exportadoEm: agora.toISOString(), dados: estado }, null, 2);
  return { CHAVE, TOTAL, HABITOS, vazio, validar, dia, temRegistro, lerTempo, escreverTempo, resumo, exportar };
})();
