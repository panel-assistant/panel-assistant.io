---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Hardware- og opsætningsnoter til den manuelt importerede fællesskabsprofil for Lenovo Smart Clock 2 (CD-24502F, Helios) med fabriksudgaven af Android 10 Go.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Denne fællesskabsprofil kan kun importeres manuelt og bygger på statisk analyse af fabriksfirmwaren til Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Projektet leverer ikke profilen med appen, vælger den ikke automatisk og har ikke valideret den på fysisk hardware. Panel Assistant leverer ingen værktøjer til oplåsning af bootloaderen, BROM/EDL eller flashing.
:::

Lenovo Smart Clock 2 (`LenovoCD-24502F`, printkort `Helios`) er et 4,0-tommers smartur til bordet med fabriksudgaven af Android 10 Go (`QP1A.190711.020`, `ro.config.low_ram=true`), 1 GB RAM og et rent 32-bit `armeabi-v7a`-brugermiljø. Der er ingen tilgængelig USB-port i kabinettet. USB-data føres gennem fjederkontakterne på bagsiden til den magnetiske dockingstation. Fabriksfirmwaren af typen `user/release-keys` indeholder ingen `su`. Profilen er derfor kun beregnet til en launcher- og kioskopsætning uden rootadgang, som ejeren selv har klargjort.

|                             |                                                                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfingeraftryk          | model `lenovocd-24502f`                                                                                                                               |
| SoC                         | MediaTek MT8167S (`mt8167s-som`)                                                                                                                      |
| Android                     | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                              |
| Brugermiljøets ABI          | Kun 32-bit `armeabi-v7a` (`ro.product.cpu.abilist64` er tom)                                                                                          |
| Skærm                       | 480×800 WVGA, 4,0 tommer, `ro.sf.lcd_density=240`                                                                                                     |
| RAM                         | 1 GB (`low_ram`)                                                                                                                                      |
| Root                        | Ingen (`su_form: none`, `app_can_su: false`)                                                                                                          |
| Sensorer                    | Omgivelseslys og nærhed i Android fra to mulige kilder (`stk3x1x` / `ltr559`) samt accelerometer til tryk og udsættelse af alarm (`mc3416` / `da213`) |
| Fysiske betjeningselementer | Lydstyrke op og ned samt en aktivt lav skyder på bagsiden til at slå mikrofonen fra (`KEY_MICMUTE`, tastkode 248)                                     |
| Kamera, relæer og radio     | Intet frontkamera (`camera: false`), ingen indbyggede relæer og ingen Zigbee- eller Thread-radio                                                      |
| Skærmslukning               | `brightness-zero` (forsigtig standardindstilling. Fabriksudgaven af Android 10 Go understøtter også almindelig Android-dvale)                         |

<a id="memory-webview-and-tls-trust"></a>

## Hukommelse, WebView og betroede TLS-certifikater

Med 1 GB RAM og hukommelsesbegrænsningerne i Android 10 Go kan tunge Home Assistant-betjeningspaneler eller samtidig brug af WebView og kamerastreaming få Android til at lukke processer på grund af hukommelsesmangel. Brug et enkelt betjeningspanel, fx et ur til natbordet eller kompakte flisekort tilpasset skærmen på 480×800.

Alle APK'er, pakker til den indbyggede renderer og platformspecifikke hjælpeprogrammer skal indeholde `armeabi-v7a`-binærfiler, da 64-bit `arm64-v8a`-binærfiler ikke kan køre. Fabriksudgaven af AOSP-pakken `com.android.webview` på API 29 er forældet. Systemets rodcertifikatlager har `ISRG Root X1` (`6187b673.0`), men mangler `ISRG Root X2` (`8794b4e3.0`). Opgradér `com.android.webview` til en nyere `armeabi-v7a`-udgave (undgå ældre Bromite-builds med fejl ved brug af reverse proxy), eller brug den indbyggede renderer til `armeabi-v7a`.

<a id="vendor-packages"></a>

## Producentpakker

Når ejeren har valgt Panel Assistant som launcher, kan følgende fabrikspakker deaktiveres eller begrænses uden problemer:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-modtager)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` og `AsseccoryOTA` (OTA til dockingstationen)

Lad `com.google.oem` være aktiveret, medmindre du har bekræftet, at den pågældende enhed ikke bruger den.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåden i fællesskabskataloget](/da/reference/profiles/community/) for at importere og kontrollere `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (i Panel Assistant 1.1). Aktivér profilen, mens nogen kan se og betjene uret. Efter genstart:

1. Kontrollér, at profilsiden viser `Unofficial Lenovo Smart Clock 2 (CD-24502F)` som aktiv profil, og at appen ikke er gået tilbage til Generic.
2. Afprøv dæmpning, skærmslukning og vækning fra både panelets brugerflade og Home Assistant.
3. Kontrollér, at målingerne af omgivelseslys og nærhed reagerer på faktiske ændringer. Afprøv også lydstyrkeknapperne og mikrofonskyderen på bagsiden.
4. Afprøv **Rul tilbage**, før du bruger profilen uden opsyn.
