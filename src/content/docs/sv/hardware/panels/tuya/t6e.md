---
title: Tuya T6E
description: Hårdvarufakta, varianter i handeln och begränsningar i Panel Assistant-profilen för T6E med Android och 4-tumsskärm.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tum, 480 × 480
support: Otestad
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 med Tuya Zigbee
  - brand: Zemismart
    name: T6E
    note: 4-tumspanel för EU
  - brand: Avatto
    name: T6E
    note: Android-version med PX30
  - brand: MOES
    name: T6E
    note: Android-version med 4-tumsskärm
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Kontrollera före köp att det står **Rockchip PX30** och **Android 8.1** i annonsen. Panel Assistant har ännu inte verifierats på någon T6E.

Vissa 4-tumspaneler från Tuya ser likadana ut men kör Linux och kan inte köra Panel Assistant. Återförsäljare säljer båda varianterna i samma annonser. Linux-panelerna är ofta märkta `TPP01-Z` eller Smatek `P6EL` och har Rockchip RK3308 och 256 MB RAM.

<a id="hardware"></a>

## Hårdvara

Smatek anger följande komponenter. Andra märken kan ha andra komponenter.

- 4-tumsskärm för infällt väggmontage, 480 × 480 pixlar
- 1 GB RAM och 8 GB lagringsutrymme
- Wi-Fi på 2,4 GHz, Bluetooth Low Energy (BLE) och en Tuya Zigbee-gateway
- Två **mikrofoner** och en **högtalare** på 1 W. Röstfunktionen är otestad

Källor: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Säljs också som

- [Zemismart](https://www.zemismart.com/products/t6e): 4-tumspanel för EU, i Tuya- eller Alexa-version.
- Avatto: en T6E har [PX30 och Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). En annan T6E, [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), kör Linux på en RK3308B-S.
- MOES: 4-tums T6E med Android enligt [en återförsäljares annons](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

Använd Panel Assistant 1.1 eller senare. Appen känner igen de här panelerna och använder en av två experimentella profiler som ännu inte har verifierats på fysiska paneler:

- `smatek-t6e-s6e`: Smatek T6E och den närbesläktade [S6E](/sv/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M på 4 tum, FX på 6,8 tum och F7 på 7 tum

Profilerna styr varken reläerna eller Zigbee-radion.

**Fel profil:** versioner före 1.1 kan ge en T6E eller S6E namnet och inställningarna för Sonoff NSPanel Pro. Det händer fortfarande i version 1.1 om produktversionen börjar med `s6_android_` eller om programvara från eWeLink är installerad. Rapporter: [panel med utbytt firmware, möjligen en S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-ägare](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** aktuella Home Assistant-översikter kräver en nyare version av `com.android.webview` än den som följer med panelen. Den senaste versionen som panelen stöder är Chromium 138. Det är inte bekräftat att det går att [uppdatera WebView](/sv/hardware/guides/update-the-webview/) på den här panelen.

**HTTPS:** certifikatkedjan för ett Let's Encrypt-certifikat måste leda till `ISRG Root X1` eftersom `ISRG Root X2` saknas i panelens firmware. [Åtgärda ett certifikatfel](/sv/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Rapporterade anslutningar

| Komponent    | S6E                               | Sznaner 86M, FX och F7              |
| ------------ | --------------------------------- | ----------------------------------- |
| Zigbee-radio | `/dev/ttyS5`                      | `/dev/ttyS3`                        |
| Reläer       | `gpio114` och `gpio115` (tillval) | `/proc/vendor/relay_{first..forth}` |
| Klimatsensor | CHT8305 på `twi.1` (tillval)      | Uppgift saknas                      |

På S6E måste `/oem/ember-host/bin/*` och `ty_launcher` stoppas innan annan programvara kan använda Zigbee-radion.

Från analys av firmware och ägarrapporter: [Zigbee-serieporten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [gatewaykatalogen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E-reläerna](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [jämförelse av T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
