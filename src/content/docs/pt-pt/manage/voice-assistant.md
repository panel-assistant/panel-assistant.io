---
title: Assistente de voz
description: Ative o assistente de voz do painel para usar o Assist do Home Assistant, escolha palavras de ativação e fluxos e resolva problemas comuns.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Um painel com microfone pode receber comandos de voz para o [Assist](https://www.home-assistant.io/voice_control/) do Home Assistant e dar as respostas em voz alta.

<a id="turn-it-on"></a>

## Ativar o assistente de voz

Precisa de um fluxo do Assist com transcrição e síntese de voz. O Home Assistant chama assistente a cada fluxo e o que cria para si pode não ter nenhuma destas funções. Para as adicionar, siga a [documentação do Assist do Home Assistant](https://www.home-assistant.io/voice_control/).

1. Na página do dispositivo do painel no Home Assistant, escolha **Aceder** e depois abra **Configurar**.
2. No cartão **Voz**, ative **Assistente de voz**. A opção pode já estar ativa após uma nova instalação.
3. Escolha as palavras de ativação:
   - **Se o cartão Voz mostrar Alterar em Todos os painéis**, abra **Todos os painéis → Definições** na barra lateral do Panel Assistant. Selecione as palavras de ativação no cartão **Assistente de voz**.
   - **Caso contrário**, selecione-as em **Palavras de ativação** no cartão **Voz** do painel.
4. Para atribuir a uma palavra de ativação um fluxo próprio, por exemplo noutra língua, expanda as definições avançadas desse cartão. No cartão **Voz** do painel, use **Fluxos das palavras de ativação**.

Se não aparecer o interruptor **Assistente de voz**, o painel não indica que tem microfone. A [página de hardware](/pt-pt/hardware/) do painel pode indicar se tem microfone e altifalante.

Desative **Assistente de voz** para que o painel deixe de ficar à escuta de uma palavra de ativação. Outra função, como o áudio ambiente da câmara, pode continuar a usar o microfone.

Para interromper toda a escuta, use [**Silenciar microfone**](#settings) (Panel Assistant 1.1 com a aplicação do painel 1.1). Com a aplicação do painel 1.0, desative **Assistente de voz** e, se aparecer, **Câmara** na página **Configurar**.

<a id="wake-words-and-pipelines"></a>

## Palavras de ativação e fluxos

O painel inclui **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** e **Alexa**. Pode usar várias ao mesmo tempo ou adicionar e [afinar](/pt-pt/manage/custom-wake-words/#testing-and-tuning) [palavras de ativação personalizadas](/pt-pt/manage/custom-wake-words/). Cada palavra de ativação usa o fluxo preferido do Home Assistant, a menos que escolha outro.

- **Panel Assistant 1.1 com a aplicação do painel 1.1:** os painéis com microfone partilham uma lista de palavras de ativação e fluxos. A lista inicial reúne as palavras que esses painéis já usam, pelo que um painel pode começar a escutar uma nova palavra. Depois de criada a lista, já não é possível alterar as palavras de ativação nas definições da entidade do Assist.
- **Aplicação do painel 1.0:** cada painel mantém as suas próprias palavras de ativação e fluxos na página Configurar.
- **Panel Assistant 1.0:** também pode alterar as palavras de ativação, mas não os respetivos fluxos, em **Configuração > Assistentes de voz**.

O próprio painel deteta as palavras de ativação. Enquanto o assistente de voz espera por uma delas, não envia áudio para o Home Assistant.

Após a ativação, o painel envia áudio até terminar o comando. Se a opção [**Guardar clipes de ativação**](#wake-clips) estiver ativa, envia também os 3 segundos anteriores à ativação.

A partir da versão 1.1.0-rc2, a opção **Voz de nova geração** no Home Assistant Labs também faz com que o painel envie esses 3 segundos. Nesse caso, diga a palavra de ativação e o comando sem fazer uma pausa, pois o painel não emite nenhum som de ativação.

As perguntas de seguimento, as conversas iniciadas por uma automatização e o botão Assist do painel de controlo não precisam de uma palavra de ativação. A gravação no painel de controlo e o áudio ambiente da câmara também podem usar o microfone.

<a id="during-a-conversation"></a>

## Durante uma conversa

Quando ouve uma palavra de ativação, o painel emite um breve sinal sonoro e mostra uma animação em forma de onda. As margens do ecrã pulsam com uma cor que identifica o fluxo. Se o agente fizer uma pergunta de seguimento, o painel volta a escutar sem que seja necessário repetir a palavra de ativação. Uma luz laranja fixa nas margens do ecrã indica que está a decorrer uma transmissão ou que está a tocar uma chamada.

No Panel Assistant 1.1, o volume dos leitores multimédia que estejam a reproduzir na área do painel é reduzido ou silenciado e depois reposto. Para impedir que isto aconteça, abra o passo **Voz** nas opções do painel no Home Assistant. Desative **Baixar o volume de outros leitores nesta área enquanto o painel escuta**.

Se dois dispositivos comunicarem a mesma palavra de ativação com uma diferença de até dois segundos, apenas um responde, mesmo que estejam em áreas diferentes. Entre painéis da mesma área com a versão 1.1.0-rc2 da aplicação do painel, responde o que melhor ouviu a palavra de ativação.

Para escolher qual responde, atribua-lhes palavras de ativação diferentes. Se partilharem a lista de **Todos os painéis**, desative **Assistente de voz** no que não deve responder.

<a id="announcements-and-starting-a-conversation"></a>

## Anúncios e início de conversa

Estas ações exigem que **Assistente de voz** esteja ativo:

- **`assist_satellite.announce`** lê uma mensagem em voz alta, opcionalmente precedida de um breve sinal sonoro.
- **`assist_satellite.start_conversation`** lê uma pergunta ou indicação em voz alta e depois fica à escuta da resposta. O agente de conversação tem de suportar esta ação e o agente integrado do Home Assistant não a suporta.

Sem microfone ou sem o assistente de voz, use a [síntese de voz](/pt-pt/manage/text-to-speech/#use-a-text-to-speech-voice).

A partir da versão 1.1.0-rc2, o cartão **Panel Assistant Transmissão** permite fazer transmissões para os seus painéis ou ligar-lhes. Para tal, num telemóvel ou computador, tem de abrir o Home Assistant por HTTPS, mesmo em casa. O painel de controlo do próprio painel não requer HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## O botão Assist do painel de controlo

A partir da versão 1.1 da aplicação do painel, o botão Assist do próprio Home Assistant pode iniciar o assistente de voz do painel por HTTP ou HTTPS. O **Assistente de voz** tem de estar ativo e o microfone operacional. Caso contrário, o Home Assistant abre a sua própria janela do Assist. Se o microfone estiver silenciado, o painel avisa que não consegue escutar.

A partir da versão 1.1 da aplicação do painel, uma página do painel de controlo pode gravar se o Home Assistant for carregado por HTTPS. Enquanto uma página grava, a escuta da palavra de ativação fica em pausa. Para impedir gravações no painel de controlo, desative **Microfone do painel de controlo** em Configurar → Painel de controlo.

<a id="settings"></a>

## Definições

Expanda as definições avançadas do cartão **Voz** para ver estas opções:

- **Sensibilidade de ativação:** Baixa, Normal ou Alta. Com a sensibilidade Alta, o painel ativa-se mais facilmente, mas também mais vezes por engano.
- **Ganho do microfone (dB):** aumente-o se o painel se ativar mas entender mal os comandos dados do outro lado da divisão.
- **Fonte de áudio:** mantenha **Reconhecimento de voz**, salvo indicação em contrário.

O Panel Assistant 1.1 e a aplicação do painel 1.1 acrescentam estas opções ao cartão Voz:

- **Silenciar microfone:** interrompe toda a escuta no painel, incluindo a palavra de ativação, o Assist, o áudio ambiente da câmara e as páginas do painel de controlo. A opção também está disponível como interruptor no dispositivo do painel no Home Assistant.
- **Sensor de ruído na divisão** (desativado por predefinição): disponibiliza o sensor Nível de ruído na divisão, que indica em quantos decibéis o ruído ultrapassa o nível de silêncio do próprio painel. Não é gravado nem enviado qualquer som. O sensor usa o microfone mesmo com o assistente de voz desligado.
- **Volume adaptativo da voz** (desativado por predefinição): reproduz as respostas e os anúncios a um volume mais baixo numa divisão silenciosa. Requer que o sensor de ruído na divisão esteja ativo. **Volume adaptativo em silêncio (%)** define esse volume, que por predefinição é de 70% do volume do painel.

<a id="wake-clips"></a>

## Clipes de ativação

**Guardar clipes de ativação** permite ouvir o que ativou o painel. Envia para o Home Assistant os 3 segundos de som anteriores a cada ativação que inicie uma conversa.

Requer o Panel Assistant 1.1 e a aplicação do painel 1.1. A opção só aparece enquanto o painel estiver ligado ao Panel Assistant.

1. No próprio painel ou na respetiva página Configurar no Panel Assistant, expanda as definições avançadas do cartão **Voz**.
2. Escolha guardar clipes durante 1 hora, 1 dia ou 7 dias. A recolha termina automaticamente no fim desse prazo.
3. Na página Configurar no Panel Assistant, ouça, descarregue ou apague os clipes.

O Home Assistant apaga cada clipe cerca de 30 dias depois de o receber. Os clipes não fazem parte das cópias de segurança do Home Assistant.

<a id="troubleshooting"></a>

## Resolução de problemas

**O painel nunca reage à palavra de ativação.** Confirme que **Assistente de voz** está ativo e que a palavra de ativação está selecionada. Depois, defina a [**Sensibilidade de ativação**](#settings) como Alta.

**O painel ativa-se mas não entende o pedido ou mostra «Não percebi».** Confirme que o fluxo da palavra de ativação inclui transcrição e síntese de voz. Depois, aumente ligeiramente o [**Ganho do microfone (dB)**](#settings).

**A entidade do Assist está indisponível ou desativada.** Confirme que o painel está ligado ao Home Assistant e que **Assistente de voz** está ativo. O Panel Assistant desativa a entidade quando um painel compatível e ligado comunica que o assistente de voz está desligado.
