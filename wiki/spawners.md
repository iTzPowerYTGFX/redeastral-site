# Spawners
<!-- busca: spawner, spawners, gerador, pilha, juntar, empilhar, menu do spawner, desligar spawner, mobs por invocação, qg, spawner de seda, toque suave -->
<!-- capa: midia/638601262990232963.png -->

Junte vários spawners em um só, escolha quantos mobs saem e desligue quando quiser.

## Juntar em um só

Coloque um spawner **encostado** em outro do **mesmo mob**: eles viram um só, com o nome em cima (ex.: **Spawner de Zumbi x5**). Assim o servidor não trava.

- Quer colocar separado? Coloque **agachado**.
- Cada spawner a mais na pilha solta **mais mobs** por vez.
- Spawner novo só pode ser colocado **dentro de uma proteção** (`/protecao`). Os que já estavam no mundo continuam.

### Limite pelo QG da proteção

Quanto maior o **QG do Núcleo** da sua [proteção](protecao.md), mais spawners cabem numa pilha (máximo **x15**):

| QG | Spawners na pilha |
| --- | --- |
| 1 | 2 |
| 10 | 4 |
| 20 | 7 |
| 30 | 10 |
| 40 | 13 |
| 46 ou mais | 15 |

Chegou no limite? Aparece um aviso com o QG que libera mais.

## Menu do Spawner

Clique com o **botão direito e a mão vazia** no spawner (dono e membros da proteção):

- **Ligar / Desligar**: desligado, ele não solta nenhum mob.
- **Mobs por invocação**: de 1 até o tamanho da pilha. No Java, clique esquerdo +1 e direito −1. No Bedrock, use os botões.
- **Tirar 1 spawner**: um spawner da pilha volta para o seu inventário.
- Também mostra o tempo entre as invocações e o alcance.

## Pegar um spawner

Quebre com uma **picareta**. Numa pilha, sai **um por vez**.

| Encantamento na picareta | Chance de o spawner cair |
| --- | --- |
| **Spawner de Seda** (divino) | sempre |
| **Toque Suave** (Silk Touch) | 25% |
| Nenhum dos dois | não cai nada |

> Atenção: os geradores do **Abismo** não saem inteiros, nem com esses encantamentos.

## Mobs em pilha

- Mobs de spawner se juntam num mob só, com o nome **"Zumbi x12"**. Cada um que você mata dá o drop e a XP normal, e o próximo da pilha aparece no lugar.
- Cada spawner segura no máximo **100 mobs** perto dele (somando as pilhas). Spawner empilhado x3 = 300. Chegou no limite, ele para de soltar até você matar.
- Cada chunk tem um limite de mobs. As pilhas, pets, waifus, NPCs e mobs com nome não contam.
- A [limpeza do servidor](limpeza.md) também tira os mobs de spawner. Animais normais do mundo nunca são tirados.
