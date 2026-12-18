---
title: Assistente de voz
description: Use o microfone do painel para configurar um assistente de voz para o Assist do Home Assistant. Aprenda a configurar palavras de ativação e fluxos, fazer anúncios e resolver problemas.
---

Um painel com microfone pode funcionar como assistente de voz para o [Assist](https://www.home-assistant.io/voice_control/) do Home Assistant. O painel fica à escuta de uma palavra de ativação, transmite o áudio do pedido em tempo real ao Home Assistant e reproduz a resposta pelo altifalante. Não é preciso adicionar um dispositivo separado. O assistente de voz aparece como entidade `assist_satellite.<panel>` no dispositivo que já corresponde ao painel no Home Assistant. O áudio é transmitido pela ligação existente.

:::note
O cartão Voz aparece quando o perfil do dispositivo declara um microfone ou quando o Android deteta um microfone integrado num painel cujo perfil não indica se tem microfone. Se o microfone ainda não tiver sido verificado, tem de passar o teste de captação do painel antes de começar a escutar. Se o perfil indicar expressamente que não há microfone, o cartão Voz não aparece.
:::

<a id="turn-it-on"></a>

## Ativar o assistente de voz

Numa instalação nova, o assistente de voz fica ativo por predefinição se o perfil do dispositivo declarar um microfone. As definições já guardadas são mantidas. Nos restantes painéis que apresentem o cartão Voz, ative **Assistente de voz** para o usar. Desative a opção se não quiser que o painel fique à escuta de uma palavra de ativação.

1. Na página do dispositivo no Home Assistant, escolha **Aceder** (**Visit**) e depois abra **Configurar** (**Configure**), por exemplo em `http://<panel>:8888/` se usar a porta predefinida.
2. No cartão **Voz** (**Voice**), ative **Assistente de voz** (**Voice assistant**).
3. Em **Palavras de ativação** (**Wake words**), selecione cada palavra que o painel deve reconhecer.
4. Em **Fluxos das palavras de ativação** (**Wake word pipelines**), escolha o fluxo do Assist que cada palavra selecionada deve usar.

A aplicação do painel 1.0.x não inclui português europeu. Se usar a interface em inglês, procure os nomes entre parênteses. Os nomes em português europeu correspondem à versão preliminar 1.1.

Ao desligar o assistente de voz, este liberta o acesso ao microfone. Se um painel compatível e ligado comunicar que o assistente está desligado, a integração Panel Assistant desativa a respetiva entidade do Assist no Home Assistant. Outra função ativa, como o áudio ambiente da câmara, pode continuar a usar o microfone.

<a id="wake-words-and-pipelines"></a>

## Palavras de ativação e fluxos

O painel inclui quatro palavras de ativação: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** e **Alexa**. Pode ativar várias ao mesmo tempo e associar cada uma a um fluxo Assist diferente. Assim, pode obter respostas noutra língua ou usar agentes de conversação diferentes consoante a palavra que disser. Se deixar uma palavra de ativação com a opção predefinida, ela usa o fluxo que o Home Assistant prefere nesse momento. Se apagar o fluxo que lhe atribuiu, a palavra de ativação volta a usar o fluxo preferido.

Também pode mudar as palavras de ativação no próprio Home Assistant. As definições da entidade do Assist, em **Configuração → Assistentes de voz** (**Settings → Voice assistants**) ou na página do dispositivo, mostram a mesma lista e enviam as alterações para o painel. O fluxo usado por cada palavra é definido na página **Configurar** do painel.

O painel deteta a palavra de ativação localmente, sem recorrer à nuvem nem ao servidor Home Assistant. Só começa a enviar áudio quando ouve a palavra e enquanto a transcrição de voz estiver a receber o pedido. Assim que o Home Assistant indica que o pedido terminou, o painel deixa de enviar áudio. A exceção é **Guardar clipes de ativação**. Enquanto esta opção estiver ativa, o painel envia também os 3 segundos de som anteriores a cada ativação que inicie uma conversa, para que possa ouvir o que a desencadeou. Consulte [Clipes de ativação](#clipes-de-ativação).

Para acrescentar outra palavra à lista, consulte [palavras de ativação personalizadas](/pt-pt/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## O que aparece no painel

Um breve sinal sonoro e uma animação em forma de onda indicam que o painel ouviu uma palavra de ativação. Enquanto ouve, processa ou responde, as margens do ecrã pulsam lentamente com uma cor suave. A cor identifica o fluxo que está a responder. O Panel Assistant atribui uma cor a cada fluxo da primeira vez que um painel o usa e mantém essa associação. Assim, o fluxo tem a mesma cor em todos os painéis da casa. Não é preciso configurar nada.

Se o agente de conversação do fluxo fizer uma pergunta de seguimento, o painel volta a escutar automaticamente, sem que seja necessário repetir a palavra de ativação.

No Panel Assistant 1.1, quando o Home Assistant transmite a resposta falada em contínuo, o painel pode começar a falar assim que recebe o primeiro áudio. Se o agente fizer uma pergunta de seguimento, o painel volta a escutar depois de terminar a resposta.

<a id="announcements-and-starting-a-conversation"></a>

## Anúncios e início de conversa

Com o assistente de voz ativo, `assist_satellite.announce` lê uma mensagem no painel a partir de qualquer automatização ou script, com um breve sinal sonoro opcional. A ação `assist_satellite.start_conversation` lê uma pergunta ou indicação e depois fica à escuta da resposta. O Home Assistant só permite esta ação quando o agente de conversação consegue iniciar uma conversa. O agente integrado do Home Assistant não tem essa capacidade. Ambas as ações precisam do assistente de voz ativo. Num painel sem microfone, ou com o assistente de voz desativado, use o leitor multimédia do painel com qualquer voz de síntese. Consulte [Síntese de voz](/pt-pt/manage/text-to-speech/#usar-uma-voz-de-síntese).

## Outros leitores na divisão

No Panel Assistant 1.1, o passo **Voz** nas opções do painel no Home Assistant inclui **Baixar o volume de outros leitores nesta área enquanto o painel escuta**, ativo por predefinição. Durante a conversa, o volume dos leitores multimédia de qualquer integração que estejam a reproduzir na área do painel é reduzido ou silenciado. No fim, é reposto o estado anterior dos leitores. Só o painel que ganha a deteção da palavra de ativação baixa o volume na divisão.

<a id="several-assistants-in-one-room"></a>

## Vários assistentes na mesma divisão

Se dois dispositivos comunicarem a mesma palavra de ativação ao Assist na mesma instância do Home Assistant com uma diferença de até dois segundos, o Assist ignora a segunda comunicação. Isto aplica-se mesmo que os dispositivos estejam em áreas diferentes. Para escolher por voz qual responde, atribua-lhes palavras de ativação diferentes.

<a id="the-dashboards-own-assist-button"></a>

## O botão Assist do painel de controlo

A partir da versão 1.1 da aplicação do painel, o botão Assist do próprio Home Assistant pode iniciar o assistente de voz do painel por HTTP ou HTTPS, desde que **Assistente de voz** esteja ativo e o microfone esteja operacional. Se o painel não oferecer Assist nativo, o Home Assistant abre a sua própria janela do Assist.

Para gravar no navegador, o Home Assistant tem de ser carregado por HTTPS. Só as páginas da própria origem do Home Assistant podem usar o microfone. Uma página de outra origem não consegue gravar, mesmo que esteja incorporada no painel de controlo. Enquanto uma página grava, a escuta da palavra de ativação fica em pausa e é retomada quando a gravação acaba.

Para impedir gravações pelo navegador, desative **Microfone do painel de controlo** (**Dashboard microphone**) em **Configurar → Painel de controlo** (**Configure → Dashboard**). Esta opção só controla a gravação do navegador.

<a id="settings"></a>

## Definições

Para além da lista de palavras de ativação, o cartão Voz inclui as seguintes opções:

- **Sensibilidade de ativação** (**Wake sensitivity**). Pode escolher **Baixa** (**Low**), **Normal** ou **Alta** (**High**). A sensibilidade alta baixa o limiar de deteção do modelo, o que facilita a ativação mas aumenta a probabilidade de falsos acionamentos. A baixa exige uma correspondência mais clara.
- **Ganho do microfone (dB)** (**Microphone gain (dB)**). Amplifica apenas o áudio enviado ao Home Assistant para transcrição. O áudio analisado pelo detetor de palavras de ativação fica igual. Aumente o ganho se a palavra for reconhecida de forma fiável mas houver falhas ou erros em pedidos feitos do outro lado da divisão.
- **Fonte de áudio** (**Audio source**). É a fonte que o Android usa para captar o microfone. Mantenha a predefinição (`voice_recognition`), salvo indicação em contrário.

O Panel Assistant 1.1 e a aplicação do painel 1.1 acrescentam estas opções ao cartão Voz.

- **Silenciar microfone** interrompe toda a escuta no painel, incluindo a palavra de ativação, o Assist, o som ambiente da câmara e as páginas do painel de controlo. Uma chamada no painel de controlo, por exemplo num cartão de intercomunicador, mantém-se ligada, mas só envia silêncio. Por isso, o Android pode continuar a indicar que o microfone está em uso. A opção também está disponível como interruptor no dispositivo do painel no Home Assistant, para uso em automatizações. Nos painéis que o têm, o controlo de silêncio do próprio Android é independente.
- **Sensor de ruído na divisão** (desativado por predefinição) indica ao Home Assistant o nível de ruído na divisão através de um sensor **Nível de ruído na divisão**, em decibéis acima do nível de silêncio do próprio painel. O painel só envia o valor numérico, sem gravar nem enviar som. Se o assistente de voz estiver desligado, a opção abre o microfone apenas para esta medição.
- **Volume adaptativo da voz** (desativado por predefinição) usa a medição do ruído para reproduzir respostas faladas e anúncios mais baixo numa divisão silenciosa, subindo até ao volume do painel quando há ruído. Requer que o sensor de ruído ambiente esteja ativo. A música e os restantes conteúdos multimédia mantêm o volume do painel. **Volume adaptativo numa divisão silenciosa (%)** define o volume em silêncio, por predefinição 40% do volume do painel.

## Clipes de ativação

**Guardar clipes de ativação** guarda os 3 segundos de som anteriores a cada ativação que inicie uma conversa e envia-os para o Home Assistant. Assim, pode ouvir o que ativou o painel, por exemplo quando este responde por engano ou quando está a [treinar uma palavra de ativação](/pt-pt/manage/custom-wake-words/#testar-e-afinar). Requer o Panel Assistant 1.1 e a aplicação do painel 1.1. A opção só está disponível enquanto o painel estiver ligado ao Panel Assistant.

No cartão Voz, defina a hora a que termina a recolha escolhendo um prazo de 1 hora, 1 dia ou 7 dias. A recolha termina automaticamente no fim do prazo. O Home Assistant apaga cada clipe 30 dias após a gravação. Os clipes ficam fora das cópias de segurança do Home Assistant. Na página Configurar do painel no Panel Assistant, pode ouvir ou apagar cada clipe, ou descarregar ou apagar todos de uma só vez. Cada clipe mostra a palavra de ativação, a respetiva pontuação e se houve um pedido a seguir. Só o proprietário do painel pode ativar a recolha de clipes. O Panel Assistant, os perfis e as definições importadas não a podem ativar.

<a id="troubleshooting"></a>

## Resolução de problemas

**O painel não reage à palavra de ativação.** Confirme que **Assistente de voz** está ativo e que a palavra que está a dizer está selecionada em **Palavras de ativação**. Experimente a sensibilidade **Alta** e fale a partir do local onde costuma usar o painel, sem se aproximar do microfone.

**O painel reage mas não entende o pedido.** Aumente ligeiramente o **Ganho do microfone (dB)** e volte a tentar. O ganho afeta apenas o áudio enviado para transcrição e por si só não torna a ativação mais fácil. Se estiver a treinar uma palavra de ativação, o registo do painel também inclui as tentativas que ficaram abaixo do limiar e a pontuação de cada uma. É a forma mais direta de perceber se a tentativa falhada esteve perto de ativar o assistente. Consulte [palavras de ativação personalizadas](/pt-pt/manage/custom-wake-words/#testing-and-tuning).

**A entidade do Assist está indisponível ou desativada.** Confirme que o painel está ligado ao Home Assistant e que **Assistente de voz** está ativo. Se tanto a aplicação do painel como a integração estiverem na versão 1.0.0 ou posterior, reativar a entidade do Assist no Home Assistant pode ligar o assistente num painel compatível e ligado. Isto funciona se a integração tiver desativado a entidade porque o assistente estava desligado. Também pode ativar **Assistente de voz** na página **Configurar** do painel, se a opção estiver disponível.
