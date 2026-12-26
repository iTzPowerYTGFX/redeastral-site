# Duelo 1v1 e 2v2

1v1 ou em dupla (2v2) na arena, cada um escolhe um kit pvp equilibrado.

<!-- busca: duelo, x1, 1v1, 2v2, dupla, duel, pvp, kit pvp, cavaleiro, arqueiro, berserker, alquimista, ninja -->

**No jogo:** `/duelo` · `/duelo 2v2` · `/duelo top`

::: lado
![Os guardas do Duelo no lobby](midia/minigames/duelo.webp)
+++
- **Jogadores:** 1v1 ou 2v2
- **Entrar:** `/duelo` ou o NPC no lobby
- **Vence:** quem derrubar o outro time
- **Seus itens:** ficam guardados e voltam no fim
:::

## Como entrar

Fale com o **NPC do Duelo** ou use `/duelo` (ou `/x1`) para entrar na fila. Quando outro jogador entrar, os dois vão para a arena.

Quer lutar com alguém específico? `/duelo desafiar <jogador>`; ele aceita com `/duelo aceitar` ou recusa com `/duelo recusar` (60s).

Você entra com o **inventário vazio** e no fim volta para onde estava **com tudo que tinha antes**. `/duelo sair` sai da fila (na luta, é desistir).

## Duelo 2v2 (em dupla)

`/duelo 2v2` entra na fila em dupla. Sozinho? O servidor junta você com outro jogador.

Quer jogar com um amigo? `/duelo dupla <jogador>`; ele aceita com `/duelo dupla aceitar`. Depois, um dos dois usa `/duelo 2v2` e os dois entram juntos. Desfazer: `/duelo dupla sair`.

Sem fogo amigo: você não machuca sua dupla. A barra de cima mostra a vida dos dois inimigos.

Caiu? Você fica **assistindo** sua dupla: voa invisível, a **bússola** leva até quem ainda luta e a **barreira** (ou `/duelo sair`) volta ao lobby com os seus itens.

Vence o time que derrubar os dois inimigos. No fim do tempo vence o time com **mais vida**. Os dois do time vencedor ganham a recompensa.

## Escolher o kit

Na arena vocês têm **30 segundos** para escolher o kit. O menu abre sozinho; se fechar, clique com a **estrela** na mão ou use `/duelo kit`.

![Os kits do Duelo](midia/menus/duelo.webp)

| Kit | O que tem |
|---|---|
| **Cavaleiro** | armadura de diamante, espada e escudo |
| **Arqueiro** | arco Força III e velocidade |
| **Berserker** | machado Afiação III, que quebra escudo |
| **Alquimista** | poções de dano, veneno e cura |
| **Ninja** | pérolas, Velocidade II e salto |

Dá para trocar até o tempo acabar. Se todos escolherem antes, começa na hora. Quem não escolher ganha um **kit aleatório**.

## A luta

Depois da escolha, 3 segundos parados e **LUTEM!** A barra de cima mostra a vida do oponente e o tempo.

- **Ninguém morre de verdade**: o golpe final termina o duelo e ninguém perde item. A luta dura até 5 minutos; no fim do tempo vence quem tiver mais vida.
- **Partida justa**: skills, atributos, classe, raça, auras, pets, waifus e encantamentos novos ficam desligados e os itens do kit não quebram.

Sair do servidor ou desistir durante a luta conta como derrota.

## Ranking

`/duelo stats [jogador]` mostra vitórias, derrotas, % e sequência de vitórias. `/duelo top` mostra os 10 melhores.

**Recompensa de vitória**: **$250 a $850**, **50 a 100 de XP de Rank** e **1 a 5 Glória ✦**. Quanto mais jogadores na partida, maior o prêmio. Os melhores do mês ganham prêmio no ranking do site.

Vencer o **mesmo oponente** de novo só dá recompensa depois de 15 minutos (a vitória conta no ranking do mesmo jeito).

A cada 5 vitórias seguidas o servidor inteiro fica sabendo.

Durante o duelo **nenhum comando funciona** (fly, home, tpa, cofre...), só o `/duelo` (ex.: escolher o kit ou `/duelo sair`).
