---
title: Aqara Panel Hub S1 Plus
description: Dados de hardware obtidos por análise de firmware e limitações do sistema operativo de origem e do ADB no Aqara Panel Hub S1 Plus. O firmware de origem está bloqueado e não é suportado; é necessário Android preparado pelo proprietário.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Investigação
root: Sem acesso root no firmware de origem; bootloader bloqueado e compilação de produção user
webview_ships_with: 'AOSP System WebView na partição product (firmware 4.5.80_0016.0017)'
webview_can_reach: 'Não determinado; exige WebView armeabi-v7a de 32 bits em Android preparado pelo proprietário'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::note
**Apenas análise de firmware: o projeto não testou nenhuma unidade real e não inclui um perfil para este painel.** O firmware Aqara de origem não é suportado. Os dados de hardware desta página são registados apenas como referência, incluindo para proprietários que já mantêm o seu próprio ambiente Android preparado fora do âmbito de instalação do Panel Assistant.
:::

## Limitações do firmware de origem

A análise de firmware da compilação de origem `4.5.80_0016.0017` confirma que o Aqara Panel Hub S1 Plus é fornecido com bootloader bloqueado e uma compilação de produção Android 10 `user` bloqueada (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), sem Opções de programador nem interruptor ADB acessíveis ao utilizador em `LumiSettings`. Como o firmware de origem não disponibiliza um método de instalação ADB sem root, o painel não é suportado com esse firmware. O Panel Assistant não desenvolve suporte para o sistema operativo de origem nem fornece instruções para desbloquear o bootloader, instalar firmware ou obter acesso com privilégios elevados.

## Modelos e identidade da placa

- **Nomes comerciais e IDs dos modelos:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Identidade da placa:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Firmware examinado:** `4.5.80_0016.0017`.

## Referência de hardware para dispositivos preparados pelo proprietário

As interfaces abaixo resultam da análise estática do firmware `4.5.80_0016.0017` e não foram verificadas num dispositivo real.

- **SoC e ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **apenas espaço de utilizador `armeabi-v7a` de 32 bits** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` está vazio). Qualquer APK ou System WebView (`product/app/webview`) instalado numa unidade preparada pelo proprietário exige binários `armeabi-v7a`; os APKs de 64 bits (`arm64-v8a`) não podem ser executados.
- **Relés da base de parede (`switch_ch`):** Geridos pelo MCU da placa de base amovível (`lichun`) através da UART `/dev/ttyS5` (`system:system`), que trata os canais físicos dos relés e a medição de energia por comunicação série, em vez de GPIO direto ou nós sysfs `/sys/class/strelay`.
- **Rádio Zigbee / Thread:** Silicon Labs EFR32 NCP na UART `/dev/ttyS3` (`0777`, `system:system`), associado no firmware de origem a `cpcd` e `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); o acesso direto à porta série entra em conflito com esses serviços enquanto estão em execução.
- **Microfones e áudio:** Conjunto de microfones digitais de 4 canais (`SUNXI-DMIC`) através do `AudioRecord` do Android (placa de mistura ALSA `1`, controlos `0..3` através de `tinymix`), mais altifalante (`SUNXI-CODEC`).
- **Proximidade / radar mmWave:** Disponível através do `SensorManager` do Android (`TYPE_PROXIMITY`), com nós sysfs dos limiares de retenção do radar em `/sys/class/input/event6/device/{ahold,bhold}`.
- **Ecrã, toque e temperatura:** Retroiluminação através de `Settings.System.screen_brightness` (`0`–`255`) ou sysfs PWM `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` é exclusivo de `system:system`); `ro.sf.lcd_density=240`; controlador tátil capacitivo Goodix (`/sys/class/ctp/tp_version`); temperatura do SoC em `/sys/class/thermal/thermal_zone0/temp` (milésimos de grau C).
- **Indisponível:** Opções de programador ou interruptor ADB acessíveis ao utilizador no sistema de origem, execução de 64 bits (`arm64-v8a`), hardware de câmara física (apesar dos stubs HAL de câmara de arranque diferido em `/vendor/etc/init`) e nós sysfs GPIO diretos para relés.
