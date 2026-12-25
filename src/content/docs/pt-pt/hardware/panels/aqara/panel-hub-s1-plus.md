---
title: Aqara Panel Hub S1 Plus
description: O Aqara Panel Hub S1 Plus está bloqueado e não é suportado com o firmware de origem. Dados de hardware para proprietários que já utilizam o seu próprio Android no painel.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Investigação
root: Sem acesso root no firmware de origem; bootloader bloqueado e compilação de produção do tipo user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Requer a atualização para uma versão recente do WebView armeabi-v7a de 32 bits no Android preparado pelo proprietário'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

O Panel Assistant não suporta este painel com o firmware de origem da Aqara. [Escolha um painel suportado](/pt-pt/install/supported-panels/) se ainda estiver a decidir qual comprar.

Estes dados destinam-se a proprietários que já utilizam o seu próprio Android no painel. Foram obtidos a partir do firmware `4.5.80_0016.0017`. Não testámos nenhum painel real. Como não há um perfil incluído para este painel, a aplicação do painel usaria o perfil Generic, sem controlo dos relés nem do rádio Zigbee.

<a id="stock-firmware"></a>

## Firmware de origem

O painel tem o bootloader bloqueado e uma compilação de produção do Android 10 bloqueada. A aplicação de definições, `LumiSettings`, não disponibiliza ao utilizador as Opções de programador nem um interruptor para ativar o ADB. Não existe um método de instalação por ADB sem acesso root. Não fornecemos instruções para desbloquear o painel, instalar firmware ou obter acesso com privilégios elevados.

<a id="models"></a>

## Modelos

| Detalhe                                  | Valor                                                  |
| ---------------------------------------- | ------------------------------------------------------ |
| ID do modelo global (UE, EUA, AU, KR)    | `lumi.switch.agl003`                                   |
| ID do modelo para a China                | `lumi.switch.acn034`                                   |
| Código do produto, Wi-Fi                 | `JYMKP01LM`                                            |
| Código do produto, USB Ethernet (`eth0`) | `JYMKP02LM`                                            |
| Placa                                    | `Allwinner/peony_evb2/peony-perf1`, plataforma `peony` |

<a id="apps-webview-and-https"></a>

## Aplicações, WebView e HTTPS

- **Aplicações:** só funcionam as compilações `armeabi-v7a` de 32 bits. As compilações `arm64-v8a` não funcionam.
- **WebView:** o Chromium `74.0.3729.186` de origem é demasiado antigo para os painéis de controlo atuais do Home Assistant. Substitua-o pela compilação `armeabi-v7a` recente indicada na [linha deste painel](/pt-pt/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). Ainda não confirmámos se funciona neste painel. O renderizador integrado do Panel Assistant também precisa dela.
- **HTTPS:** o repositório de certificados de origem inclui `ISRG Root X1`, mas não inclui `ISRG Root X2`. Se utilizar a Let's Encrypt, a cadeia de certificados tem de terminar em `ISRG Root X1`, diretamente ou por assinatura cruzada. [Corrigir um erro de certificado](/pt-pt/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Substituir as aplicações da Aqara

Em cada arranque, `com.lumi.systemmanager` executa `setprop sys.gateway.config 3` para iniciar o sensor de proximidade. Só desative a aplicação se outro processo executar esse comando no arranque. Caso contrário, o sensor nunca arranca.

Mantenha `com.lumi.settings`, pois o painel não inclui a aplicação de Definições padrão do Android.

A análise estática do firmware identificou as seguintes aplicações como candidatas à desativação. Não testámos a desativação de nenhuma delas num painel real. `com.lumi.ota` é a aplicação de atualizações.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Outras:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relés e medição de potência

Pare primeiro os serviços `ha_*` do fabricante (`sys.svc.gateway=100`), que disputam o acesso à porta série. A base de parede amovível controla os relés através de `/dev/ttyS3` a `115200 8N1`, sem acesso direto por GPIO nem nós sysfs.

Comando: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| ID do recurso                | Função                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Relés 1 a 3                                                                     |
| `0.12.85`                    | Potência da carga (W)                                                           |
| `0.13.85`                    | Energia total                                                                   |
| `8.0.2014`                   | Proteção: `0` normal, `1` sobreaquecimento (`85 °C`), `2` sobrecarga (`2200 W`) |
| `8.0.2022`                   | Versão do firmware da base de parede                                            |

<a id="zigbee-and-thread-radio"></a>

## Rádio Zigbee e Thread

Pare os serviços `zigbee_*` do fabricante (`sys.zigbee.ota=21`) antes de utilizar o rádio diretamente. Trata-se de um coprocessador de rádio (RCP) Silicon Labs EFR32MG Multi-PAN.

| Ligação     | Valor                                                                 |
| ----------- | --------------------------------------------------------------------- |
| SPI         | `/dev/spidev2.0`, `4 MHz` em funcionamento, `2 MHz` para atualizações |
| Interrupção | `PH19` / `gpio243`                                                    |
| Despertar   | `PB8` / `gpio40`                                                      |
| Reinício    | `PB7` / `gpio39`                                                      |

<a id="sensors-sound-and-screen"></a>

## Sensores, som e ecrã

- **Proximidade:** `VI5300`, `TYPE_PROXIMITY` do Android, **polaridade binária invertida** (`1.0` = perto, `0.0` = longe). Após um reinício, o sensor fica inativo até ser executado `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Distância em milímetros:** `/dev/vi5300`. O `ioctl` `0x8010700c` lê a estrutura de distância de 16 bytes e `0x4004700f` define o limiar de disparo.
- **Luz ambiente:** `MK6212`, `TYPE_LIGHT`.
- **Som:** altifalante e conjunto de microfones digitais de 4 canais (`AudioRecord`, controlos dos microfones de `0` a `3` na placa ALSA `1`).
- **Ecrã:** `720x1440` na vertical ou `1440x720` na horizontal, densidade `240`.
- **Retroiluminação:** `Settings.System.screen_brightness`, de `0` a `255`. Apenas `system` tem acesso a `/sys/class/leds/lcd-backlight/brightness`.
- **Temperatura do processador:** `/sys/class/thermal/thermal_zone0/temp`, em milésimos de °C.
- **Não inclui:** câmara, acelerómetro, giroscópio, magnetómetro, sensores de temperatura ou de humidade.
