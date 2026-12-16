---
title: JBL Link View (opal)
description: Hardware- en installatiegegevens bij het communityprofiel dat alleen via import beschikbaar is voor door de eigenaar ingerichte JBL Link View-apparaten (opal) met Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Dit communityprofiel is uitsluitend via import beschikbaar. Het is gebaseerd op statische analyse van firmware voor een door de eigenaar ingerichte JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`). Het project levert het profiel niet mee, selecteert het niet automatisch en heeft het niet op hardware gevalideerd. Panel Assistant levert geen hulpmiddelen voor het ontgrendelen van bootloaders, EDL of flashen.
:::

De JBL Link View (`opal`) is een slim scherm van 8,0 inch voor op een tafel of aanrecht. Het heeft twee stereoluidsprekers van 10 W en een 5 MP-camera aan de voorkant achter een fysieke schuifafdekking. Het apparaat draait Android Things 8.1.0 (`OIMK.211005.001`) op een Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) met een uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving.

|                               |                                                                                                                                                                                                    |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielvingerafdruk           | model `iot_msm8x53_som`, apparaat `msm8x53_som` en `ro.oem.product.brand` `jbl`                                                                                                                    |
| SoC                           | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), acht Cortex-A53-kernen                                                                                                                            |
| Android                       | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                   |
| ABI van de gebruikersomgeving | Uitsluitend 32-bits `armeabi-v7a` (`ro.product.cpu.abilist64` is leeg)                                                                                                                             |
| Scherm                        | 800×1280 MIPI-DSI, liggend, 8,0 inch, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                                   |
| Root                          | Niet nodig (`su_form: none`, `app_can_su: false`)                                                                                                                                                  |
| Sensoren                      | Android-omgevingslicht (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                      |
| Camera / audio                | 5 MP-camera aan de voorkant met privacyafdekking in de schermrand, twee digitale microfoons en twee stereoluidsprekers van 10 W (opname wordt pas opgegeven nadat die op echte hardware is getest) |
| Relais / radio’s              | Geen ingebouwde relais en geen Zigbee- of Thread-radio                                                                                                                                             |
| Scherm uit                    | `brightness-zero` (helderheid `0` plus een beeldvullende zwarte laag met wekken door aanraking)                                                                                                    |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Het merk onderscheiden op `iot_msm8x53_som`

De JBL Link View heeft dezelfde waarden `ro.product.model=iot_msm8x53_som` en `ro.product.device=msm8x53_som` als Lenovo Smart Display 8 en 10 (`amber` / `blueberry`). Naast beide basiseigenschappen vereist het profiel `ro.oem.product.brand=JBL`. Daardoor komt het nooit overeen met een Lenovo Smart Display of een merkloos `iot_msm8x53_som`-bord.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Eigenaardigheden van Android Things `OIMK` en te behouden pakketten

- **Scherm uit:** `OIMK.211005.001` weigert de standaard Android-aanroepen `PowerManager.goToSleep()` en `lockNow()`. Om het scherm uit te schakelen gebruikt het profiel achtergrondverlichting op `0`, een beeldvullende zwarte laag en wekken door aanraking (`brightness-zero`).
- **Laat `com.google.android.things.sparrow.oem` ingeschakeld.** Dit pakket bevat het Android Things PIO-stuurprogramma in de gebruikersomgeving voor de omgevingslichtsensor en fysieke knoppen. Als je `sparrow.oem` uitschakelt, werkt de omgevingslichtsensor niet meer.
- **Versterking voor de twee digitale microfoons in `mixer_paths.xml`:** In de standaardversie van `/system/etc/mixer_paths.xml` ontbreken `DEC1 Volume` en `DEC2 Volume` bij `speaker-dmic-endfire-TERT_MI2S_TX`. Daardoor blijft de opnameversterking op 0 dB, te zacht voor een activeringswoord of Assist-spraakbediening. Op een door de eigenaar ingerichte `userdebug`-installatie moet je `DEC1 Volume=108` en `DEC2 Volume=108` toevoegen om bruikbare versterking te krijgen.
- **`tzdata` uit 2021:** De standaardversie van `/system/usr/share/zoneinfo/tzdata` bevat de regels uit 2021. In regio’s die daarna de zomertijdregeling hebben gewijzigd, kan de weergegeven tijd een uur afwijken totdat de eigenaar de gegevens bijwerkt.

<a id="webview-and-tls-trust"></a>

## WebView en TLS-vertrouwen

De gebruikersomgeving is uitsluitend 32-bits `armeabi-v7a` en `config_webview_packages.xml` staat op API 27 alleen `com.android.webview` toe. De standaard AOSP-`com.android.webview` is verouderd. De systeemopslag voor CA’s bevat `ISRG Root X1` (`6187b673.0`), maar geen `ISRG Root X2` (`8794b4e3.0`). Werk `com.android.webview` voor `armeabi-v7a` en API 27 bij (tot Chromium 138) of gebruik de ingebouwde renderer voor `armeabi-v7a`.

<a id="first-activation"></a>

## Eerste activering

Volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/) om `docs/profiles/unofficial/community-jbl-link-view.yaml` (in Panel Assistant 1.1) te importeren, te valideren en te activeren terwijl iemand het scherm kan zien en aanraken. Na herstart:

1. Controleer of de pagina Profielen `Unofficial JBL Link View (opal)` als actief toont en de app niet terugvalt op Generic.
2. Controleer of je de helderheid kunt dimmen, het scherm met `brightness-zero` kunt uitschakelen en het door aanraking kunt wekken. Gebruik hiervoor zowel de paneelinterface als Home Assistant.
3. Controleer of de metingen reageren op veranderingen in het omgevingslicht (en of `com.google.android.things.sparrow.oem` ingeschakeld blijft).
4. Probeer **Terugdraaien** voordat je zonder toezicht op het profiel vertrouwt.
