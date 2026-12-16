---
title: JBL Link View (opal)
description: Hardware- og opsætningsnoter til fællesskabsprofilen til ejerklargjorte JBL Link View-enheder (opal) med Android Things 8.1. Profilen kan kun importeres manuelt.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Denne fællesskabsprofil kan kun importeres manuelt og bygger på statisk firmwareanalyse af ejerklargjorte JBL Link View-enheder (`opal`, Android Things 8.1.0 `OIMK.211005.001`). Projektet leverer ikke profilen med appen, vælger den ikke automatisk og har ikke valideret den på fysisk hardware. Panel Assistant leverer ingen værktøjer til oplåsning af bootloaderen, EDL eller flashing.
:::

JBL Link View (`opal`) er en 8,0-tommers smartskærm til bordet med to stereohøjttalere på 10 W og et frontkamera på 5 MP bag en fysisk privatlivsskyder. Den kører Android Things 8.1.0 (`OIMK.211005.001`) på en Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) med rent 32-bit `armeabi-v7a`-brugermiljø.

|                    |                                                                                                                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfingeraftryk | model `iot_msm8x53_som`, enhed `msm8x53_som` og `ro.oem.product.brand` `jbl`                                                                                                            |
| SoC                | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), otte Cortex-A53-kerner                                                                                                                 |
| Android            | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                        |
| Brugermiljøets ABI | Kun 32-bit `armeabi-v7a` (`ro.product.cpu.abilist64` er tom)                                                                                                                            |
| Skærm              | 800×1280 MIPI-DSI, liggende, 8,0 tommer, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                     |
| Root               | Ikke påkrævet (`su_form: none`, `app_can_su: false`)                                                                                                                                    |
| Sensorer           | Omgivelseslys i Android (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                          |
| Kamera og lyd      | Frontkamera på 5 MP med fysisk skodde i rammen, to digitale mikrofoner (DMIC) og to stereohøjttalere på 10 W. Optagelse angives ikke i profilen, før den er afprøvet på fysisk hardware |
| Relæer og radio    | Ingen indbyggede relæer og ingen Zigbee- eller Thread-radio                                                                                                                             |
| Skærmslukning      | `brightness-zero` (lysstyrke `0` og et sort fuldskærmsoverlay, hvor berøring vækker skærmen)                                                                                            |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Identifikation af producent på `iot_msm8x53_som`

JBL Link View har de samme `ro.product.model=iot_msm8x53_som` og `ro.product.device=msm8x53_som` som Lenovo Smart Display 8 og 10 (`amber` / `blueberry`). Profilen kræver også `ro.oem.product.brand=JBL`, så den aldrig matcher Lenovo Smart Display eller et umærket `iot_msm8x53_som`-printkort.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Særlige forhold og pakker, du skal beholde på Android Things `OIMK`

- **Skærmslukning.** `OIMK.211005.001` afviser Androids standardkald `PowerManager.goToSleep()` og `lockNow()`. Skærmen slukkes med bagbelysning på `0` og et sort fuldskærmsoverlay, der tillader vækning ved berøring (`brightness-zero`).
- **Behold `com.google.android.things.sparrow.oem` (`sparrow.oem`).** Pakken indeholder Android Things' PIO-driver i brugermiljøet til omgivelseslys og fysiske knapper. Deaktivér den aldrig, da sensoren til omgivelseslys så holder op med at virke.
- **Forstærkning af de to digitale mikrofoner i `mixer_paths.xml`.** Fabriksudgaven af `/system/etc/mixer_paths.xml` angiver ikke `DEC1 Volume` og `DEC2 Volume` for `speaker-dmic-endfire-TERT_MI2S_TX`. Det giver 0 dB ved optagelse, hvilket er for lavt til aktiveringsord og stemmestyring med Assist. På ejerklargjorte `userdebug`-installationer skal `DEC1 Volume=108` og `DEC2 Volume=108` tilføjes, så lydniveauet kan bruges.
- **Fastlåst `tzdata` fra 2021.** Fabriksudgaven af `/system/usr/share/zoneinfo/tzdata` bruger reglerne fra 2021. I områder, der har ændret sommertid efter 2021, kan tiden afvige med en time, medmindre ejeren opdaterer filen.

<a id="webview-and-tls-trust"></a>

## WebView og betroede TLS-certifikater

Brugermiljøet er rent 32-bit `armeabi-v7a`, og `config_webview_packages.xml` tillader kun `com.android.webview` på API 27. Fabriksudgaven af AOSP-pakken `com.android.webview` er forældet. Systemets rodcertifikatlager har `ISRG Root X1` (`6187b673.0`), men mangler `ISRG Root X2` (`8794b4e3.0`). Opgradér til en `armeabi-v7a`-udgave af `com.android.webview` til API 27 (højst Chromium 138), eller brug den indbyggede renderer til `armeabi-v7a`.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåden i fællesskabskataloget](/da/reference/profiles/community/) for at importere og kontrollere `docs/profiles/unofficial/community-jbl-link-view.yaml` (i Panel Assistant 1.1). Aktivér profilen, mens nogen kan se og betjene skærmen. Efter genstart:

1. Kontrollér, at profilsiden viser `Unofficial JBL Link View (opal)` som aktiv profil, og at appen ikke er gået tilbage til Generic.
2. Afprøv dæmpning, skærmslukning med `brightness-zero` og vækning ved berøring fra både panelets brugerflade og Home Assistant.
3. Kontrollér, at målingerne af omgivelseslys ændres, når lyset ændrer sig, og bekræft, at `com.google.android.things.sparrow.oem` stadig er aktiveret.
4. Afprøv **Rul tilbage**, før du bruger profilen uden opsyn.
