# Chat de voz

Fale com quem está perto de você no jogo, no Java e no Bedrock.

<!-- capa: midia/voicechat/bedrock-menu.png -->
<!-- busca: voice, voicechat, voz, chat de voz, microfone, call, simple voice chat, bedrock simple voice, proximidade -->

## Como funciona

O servidor tem **chat de voz por proximidade**: você ouve e é ouvido por quem está **perto de você** no mundo. Quanto mais longe a pessoa, mais baixo fica.

Jogadores do **Java** e do **Bedrock** se ouvem normalmente na mesma conversa.

- **Java**: usa o mod **Simple Voice Chat** (ou o navegador, se não quiser mod).
- **Bedrock** (celular, console, Windows): entra pelo **navegador**, com o comando `/voice`. Não precisa de mod nem de pack.

---

## Bedrock: passo a passo

### 1. Abra o menu de voz

Digite `/voice` no chat. Abre o menu **Bedrock Simple Voice**.

![Menu do /voice no Bedrock](midia/voicechat/bedrock-menu.png) {70%}

"**Not connected**" quer dizer só que você ainda não ligou nenhum aparelho. Toque em **Connect device**.

### 2. Pegue o código

Aparece o endereço do site, um **código de 8 números** e um **QR code**.

![Tela com o código de conexão](midia/voicechat/bedrock-codigo.png) {70%}

> Atenção: o código vale por **120 segundos**. Passou do tempo? Volte e toque em **Connect device** de novo para gerar outro.

### 3. Conecte no navegador

1. No celular ou no PC, abra **https://voice.byterider.xyz/** (ou leia o QR code com a câmera do celular).
2. Digite o **código**.
3. Quando o navegador pedir o **microfone**, toque em **Permitir**.
4. **Deixe a página aberta** e volte para o jogo.

Pronto: abra o `/voice` de novo e o menu mostra que você está conectado.

> Dica: se o QR code ficar pequeno demais para a câmera, digite o endereço e o código à mão.

### Preciso fazer isso toda vez?

**Não.** Só na **primeira vez em cada aparelho**. O aparelho fica salvo: nas próximas vezes é só abrir a página **voice.byterider.xyz** no mesmo navegador e deixar aberta enquanto joga.

Você só faz o código de novo se trocar de celular, trocar de navegador ou limpar os dados do navegador.

> Atenção: a página do navegador **tem que ficar aberta** enquanto você joga. No celular, não feche o navegador. Fechou, a voz cai.

### App para Android (opcional)

No Android dá para usar um **app** no lugar do navegador. A vantagem: não precisa deixar o navegador aberto.

**[Baixar o app Bedrock Simple Voice (APK para Android)](https://voice.byterider.xyz/downloads/BedrockSimpleVoice-Android.apk)**

1. Toque no link acima e baixe o arquivo **.apk**.
2. Abra o arquivo baixado. Se o Android avisar, permita **instalar apps desta fonte** (o app não está na Play Store).
3. Ao abrir o app pela primeira vez, ele pede **3 permissões**. Aceite as três:
   - **Sobreposição a outros apps** (ou "Exibir sobre outros apps"): deixa o app funcionando por cima do Minecraft enquanto você joga.
   - **Microfone**: sem ela ninguém te ouve.
   - **Ignorar otimização de bateria**: impede o Android de fechar o app quando você está no jogo ou com a tela apagada.
4. Conecte com o **código** do `/voice` (ou leia o QR code).

- Precisa de **Android 8.0** ou mais novo.
- **iPhone e iPad** não têm app: use o navegador (passo 3 acima).
- Recusou alguma permissão sem querer? Vá em **Configurações do celular → Apps → Bedrock Simple Voice → Permissões** e ative de novo.

### Botões do menu

- **Connect device**: gera o código para ligar um aparelho.
- **Groups**: salas para falar com amigos que estão longe uns dos outros.
- **Connected devices**: os aparelhos já ligados à sua conta.
- **Options**: volume e outras opções.

---

## Java: com o mod

O mod é o **Simple Voice Chat** (do henkelmax).

1. Baixe em **modrinth.com/mod/simple-voice-chat** (também tem no CurseForge).
2. Escolha a versão **1.21.11** e o carregador que você usa: **Fabric** ou **NeoForge**. No Fabric, instale também o **Fabric API**.
3. Coloque o arquivo na pasta **mods** do Minecraft.
4. Entre no servidor e aperte **V**: escolha o microfone, o volume e se fala **segurando uma tecla** ou **pela voz**.

Com o mod você **não precisa** de código: ele conecta sozinho quando você entra.

> Dica: quem usa launcher de modpack (CurseForge, Modrinth App, Prism) pode só procurar "Simple Voice Chat" e instalar direto.

### Java sem mod

Não quer instalar mod? Use o `/voice` e entre pelo navegador, igual ao Bedrock.

---

## Não estou ouvindo ninguém

- Confira se a outra pessoa está **perto** de você no jogo.
- **Bedrock**: veja se a página do navegador ainda está aberta e se o **microfone** foi permitido.
- **Java**: aperte **V** e veja se aparece desconectado. Confira o microfone e o volume no menu.
- Ainda não funcionou? Chame a staff no **Discord**.
