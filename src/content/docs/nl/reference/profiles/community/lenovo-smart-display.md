---
title: Lenovo Smart Display 7, 8 en 10
description: Communityprofielen voor de Lenovo Smart Display 7 (ivy), 8 (amber) en 10 (blueberry) die door de eigenaar zijn ingericht.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Deze profielen werken alleen op schermen waarop de eigenaar al een `userdebug`-build van Android Things 8.1 heeft geïnstalleerd. De vergrendelde fabriekssoftware wordt niet ondersteund en geen van beide profielen past erbij. Panel Assistant ontgrendelt of flasht deze schermen niet.

De profielen zijn gebaseerd op firmwareanalyse en zijn niet op hardware getest. De paneelapp selecteert ze nooit automatisch.

<a id="import-the-profile"></a>

## Het profiel importeren

Voor beide profielen heb je Panel Assistant 1.1 nodig.

1. Vergelijk de apparaatgegevens van je paneel met de rij **Alles moet overeenkomen** hieronder. Negeer verschillen tussen hoofdletters en kleine letters. De knop **Controleren** in stap 3 controleert dit niet.

   Op de [communitypagina](/nl/reference/profiles/community/#trying-a-community-profile-safely) lees je waar je de belangrijkste gegevens vindt. Voer voor `oem_product_name` de opdracht `adb shell getprop ro.oem.product.name` uit.

2. Download het bestand voor je model uit [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Volg de [stappen voor communityprofielen](/nl/reference/profiles/community/#trying-a-community-profile-safely) om het te importeren.
4. Activeer het profiel alleen terwijl je het paneel kunt zien en aanraken.

<a id="models-and-match-rules"></a>

## Modellen en herkenningsregels

|                         | Smart Display 8 (`amber`) en 10 (`blueberry`)                                                                                                                                                                  | Smart Display 7 (`ivy`)                                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielbestand          | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                     | `community-lenovo-smart-display-7.yaml`                                                                                                               |
| Modelnummers            | `SD-8501F` (8 inch), `SD-X701B` / `SD-X701F` (10 inch)                                                                                                                                                         | `CD-17302F` (7 inch)                                                                                                                                  |
| Alles moet overeenkomen | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` of `sd-x701f` + `build_display` begint met `oimk` + `build_type: userdebug` of `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` begint met `oimc` + `build_type: userdebug` of `eng` |
| Chip                    | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                 | MediaTek `MT8167S` (`mt8516`-bord)                                                                                                                    |
| Android                 | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                            | Android Things 8.1 (`OIMC`, API 27)                                                                                                                   |
| Scherm                  | 800×1280 (8,0 inch) of 1200×1920 (10,1 inch)                                                                                                                                                                   | 600×1024 (7,0 inch)                                                                                                                                   |

Voor alle drie de modellen geldt:

- **Apps:** alleen 32-bits `armeabi-v7a`.
- **Lichtsensor:** `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (VCNL4200 op de 7).
- **Scherm uit:** de firmware weigert de normale slaapstand, dus gebruikt het profiel `brightness-zero`. De achtergrondverlichting gaat helemaal uit. Tik op het scherm om het te wekken. Als je op de 8 en 10 de stroom naar het scherm uitschakelt, werkt wekken door aanraking ook niet meer.
- **WebView:** alleen `com.android.webview`, tot en met Chromium 138.

Een model van 8 inch kan zich identificeren als `Lenovo Smart Display 10`. Voor beide schermformaten geldt hetzelfde profiel.

Twee versies voldoen niet aan de herkenningsregels:

- **Japanse M10 (`SD-X501F`):** kan geen geluid via een luidspreker afspelen.
- **Smart Display 7 met `ivy-aosp81`:** je hebt een eigen kopie van het profiel nodig. Pas de herkenningsregels, de manier waarop het scherm wordt uitgeschakeld, het pakketadvies en de WebView-limiet aan deze build aan. Deze build ondersteunt de standaardslaapstand van Android.

<a id="packages-you-can-disable"></a>

## Pakketten die je kunt uitschakelen

Schakel `com.google.android.things.sparrow.oem` nooit uit. Zonder dit pakket werken de lichtsensor en de volumeknoppen niet meer. Laat op de 8 en 10 ook `com.google.assistant.gallium.client.androidthingshost` ingeschakeld.

Veilig uit te schakelen op alle drie de modellen:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Alleen veilig uit te schakelen op bepaalde modellen:

- **Smart Display 8 en 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` en `com.google.assistant.core`

<a id="known-problems"></a>

## Bekende problemen

- **Verouderde WebView:** [werk de WebView bij](/nl/hardware/guides/update-the-webview/). De ingebouwde renderer van de app gebruikt deze ook. In die handleiding staat geen build waarvan de werking op deze schermen is bevestigd.
- **Let's Encrypt-certificaten:** `ISRG Root X2` ontbreekt op het systeem. Een reverse proxy hoort het standaardcertificaat met een keten naar `ISRG Root X1` aan te bieden.
- **Microfoon te zacht voor spraakbediening op de 8 en 10:** bewerk `/system/etc/mixer_paths.xml`. Voeg `DEC1 Volume=108` en `DEC2 Volume=108` toe aan `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Geen schermtoetsenbord:** op de 10-inch `SD-X701B` met `OIMK` verschijnt het toetsenbord van Lenovo soms niet. Gebruik een andere toetsenbordapp of stel wifi in via ADB.
- **Klok wijkt een uur af:** de zomertijd kan verkeerd zijn ingesteld totdat je `/system/usr/share/zoneinfo/tzdata` bijwerkt.
