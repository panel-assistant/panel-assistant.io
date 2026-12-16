---
title: Smatek S9E
description: Dados de hardware do Smatek S9E, um painel de encastrar Rockchip RK3566 de 10,1 polegadas com dois relés de rede elétrica, quatro botões retroiluminados por LED, proximidade por radar, Zigbee, Ethernet e RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 polegadas, 1920 × 1200
support: Testado pela comunidade
root: Relés, LEDs dos botões, proximidade (funcionamento de su na aplicação relatado)
webview_ships_with: 'Chromium 83 no firmware 2024-07; 131 no firmware 2025-12'
webview_can_reach: 'Não determinado — root e userdebug, por si só, não verificam uma substituição'
released: 'não antes de 2021 (estimativa, SoC RK3566)'
sold_as_note: 'Versão Zigbee (Tuya) com dois relés de rede elétrica, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versão Android sem o gateway Zigbee: RS485, quatro botões, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Como o S9E-NZ, alimentado por Ethernet (PoE) ou DC 9-24 V em vez de rede elétrica'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

Não foram encontradas notas de lançamento de firmware do fabricante para as duas versões aqui documentadas. A comparação baseia-se nessas imagens.

:::note
As especificações provêm do anúncio da Smatek. Os métodos de controlo provêm do [problema 98 de seaky/nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), da discussão da comunidade Home Assistant e de relatos de proprietários. Um proprietário comutou os relés e os LEDs dos botões pelo Home Assistant no firmware 1.1.0 ([problema 93](https://github.com/panel-assistant/android/issues/93)). O perfil S9E incluído é experimental. As imagens de firmware e os relatos confirmam métodos individuais no firmware indicado abaixo; não demonstram suporte completo para todas as unidades S9E.
:::

Um painel de encastrar RK3566 de 10,1 polegadas **1920×1200**, da mesma família de SoC que o TPA10, com **dois relés de rede elétrica integrados**, quatro botões retroiluminados por LED, um sensor de proximidade por radar e **Zigbee, Ethernet e RS485**.

<span id="initial-debugging-access"></span>

## Acesso inicial à depuração

As duas compilações de firmware de origem examinadas (`S9_Android_1.0.2` / `20240712` e `S9_Android_1.1.0` / `20251202`) incluem Android 11 de origem (`Launcher3QuickStep` e a aplicação Definições normal, sem bloqueio num modo quiosque do fabricante) e ativam **automaticamente o ADB pela rede na porta TCP 5555 em cada arranque**. Ligue o painel à rede por Wi-Fi ou Ethernet, consulte o endereço IP nas Definições do Android e introduza `<ip>:5555` no Panel Assistant.

Se preferir USB, também pode seguir o procedimento normal do Android 11. Abra **Definições → Acerca do tablet**, toque sete vezes em **Número de compilação** e aceda a **Sistema → Opções de programador → Depuração por USB**. Use um cabo USB que transfira dados e o [instalador por USB](/pt-pt/install/install-over-usb/). O acesso root e o acesso inicial à depuração são questões distintas. Se o painel bloquear, consulte [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

## Também vendido como

Smatek S9E, Smatek S9, S9E-NZ (sem o gateway Zigbee), S9PE, S9PE-NZ (variante PoE), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 e S9_Android_1.1.0.

:::tip
Os **relés comutam cargas de rede elétrica** (sysfs com root, funcionamento relatado por um proprietário no firmware 1.1.0). O [perfil S9E](#buttons-f1-to-f4-keyevents-app-direct) incluído captura os quatro botões **F1 a F4** através do auxiliar de root. Verifique primeiro o WebView: o firmware 2024-07 inclui **Chromium 83**.
:::

|                     |                                                                                                                                                                                                                                                                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                 | Rockchip **RK3566** (quatro Cortex-A55), da mesma família de SoC que o TPA10                                                                                                                                                                                                                                                           |
| RAM e armazenamento | **2 GB** de RAM, **16 GB** de eMMC                                                                                                                                                                                                                                                                                                     |
| Ecrã                | **10,1 polegadas**, **1920×1200** multitoque                                                                                                                                                                                                                                                                                           |
| Android             | 11                                                                                                                                                                                                                                                                                                                                     |
| Conectividade       | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485** (também existe uma variante PoE, o **S9PE**)                                                                                                                                                                                                                                |
| Sensores            | **Radar** de proximidade, **luz** ambiente, **temperatura e humidade**                                                                                                                                                                                                                                                                 |
| Entradas            | **4 botões físicos** com LEDs individuais                                                                                                                                                                                                                                                                                              |
| Relés               | **2 relés de rede elétrica integrados**                                                                                                                                                                                                                                                                                                |
| Root                | A aplicação do fabricante contém um método de comandos root (`execRootCmd`). Um proprietário relata que `su` funcionava a partir do ambiente isolado da aplicação no firmware 1.1.0. O acesso root pela aplicação e o método do auxiliar não estão verificados noutro firmware.                                                        |
| Lançamento          | Sem data determinada com confiança; a família SoC RK3566 só chegou ao mercado por volta de 2021, o melhor limite inferior encontrado para este painel ([notícia sobre a ficha técnica RK3566, CNX Software, dezembro de 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Os controlos abaixo escrevem em **sysfs com root** e os relés comutam **cargas de rede elétrica**. Um proprietário relata que os relés e os LEDs dos botões funcionam na versão 1.1.0. A análise das imagens de fábrica confirma que 1.0.2 e 1.1.0 partilham o mesmo controlador `st_relay`/`st-relay-timer` do Linux 4.19.232 em `boot.img` e o mesmo restauro do estado ao ligar pelo U-Boot em `uboot.img`, com `ralaysave` em `vendor_storage`. O funcionamento da versão 1.0.2 continua por verificar num dispositivo real. Confirme-o no seu S9E antes de depender dele.
:::

:::tip
O firmware mais antigo inclui **Chromium 83**. O firmware 2025-12 inclui Chromium 131. Não foi verificada nenhuma substituição de WebView neste modelo. Root e uma compilação userdebug, por si só, não demonstram compatibilidade de substituição. Consulte [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/).
:::

:::tip
O S9E tem quatro botões de função frontais, mas não há nenhuma combinação de alimentação e volume documentada para recuperação. O ADB pela rede na porta TCP 5555 fica ativo no arranque em 1.0.2 e 1.1.0. O U-Boot da versão **1.1.0 eliminou `smatekrepair`/`user_reboot_count`**, o mecanismo presente no U-Boot da 1.0.2 que aciona a recuperação após cinco arranques interrompidos. A versão 1.1.0 acrescenta `storage_detection.sh`, que manda o modo Recovery apagar `/data` se o espaço livre em `/data` ficar abaixo dos 100 MB e o arranque não terminar em 180 s. Consulte [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes) antes de intervir nas partições.
:::

<span id="firmware-versions"></span>

## Versões de firmware

Foram analisadas duas imagens de origem. São ficheiros OTA `.zip` baseados em blocos, no formato de partições dinâmicas AOSP: descomprima `.new.dat.br` com `brotli -d`, extraia a imagem super com `lpunpack` e pesquise `build.prop` e os ficheiros init `.rc` com `strings`. Ambas indicam `Build.MODEL` **`S9`** e `Build.DEVICE` **`rk3566_r`**, Android 11; o código de compilação do fabricante está em **`ro.product.version`**:

| Imagem                             | `ro.product.version` | Compilação                   | Classe de relés       |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**A classe sysfs dos relés mudou entre as duas imagens de firmware documentadas.** A imagem 1.0.2 usa `/sys/class/st_relay` e a 1.1.0 usa `/sys/class/strelay`. A última também aparece num [relato de proprietário](https://github.com/panel-assistant/android/issues/3). A aplicação do painel procura ambos os nomes de classe e usa o que o painel disponibilizar. Consulte [Relés](#relays-strelay-or-st_relay-class-root).
:::

Ambas as imagens foram partilhadas pelo autor do relato da Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) e `S9_1920x1200_20251202_Android_US` (**1.1.0**). As ligações de transferência originais da Smatek em `docs.smatek.store:10001` já não estão acessíveis; contacte o suporte Smatek ou o autor do relato para obter uma cópia.

Ambas as imagens têm uma versão de produto com prefixo S9. O perfil incluído usa esse prefixo como uma das regras de correspondência. Um perfil correspondente não verifica os métodos de acesso ao hardware noutro firmware.

<span id="relays-strelay-or-st_relay-class-root"></span>

## Relés: classe `strelay` ou `st_relay` (root)

A aplicação disponibiliza os dois relés de rede elétrica como `switch.<panel>_relay1` e `switch.<panel>_relay2`, apenas num painel que tenha a classe sysfs dos relés.

:::note
**O nome da classe depende do firmware** (consulte [Versões de firmware](#firmware-versions)): `st_relay` na imagem 1.0.2 documentada e `strelay` na imagem 1.1.0 documentada. A análise das imagens de fábrica confirma o mesmo controlador `st_relay`/`st-relay-timer` do Linux 4.19.232 em `boot.img` nas duas versões. Em `uboot.img`, o U-Boot de ambas restaura o estado ao ligar através de `ralaysave` em `vendor_storage`. A aplicação procura **ambos** os nomes. O funcionamento da versão 1.0.2 continua por verificar em hardware real.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<span id="buttons-f1-to-f4-keyevents-app-direct"></span>
<span id="buttons-f1-to-f4-through-the-root-helper"></span>

## Botões: `F1` a `F4` através do auxiliar de root

Com o perfil S9E experimental incluído na aplicação do painel 1.0.8 e na aplicação de desenvolvimento 1.1, o auxiliar de root lê as quatro teclas através de evdev. O Home Assistant recebe `KEYCODE_F1` a `KEYCODE_F4` em `event.<panel>_button`, com um evento `_RELEASED` correspondente quando cada tecla é solta. O perfil captura as teclas para evitar relatar cada pressão duas vezes através da acessibilidade Android.

<span id="led-per-button-gpio-backlight"></span>

## LED: retroiluminação GPIO por botão

Cada botão tem um LED em `/sys/class/gpio/gpio<16+keycode>/value`, o que corresponde aos GPIO **147 a 150** para os botões F1 a F4. Cada um só liga ou desliga e é monocromático. A aplicação disponibiliza-os como `light.<panel>_button_led1` a `light.<panel>_button_led4` (comutados por `su`), contados a partir do `hardware.button_led_gpio_base` do perfil. Os LEDs **não** estão em `/sys/class/leds`, que no S9E contém apenas o LED `mmc2::` do cartão SD; são GPIOs diretos.

:::note
**Análise de firmware:** os scripts init exportam **apenas `gpio113`**. Os pinos **gpio147 a gpio150 dos LEDs dos botões não são exportados no arranque**, pelo que os seus nós `/sys/class/gpio/gpioNNN/value` não existem até à exportação. A aplicação exporta cada pino a pedido e define-o como saída antes da primeira escrita, razão pela qual os LEDs funcionam apesar de não serem exportados no arranque.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
O firmware também inclui um **LED de estado RGB** (`led_r`, `led_g`, `led_b`), um **motor de vibração** e **LEDs de atividade Ethernet**. A aplicação não disponibiliza nenhum deles.
:::

<span id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></span>

## Sensores: a proximidade vem do GPIO 18, não do `SensorManager`

:::caution
Está registado um sensor de proximidade no `SensorManager` com `Proximity=yes · Binary · 0/1 cm`. No S9E do autor do relato, não fornecia eventos, enquanto o sensor de luz funcionava (cerca de 46 lx). O autor confirmou a proximidade através de `gpio18`. [Relato posterior](https://github.com/panel-assistant/android/issues/5).
:::

O perfil S9E da aplicação lê a proximidade do GPIO 18 através do auxiliar de root.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

O perfil S9E declara `sensors.proximity_gpio: 18`. O auxiliar de root mantém aberto o descritor do valor e transmite alterações imediatamente quando o kernel suporta transições GPIO. Caso contrário, volta a verificar o mesmo descritor duas vezes por segundo. A perda do descritor é indicada explicitamente, pelo que o Home Assistant mostra o sensor como indisponível até o fluxo recuperado do auxiliar fornecer o valor atual. O sinal usa a mesma configuração guiada e calibração guardada dos sensores Android. A presença calibrada e os gestos ficam disponíveis após o sucesso da configuração. Um autor de relato confirmou que o GPIO 18 lê **0 longe, 1 perto**, e a configuração guiada mede os extremos. A luz ambiente usa o `SensorManager`. No perfil incluído, a temperatura e a humidade da divisão usam o método I²C direto do auxiliar de root.

<span id="access-model-summary"></span>

## Resumo do modelo de acesso

- **Relés:** `switch.<panel>_relay1` e `switch.<panel>_relay2` através da classe sysfs dos relés (root); são procurados tanto `strelay` como `st_relay`.
- **Botões:** `event.<panel>_button` com `KEYCODE_F1` a `KEYCODE_F4` e eventos `_RELEASED` correspondentes através do auxiliar de root.
- **LEDs dos botões:** `light.<panel>_button_led1` a `light.<panel>_button_led4` através de `su` (GPIO 147 a 150, exportados a pedido).
- **Proximidade:** um `binary_sensor.<panel>_proximity` calibrado e um `sensor.<panel>_proximity_level` normalizado a partir do fluxo de eventos `gpio18` que o auxiliar mantém aberto.
- **Luz:** `sensor.<panel>_illuminance` através do `SensorManager`, com funcionamento relatado.
- **Temperatura e humidade da divisão:** lidas pelo auxiliar de root através do método I²C direto do perfil.
- **Desligar o ecrã:** o perfil incluído seleciona `su-blpower` para desligar a retroiluminação mantendo o Android interativo. A aplicação tenta primeiro o auxiliar de root e pode usar `su` do lado da aplicação se o auxiliar não responder.

<span id="sources"></span>

## Fontes

- [Relato do Smatek S9E no GitHub](https://github.com/panel-assistant/android/issues/3): o `/diag` do autor (cadeias de deteção, proximidade do `SensorManager`), a mudança da classe de relés de `st_relay` para `strelay` e as duas imagens de firmware.
- Firmware Smatek S9E de origem partilhado por esse autor: 1.0.2 (20240712) e 1.1.0 (20251202), as duas imagens analisadas. As ligações de transferência originais da Smatek (`docs.smatek.store:10001`) já não estão acessíveis.
- [Problema 98 de seaky/nspanel_pro_tools_apk, «Add Smatek S9E Support»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): os métodos de controlo de relés (`st_relay`), botões (códigos de tecla 131 a 134), LEDs dos botões (GPIO 147 a 150) e proximidade (GPIO 18).
- [Comunidade Home Assistant: «Smatek S9E Touch Panel»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): atualização do WebView, scripts de proximidade GPIO 18, notas de integração.
- [Página de produto Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Variante Smatek S9E-NZ de rede elétrica](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Variante Smatek S9PE-NZ PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Ficha técnica Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): digitalização apenas de imagem, que não permite extrair texto, mas é a ficha técnica de origem.
