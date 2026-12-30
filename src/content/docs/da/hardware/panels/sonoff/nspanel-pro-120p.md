---
title: Sonoff NSPanel Pro 120P
description: 'Hardwareoplysninger om Sonoff NSPanel Pro 120P, et stående panel på 750×1334 med Rockchip RK3326-S og indbygget Zigbee-radio.'
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: '4,7 tommer, 750 × 1334, stående, også mulighed for liggende visning'
support: 'Fuld understøttelse'
root: 'userdebug, ingen adgangskode til adb. su til at slukke bagbelysningen'
webview_ships_with: 'Chromium 129.0.6668.70 på firmware 4.0.12. Versionen på anden firmware er ikke fastslået'
webview_can_reach: 'Chromium 138, verificeret ved manuel installation på åben userdebug-firmware. Sidste hovedversion til Android 8/9'
released: '2024-08 (anslået)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**120P** er den høje variant i [Sonoff NSPanel Pro-serien](/da/hardware/panels/sonoff/). Navnet henviser til den europæiske vægdåse på 120 mm. Modellen er fuldt understøttet.

[NSPanel Pro-siden](/da/hardware/panels/sonoff/) beskriver root-adgang, WebView-opdateringen og Zigbee. Hvis du skal vælge mellem de to størrelser, kan du [sammenligne den med den kvadratiske 86P](/da/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Slå fejlfinding til

Hvis du vil installere apps fra din computer, skal du følge [adb-trinnene til NSPanel Pro](/da/hardware/panels/sonoff/#gaining-adb-and-root-access). Prøv først trinnene til netværksadgang. Det afhænger af den installerede firmware, om adb er tilgængelig via netværket (TCP-port 5555).

:::caution
På ét 120P-panel udløste strømforsyning via USB-porten en fabriksopdatering, der slettede panelets apps og indstillinger. Brug kun USB, hvis du ikke kan få adgang via netværket og er klar til at konfigurere panelet igen. Porten er skjult inde i kabinettet.
:::

<a id="specification"></a>

## Specifikationer

|         |                                                                                                                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, enhedstræ `rockchip,px30`)                                                                                                         |
| CPU     | 4× **Cortex-A35** med op til **1,512 GHz** (408 MHz i tomgang)                                                                                                                        |
| GPU     | **Mali-G31**                                                                                                                                                                          |
| Skærm   | **750×1334** stående, **240 dpi** (tilsidesat værdi 250). Liggende visning er mulig. Ca. 1 cm smallere og længere end [86P](/da/hardware/panels/sonoff/nspanel-pro-86p/)              |
| RAM     | **2 GB** (ca. 1960 MB til rådighed)                                                                                                                                                   |
| Lager   | eMMC. Ca. 3,5 GB til `/data`                                                                                                                                                          |
| Android | 8.1 (API 27)                                                                                                                                                                          |
| ABI     | arm64-v8a                                                                                                                                                                             |
| Radioer | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [Zigbee-gateway](/da/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi og Bluetooth. Ingen NFC, IR, Ethernet eller mobilforbindelse. |
| Lyd     | Indbygget **mikrofon** og **højttaler**. Mikrofonen fungerer med [stemmeassistenten](/da/manage/voice-assistant/)                                                                     |
| Udgivet | Omkring 14. august 2024 (estimat, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                     |

NSPanel Pro-serien ligger **i den lave ende af ydelsesskalaen** blandt de fuldt understøttede paneler. Se [hvad du kan forvente af dit dashboard](/da/hardware/panels/sonoff/#performance-expectations) og [sammenligningen af ydeevne](/da/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Se, hvilken model du har

Kør `adb shell getprop ro.product.version`. På en 120P begynder svaret med `NSPanel120P_`. Se bort fra `ro.product.model` og `ro.product.device`, da 86P også rapporterer `px30_evb`.

<a id="firmware-differences"></a>

## Forskelle i firmware

- **Nærhed:** Sensoren rapporterer kun nær eller fjern med firmware 4.x. Se [Sensorer](/da/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Komplet ROM:** Kun **4.0.12** er angivet på [firmwaresiden](/da/hardware/firmware/nspanel-pro/). De øvrige versioner på siden er delvise opdateringer (diff) eller rene appopdateringer.

<a id="also-sold-as"></a>

## Sælges også som

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. 86P sælges også som Gen1. [NSPanel Pro Gen2](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) og Tuya-kortene S6E og T6E er særskilt hardware.
