# 21 Dias Sem Celular

Um plano simples de 21 dias pra usar menos o celular e voltar a mandar nele — com oração, treino em casa, foco e registro de gastos. Um dia por vez, sem promessa de milagre.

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

## Como usar

1. Abre o `index.html` no navegador (celular ou PC).
2. Faz a missão do dia, treina, ora e marca os checks.
3. Anota teu tempo de tela e o gasto do dia.
4. Toca em **"Marcar dia concluído"** e volta amanhã.

Se escorregar um dia, não desiste do plano: volta no dia seguinte. Constância vale mais que perfeição.

## Rodar local

Não precisa instalar nada. É um arquivo estático único:

```bash
# opção 1: abrir direto
open index.html        # macOS
xdg-open index.html    # Linux

# opção 2: servidor local simples
python3 -m http.server 8000
# depois abre http://localhost:8000
```

Também funciona hospedado em qualquer lugar que sirva arquivo estático (GitHub Pages, por exemplo): é só publicar o `index.html`.

## Stack

- **HTML, CSS e JavaScript puro** — sem framework, sem build, sem dependência
- Design dark minimalista, mobile-first
- Persistência com `localStorage`

## Autor

**Douglas** — Maringá/PR

- Instagram: [@amiielx](https://instagram.com/amiielx)
- GitHub: [github.com/Zulaoh](https://github.com/Zulaoh)
