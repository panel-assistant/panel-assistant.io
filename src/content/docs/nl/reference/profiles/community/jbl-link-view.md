---
title: JBL Link View (opal)
description: Importeer en controleer het communityprofiel voor een JBL Link View (opal) met Android Things 8.1 die je zelf hebt ingericht.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Gebruik dit communityprofiel op een JBL Link View (`opal`) die je zelf al hebt voorbereid. Vermelding in de catalogus betekent niet dat de paneelapp werkt op het scherm zoals het wordt geleverd. Panel Assistant levert geen hulpmiddelen voor ontgrendelen of flashen.

Het profiel is gebaseerd op statische analyse van firmware `OIMK.211005.001`. Het project heeft het niet op hardware getest.

<a id="try-the-profile"></a>

## Het profiel uitproberen

Doe dit terwijl iemand het scherm kan zien en aanraken.

1. Volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/#trying-a-community-profile-safely) om `community-jbl-link-view.yaml` te importeren, te valideren en te activeren. Download het bestand uit [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Je hebt hiervoor Panel Assistant 1.1 nodig.
2. De paneelapp start opnieuw. Controleer of de pagina Profielen `Unofficial JBL Link View (opal)` als actief toont en de app niet is teruggevallen op Generic.
3. Controleer of je het scherm kunt dimmen, uitschakelen en met een tik kunt wekken. Doe dit zowel via de paneelinterface als via Home Assistant.
4. Controleer of de meetwaarden veranderen met het omgevingslicht. Schakel `com.google.android.things.sparrow.oem` nooit uit. Dit pakket stuurt de lichtsensor en de fysieke knoppen aan.
5. Test of je de wijziging ongedaan kunt maken voordat je het paneel onbeheerd achterlaat. Kies op de pagina Profielen onder **Je panelen** de optie **Automatisch**, controleer of het profiel verandert en kies daarna opnieuw dit profiel.

<a id="update-webview"></a>

## WebView bijwerken

Werk de verouderde standaardversie van WebView bij. De ingebouwde renderer gebruikt die ook. Gebruik een `armeabi-v7a`-build van `com.android.webview` voor API 27. Deze firmware accepteert geen ander pakket. Chromium 138 is de nieuwste versie die dit profiel toestaat.

De systeemcertificaten bevatten `ISRG Root X1` (`6187b673.0`), maar geen `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Bekende problemen

- **Te stille microfoons:** bij levering zijn ze te stil voor een activeringswoord of Assist-spraakbediening. Voeg op een `userdebug`-installatie `DEC1 Volume=108` en `DEC2 Volume=108` toe aan `speaker-dmic-endfire-TERT_MI2S_TX` in `/system/etc/mixer_paths.xml`.
- **Onjuiste tijd:** `/system/usr/share/zoneinfo/tzdata` dateert uit 2021. Werk het bestand bij als de zomertijdregeling in je regio sindsdien is gewijzigd, anders kan de klok een uur afwijken.

<a id="hardware-and-profile-facts"></a>

## Hardware- en profielgegevens

|                               |                                                                                                                                                                                                             |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielvingerafdruk           | model `iot_msm8x53_som`, apparaat `msm8x53_som` en `ro.oem.product.brand` `jbl`                                                                                                                             |
| Geen overeenkomst met         | Lenovo Smart Display 8 en 10 (`amber` / `blueberry`) of een merkloos `iot_msm8x53_som`-bord                                                                                                                 |
| SoC                           | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), acht Cortex-A53-kernen                                                                                                                                     |
| Android                       | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                            |
| ABI van de gebruikersomgeving | Uitsluitend 32-bits `armeabi-v7a` (`ro.product.cpu.abilist64` is leeg)                                                                                                                                      |
| Scherm                        | 800×1280 MIPI-DSI, liggend, 8,0 inch, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                                            |
| Root                          | Niet nodig (`su_form: none`, `app_can_su: false`)                                                                                                                                                           |
| Sensoren                      | Android-omgevingslichtsensor (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                         |
| Camera / audio                | 5 MP-camera aan de voorkant met privacyschuifje, twee microfoons en twee stereoluidsprekers van 10 W (opnamen met de camera en microfoons worden pas als ondersteund vermeld na een test op echte hardware) |
| Relais / radio’s              | Geen relais, Zigbee of Thread                                                                                                                                                                               |
| Scherm uit                    | `brightness-zero`: achtergrondverlichting op `0` plus een laag om het scherm met een tik te wekken, omdat de firmware de slaapstand van Android weigert                                                     |
