---
title: Smatek S9E
description: Ligue um Smatek S9E, um painel de encastrar Rockchip RK3566 de 10,1 polegadas com dois relés de rede elétrica, quatro botões iluminados, Zigbee, Ethernet e RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 polegadas, 1920 × 1200
support: Testado pela comunidade
root: Relés, LEDs dos botões, proximidade (há relatos de que su funciona na aplicação)
webview_ships_with: 'Chromium 83 no firmware 2024-07; 131 no firmware 2025-12'
webview_can_reach: 'Não determinado — root e userdebug, por si só, não confirmam que a substituição funciona'
released: 'não antes de 2021 (estimativa, SoC RK3566)'
sold_as_note: 'Versão Zigbee (Tuya) com dois relés de rede elétrica, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versão Android sem o gateway Zigbee: RS485, quatro botões, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Como o S9E-NZ, alimentado por Ethernet (PoE) ou DC 9-24 V em vez da rede elétrica'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

1. Ligue o painel à rede por Wi-Fi ou Ethernet.
2. Consulte o endereço IP do painel nas Definições do Android.
3. No [Panel Assistant](/pt-pt/install/installing-ha-paneld/#over-the-network), escolha **Adicionar um painel na sua rede** e introduza esse endereço sem indicar a porta.

As versões de firmware 1.0.2 e 1.1.0 ativam automaticamente o ADB pela rede na porta TCP 5555 em cada arranque. O Panel Assistant tenta ligar-se a essa porta automaticamente.

Se a ligação pela rede falhar, experimente por USB. O acesso por USB ainda não foi confirmado num S9E real e não há registo da localização da porta USB.

1. Abra **Definições → Acerca do tablet** e toque sete vezes em **Número de compilação**.
2. Ative **Sistema → Opções de programador → Depuração por USB**.
3. Desligue o painel da rede elétrica antes de o ligar a um computador. Não se sabe se o painel funciona apenas com alimentação por USB.
4. Ligue um cabo que permita transferir dados e siga as instruções do [instalador por USB](/pt-pt/install/install-over-usb/).

Se o painel deixar de responder, consulte [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## O que funciona no Home Assistant

Um proprietário conseguiu ligar e desligar os relés e os LEDs dos botões pelo Home Assistant com o firmware 1.1.0. Um proprietário relata também que o sensor de luz e o sinal de proximidade em bruto funcionam.

O perfil S9E da aplicação é experimental e o suporte não está confirmado para todas as unidades S9E nem para todas as versões de firmware.

Os relés comutam **cargas da rede elétrica**. Teste-os no seu S9E antes de depender deles. O funcionamento dos relés ainda não foi verificado num painel real com a versão 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Controlo                          | No Home Assistant                                                                      |
| --------------------------------- | -------------------------------------------------------------------------------------- |
| Relés                             | `switch.<panel>_relay_1` e `_relay_2`                                                  |
| Botões F1 a F4                    | `event.<panel>_button`: `KEYCODE_F1` a `KEYCODE_F4`, cada um com um evento `_RELEASED` |
| LEDs dos botões                   | `light.<panel>_button_led_1` a `_button_led_4`, ligados ou desligados                  |
| Proximidade                       | `binary_sensor.<panel>_proximity` e `sensor.<panel>_proximity_level`                   |
| Luz                               | `sensor.<panel>_illuminance`                                                           |
| Temperatura e humidade da divisão | `sensor.<panel>_room_temperature` e `_room_humidity`, lidas pelo auxiliar de root      |
| Ecrã desligado                    | A retroiluminação desliga-se e o Android continua ligado                               |

- Tudo nesta tabela, exceto o sensor de luz, usa acesso root.
- Os botões requerem a versão 1.0.0 ou posterior da aplicação do painel.
- Para usar a proximidade, faça primeiro a [configuração guiada](/pt-pt/manage/adaptive-proximity/#guided-setup).
- A aplicação não disponibiliza o LED de estado RGB, o motor de vibração nem os LEDs de atividade Ethernet.

## Hardware

|                     |                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| SoC                 | Rockchip **RK3566** (quatro núcleos Cortex-A55)                                                                             |
| RAM e armazenamento | **2 GB** de RAM, **16 GB** de eMMC                                                                                          |
| Ecrã                | **10,1 polegadas**, **1920×1200** multitoque                                                                                |
| Android             | 11                                                                                                                          |
| Conectividade       | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485**                                                                  |
| Sensores            | **Radar** de proximidade, **luz** ambiente, **temperatura e humidade**                                                      |
| Áudio               | **Quatro microfones** e dois **altifalantes** de 2 W. Não há registo de testes de voz                                       |
| Root                | Um proprietário relata que `su` funciona a partir da aplicação no firmware 1.1.0. Por verificar noutras versões de firmware |

As especificações provêm do anúncio da Smatek.

<a id="dashboard-looks-broken"></a>

## O painel de controlo não é apresentado corretamente

Verifique o WebView, responsável pela apresentação do painel de controlo. O firmware 1.0.2 inclui Chromium 83 e o 1.1.0 inclui Chromium 131. Não foi verificada nenhuma substituição do WebView neste modelo. Consulte [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Também vendido como

Smatek S9, S9E-NZ (sem o gateway Zigbee), S9PE e S9PE-NZ (PoE). O Android indica `Build.MODEL` como `S9` e `Build.DEVICE` como `rk3566_r`.

<a id="firmware-versions"></a>

## Versões de firmware

Não foram encontradas notas de lançamento do fabricante para estas duas versões de firmware. Para consultar a sua versão, execute `adb shell getprop ro.product.version`.

| Imagem                             | `ro.product.version` | Compilação                   | Classe de relés       |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Ambas as imagens incluem o mesmo controlador de relés e uma função de restauro do estado dos relés ao ligar o painel. Nenhum dos dois foi testado num painel real com a versão 1.0.2. A aplicação procura ambos os nomes de classe dos relés.

As ligações de transferência originais da Smatek já não funcionam. Para obter uma cópia, contacte o suporte da Smatek ou [o proprietário que partilhou as imagens](https://github.com/panel-assistant/android/issues/3).

:::caution
O firmware 1.1.0 pode apagar os dados do painel. Apaga o conteúdo de `/data` se o espaço livre nessa partição ficar abaixo dos 100 MB e o arranque não terminar em 180 segundos.
:::

O firmware 1.0.2 aciona a recuperação após cinco arranques interrompidos. A versão 1.1.0 elimina esse mecanismo. Nenhuma das versões tem uma combinação documentada dos botões de alimentação e volume para acionar a recuperação. Leia [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes) antes de intervir nas partições.

<a id="sources"></a>

## Fontes

- [Relato sobre o Smatek S9E no GitHub](https://github.com/panel-assistant/android/issues/3): as duas imagens de firmware.
- [Relés e LEDs dos botões a funcionar no firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) e [proximidade através do GPIO 18](https://github.com/panel-assistant/android/issues/5): relatos de proprietários.
- [Problema 98 de seaky/nspanel_pro_tools_apk, «Adicionar suporte para o Smatek S9E»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): caminhos de controlo.
- [Comunidade Home Assistant: «Painel tátil Smatek S9E»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Página de produto Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Variante Smatek S9E-NZ alimentada pela rede elétrica](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Variante Smatek S9PE-NZ PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Ficha técnica Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
