# Pets

Chame até 3 pets de uma vez, suba o nível deles e escolha os poderes.

<!-- busca: pet, pets, mascote, mascotes, nível do pet, atributos do pet, habilidades do pet, doce, doces, satisfação, fome do pet, renascer pet, cristal do renascimento, melhorias, trocar pet, doar pet, soltar pet, montaria -->

**No jogo:** `/pets`

![Os seus pets no /pets (os números são de exemplo)](midia/menus/pets.webp)

## Seus pets

Abra o `/pets` para ver todos (até 36 guardados). As abas são **Meus pets**, **Coleção**, **Prêmios** e **Central**; os botões Guardar (todos de uma vez) e Trocar ficam embaixo.

Pets **repetidos** (a mesma criatura mais de uma vez) ficam juntos num cartão só, com **×N**. Toque nele para escolher qual deles usar.

Você pode ter até **3 pets chamados** ao mesmo tempo, de qualquer raridade. O limite é somado com as [Waifus e Husbandos](waifus.md): 2 pets = só 1 personagem, e vice-versa. Quem tem a tag [Herói](vip.md) chama 4.

O pet **Caixa de Presente** (do [Natal](natal.md)) fica **fora do limite**: dá para chamá-lo junto com os outros (o menu mostra **3/3 +1**). Ele flutua perto de você e atira bolinhas de neve nos inimigos.

Toque no pet para abrir a página dele: **Chamar**, **Alimentar**, **Atributos**, Poderes, Melhorias, Apelido, Renascer, Doar e Soltar. É igual no Java e no Bedrock.

Os pets seguem você, atacam o que você ataca e defendem você, até de outros jogadores (menos na [Arena PvP Livre](pvp-livre.md), onde pets não entram). Se o pet é derrotado ele **desmaia** e fica 5 minutos sem poder ser chamado.

Pets aquáticos só funcionam dentro da água.

Soltar um pet não tira a espécie da sua coleção.

![A página de um pet (os números são de exemplo)](midia/menus/pet.webp)

## Nível e XP

O pet ganha XP quando **ele** derrota uma criatura. Se **você** derrota, parte da XP é dividida entre os pets chamados.

Doces Dourado, de Rubi e Estelar também dão XP, e a [Central dos Pets](central-pets.md) vende treino.

O nível vai até o 100. Cada nível dá **1 ponto de atributo** e a cada 10 níveis vem um bônus de pontos.

## Atributos

O pet só fica mais forte pelos pontos que você coloca:

| Atributo | Cada ponto dá |
|---|---|
| **Vitalidade** | +2 de vida |
| **Força** | +0,5 de dano |
| **Defesa** | +0,5 de armadura e +1% de resistência a empurrão |
| **Agilidade** | +1% de velocidade (até 50 pontos) |
| **Crítico** | +1% de chance de crítico (até 50%) |

Onde: `/pets` → pet → **Atributos**, ou `/pets atributos <n>`.

Os pontos não passam para outro pet.

## Poderes

Cada espécie libera poderes no **Nv.25, 50 e 75** (e eles melhoram no Nv.100).

Só **2 podem ficar ativos** ao mesmo tempo: escolha em `/pets` → pet → **Habilidades**.

Os marcados como "sempre ativa" não ocupam vaga.

Tem de tudo: efeitos em você, golpes, projéteis, invocar ajudantes, achar itens, montaria (agache e clique no pet; Dragão do Ender, Phantom, Ghast Feliz e Paraquedista Piglin voam)...

Os poderes dos dragões, míticos, radioativos e especiais estão em [Pets raros](pets-raros.md).

## Satisfação e doces

Cada pet tem **10 coraçõezinhos** de satisfação. Ela cai com o pet chamado e mais rápido em combate (guardado não cai).

- **Satisfeito**: +20% de dano e -15% de dano recebido.
- **Com fome e Faminto**: o pet bate menos e apanha mais.

- **Para alimentar**: clique no seu pet segurando o doce, ou `/pets` → pet → Alimentar.
- **Doces (bancada)**: Bala de Açúcar, Doce de Mel, Doce Dourado, Doce de Rubi e Doce Estelar (o melhor: enche tudo, dá XP e trava a fome por 30 min).

## Melhorias

Os boosts de **ATK**/**DEF** das [Waifus](waifus.md) também servem no pet: **+25% ATK e DEF**, +50% ATK e +50% DEF.

Abra o pet (`/pets` → toque nele) → **Melhorias**.

Cada pet tem **2 slots**. Não dá para repetir o mesmo boost; eles somam (ex.: +25% e +50% de ATK = +75%).

Colocar gasta o item; **tirar devolve o item** para você.

ATK aumenta o dano que o pet causa; DEF diminui o dano que ele recebe (no máximo -80%).

De onde vêm: **Central WH**, **Mercador de Boosts** e baús do mundo.

## Renascer um pet

Renascer zera os pontos de atributo do pet para você distribuir de novo.

Precisa: pet no **nível máximo** + o **Cristal do Renascimento** daquele pet + **$188.000**.

O cristal só aparece quando o pet chega no nível máximo, é dele e some ao usar.

## Troca e doação

Troque pets com outro jogador perto de você (até 10 blocos), com itens e dinheiro na troca.

`/pets trocar <jogador>`, depois `/pets aceitar` ou `/pets recusar`.

Os dois confirmam e uma contagem de 3 segundos fecha a troca.

`/pets doar <n> <jogador>` dá um pet de presente.

Só pets **Comum até Épico** podem ser trocados ou doados.

## Comandos

- `/pets`: menu dos pets (atalhos: `/pet`, `/mascotes`)
- `/pets lista`: lista numerada
- `/pets chamar <n>`: chama o pet número n
- `/pets recolher [n|todos]`: guarda pets
- `/pets atributos <n>`: coloca pontos
- `/pets renomear <n> <nome>`: dá um apelido
- `/pets soltar <n>`: solta um pet (pede confirmação)
- `/pets trocar <jogador>`: pede uma troca (depois `/pets aceitar`, `/pets recusar` ou `/pets cancelar`)
- `/pets doar <n> <jogador>`: doa um pet

A coleção, os prêmios e o ranking estão em [Captura](captura.md).
