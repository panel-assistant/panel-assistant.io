---
title: Lenovo Smart Display 7, 8 og 10
description: Evidensnoter til de særskilte fællesskabsprofiler for ejerklargjorte Lenovo Smart Display 7 (ivy), 8 (amber) og 10 (blueberry).
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Disse fællesskabsprofiler kan kun importeres manuelt. De bygger på statisk firmwareanalyse af `userdebug`-builds af Android Things 8.1 (`OIMK` / `OIMC`), som ejerne selv har klargjort. De hører udelukkende til de særskilte fællesskabsprofiler. Projektet leverer dem ikke med appen, vælger dem ikke automatisk og har ikke valideret dem på fysisk hardware. Panel Assistant leverer ingen værktøjer til oplåsning af bootloaderen, EDL eller flashing. Klargøring, gendannelse og ROM-vedligeholdelse ligger uden for projektets område.
:::

Lenovos Android Things-smartskærme, hvis cloudtjeneste er nedlagt, falder i to hardwarefamilier. Begge har rent 32-bit `armeabi-v7a`-brugermiljø med Android 8.1 (API 27) og bruger Android Things til tilsluttet hardware. 8- og 10-tommersmodellerne (`amber` og `blueberry`) har Qualcomm Snapdragon 624, mens 7-tommersmodellen (`ivy`) har MediaTek MT8167S.

|                    | Smart Display 8 (`amber`) og 10 (`blueberry`)                                                                                                                                         | Smart Display 7 (`ivy`)                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfil          | `community-lenovo-smart-display-8-10.yaml` (i Panel Assistant 1.1 under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (i Panel Assistant 1.1 under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Modelnumre         | `SD-8501F` (8 tommer), `SD-X701B` / `SD-X701F` (10 tommer), `SD-X501F` (M10 Japan, uden højttalerforstærker)                                                                          | `CD-17302F` (7 tommer)                                                                                                                                                             |
| Profilfingeraftryk | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                        | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, eller `oem_product_name: cd-17302f`, eller `model: cd-17302f`                                                                      |
| SoC                | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                        | MediaTek `MT8167S` (`mt8516`-printkort)                                                                                                                                            |
| Android og ABI     | Android Things 8.1 (`OIMK`, API 27, `userdebug`), kun `armeabi-v7a`                                                                                                                   | Android Things 8.1 (`OIMC`, API 27, `userdebug`) eller fællesskabets `ivy-aosp81`, kun `armeabi-v7a`                                                                               |
| Skærm              | 800×1280 (8,0 tommer, `amber`) eller 1200×1920 (10,1 tommer, `blueberry`)                                                                                                             | 600×1024 (7,0 tommer, `ivy`)                                                                                                                                                       |
| Omgivelseslys      | Androids `TYPE_LIGHT` via `com.google.android.things.sparrow.oem`                                                                                                                     | VCNL4200 `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (`OIMC`) eller driveren i `ivy-aosp81`                                                                           |
| Skærmslukning      | `brightness-zero` (bagbelysning 0 og sort overlay, der tillader vækning ved berøring)                                                                                                 | `brightness-zero` på `OIMC`. Almindelig Android-dvale er tilgængelig på `ivy-aosp81`                                                                                               |
| WebView og TLS     | Kun `com.android.webview` (`armeabi-v7a`, højst Chromium 138) eller den indbyggede renderer. `ISRG Root X1` findes, `ISRG Root X2` mangler                                            | Kun `com.android.webview` (`armeabi-v7a`, højst Chromium 138) eller den indbyggede renderer. `ISRG Root X1` findes, `ISRG Root X2` mangler                                         |

<a id="scope-and-owner-provisioned-boundary"></a>

## Hvilke ejerklargjorte enheder profilerne gælder for

Panel Assistant låser aldrig bootloadere op, kører aldrig EDL-loadere og flasher aldrig systempartitioner. Profilerne gælder kun, når ejeren allerede har klargjort sin egen enhed med Android Things 8.1 `userdebug` (`OIMK` / `OIMC`) eller fællesskabets fulde AOSP-system (`ivy-aosp81`). Låst fabriksfirmware understøttes ikke.

<a id="screen-off-and-wake-behaviour"></a>

## Skærmslukning og vækning

På Android Things-builds med `OIMK` og `OIMC` afviser `PowerManagerService` alle anmodninger om dvale (`goToSleep()` og `lockNow()`). Hvis strømmen til Himax MIPI-DSI-skærmen på `amber` og `blueberry` afbrydes, kan skærmen heller ikke vækkes ved berøring. Begge fællesskabsprofiler bruger derfor `brightness-zero`. Bagbelysningen bliver helt mørk ved lysstyrke `0`. Et sort fuldskærmsoverlay holder berøringsfunktionen aktiv, så skærmen kan vækkes ved et tryk. På 7-tommersmodellen med fællesskabets fulde AOSP (`ivy-aosp81`) kan ejeren vælge almindelig Android-dvale, hvis vedkommende vil ændre metoden lokalt.

<a id="keep-list-and-package-disable-recommendations"></a>

## Pakker, du skal beholde eller kan deaktivere

Begge profiler har valgfrie og anbefalede poster til deaktivering af ubrugte Google- og Android Things-pakker til brugerflade og telemetri. Producentens baggrundstjeneste til hardware forbliver aktiv.

- **Deaktivér aldrig `com.google.android.things.sparrow.oem`.** På Android Things-builds med `OIMK` og `OIMC` indeholder `sparrow.oem` PIO-driveren i Android Things-brugermiljøet til omgivelseslyssensoren (herunder VCNL4200 på `ivy`) og de fysiske lydstyrkeknapper. Deaktiverer du pakken, holder lysmåling og lydstyrkeknapper op med at virke. På `OIMK` skal du også beholde `com.google.assistant.gallium.client.androidthingshost`.
- **Kan deaktiveres på `amber` / `blueberry` (`OIMK`).** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` og `com.google.android.things.customcheckin`.
- **Kan deaktiveres på `ivy` (`OIMC`).** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` og `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Hardwarenoter og kendte særtræk

- **Skeln mellem 8 tommer (`amber`) og 10 tommer (`blueberry`).** Ejere kører ofte 10-tommersmodellens `blueberry`-`OIMK`-image på en 8-tommers `amber`. Derfor kan `ro.oem.product.model` være `Lenovo Smart Display 10` på begge. Profilen matcher `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` og `ro.oem.product.brand=Lenovo`. Det udelukker `iot_msm8x53_som`-enheder fra andre producenter. Den skelner mellem 8 og 10 tommer ved hjælp af den fysiske skærmopløsning (`800×1280` eller `1200×1920`).
- **Japansk M10-variant uden højttalerlyd.** `SD-X501F` (M10 til Japan) kombinerer `blueberry`-printkortet med en 8-tommers skærm og mangler højttalerforstærkeren. Den variant kan ikke afspille lyd via højttaleren.
- **Mikrofonforstærkning på `amber` / `blueberry` (`mixer_paths.xml`).** Fabriksudgaven af `/system/etc/mixer_paths.xml` angiver ikke `DEC1 Volume` og `DEC2 Volume` for `speaker-dmic-endfire-TERT_MI2S_TX`. Standarden på 0 dB er for lav til aktiveringsord og taleoptagelse med Assist. Ejere, der vil optage tale på et `userdebug`-build, skal tilføje `DEC1 Volume=108` og `DEC2 Volume=108` i `/system/etc/mixer_paths.xml`.
- **Rent 32-bit `armeabi-v7a`-brugermiljø og betroede TLS-certifikater.** `ro.product.cpu.abilist64` er tom på alle tre modeller, så 64-bit `arm64-v8a`-APK'er og platformspecifikke pakker kan ikke køre. Systemets WebView kan kun opgraderes til `armeabi-v7a`-udgaver af `com.android.webview` op til Chromium 138 på Android 8.1 (API 27). Alternativt kan du bruge den indbyggede renderer til `armeabi-v7a`. Systemets rodcertifikatlager har `ISRG Root X1` (`6187b673.0`), men mangler `ISRG Root X2` (`8794b4e3.0`). En reverse proxy med Let's Encrypt-certifikat bør derfor sende standardcertifikatet med kæde til `ISRG Root X1`.
- **Skærmtastatur og tidszonedatabase.** På 10-tommers `SD-X701B` med `OIMK` vises Lenovos skærmtastatur muligvis ikke. Brug en anden IME, eller sæt Wi-Fi op via ADB. Fabriksudgaverne af `OIMK` (2021) og `OIMC` (2019) har fastlåste `/system/usr/share/zoneinfo/tzdata`-filer. Det kan give en times afvigelse ved sommertid, medmindre ejeren opdaterer filerne.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåden i fællesskabskataloget](/da/reference/profiles/community/) for at importere enten `community-lenovo-smart-display-8-10.yaml` eller `community-lenovo-smart-display-7.yaml` fra [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (tilgængelige i Panel Assistant 1.1). Kontrollér, at forhåndsvisningen passer til din enheds oplysninger, og aktivér profilen, mens du kan se og betjene panelet.
