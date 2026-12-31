---
title: 'Amazon Fire HD 10 (11.ª geração)'
description: 'Como configurar o Amazon Fire HD 10 (11.ª geração, 2021, KFTRWI / trona) com Fire OS 7.3.3.1 como painel de parede e quais as suas características de hardware.'
vendor: Amazon
model: 'Fire HD 10 (11.ª ger.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 pol., 1200 × 1920'
support: Não testado
root: 'Nenhum no Fire OS de fábrica (bootloader bloqueado, SELinux em modo enforcing). O ADB por USB é suficiente para a configuração'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 no Fire OS 7.3.3.1'
webview_can_reach: 'Limitado a com.amazon.webview.chromium. As atualizações chegam apenas por OTA da Amazon ou pela Amazon Appstore (abaixo do mínimo de Chromium 132 exigido pela versão moderna do Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11.ª ger.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Siga estes passos antes de montar o tablet. **Não testado:** ainda não testámos este tablet. Estes dados provêm do firmware do Fire OS 7.3.3.1 de fábrica e das especificações publicadas.

O Panel Assistant 1.1 reconhece automaticamente o modelo `KFTRWI` e utiliza o perfil `amazon-fire-hd-10-trona`. Este perfil não corresponde ao Fire HD 10 Plus (`KFTRPWI`) nem a outras gerações Fire.

<a id="set-up-the-tablet"></a>

## Configurar o tablet

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Instalar o Panel Assistant por USB

1. Abra **Definições › Opções do dispositivo › Acerca do tablet Fire** e toque sete vezes em **Número de série**.
2. Abra **Definições › Opções do dispositivo › Opções de programador** e ative **Ativar ADB** (depuração USB).
3. Ligue o tablet ao computador com um cabo de dados USB-C e aceite o pedido de depuração.
4. Instale o Panel Assistant com o [instalador USB](/pt-pt/install/install-over-usb/).

Reiniciar o tablet desativa a depuração pela rede. Se uma atualização da aplicação falhar depois disso, [volte a ligar por USB](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Desativar o Smart Suspend

Desative **Definições › Bateria › Smart Suspend**. Esta função desliga o Wi-Fi quando o tablet está inativo e durante a noite.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Isentar o Panel Assistant da otimização da bateria

Caso contrário, o Fire OS pode colocar rapidamente o tablet em suspensão profunda. Altere esta opção nas definições do Fire OS ou execute este comando por USB. Primeiro, [instale o `adb` no computador](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Remover o ecrã de bloqueio e os respetivos anúncios

1. Remova as Ofertas especiais (os anúncios) através da sua conta Amazon ou das definições do dispositivo.
2. Defina **Bloqueio do ecrã** como **Nenhum**. O Fire OS impede que outras aplicações apareçam sobre o ecrã de bloqueio.

Se não conseguir remover os anúncios, reduza o brilho para o mínimo (`3` em `255`) e mantenha o ecrã ligado. O [renderizador integrado](/pt-pt/manage/built-in-renderer/#setting-it-up) mantém o ecrã ligado enquanto **Impedir a redução do brilho por inatividade** estiver ativado e **Suspensão automática** estiver desativada, como acontece por predefinição.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Desativar o Show Mode, a Alexa e a proteção de ecrã

Nas definições do Fire OS, desative **Alexa em modo mãos-livres**, **Show Mode** e **Proteção de ecrã / Sonhos**. O Show Mode e a proteção de ecrã podem ocultar o painel quando a alimentação é ligada ou desligada.

<a id="6-limit-charging-to-80"></a>

### 6. Limitar o carregamento a 80%

Manter a bateria a 100% de carga faz com que inche mais cedo. O Panel Assistant não consegue limitar o carregamento no Fire OS de fábrica.

1. Ligue o carregador a uma tomada inteligente controlada pelo Home Assistant.
2. No Panel Assistant 1.1, utilize a entidade **Nível da bateria** para desligar a tomada aos **80%** e voltar a ligá-la aos **20%**.
3. Se utilizar uma moldura fechada, vigie a entidade **Temperatura da bateria**.

<a id="7-check-the-mount"></a>

### 7. Verificar o suporte

- Um íman perto do sensor da capa desliga o ecrã. Utilize uma moldura sem ímanes ou teste a posição dos ímanes com o ecrã ligado.
- Mantenha a porta USB-C seca e bem ventilada. A humidade na porta pode interromper o carregamento.

<a id="return-to-the-dashboard-automatically"></a>

## Voltar automaticamente ao painel

Utilize o [renderizador integrado](/pt-pt/manage/built-in-renderer/#setting-it-up), que apresenta o seu painel do Home Assistant. A respetiva página explica como iniciar sessão, escolher um painel e abrir **Configurar**.

Na página **Configurar**, ative **Monitorização da aplicação** nas definições avançadas de **Comportamento**. Esta função volta ao painel cerca de cinco minutos depois de deixar outra aplicação aberta.

A opção **Fixar o Android no painel** requer acesso root, que o Fire OS de fábrica não disponibiliza, pelo que não funciona neste tablet.

<a id="webview-and-https"></a>

## WebView e HTTPS

Nunca instale manualmente `com.android.webview` ou `com.google.android.webview`. O Android ignora-os e o Panel Assistant recusa-os. As atualizações chegam apenas pelo Fire OS ou pela Amazon Appstore.

O Fire OS 7.3.3.1 inclui o Chromium 120, que atualmente apresenta os painéis de controlo do Home Assistant. Esta versão fica abaixo do [mínimo de Chromium 132](/pt-pt/hardware/guides/home-assistant-frontend-floor/) exigido pelo Home Assistant 2026.12, pelo que o Home Assistant fornece a versão para navegadores antigos, que é mais lenta.

A partir da versão 1.1.0-rc2, se houver espaço, o Panel Assistant instala [o seu próprio motor de navegação](/pt-pt/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) em alternativa. Se o tablet ainda tiver a versão 1.0 da aplicação, receberá o motor de navegação uma atualização mais tarde.

Se utilizar HTTPS com um certificado Let's Encrypt, a cadeia de certificação tem de terminar em **ISRG Root X1**. O Fire OS 7.3.3.1 não inclui **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Desativar aplicações da Amazon (opcional)

Estes comandos funcionam por USB no Fire OS 7.3.2.2 e versões posteriores. Para reverter um deles, execute `adb shell pm enable <package>`.

No Windows PowerShell, o bloco abaixo não funciona. Execute `.\adb.exe shell pm disable-user --user 0 <package>` uma vez para cada nome de pacote.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```

Mantenha os seguintes pacotes ativos:

- **Necessários para o tablet:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Necessário para atualizar o WebView pela Appstore:** `com.amazon.venezia`
- **Protegidos pelo Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Qualquer tentativa de os desativar falha.

## Hardware

|             |                                                                                                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modelo      | `KFTRWI`, nome de código `trona`                                                                                                                                     |
| Processador | MediaTek **MT8183**, 8 núcleos (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` e `armeabi-v7a`                                                                           |
| Memória     | **3 GB** de RAM, **32 GB** de armazenamento eMMC (24 GiB para aplicações e dados), ranhura microSD                                                                   |
| Ecrã        | LCD IPS de 10,1 pol., **1200×1920** na vertical, 240 dpi, 60 Hz, montagem vertical ou horizontal                                                                     |
| Brilho      | Definição do Android, de `3` a `255`, predefinição `77`                                                                                                              |
| Android     | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                 |
| Sensores    | Luz ambiente, acelerómetro, interruptor magnético Hall da capa. **Sem sensor de proximidade, giroscópio nem bússola**. Ative o ecrã por toque ou pelo Home Assistant |
| Câmaras     | Frontal de 2 MP (transmissão opcional, desativada por predefinição, sem deteção de movimento) e traseira de 5 MP, obstruída na montagem embutida                     |
| Áudio       | Dois microfones, altifalantes, tomada de 3,5 mm, áudio por USB-C e Bluetooth, 25 níveis de volume                                                                    |
| Bateria     | 6300 mAh, iões de lítio                                                                                                                                              |
| Rede        | Wi-Fi de banda dupla, Bluetooth / BLE. Ligação Ethernet por cabo possível através de um divisor USB-C com Ethernet e alimentação                                     |
| Botões      | Ligar/desligar, aumentar volume, diminuir volume. Sem motor de vibração                                                                                              |
| Root        | Nenhum no Fire OS de fábrica (bootloader bloqueado, SELinux em modo enforcing)                                                                                       |
