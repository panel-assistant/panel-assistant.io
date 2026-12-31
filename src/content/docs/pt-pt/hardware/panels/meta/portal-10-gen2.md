---
title: Meta Portal 10" (2.ª geração)
description: Características técnicas e conselhos de compra do Meta Portal de 10 pol. (2.ª geração), modelo WD50JM, um ecrã inteligente com Qualcomm QCS605 e Android 10. Medições feitas numa unidade física a executar o Panel Assistant sem acesso root.
vendor: Meta
model: Portal 10" (2.ª geração), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 pol., 1280 × 800
support: Preliminar
root: Sem acesso root. Basta a opção ADB da Meta para a configuração
webview_ships_with: 'WebView da Meta, Chromium 131.0.6778.39 no firmware 3051355900018050'
webview_can_reach: 'Chromium 138 — apenas o WebView da Meta. A Meta atualizou o seu WebView para a versão 16.0.1 em novembro de 2026. O dispositivo não aceita outros fornecedores de WebView. Esta versão principal deixou de receber correções de segurança do Chromium'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2.ª geração)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

O Portal 10" (2.ª geração), modelo **WD50JM**, funciona como painel do Home Assistant sem acesso root. Inicie sessão com o Facebook e [ative o ADB](#enabling-adb) para que o computador possa instalar a aplicação. Depois, [instale-a por USB](#installing-panel-assistant).

O suporte ao Portal requer a versão 1.0 ou posterior da aplicação do painel.

:::caution
**Mantenha a sessão da conta Meta iniciada e não desative a aplicação de configuração da Meta (`com.facebook.alohaapps.devicesetup`).** Sem a sessão iniciada e a aplicação ativa, o Portal testado perdeu tanto a opção ADB como a opção de reposição de fábrica disponível no ecrã através do software da Meta. Só a [reposição pelos botões físicos](#recovery-factory-reset) permitiu recuperá-lo, e essa operação apaga tudo.
:::

<a id="enabling-adb"></a>

## Ativar o ADB

Precisa de um computador com o Chrome, o Edge ou outro navegador baseado no Chromium e de um cabo de dados USB-C.

1. Durante a configuração da Meta, inicie sessão com o Facebook. Se possível, recuse a transferência de firmware. A Meta não publica nenhum método para voltar à versão anterior.
2. No Portal, abra **Definições › Depuração**.
3. Toque uma vez em **ADB ativado**. Quando lhe for pedido, introduza o PIN da conta Meta com que iniciou sessão.
4. Ligue o Portal ao computador por USB-C.
5. Da primeira vez, toque em **Permitir** no Portal. Se usar o instalador por USB, a mensagem aparece depois de premir **Encontrar o meu painel**.

**A opção ADB ativado tem o mesmo aspeto com o ADB ativo ou inativo. Cada toque alterna entre os dois estados.** Para verificar, inicie o [instalador por USB](/pt-pt/install/install-over-usb/) e prima **Encontrar o meu painel**. Se o Portal não aparecer na lista, toque mais uma vez em **ADB ativado** e volte a verificar.

Se a aplicação do painel já estiver instalada, substitua os passos 2 e 3. Toque em **Iniciador** na navegação da aplicação, abra **Opções de programador** e ative a **Depuração USB**.

Não há nenhum método verificado para ativar a depuração pela rede (ADB através da sua rede) sem um computador.

<a id="installing-panel-assistant"></a>

## Instalar o Panel Assistant

1. Inicie o [instalador por USB](/pt-pt/install/install-over-usb/) a partir do Home Assistant.
2. Quando aparecer o ecrã de configuração do painel de controlo no Portal, [adicione o painel](/pt-pt/install/installing-ha-paneld/) no Panel Assistant.

O instalador define a aplicação do painel como ecrã inicial e concede as permissões de acesso ao microfone e à câmara. Também desativa a proteção de ecrã e a barra da Meta que aparece ao deslizar para cima.

Tenta ainda desativar o verificador de pacotes do Android. Se conseguir, o Portal deixa de verificar se as novas aplicações foram assinadas pela Meta.

Se o painel de controlo não tiver o tamanho certo, altere o **Zoom (%)** nas definições do [renderizador integrado](/pt-pt/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Antes de comprar

- **Precisa de uma conta Facebook.** Pode criar uma conta para o painel. Nos nossos testes, o início de sessão com o WhatsApp não funcionou.
- **A sessão da conta tem de permanecer iniciada.** Sem sessão iniciada, não encontrámos forma de reativar o ADB.
- **O ADB não se mantém ativo.** Segundo os relatos, desativa-se a cada reinício. Nos nossos testes, a depuração pela rede desativou-se sempre que reiniciámos o Portal. As [atualizações](#updates) normais dispensam ambos.
- **A Meta está a descontinuar o Portal.** Os seus serviços e, possivelmente, os métodos de início de sessão podem deixar de funcionar.

Se quiser que a depuração USB volte a ficar ativa após cada reinício, ative **Manter o ADB por USB ativo**. Esta opção encontra-se na página **Configurar** do painel, nas definições avançadas de **Sistema**.

<a id="what-works"></a>

## O que funciona

Testámos uma unidade comercial do Portal sem acesso root, com o firmware `QKQ1.210213.001.3051355900018050` (correção de segurança de 2020-08-05). Desde então, foi atualizada para o firmware `3051392000021050` e a aplicação continua a funcionar.

- **Painel de controlo:** funciona com fluidez.
- **Câmara:** está desligada por predefinição. Ative-a no cartão **Câmara** em Configurar.
- **Voz:** os microfones, a palavra de ativação e as respostas faladas funcionam com o [assistente de voz](/pt-pt/manage/voice-assistant/).
- **Luz ambiente:** brilho e cor.
- **Ecrã desligado:** a retroiluminação apaga-se por completo.
- **Ativação do ecrã:** toque duas vezes no ecrã. O movimento nas proximidades também o ativa.

<a id="current-limitations"></a>

## Limitações atuais

- **Mantenha a suspensão automática desativada, tal como está por predefinição.** O ecrã pode desligar-se e voltar a ligar-se repetidamente enquanto está à frente dele.
- **A primeira resposta falada pode ser inaudível.** O volume multimédia pode começar no zero. Ajuste-o na entidade **Leitor multimédia** do painel no Home Assistant.
- **A aplicação Definições da Meta oculta a do Android.** Para abrir a do Android, toque em **Iniciador** na navegação da aplicação do painel e depois em **Definições**.
- **Nas versões da aplicação do painel anteriores à 1.1.0-rc2, não é possível desativar o indicador da câmara que a aplicação apresenta no ecrã.**

<a id="updates"></a>

## Atualizações

Inicie a atualização a partir do Home Assistant. Se o pedido de instalação do Android permanecer no ecrã do Portal, toque em **Instalar**. A partir da versão 1.0, as atualizações funcionam após um reinício, sem acesso root nem depuração pela rede.

Se a aplicação do painel não tiver permissão para instalar atualizações, o Home Assistant apresenta uma Reparação após o reinício do Portal. A partir da versão 1.1.0-rc2, também aparece uma Reparação se o verificador de pacotes do Android recusar uma atualização. Em ambos os casos:

1. Ative o [ADB](#enabling-adb) e ligue o Portal ao computador por USB.
2. Inicie o instalador por USB a partir do Home Assistant, como descrito em [Um painel que não pode ser atualizado](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). O instalador volta a ativar a depuração pela rede para permitir a atualização.
3. Volte a iniciar a atualização e verifique se o Portal continua a abrir o painel de controlo como ecrã inicial.

<a id="privacy"></a>

## Privacidade

O Portal continua a executar o software da Meta. Não fizemos uma auditoria completa.

- **A Meta analisa as imagens da câmara sem acender o indicador verde.** A deteção de movimento e presença da Meta monitoriza continuamente a divisão através de uma transmissão separada de imagens de tamanho reduzido.
- **O indicador verde está aceso sempre que a aplicação do painel usa a câmara.** A aplicação não consegue abrir a transmissão da Meta.
- **As aplicações da Meta comunicam com a Meta.** Enviaram cerca de 3 MB em cerca de 25 minutos após uma reposição de fábrica. Não observámos qualquer envio de vídeo, mas o teste foi demasiado breve para excluir essa possibilidade.
- **A Meta regista a atividade,** incluindo a utilização do seletor de privacidade e o estado do indicador da câmara.
- **O seletor de privacidade funciona com a aplicação do painel.** Quando está tapada, a câmara não fornece imagens à aplicação. Na posição que desliga os microfones, o assistente de voz não captou som.
- **A partir da versão 1.0, a aplicação indica que o microfone está silenciado nessa posição.** Ainda não verificámos esta indicação no Home Assistant.
- **A transmissão da câmara da aplicação do painel está disponível na sua rede local enquanto a câmara estiver ligada.** Inclui o áudio da divisão se o acesso ao microfone for permitido.

<a id="recovery-factory-reset"></a>

## Recuperação por reposição de fábrica

A reposição apaga tudo, incluindo a aplicação do painel e as respetivas definições. Funciona sem as aplicações da Meta, sem um ecrã funcional e sem ADB. Para voltar a configurar o Portal, é necessário iniciar sessão na Meta. Por isso, não reponha as definições de fábrica de um Portal que esteja a funcionar.

1. Desligue a alimentação e **desligue qualquer cabo USB ligado a um computador**.
2. Mantenha **os dois botões de volume** premidos e volte a ligar a alimentação. Não solte os botões até o Portal indicar que está a apagar os dados.
3. Volte a fazer a configuração da Meta, [ative o ADB](#enabling-adb) e [instale o Panel Assistant](#installing-panel-assistant).

Se o Portal aparecer no computador como um dispositivo USB da Qualcomm, a reposição não começou. Nada foi alterado. Recomece no passo 1.

<a id="specifications"></a>

## Especificações

Também vendido como Meta Portal, Facebook Portal, Portal (2.ª geração) e Portal 10". O Android indica `Portal` como modelo e `omni` como dispositivo.

|               |                                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
| SoC           | Qualcomm **QCS605**, 8 núcleos                                                                                     |
| RAM           | Cerca de **3 GB**                                                                                                  |
| Armazenamento | 6,7 GB para aplicações e dados, com cerca de 3,9 GB livres após a configuração. Sem ranhura para cartão de memória |
| Ecrã          | **1280×800** na horizontal, 10,1 pol.                                                                              |
| Android       | 10 (API 29), arm64-v8a                                                                                             |
| Sensores      | Acelerómetro e sensor de inclinação. Sensor de luz ambiente com deteção de cor. **Sem sensor de proximidade**      |
| Câmara        | **13 MP**. A resolução disponibilizada às aplicações é de 1280×720                                                 |
| Áudio         | Dois microfones e um altifalante                                                                                   |
| Privacidade   | Seletor deslizante de três posições: tudo ligado, câmara tapada ou câmara tapada e microfones desligados           |
| Botões        | Apenas volume. Sem botão de alimentação                                                                            |
| Comunicações  | Wi-Fi e Bluetooth com Bluetooth Low Energy                                                                         |
| Acesso root   | Nenhum. Não se conhece nenhum método para desbloquear o carregador de arranque                                     |

## Firmware

O [catálogo de firmware](/pt-pt/hardware/firmware/builds/meta-portal-10-gen2/) lista as compilações e as transferências disponíveis. O carregador de arranque está bloqueado, pelo que não é possível gravar uma imagem de firmware. Para conhecer a investigação da comunidade sobre este firmware, consulte [CVE-2026-43499](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). O Panel Assistant ainda não a testou.
