# Encantamentos

Como colocar, qual é a chance de dar certo e quanto custa cada um.

<!-- capa: midia/img-4271.gif -->
<!-- busca: encantamentos, encantamento, encantos, enchants, encantar, mesa astral, chance, chance de sucesso, falha, quebrar livro, custo de xp, trevo, trevo da sorte, bigorna, raridade, divino, lendário, épico, livro -->

**No jogo:** `/encantar` · `/encantamentos`

## Como funciona

O servidor tem **296 encantamentos novos**, além dos normais do Minecraft. Veja o que cada um faz na [Lista de encantamentos](lista-encantamentos.md).

Os livros saem na **mesa de encantamento**, no **bibliotecário**, em **baús**, na **pesca**, em **caixas**, **missões** e **eventos**.

Para colocar no item, **arraste o livro em cima dele** (não é mais na bigorna). Livros **Raro** ou mais têm **chance de falhar**.

O que cada encantamento faz, a chance e o risco aparecem escritos no **livro**.

Na arma, ferramenta ou armadura aparece só o **nome** dos encantamentos. Ao pegar o item na mão, eles aparecem na barra de ação por uns segundos.

Antes do nome vem uma **bolinha colorida** com a raridade: Comum, Incomum, Raro, Épico, Lendário, Divino, Maldição ou encantamento normal do Minecraft. O nível aparece num **selo colorido** (I até XV): a cor muda conforme o nível sobe.

Para ler o que um encantamento faz: `/encantamentos info <nome>` ou `/guiaencantamentos`.

Nos minigames (**Battle Royale, SkyWars, Duelo, Corrida e Bandeira**) os encantamentos novos ficam **desligados**; os normais do Minecraft continuam.

Quer tirar um encantamento e guardar num livro? Use o [Desencantador](desencantar.md).

## Raridades e de onde vêm

- **Comum** e **Incomum**: mesa de encantamento, bibliotecário, baús e loja
- **Raro**: baús e pesca (só alguns vendem na loja)
- **Épico**: baús, caixas e missões (não vende na loja)
- **Lendário**: só em caixas e missões (não vende na loja)
- **Divino**: só em caixas e eventos (não vende na loja)
- **Maldição**: aparece junto em baús e pesca (cuidado!)
- Aldeões e o mercador viajante **nunca** vendem livros **Lendário** ou **Divino**.

## Como encantar

- **Java**: abra o inventário, pegue o livro com o mouse e clique em cima do item.
- **Bedrock**: abra o inventário, toque no livro e depois toque no item.
- **Não funciona no modo criativo**: teste no sobrevivência.

Livro com chance menor que 100%: a 1ª vez mostra no chat a **chance**, o **custo** e o **risco**. Arraste **de novo** em até 8 segundos para confirmar.

Também dá na **Mesa Astral**: `/encantar`. Item na esquerda, livro na direita, clique no meio.

Se o item **já tem** aquele encantamento, só dá para juntar **nível igual**: II + II = III, até o **nível máximo** daquele encantamento. Nível diferente não entra.

Livro em cima de outro livro funciona igual (II + II = III), com a mesma regra de chance.

A **bigorna** não aceita mais os livros novos. Ela continua para consertar, renomear e para livros normais do Minecraft.

Consertar com o **material** do item (barra de netherite, diamante, barra de ferro...) custa só **1 nível por material** usado (+1 se renomear) e **não fica mais caro** a cada conserto.

## Chance de sucesso e falha

- **Comum** e **Incomum**: sempre 100%.

Os outros têm uma chance sorteada em cada livro:

- **Raro**: 40% a 90%
- **Épico**: 25% a 75%
- **Lendário**: 15% a 60%
- **Divino**: 10% a 45%

Livro com **mais de um** encantamento Raro ou mais: cada um tem a sua % e a chance do livro é elas **multiplicadas** (ex.: 60% e 80% = 48%). O livro mostra tudo.

Item que já tem encantamentos fortes **baixa a chance**: cada um tira até 1% (Incomum), 3% (Raro), 5% (Épico), 8% (Lendário) ou 12% (Divino), conforme o nível.

- **Se falhar**: não encanta e tem uma chance de **o livro quebrar** (escrita no livro): Raro 5-15%, Épico 10-25%, Lendário 15-35%, Divino 25-50%. Se não quebrar, o livro volta inteiro.

O seu item NUNCA quebra.

## Custo em XP

Encantar gasta **níveis de XP**, mesmo se falhar.

Por nível do encantamento:

- **Normal do Minecraft**: 2 · **Comum**: 3 · **Incomum**: 5
- **Raro**: 8 · **Épico**: 12 · **Lendário**: 16 · **Divino**: 22

+2 níveis por encantamento que o item já tem.

Exemplo: Lendário V num item com 4 encantamentos = 16×5 + 2×4 = **88 níveis**.

## ☘ Trevo da Sorte

Livrinho com um trevo de 4 folhas: **+10%, +20% ... até +100%**.

Arraste o trevo em cima de um livro **Raro** ou mais (no inventário ou na Mesa Astral) e ele soma na chance do livro, até 100%.

**Absoluto:** livro com trevo usa **exatamente** a chance escrita nele. Os encantamentos que o item já tem **não tiram nada**: livro com **88%** = **88%** de chance. Dá para juntar trevos no mesmo livro até **+100%**.

De onde vem: [Mercador de Boosts](boosts.md), **baús do mundo** (quanto maior o seu Rank, maior o trevo), eventos e missões.

## Bigorna: só livros normais

Na bigorna só juntam os encantamentos **normais do Minecraft**. Se o item ou livro da direita tiver encantamento do servidor, a bigorna não dá resultado (use o arrastar).

Regra de nível na bigorna:

- **Iguais abaixo do máximo normal**: sobem 1. Ex.: Afiação IV + IV = **V**.
- **Iguais no máximo normal**: ficam. Ex.: Afiação V + V = **V**.
- **Iguais acima do máximo**: sobem 1. Ex.: VI + VI = **VII**.
- **Diferentes**: fica o maior. Ex.: V + VI = **VI**; VI + VII = **VII**.

## Comandos

- `/encantar`: Mesa Astral (encantar ou usar o Trevo)
- `/guia`: → Encantamentos → botão **Encantamentos de A a Z**
- `/encantamentos`: todos os encantamentos por categoria
- `/encantamentos info <nome>`: todos os níveis de um encantamento
- `/guiaencantamentos`: lista de A a Z
