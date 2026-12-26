# Corrida Parkour

Todos contra todos em pistas cheias de armadilhas, passeios e poderes.

<!-- busca: corrida, parkour, corridaparkour, race, pista, checkpoint, caixa de poder, vulcao, selva, ilhas do ceu -->

**No jogo:** `/corrida` · `/corrida treino` · `/corrida top`

::: lado
![A Corrida Parkour no lobby](midia/minigames/corrida.webp)
+++
- **Jogadores:** até 16, todos contra todos
- **Entrar:** `/corrida` ou o NPC no lobby
- **Vence:** quem chegar primeiro
- **Seus itens:** ficam guardados e voltam no fim
:::

## Como entrar

Fale com o **NPC da Corrida** ou use `/corrida` (ou `/parkour`) e escolha a **dificuldade** no menu. Atalho: `/corrida facil|normal|dificil|extremo|hardcore`.

Cada dificuldade tem a sua fila. Com 2 jogadores na fila a contagem começa (30s; cheia com 16, cai para 10s).

Você entra com o **inventário vazio** e no fim volta para onde estava **com tudo que tinha antes**. `/corrida sair` sai da fila ou da corrida.

- **São 3 mapas**: Ilhas do Céu, Selva Suspensa e Vulcão. Na fila o mapa é sorteado.
- **Treino solo**: botão **Treino solo** no menu, onde você escolhe a dificuldade e o mapa. Atalho: `/corrida treino [dificuldade] [1 a 3]`. Começa na hora, só com você. Não conta vitória, recorde nem prêmio.

O **placar lateral** mostra checkpoint, quantas vezes você caiu, o seu poder, quem está na frente (top 3) e o seu recorde. Na corrida **nenhum comando funciona**, só o `/corrida`.

![As dificuldades da Corrida (os números são de exemplo)](midia/menus/corrida.webp)

## Dificuldades

- **Fácil**: sem arco (ninguém te empurra), **Salto I** o tempo todo e pena para voltar ao checkpoint.
- **Normal**: arco com Impacto II e pena para voltar ao checkpoint.
- **Difícil**: arco com Impacto III, sem pena, e quem cai volta com **Lentidão e Cegueira**.
- **Extremamente Difícil**: igual ao Difícil + **esqueletos, creepers e fantasmas** aparecendo na pista. Explosões não quebram blocos.
- **Hardcore**: igual ao Extremo, mas **caiu ou morreu = eliminado**.

Quanto mais difícil, mais **rápido** giram as barras, somem os pisos e sobe a lava, e **maior o prêmio** de quem vence.

## Os 3 mapas

::: lado
![Ilhas do Céu](midia/minigames/pista-ilhas.webp)
+++
![Selva Suspensa](midia/minigames/pista-selva.webp)
+++
![Vulcão](midia/minigames/pista-vulcao.webp)
:::

- **Ilhas do Céu**: ponte quebrada, hélice, nuvens-trampolim, corrente de vento, plataformas que andam, **canhão**, muralha dos martelos, telhados que caem, torre dos raios, tirolesa e o arco-íris final.
- **Selva Suspensa**: ponte de corda, folhas que caem, tronco que gira, cipó, templo da **bola gigante**, piso que some, escorrega da cachoeira, rio dos troncos, cogumelos saltadores e a subida da árvore-mãe.
- **Vulcão**: colunas de basalto, pedras rolando, caveira do dragão, jatos de fogo, forja, **vagonete**, túnel das marretas, lava subindo e a erupção que te cospe até a chegada.

Os **checkpoints** são arcos roxos com ouro: caiu, volta para o último (no Hardcore, caiu = eliminado). No Fácil e no Normal a **pena** também leva de volta se você ficar preso.

## Armadilhas

- **Barra que gira**: pule por cima dela.
- **Martelos e marretas**: espere passar e corra.
- **Bolas e pedras**: saia da frente ou se esconda nos vãos da parede.
- **Chão que cai**: não pare em cima.
- **Piso que some**: fica branco um instante antes de sumir.
- **Plataforma que anda**: fique parado em cima que ela te leva.
- **Jatos de fogo**: soltam fumaça antes de acender.
- **Raios**: saia do círculo amarelo.
- **Lava subindo**: não olhe para baixo!
- **Passeios** (trampolim, vento, canhão, tirolesa, cipó, escorrega, vagonete e erupção): é só entrar que eles te levam.

## Caixas de poder

**Passe por dentro da caixa roxa**: a roleta sorteia um poder e ele cai na sua mão. Clique para usar (no PC também com a tecla F; no celular também agachando).

| Poder | O que faz |
|---|---|
| **Turbo** | um foguete por 5 segundos |
| **Supermola** | pulos bem mais altos |
| **Planador** | cai devagar |
| **Escudo Astral** | segura a próxima pancada ou poder contra você |
| **Bola de Gelo** | 3 bolas: quem levar uma congela por 2 segundos |
| **Troca-Troca** | troca de lugar com quem está logo na sua frente |
| **Nuvem de Tinta** | suja a tela de quem está na frente |
| **Raio Encolhedor** | encolhe e atrasa quem está na frente |

Quem está **atrás** ganha os poderes mais fortes. No **Fácil** e no treino só vêm os que ajudam você mesmo.

## Atrapalhe os outros

Do Normal para cima, todo mundo ganha um **arco com Impacto** e flecha infinita. A flecha **não machuca**, só **empurra**: derrube os outros da pista!

Socos também só empurram. Entre jogadores ninguém perde vida; no Extremo e no Hardcore os **monstros** machucam.

## Vitória e ranking

Quem chegar primeiro vence. Depois disso, os outros têm **60 segundos** para terminar. A barra de cima mostra sua posição, checkpoint e tempo.

**Recompensa de vitória**: **$250 a $850**, **50 a 100 de XP de Rank** e **1 a 5 Glória ✦**. Quanto mais jogadores, maior o prêmio.

`/corrida stats [jogador]` mostra vitórias, corridas e o seu melhor tempo em cada mapa. `/corrida top` mostra os 10 com mais vitórias.

Partida justa: skills, atributos, classe, raça, auras, pets, waifus e encantamentos novos ficam desligados.
