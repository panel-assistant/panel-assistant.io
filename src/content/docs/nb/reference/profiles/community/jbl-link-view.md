---
title: JBL Link View (opal)
description: Maskinvare og oppsett for den manuelt importerbare fellesskapsprofilen for JBL Link View (opal) klargjort av eieren med Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Denne fellesskapsprofilen kan bare importeres manuelt. Den bygger på statisk analyse av fastvaren på JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) klargjort av eieren. Prosjektet leverer den ikke med appen, velger den ikke automatisk og har ikke verifisert den på fysisk maskinvare. Panel Assistant leverer ingen verktøy for å låse opp oppstartslasteren, bruke EDL eller flashe fastvaren.
:::

JBL Link View (`opal`) er en 8,0-tommers smartskjerm som står på en benk. Den har to stereohøyttalere på 10 W og et frontkamera på 5 MP bak et fysisk skyvedeksel for personvern. Den kjører Android Things 8.1.0 (`OIMK.211005.001`) på Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) med rent 32-biters `armeabi-v7a`-brukermiljø.

|                          |                                                                                                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifikasjon | modell `iot_msm8x53_som`, enhet `msm8x53_som` og `ro.oem.product.brand` `jbl`                                                                              |
| SoC                      | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), åtte Cortex-A53-kjerner                                                                                   |
| Android                  | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                           |
| ABI i brukermiljøet      | Kun 32-biters `armeabi-v7a` (`ro.product.cpu.abilist64` er tom)                                                                                            |
| Skjerm                   | 800×1280 MIPI-DSI liggende, 8,0 tommer, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                         |
| Root                     | Ingen root-tilgang nødvendig (`su_form: none`, `app_can_su: false`)                                                                                        |
| Sensorer                 | Androids omgivelseslyssensor (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                        |
| Kamera / lyd             | 5 MP frontkamera med deksel i rammen, to digitale mikrofoner (DMIC) og to stereohøyttalere på 10 W. Opptak angis først etter testing på fysisk maskinvare. |
| Releer / radioer         | Ingen innebygde releer og ingen Zigbee- eller Thread-radio                                                                                                 |
| Skjerm av                | `brightness-zero` (lysstyrke `0` med et svart heldekkende overlegg og vekking ved trykk)                                                                   |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Slik skiller profilen produsentene på `iot_msm8x53_som`

JBL Link View deler `ro.product.model=iot_msm8x53_som` og `ro.product.device=msm8x53_som` med Lenovo Smart Display 8 og 10 (`amber` / `blueberry`). Profilen krever `ro.oem.product.brand=JBL` i tillegg til begge disse egenskapene, slik at den aldri samsvarer med en Lenovo Smart Display eller et `iot_msm8x53_som`-kort uten merke.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Særtrekk ved Android Things `OIMK` og pakken du må beholde

- **Skjerm av:** `OIMK.211005.001` avviser standardkallene `PowerManager.goToSleep()` og `lockNow()` i Android. Skjermavslåing setter baklyset til `0` med svart heldekkende overlegg og vekking ved trykk (`brightness-zero`).
- **Behold `com.google.android.things.sparrow.oem`:** Pakken (`sparrow.oem`) inneholder Android Things' PIO-driver for omgivelseslyssensoren og de fysiske knappene i brukermiljøet. Deaktiver aldri pakken, siden det stopper målingen av omgivelseslys.
- **Mikrofonforsterkning i `mixer_paths.xml`:** Fabrikkens `/system/etc/mixer_paths.xml` mangler `DEC1 Volume` og `DEC2 Volume` på `speaker-dmic-endfire-TERT_MI2S_TX`. Opptaket blir liggende på 0 dB, som er for svakt for vekkeord eller talestyring med Assist. På `userdebug`-installasjoner klargjort av eieren må `DEC1 Volume=108` og `DEC2 Volume=108` legges til for å gi brukbar forsterkning.
- **`tzdata` fra 2021:** Fabrikkens `/system/usr/share/zoneinfo/tzdata` bruker reglene fra 2021. Klokken kan avvike med en time i områder der sommertidsreglene er endret etter 2021, med mindre eieren oppdaterer databasen.

<a id="webview-and-tls-trust"></a>

## WebView og betrodde TLS-sertifikater

Brukermiljøet er kun 32-biters `armeabi-v7a`, og `config_webview_packages.xml` tillater bare `com.android.webview` på API 27. Fabrikkens AOSP `com.android.webview` er utdatert, og systemets CA-lager inneholder `ISRG Root X1` (`6187b673.0`), men mangler `ISRG Root X2` (`8794b4e3.0`). Oppgrader `armeabi-v7a`-utgaven av `com.android.webview` for API 27 (høyst Chromium 138) eller bruk `armeabi-v7a`-utgaven av den innebygde visningen.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåten i fellesskapskatalogen](/nb/reference/profiles/community/) for å importere `docs/profiles/unofficial/community-jbl-link-view.yaml` (i Panel Assistant 1.1). Valider og aktiver profilen mens noen kan se og berøre skjermen. Etter omstart:

1. Sjekk at profilsiden viser `Unofficial JBL Link View (opal)` som aktiv, og at profilen ikke går tilbake til Generic.
2. Sjekk dimming av lysstyrke, skjermavslåing med `brightness-zero` og vekking ved trykk fra både panelgrensesnittet og Home Assistant.
3. Sjekk at omgivelseslysmålingene reagerer på endringer i lyset. Da vet du at `com.google.android.things.sparrow.oem` fortsatt er aktiv.
4. Prøv **Roll back** før du lar panelet bruke profilen uten tilsyn.
