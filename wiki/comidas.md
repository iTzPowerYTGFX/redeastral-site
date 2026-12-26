# Comidas e Culinária

79 comidas com efeitos, 11 cultivos novos e a habilidade Culinária.

<!-- busca: astralfoods, comida, culinaria, receitas, cozinha, cultivos, plantacao, comidas, culinária, sementes, cozinheira, banquete -->

**No jogo:** `/comidas` · `/comidas cultivos` · `/skills` · `/quests`

![O Livro de Receitas](midia/menus/receitas.webp)

## Como funciona

O servidor tem **109 itens novos** de cozinha: frutos, sementes, ingredientes e **79 comidas**.

Tudo é feito na **bancada** (receitas sem forma: os ingredientes podem ficar em qualquer lugar) e na **fornalha** ou no **defumador**.

As comidas enchem mais que as normais e muitas dão **efeitos** (Força, Pressa, Resistência, Respiração Aquática...).

`/comidas` abre o Livro de Receitas: cada item mostra a receita, de onde vem e onde é usado (atalhos: `/receitas`, `/cozinha`).

## Cultivos novos

São **11 plantas**: Tomate, Alface, Morango, Uva, Pimenta, Cebola, Alho, Arroz, Feijão, Milho e Café.

1. Arrume sementes: compre com a **Cozinheira**, quebrando **grama** (às vezes cai uma) ou na bancada, com o próprio fruto.
2. Plante em **terra arada** (use a enxada), com luz.
3. A planta tem **4 estágios**. Terra molhada (água perto) cresce mais rápido. **Farinha de osso** pula um estágio.
4. Madura: quebre para colher, ou **clique direito** para colher e já replantar.

Colher verde só devolve a semente. Colher madura dá **XP de Agricultura** e conta nas quests de colher.

| Planta | Tempo médio até madura |
|---|---|
| Alface | 15 min |
| Cebola e Alho | 18 min |
| Tomate, Morango, Arroz e Feijão | 20 min |
| Pimenta | 22 min |
| Milho | 24 min |
| Uva | 28 min |
| Café | 30 min |

**Encantamentos de enxada** também valem nestas plantas: **Colheita Farta** (chance de colher o dobro), **Foice** (colhe as maduras em volta), **Replantar** (replanta com a semente do inventário; clique direito na terra arada também planta), **Telecinese** e **Ímã**.

## Cozinheira (NPC)

Fale com a **Cozinheira** no lobby:

- **Comprar sementes**: sementes e mudas dos 11 cultivos. Toque na semente e escolha a quantidade; o total aparece antes de confirmar.
- **Vender colheita**: ela compra o que você **plantou e colheu** (Tomate, Alface, Morango, Uva, Pimenta, Cebola, Alho, Arroz, Feijão, Milho e Grão de Café).
- **Vender comidas**: ela também compra as comidas prontas (Lanches, Pratos, Doces, Bebidas e Banquetes), cada uma com o seu ícone.

Escolha a categoria, toque no item e diga quantos vender. Também tem **Vender tudo** daquele item e da categoria inteira.

Comida pronta paga mais do que vender os ingredientes separados: cozinhar vale a pena.

- **Vender tudo**: vende de uma vez toda a colheita do inventário (as comidas prontas ficam com você).

## Ingredientes básicos

- **Farinha**: 2 Trigo
- **Fubá**: 1 Milho
- **Sal**: Balde de Água (o balde volta)
- **Queijo**: Balde de Leite (o balde volta)
- **Massa**: 2 Farinha + Ovo + Balde de Água
- **Manteiga**: Balde de Leite + Sal
- **Leite Condensado**: Balde de Leite + 2 Açúcar
- **Molho de Tomate**: 3 Tomate + Sal + Alho
- **Macarrão**: 2 Massa
- **Chocolate**: 2 Cacau + Açúcar + Balde de Leite

As receitas de todos os pratos estão no `/comidas`.

## Fornalha e defumador

Coloque na fornalha (no defumador é 2x mais rápido):

| Coloque | Sai |
|---|---|
| Arroz | Arroz Cozido |
| Feijão | Feijão Cozido |
| Grão de Café | Café Torrado |
| Alho | Alho Assado |
| Milho | Milho Assado |
| Tomate | Tomate Assado |
| Uva | Uva-passa |
| Queijo | Queijo Coalho Assado |
| Massa | Pão Francês |
| Massa de Pão de Queijo | Pão de Queijo |
| Pizza Crua | Pizza |
| Lasanha Crua | Lasanha |
| Cana-de-açúcar | Rapadura |

Tirar da fornalha também dá XP de Culinária.

## Comer, beber e efeitos

- **Lanches**: Pão de Queijo, Coxinha, Pastel, Hambúrguer, Pizza, Lasanha...
- **Pratos** (na tigela, a tigela volta): Arroz com Feijão, Feijoada, Risoto, Moqueca...
- **Doces**: Brigadeiro, Pudim, Quindim, bolos e sorvetes.
- **Bebidas** (a garrafa volta e ainda **curam veneno**): sucos, Café, Chocolate Quente...

O efeito de cada comida aparece no próprio item. Quanto mais rara (Comum, Incomum, Raro, Épico, Lendário), mais forte.

Tigelas e bebidas empilham até 16.

## Banquetes

Os pratos mais fortes. Dá para comer **mesmo de barriga cheia**.

- **Marmita do Minerador**: Pressa II e Visão Noturna (5 min)
- **Caldo Abissal**: respirar, nadar e enxergar debaixo d'água
- **Ensopado do Dragão**: Resistência ao Fogo, Força II e Velocidade II
- **Sopa Estelar**: Regeneração II, Resistência II e Vida Extra
- **Banquete Astral**: Força II, Resistência, Regeneração II, Absorção III e mais

As receitas usam outros pratos prontos: veja no `/comidas`, categoria Banquetes.

## Habilidade Culinária

A **Culinária** é a 17ª habilidade do `/skills`. Sobe fazendo comida na bancada e tirando da fornalha (pratos mais raros dão mais XP).

- **Porção Extra** (nível 1): chance de sair 1 prato a mais
- **Tempero do Chef** (nível 100): efeitos das comidas duram mais
- **Comida Caseira** (nível 250): mais saturação
- **Segundo Prato** (nível 400): chance de comer sem gastar o prato
- **Mestre Cuca** (nível 600): às vezes os efeitos vêm 1 nível mais fortes

Ela também conta para o Rank e para ascender (como as outras habilidades).

## Comandos

- `/comidas`: Livro de Receitas (atalhos: `/receitas`, `/cozinha`, `/comida`)
- `/comidas <categoria>`: abre direto (cultivos, sementes, ingredientes, lanches, pratos, doces, bebidas, banquetes)
- `/skills`: ver o nível de Culinária e os bônus
- `/quests`: tem 34 quests de comida, da Comum à Divina
