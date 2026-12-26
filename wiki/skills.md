# Habilidades

As **17 habilidades** sobem sozinhas enquanto você joga e deixam você melhor em cada coisa.

<!-- busca: habilidades, habilidade, skills, skill, mineração, lenhador, escavação, agricultura, pesca, espadas, machados, desarmado, arqueria, armas pesadas, defesa, acrobacia, alquimia, encantamento, domesticação, forja, culinária, mana, habilidade ativa, stats, mcstats -->

**No jogo:** `/skills`

## Como funciona

![A tela do /skills (valores de exemplo)](midia/menus/skills.webp)

Você tem **17 habilidades** que sobem sozinhas fazendo as coisas do dia a dia: minerar, cortar árvore, plantar, pescar, lutar, encantar, fazer poção, cozinhar...

Cada nível deixa você melhor naquilo: mais chance de drop duplo, mais dano, menos dano recebido, tesouros e por aí vai.

Toda XP que você ganha também sobe o seu [Rank](rank.md), que vai do 1 ao **1000**.

- `/skills`: abre a tela com tudo: as habilidades, o seu Rank e os atalhos para **Atributos**, **Classe**, **Raça** e **Ranking** (atalhos: `/stats`, `/mcstats`, `/habilidades`). Também está no `/menu`.
- No Java, passe o mouse numa habilidade para ver o progresso.

A sua [classe](classes.md) e a sua [raça](racas.md) mudam a velocidade: as habilidades da classe ganham **+20% de XP**, e as que não são de nenhuma das duas sobem com metade.

Nos [minigames](minigames.md) as habilidades, os atributos, a classe e a raça ficam desligados (partida justa) e voltam ao sair.

## As 17 habilidades

::: habilidade Mineração
texto: Pedras e minérios com picareta
:::

::: habilidade Lenhador
texto: Troncos com machado
:::

::: habilidade Escavação
texto: Terra, areia, cascalho e argila
:::

::: habilidade Agricultura
texto: Colher plantações maduras
:::

::: habilidade Pesca
texto: Pescar com a vara
:::

::: habilidade Espadas
texto: Lutar com espada
:::

::: habilidade Machados
texto: Lutar com machado
:::

::: habilidade Desarmado
texto: Lutar com as mãos vazias
:::

::: habilidade Arqueria
texto: Acertar com arco e besta
:::

::: habilidade Armas Pesadas
texto: Tridente, maça e lança
:::

::: habilidade Defesa
texto: Levar dano de criaturas usando armadura
:::

::: habilidade Acrobacia
texto: Cair de altura e desviar
:::

::: habilidade Alquimia
texto: Fazer poções
:::

::: habilidade Encantamento
texto: Encantar na mesa
:::

::: habilidade Domesticação
texto: Domar, criar animais e lutar com lobos
:::

::: habilidade Forja
texto: Consertar na bigorna, melhorar na ferraria e fundir
:::

::: habilidade Culinária
texto: Cozinhar as receitas do servidor (`/comidas`)
:::

No `/skills`, clique numa habilidade para ver todos os bônus e em que nível cada um libera.

## Habilidades ativas e mana

No nível **50** a maioria das habilidades libera uma **habilidade ativa** (Super Quebrador, Derrubador de Árvores, Fúria, Chuva de Flechas...).

Como usar: **clique direito com a ferramenta** para preparar e faça a ação em até 4 segundos (quebrar, bater...).

Cada ativa gasta **mana** e tem recarga. A mana fica sempre na barra de ação (em cima da hotbar) e volta sozinha com o tempo.

Os [atributos](atributos.md) **Sabedoria** (mais mana) e **Regeneração** ajudam aqui.

## A tela do /skills

- **Quadro da esquerda**: seu Rank e a tag, a XP do Rank com barra, pontos de atributo livres, nível total, mana e sua posição no ranking.
- **Estrela do Nether (Atributos)**: distribuir seus pontos. Ela brilha quando você tem pontos livres.
- **Ametista (Rank e Ascensão)**: o que falta para ascender.
- **Barra de ouro (Ranking)**: os melhores do Rank e de cada habilidade.
- **Cada habilidade**: nível, XP e os bônus que já liberou. As que a sua classe e a sua raça pedem para ascender têm uma **★**.

![O ranking das habilidades (valores de exemplo)](midia/menus/skills-ranking.webp)

No Java e no Bedrock a tela é a mesma.

## Comandos

- `/skills` (ou `/stats`, `/mcstats`): abre as habilidades
- `/skills <habilidade>`: os bônus de uma habilidade
- `/mctop [habilidade]`: o ranking
- `/skills actionbar`: liga ou desliga a XP na barra de ação
