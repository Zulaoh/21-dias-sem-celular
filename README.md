# 21 Dias Sem Celular

**Um estudo de desenvolvimento web e de hábitos: um diário de 21 dias para usar menos o celular, na tela ou em papel.**

[Abrir o diário](https://zulaoh.github.io/21-dias-sem-celular/)

![Marcar a missão, anotar o tempo de tela, concluir o dia e ver o progresso](docs/demo.gif)

## O problema

Você abre o celular para uma coisa rápida e, quando vê, passou uma hora. Eu queria estudar esse hábito e, ao mesmo tempo, aprender a fazer uma página que funciona sem servidor e sem internet.

Um diário no celular para largar o celular é uma contradição. Por isso o projeto tenta ocupar pouco tempo: não manda notificação, pede para ser fechado quando o dia termina e tem uma versão para imprimir.

## Quem usa

Quem quer observar o próprio uso do celular por três semanas, com uma missão curta por dia. Fé e treino em casa fazem parte do plano. O conteúdo foi escrito por mim, a partir do que faz sentido para mim.

**Não é um tratamento.** Não foi testado com um grupo e não promete resultado. O número 21 organiza o plano: não é um prazo provado para criar um hábito. Se o uso do celular atrapalha seu sono, seu trabalho ou suas relações, converse com um profissional de saúde.

## Um exemplo

No dia 1, a missão é deixar o celular em outro cômodo por 30 minutos depois de acordar. À noite, a pessoa:

1. marca **Missão feita**;
2. anota `2h30` de tempo de tela, que o próprio celular informa nas configurações;
3. toca em **Concluir o dia** e fecha a página.

Na próxima visita, o diário abre no dia 2. Com registros em duas semanas, ele compara a média de tela entre elas. A comparação mostra o que foi anotado, e não prova que o diário causou a mudança.

## Demonstração rápida

1. Abra o [diário](https://zulaoh.github.io/21-dias-sem-celular/) e leia a missão do dia.
2. Marque um item e toque em **Concluir o dia**.
3. Toque em **Imprimir em papel** para ver os 21 dias em folhas A4.

| Computador | Celular |
| --- | --- |
| ![O dia 12 aberto no computador](docs/desktop.png) | ![O mesmo dia no celular](docs/celular.png) |

Os registros das capturas são de exemplo.

## Como executar

```bash
git clone https://github.com/Zulaoh/21-dias-sem-celular.git
```

Depois abra o `index.html` no navegador. Não precisa instalar nada.

## Como testar

Com [Node.js](https://nodejs.org/) 22 ou mais novo:

```bash
npm test
```

Testa a leitura dos dados da versão anterior, a ida e volta da exportação, arquivos inválidos, os formatos de tempo e as sequências.

```bash
npm install
npx playwright install
npm run test:navegador
```

Usa o diário como uma pessoa usaria, no Chromium, no Firefox e no WebKit. Confere os registros antigos, a impressão, o modo sem internet com o servidor desligado e a acessibilidade nos dois temas.

## Decisões técnicas

- **Sem servidor e sem conta.** Os registros ficam só no navegador (`localStorage`). As fontes e fotos vêm do próprio site, então a página não chama serviços de fora.
- **Exportar e importar.** Limpar os dados do navegador apaga o diário. O arquivo `.json` serve de cópia e leva os registros para outro aparelho. Importar e recomeçar pedem confirmação e podem ser desfeitos.
- **Registros antigos continuam valendo.** Todo dado lido passa por uma validação. Um registro ilegível é guardado à parte, e não apagado.
- **Funciona sem internet** depois da primeira visita, com um service worker. Com internet, a versão mais nova do site vem primeiro.
- **Concluir não leva ao dia seguinte.** Antes, a página já mostrava o próximo dia, o que convidava a continuar na tela.
- **Papel com CSS de impressão.** Usa o mesmo conteúdo da tela, sem gerar arquivo à parte.

| Arquivo | Papel |
| --- | --- |
| `dias.js` | O conteúdo dos 21 dias |
| `diario.js` | Validação, tempo de tela, sequências e exportação |
| `app.js` | A página |
| `estilo.css` | Aparência na tela, nos dois temas, e no papel |
| `sw.js`, `manifest.webmanifest` | Abrir sem internet e pela tela inicial |

## Limitações

- O diário não mede nada sozinho: tempo de tela e gastos são digitados pela pessoa.
- Os registros não passam de um aparelho para outro sem exportar e importar.
- No iPhone, o ícone da tela inicial tem dados separados dos dados do Safari e começa vazio.
- O que for escrito no papel não volta para a tela.
- O conteúdo tem um ponto de vista cristão e não foi revisado por profissionais de saúde ou de educação física.

## Próximos passos

1. Pedir a algumas pessoas que usem por uma semana e anotar onde elas param.
2. Imprimir também as notas já escritas.

## Contribuir

Ideias e problemas são bem-vindos nas [issues](https://github.com/Zulaoh/21-dias-sem-celular/issues/new). Não cole suas notas pessoais lá: a página é pública.

## Direitos

Este repositório ainda não tem uma licença de código aberto. O código está aqui para leitura, e o conteúdo dos dias faz parte do planner do autor. As fontes DM Serif Display e Manrope seguem a [SIL Open Font License](fontes/), e as fotos são do [Unsplash](https://unsplash.com/license).
