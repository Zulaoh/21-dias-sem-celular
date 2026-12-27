# 21 Dias Sem Celular

**Um diário de 21 dias para voltar a mandar no celular.** Cada dia tem uma missão longe da tela, um treino em casa, uma leitura e um registro curto. Um dia por vez.

**[Abrir o diário](https://zulaoh.github.io/21-dias-sem-celular/)**

![Marcar a missão, anotar o tempo de tela, concluir o dia e ver o progresso](docs/demo.gif)

## Para quem é

Para quem abre o celular para uma coisa rápida e, quando vê, passou uma hora. O plano começa leve, com 30 minutos longe da tela ao acordar, e vai até um dia inteiro só com o essencial. Fé e treino fazem parte dele.

Não há promessa de resultado. Se escorregar um dia, volta no seguinte.

| Computador | Celular |
| --- | --- |
| ![O dia 12 aberto no computador](docs/desktop.png) | ![O mesmo dia no celular](docs/celular.png) |

## Como usar

1. Abra o diário e leia a missão do dia.
2. Marque o que fez e anote o tempo de tela, o gasto e uma nota curta.
3. Toque em **Concluir o dia**. O próximo se abre sozinho.
4. Em **Progresso**, veja os hábitos dos 21 dias e se o tempo de tela está caindo de uma semana para a outra.

O tempo de tela pode ser escrito como `2h30`, `2:30`, `45min` ou `1,5h`.

## Teus registros

Ficam só no teu navegador, sem conta e sem servidor. As fontes e fotos vêm do próprio site, então a página não chama serviços de fora.

Limpar os dados do navegador apaga o diário. Por isso existe **Exportar**: ele gera um arquivo `.json` que o botão **Importar** lê em outro aparelho. Importar e recomeçar pedem confirmação e têm um botão de desfazer logo depois. Quem já usava a versão anterior continua de onde parou.

## Rodar no seu computador

```bash
git clone https://github.com/Zulaoh/21-dias-sem-celular.git
```

Depois é só abrir o `index.html`. Não precisa instalar nada.

## Estrutura

| Arquivo | Papel |
| --- | --- |
| `dias.js` | O conteúdo dos 21 dias |
| `diario.js` | Validação, tempo de tela, sequências e exportação |
| `app.js` | A página |
| `estilo.css` | Aparência, com tema claro e escuro |

## Testes

Com [Node.js](https://nodejs.org/) 22 ou mais novo:

```bash
npm test
```

Cobre a leitura dos dados da versão anterior, a ida e volta da exportação, arquivos inválidos, os formatos de tempo e as sequências.

## Próximos passos

- Abrir sem internet, instalado na tela inicial.
- Lembrete diário opcional.
- Ler as notas dos 21 dias em uma página só, para imprimir.

## Contribuir

Ideias e problemas são bem-vindos nas [issues](https://github.com/Zulaoh/21-dias-sem-celular/issues/new). Não cole tuas notas pessoais lá: a página é pública.

## Direitos

Este repositório ainda não tem uma licença de código aberto. O código está aqui para leitura, e o conteúdo dos dias faz parte do planner do autor. As fontes DM Serif Display e Manrope seguem a [SIL Open Font License](fontes/), e as fotos são do [Unsplash](https://unsplash.com/license).
