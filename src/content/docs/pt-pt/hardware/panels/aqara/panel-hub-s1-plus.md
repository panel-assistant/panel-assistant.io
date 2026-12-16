---
title: Aqara Panel Hub S1 Plus
description: Dados de hardware obtidos por análise de firmware e limitações do sistema operativo de origem e do ADB no Aqara Panel Hub S1 Plus. O firmware de origem está bloqueado e não é suportado; é necessário Android preparado pelo proprietário.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Investigação
root: Sem acesso root no firmware de origem; bootloader bloqueado e compilação de produção user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Requer um WebView armeabi-v7a de 32 bits recente em Android preparado pelo proprietário'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 06eedd22c1d488c17fe799ed210242950c3e73b6
---

:::note
**Apenas análise de firmware: o projeto não testou nenhuma unidade real e não inclui um perfil para este painel.** O firmware Aqara de origem não é suportado. Os dados de hardware desta página são registados apenas como referência, incluindo para proprietários que já mantêm o seu próprio ambiente Android preparado fora do âmbito de instalação do Panel Assistant.
:::

## Limitações do firmware de origem

A análise de firmware da compilação de origem `4.5.80_0016.0017` confirma que o Aqara Panel Hub S1 Plus é fornecido com bootloader bloqueado e uma compilação de produção Android 10 `user` bloqueada (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), sem Opções de programador nem interruptor ADB acessíveis ao utilizador em `LumiSettings`. Como o firmware de origem não disponibiliza um método de instalação ADB sem root, o painel não é suportado com esse firmware. O Panel Assistant não desenvolve suporte para o sistema operativo de origem nem fornece instruções para desbloquear o bootloader, instalar firmware ou obter acesso com privilégios elevados.

## Modelos e identidade da placa

- **Nomes comerciais e IDs dos modelos:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global UE/EUA/AU/KR, `lumi.switch.acn034` para a China, códigos de produto `JYMKP01LM` com Wi-Fi e `JYMKP02LM` com USB Ethernet `eth0`).
- **Identidade da placa e do fabricante:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), em conjunto com as propriedades de `/vendor/etc/build.prop` `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` e `ro.sys.manufacturer=Aqara`.
- **Firmware examinado:** `4.5.80_0016.0017`.

## Referência de hardware para dispositivos preparados pelo proprietário

As interfaces abaixo resultam da análise estática do firmware `4.5.80_0016.0017` e não foram verificadas num dispositivo real.

- **SoC, ABI, WebView e TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **apenas espaço de utilizador `armeabi-v7a` de 32 bits** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`, `abilist64` vazio). Qualquer APK ou System WebView (`product/app/webview`) instalado numa unidade preparada pelo proprietário exige binários `armeabi-v7a`. Os APK de 64 bits (`arm64-v8a`) não funcionam. O WebView de origem é Chromium `74.0.3729.186` (`armeabi-v7a`), demasiado antigo para painéis de controlo atuais do Home Assistant. Atualize para um WebView `armeabi-v7a` recente ou use o renderizador integrado. `/system/etc/security/cacerts/` (138 autoridades de certificação de raiz) inclui `ISRG Root X1` (`6187b673.0`) da Let's Encrypt, mas não inclui `ISRG Root X2` (`8794b4e3.0`). Para HTTPS com a Let's Encrypt, a cadeia tem de terminar na `ISRG Root X1`, diretamente ou por assinatura cruzada.
- **Relés e medição de potência da base de parede:** O MCU da base de parede amovível (Huada HC32 / `UniverBase`) controla-os através da UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`), sem GPIO direto nem nós sysfs `/sys/class/strelay`. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` acede aos canais de relé `4.1.85`–`4.3.85` (CH1–CH3), à potência ativa da carga `0.12.85` (W), à energia acumulada `0.13.85`, ao estado de proteção `8.0.2014` (`0` normal, `1` sobreaquecimento a `85 °C`, `2` sobrecarga a `2200 W`) e à versão do firmware do MCU da base `8.0.2022`. Pare os serviços `ha_*` do fabricante (`sys.svc.gateway=100`) antes do acesso direto a `/dev/ttyS3` para evitar conflitos na porta série com `ha_master`.
- **Rádio Zigbee / Thread:** RCP Silicon Labs EFR32MG Zigbee/Thread Multi-PAN no SPI `/dev/spidev2.0` (`4 MHz` em funcionamento, `2 MHz` em OTA, IRQ `PH19` / `gpio243`, despertar `PB8` / `gpio40`, reinício `PB7` / `gpio39`). No firmware de origem, funciona com `cpcd` e `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Pare os serviços `zigbee_*` do fabricante (`sys.zigbee.ota=21`) antes de assumir o controlo direto do SPI.
- **Sensores de proximidade e luz ambiente:** Sensor de proximidade VisionICs `VI5300` de tempo de voo (ToF) (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`), disponível pelo `SensorManager` do Android (`TYPE_PROXIMITY`) com **polaridade binária invertida** (`1.0` = perto, `0.0` = longe). A interface `/dev/vi5300` permite ler a distância bruta em milímetros e definir o limiar de disparo. O `ioctl` `0x8010700c` lê a estrutura de distância de 16 bytes e `0x4004700f` define o limiar em milímetros. O sensor de luz ambiente é o `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). O `VI5300` fica inativo após reiniciar até ser executado `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Software do fabricante e inicialização:** Em unidades preparadas pelo proprietário para substituir a interface Aqara, `com.lumi.systemmanager` (`SystemManager.apk`) ativa `setprop sys.gateway.config 3` no arranque para iniciar as medições do `VI5300`. Preserve esse acionador se desativar `com.lumi.systemmanager`, caso contrário `TYPE_PROXIMITY` permanece permanentemente inativo. Mantenha `com.lumi.settings` (`LumiSettings.apk`), pois `Settings.apk` do AOSP está ausente. A análise estática do firmware identificou estes pacotes do fabricante como candidatos a desativação ao substituir a interface Aqara, incluindo a aplicação OTA `com.lumi.ota`. Nenhum foi verificado numa unidade real: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` e `com.android.gallery3d`.
- **Microfones e áudio:** Conjunto de microfones digitais de 4 canais (`SUNXI-DMIC`) através do `AudioRecord` do Android (placa de mistura ALSA `1`, controlos `0..3` através de `tinymix`) e altifalante (`SUNXI-CODEC`, ativação do amplificador por `PF2`).
- **Ecrã, toque, RTC e temperatura:** MIPI DSI de 4 vias `gc9702_lcd` (`720x1440` na vertical / `1440x720` na horizontal, `ro.sf.lcd_density=240`). Retroiluminação por `Settings.System.screen_brightness` (`0`–`255`) ou `/sys/class/leds/lcd-backlight/brightness` (apenas `system:system`, hardware `pwm3` a `50 kHz`). Controlador tátil capacitivo Goodix (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), RTC de hardware `sd2059` (`twi1` `0x32`) e temperatura do SoC em `/sys/class/thermal/thermal_zone0/temp` (milésimos de grau Celsius).
- **Indisponível:** Opções de programador ou interruptor ADB acessíveis ao utilizador no firmware de origem, execução de 64 bits (`arm64-v8a`), `ISRG Root X2` (`8794b4e3.0`) da Let's Encrypt no repositório de certificados do sistema (`ISRG Root X1` está presente), hardware de câmara (apesar dos stubs HAL inativos em `/vendor/etc/init`), acelerómetro, giroscópio, magnetómetro e sensores de temperatura e humidade, nós sysfs para controlo direto de relés por GPIO e `/dev/ttyS2`, `/dev/ttyS4` e `/dev/ttyS5` (desativados no DTS).
