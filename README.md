# 21 Dias Sem Celular — usar menos o celular, um dia por vez

**A dor real:** o tempo de tela vai comendo o dia sem a gente perceber — abre o celular pra uma coisa rápida e, quando vê, passou um tempão rolando feed. Este app é um plano simples de 21 dias pra voltar a mandar no celular em vez de ser mandado por ele: cada dia tem uma missão sem celular (que começa leve, com 30 minutos longe da tela, e vai subindo), treino em casa sem equipamento, oração e registro do tempo de tela e do gasto do dia. Sem promessa de milagre: um dia por vez.

**Quem usaria:** quem percebeu que está passando tempo demais no celular e quer um roteiro pronto, dia a dia, em vez de depender só de força de vontade — incluindo quem quer juntar isso com fé, treino em casa e controle de gastos.

**Sem login, sem servidor:** o progresso (dias concluídos, sequência, checks, tempo de tela e gastos) fica salvo **no próprio navegador** (localStorage), no seu aparelho. Não precisa criar conta e nenhum dado seu é enviado pra servidor nenhum. A contrapartida honesta: se limpar os dados do navegador ou trocar de aparelho, o progresso não acompanha.

## Como usar

1. Abra o app no navegador do celular ou do computador (ou baixe o repositório e abra o `index.html`).
2. Veja o dia atual na tela inicial e faça a missão sem celular, o treino e a oração do dia.
3. Marque os checkboxes (orei, treinei, missão feita, registrei o gasto) e anote seu tempo de tela e o gasto do dia.
4. Toque em **"Marcar dia concluído"** e volte amanhã — o app avança pro próximo dia e guarda sua sequência.
5. Na tela de revisão, acompanhe dias concluídos, maior sequência e total de gastos registrados.

Se escorregar um dia, não desiste do plano: volta no dia seguinte. Constância vale mais que perfeição.

---

Versão web do planner **"21 Dias Sem Celular — Fé, Treino e Foco"**, feita pra abrir no celular ou no computador e marcar o progresso dia a dia.

## O que tem no app

- **Tela inicial** com o dia atual, barra de progresso dos 21 dias e sequência (streak)
- **Grade dos 21 dias** clicável, com os dias concluídos marcados
- **Cada dia** com:
  - Título direto e frase do dia
  - Referência bíblica + reflexão curta e original
  - Missão sem celular progressiva (começa com 30 minutos longe da tela e sobe até um dia só no essencial)
  - Treino em casa leve, sem equipamento
  - Checkboxes: orei, treinei, missão feita, registrei o gasto
  - Campo de tempo de tela, gasto do dia e nota livre
- **Botão de marcar dia concluído**, com avanço automático pro próximo dia
- **Tela de revisão** com dias concluídos, maior sequência, dias de oração/treino e total de gastos registrados
- Tudo salvo em **localStorage** — teus dados ficam só no teu navegador, sem conta e sem servidor

## Rodar local

Não precisa instalar nada. É um arquivo estático único:

```bash
git clone https://github.com/Zulaoh/21-dias-sem-celular.git
```

Depois é só abrir o `index.html` no navegador. Pra servir localmente:

```bash
python3 -m http.server 8000
```

E acessar `http://localhost:8000`.

## Tecnologia

- HTML, CSS e JavaScript puros (sem framework, sem build)
- `localStorage` pra persistência local
- Layout responsivo, pensado primeiro pro celular
