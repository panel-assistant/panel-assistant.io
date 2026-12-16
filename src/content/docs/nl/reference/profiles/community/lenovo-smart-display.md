---
title: Lenovo Smart Display 7, 8 en 10
description: Onderbouwing voor de afzonderlijke communityprofielen voor door de eigenaar ingerichte Lenovo Smart Display 7 (ivy), 8 (amber) en 10 (blueberry).
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Deze communityprofielen zijn uitsluitend via import beschikbaar en komen voort uit statische firmwareanalyse van door de eigenaar ingerichte Android Things 8.1-builds (`OIMK` / `OIMC`) van het type `userdebug`. Ze blijven binnen de afzonderlijke communitycategorie. Het project levert ze niet mee, selecteert ze niet automatisch en heeft ze niet op hardware gevalideerd. Panel Assistant levert geen hulpmiddelen voor het ontgrendelen van bootloaders, EDL of flashen. Inrichting, herstel en ROM-onderhoud vallen buiten het project.
:::

De Lenovo-schermen met Android Things waarvan de clouddienst niet meer wordt onderhouden, vallen in twee hardwarefamilies. Beide gebruiken Android 8.1 (API 27) met een uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving en randapparatuur die werkt zoals op Android Things. De 8- en 10-inch modellen (`amber` en `blueberry`) hebben een Qualcomm Snapdragon 624. Het 7-inch model (`ivy`) heeft een MediaTek MT8167S.

|                     | Smart Display 8 (`amber`) en 10 (`blueberry`)                                                                                                                                           | Smart Display 7 (`ivy`)                                                                                                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profielbestand      | `community-lenovo-smart-display-8-10.yaml` (in Panel Assistant 1.1, onder [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (in Panel Assistant 1.1, onder [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Modelnummers        | `SD-8501F` (8 inch), `SD-X701B` / `SD-X701F` (10 inch), `SD-X501F` (M10 Japan, geen luidsprekerversterker)                                                                              | `CD-17302F` (7 inch)                                                                                                                                                                 |
| Profielvingerafdruk | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                          | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, of `oem_product_name: cd-17302f`, of `model: cd-17302f`                                                                              |
| SoC                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                          | MediaTek `MT8167S` (`mt8516`-bord)                                                                                                                                                   |
| Android / ABI       | Android Things 8.1 (`OIMK`, API 27, `userdebug`); alleen `armeabi-v7a`                                                                                                                  | Android Things 8.1 (`OIMC`, API 27, `userdebug`) of de communitybuild `ivy-aosp81`; alleen `armeabi-v7a`                                                                             |
| Scherm              | 800×1280 (8,0 inch, `amber`) of 1200×1920 (10,1 inch, `blueberry`)                                                                                                                      | 600×1024 (7,0 inch, `ivy`)                                                                                                                                                           |
| Omgevingslicht      | Android `TYPE_LIGHT` via `com.google.android.things.sparrow.oem`                                                                                                                        | VCNL4200 `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (`OIMC`) of het `ivy-aosp81`-stuurprogramma                                                                        |
| Scherm uit          | `brightness-zero` (achtergrondverlichting op 0 en zwarte laag met wekken door aanraking)                                                                                                | `brightness-zero` op `OIMC`; gewone Android-slaapstand beschikbaar op `ivy-aosp81`                                                                                                   |
| WebView / TLS       | Alleen `com.android.webview` (`armeabi-v7a`, tot Chromium 138) of de ingebouwde renderer; `ISRG Root X1` aanwezig, `ISRG Root X2` ontbreekt                                             | Alleen `com.android.webview` (`armeabi-v7a`, tot Chromium 138) of de ingebouwde renderer; `ISRG Root X1` aanwezig, `ISRG Root X2` ontbreekt                                          |

<a id="scope-and-owner-provisioned-boundary"></a>

## Toepassingsgebied en inrichting door de eigenaar

Panel Assistant ontgrendelt nooit bootloaders, voert geen EDL-loaders uit en flasht geen systeempartities. Deze profielen zijn uitsluitend bedoeld voor eigenaren die op hun eigen hardware al een `userdebug`-versie van Android Things 8.1 (`OIMK` / `OIMC`) of de volledige AOSP-communitybuild `ivy-aosp81` hebben geïnstalleerd. De vergrendelde fabrieksfirmware wordt niet ondersteund.

<a id="screen-off-and-wake-behaviour"></a>

## Scherm uitschakelen en wekken

Op Android Things-builds `OIMK` en `OIMC` weigert `PowerManagerService` alle verzoeken om naar slaapstand te gaan (`goToSleep()` en `lockNow()`). Als het Himax MIPI-DSI-scherm op `amber` en `blueberry` geen stroom meer krijgt, werkt wekken door aanraking ook niet meer. Beide communityprofielen gebruiken daarom `brightness-zero`. Instellen van de achtergrondverlichting op `0` maakt het scherm volledig donker, terwijl een beeldvullende zwarte laag aanraakbediening actief houdt zodat je het scherm met een tik kunt wekken. Eigenaars die de volledige AOSP-communitybuild (`ivy-aosp81`) op het 7-inch model draaien, kunnen de gewone Android-slaapstand gebruiken als ze die route lokaal willen kiezen.

<a id="keep-list-and-package-disable-recommendations"></a>

## Pakketten behouden of uitschakelen

Beide profielen bevatten optionele en aanbevolen instellingen om ongebruikte shell- en telemetriepakketten van Google en Android Things uit te schakelen. De OEM-daemon voor randapparatuur blijft actief.

- **Schakel `com.google.android.things.sparrow.oem` nooit uit.** In Android Things-builds `OIMK` en `OIMC` bevat `sparrow.oem` het PIO-stuurprogramma in de gebruikersomgeving voor de omgevingslichtsensor (waaronder de VCNL4200 op `ivy`) en de fysieke volumeknoppen. Uitschakelen legt de lichtsensor en fysieke volumetoetsen stil. Laat op `OIMK` ook `com.google.assistant.gallium.client.androidthingshost` ingeschakeld.
- **Veilig uit te schakelen op `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` en `com.google.android.things.customcheckin`.
- **Veilig uit te schakelen op `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` en `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Hardwaregegevens en bekende eigenaardigheden

- **8-inch (`amber`) en 10-inch (`blueberry`) onderscheiden:** Eigenaars gebruiken vaak het 10-inch `blueberry`-image met `OIMK` op 8-inch `amber`-apparaten. Daardoor geeft `ro.oem.product.model` op beide `Lenovo Smart Display 10` terug. Het profiel vergelijkt `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` en `ro.oem.product.brand=Lenovo`. Het sluit daarmee niet-Lenovo-apparaten met `iot_msm8x53_som` uit en onderscheidt de 8- en 10-inch schermen aan hun fysieke resolutie (`800×1280` tegenover `1200×1920`).
- **Japanse M10-variant zonder luidsprekerweergave:** De `SD-X501F` (Japanse M10) combineert het `blueberry`-bord met een 8-inch scherm en heeft geen luidsprekerversterker. Op deze variant is afspelen via de luidspreker dus niet mogelijk.
- **Microfoonversterking op `amber` / `blueberry` (`mixer_paths.xml`):** De standaardversie van `/system/etc/mixer_paths.xml` stelt `DEC1 Volume` en `DEC2 Volume` niet in voor `speaker-dmic-endfire-TERT_MI2S_TX`. De standaardwaarde is 0 dB, te zacht voor het activeringswoord of spraakopname voor Assist. Als je spraak wilt opnemen met een `userdebug`-build, voeg dan `DEC1 Volume=108` en `DEC2 Volume=108` toe in `/system/etc/mixer_paths.xml`.
- **Uitsluitend 32-bits `armeabi-v7a` en TLS-vertrouwen:** `ro.product.cpu.abilist64` is op alle drie de modellen leeg. 64-bits `arm64-v8a`-APK’s en native bundels kunnen dus niet draaien. Updates voor de systeem-WebView op Android 8.1 (API 27) zijn beperkt tot `armeabi-v7a`-builds van `com.android.webview` tot en met Chromium 138. Je kunt ook de ingebouwde renderer voor `armeabi-v7a` gebruiken. De systeemopslag voor CA’s bevat `ISRG Root X1` (`6187b673.0`), maar geen `ISRG Root X2` (`8794b4e3.0`). Reverse proxy’s met Let's Encrypt-certificaten moeten het standaardcertificaat met een keten naar `ISRG Root X1` aanbieden.
- **IME en tijdzonedatabase:** Op 10-inch `SD-X701B`-apparaten met `OIMK` kan het schermtoetsenbord van Lenovo ontbreken. Gebruik een andere IME of stel wifi in via ADB. De standaardbuilds `OIMK` (2021) en `OIMC` (2019) hebben verouderde `/system/usr/share/zoneinfo/tzdata`-bestanden. De zomertijd kan daardoor een uur afwijken totdat de eigenaar de bestanden bijwerkt.

<a id="first-activation"></a>

## Eerste activering

Volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/) om `community-lenovo-smart-display-8-10.yaml` of `community-lenovo-smart-display-7.yaml` te importeren uit [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (beschikbaar in Panel Assistant 1.1). Controleer in het voorbeeld of de gegevens overeenkomen met je apparaat en activeer het profiel terwijl je het paneel kunt zien en aanraken.
