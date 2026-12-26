# Forja Astral

Onde fazer as ferramentas, espadas e armaduras dos minérios do servidor.

<!-- busca: forja, forja astral, craft, crafts, receita, receitas, bancada, armadura, ferramentas, espada, picareta, machado, pá, enxada, armadura de urânio, netherite vermelho, lingote, bloco, peças -->

**No jogo:** `/forja`

## Como usar

`/forja` abre a Forja: escolha o **material**, depois a aba **Ferramentas**, **Armaduras** ou **Materiais**.

![A Forja Astral (valores de exemplo)](midia/menus/forja.webp)

- Na página da peça aparecem os ingredientes (com quantos você tem), o dano, a durabilidade e o botão **Forjar**. O **!** marca o que você já pode fazer.
- Nos materiais (lingotes, blocos...) também dá para fazer **vários de uma vez**.
- Tudo também pode ser feito na bancada, com o formato normal. Só a **armadura de Urânio** e o **Netherite Vermelho** têm craft próprio.

## As peças

| Material | Peças |
|---|---|
| **Zinco** | ![Peças de Zinco](midia/minerios/pecas-zinco.webp) |
| **Prata** | ![Peças de Prata](midia/minerios/pecas-prata.webp) |
| **Diamante Rosa** | ![Peças de Diamante Rosa](midia/minerios/pecas-diamante_rosa.webp) |
| **Rubi** | ![Peças de Rubi](midia/minerios/pecas-rubi.webp) |
| **Safira** | ![Peças de Safira](midia/minerios/pecas-safira.webp) |
| **Titânio** | ![Peças de Titânio](midia/minerios/pecas-titanio.webp) |
| **Urânio** | ![Peças de Urânio](midia/minerios/pecas-uranio.webp) |
| **Netherite Vermelho** | ![Peças de Netherite Vermelho](midia/minerios/pecas-netherite_vermelho.webp) |

## Craft: armadura de Urânio

Ela é um uniforme contra [radiação](radiacao.md), por isso pede mais do que lingotes. As ferramentas de Urânio continuam no formato normal.

Cada parte entre barras é uma **linha da bancada**, de cima para baixo. O traço é um espaço vazio.

| Peça | Linha 1 | Linha 2 | Linha 3 |
|---|---|---|---|
| **Capacete** | `U T U` | `U V U` | `S F S` |
| **Peitoral** | `U C U` | `U T U` | `U Z U` |
| **Calça** | `U T U` | `U C U` | `U - U` |
| **Botas** | `U - U` | `U C U` | `S - S` |

| Letra | Ingrediente |
|---|---|
| **U** | Lingote de Urânio |
| **T** | Lingote de Titânio |
| **Z** | Lingote de Zinco |
| **C** | Couro |
| **V** | Vidro Fosco (a viseira) |
| **F** | Bloco de Carvão (o filtro) |
| **S** | Bola de Slime (a vedação) |

## Craft: Netherite Vermelho

Toda peça de Netherite Vermelho é feita em volta da **mesma peça de Urânio**: espada com espada, capacete com capacete.

| Peça | Linha 1 | Linha 2 | Linha 3 |
|---|---|---|---|
| **Capacete** | `V V V` | `M P M` | |
| **Peitoral** | `V P V` | `M V M` | `V N V` |
| **Calça** | `V N V` | `M P M` | `V - V` |
| **Botas** | `V P V` | `M - M` | |
| **Espada** | `- V -` | `V P V` | `- B -` |
| **Machado** | `V V -` | `V P M` | `- B -` |
| **Picareta** | `V V V` | `M P M` | `- B -` |
| **Pá** | `- V -` | `M P M` | `- B -` |
| **Enxada** | `V V -` | `M P M` | `- B -` |

| Letra | Ingrediente |
|---|---|
| **P** | a mesma peça, de Urânio |
| **V** | Lingote de Netherite Vermelho |
| **M** | Creme de Magma |
| **N** | Lingote de Netherite |
| **B** | Vara de Blaze |

- Na **bancada** a peça de Urânio precisa estar **nova e sem encantamento**.
- Na `/forja` vale qualquer uma, e os **encantamentos continuam** na peça.
- A melhoria antiga, com Diamante Rosa na mesa de ferraria, não funciona mais.
