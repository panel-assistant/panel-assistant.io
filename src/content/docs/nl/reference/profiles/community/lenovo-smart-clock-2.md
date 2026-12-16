---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Hardware- en installatiegegevens bij het communityprofiel dat alleen via import beschikbaar is voor de Lenovo Smart Clock 2 (CD-24502F, Helios) met standaard-Android 10 Go.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Dit communityprofiel is uitsluitend via import beschikbaar en komt voort uit statische analyse van de standaardfirmware van de Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Het project levert het profiel niet mee, selecteert het niet automatisch en heeft het niet op hardware gevalideerd. Panel Assistant levert geen hulpmiddelen voor het ontgrendelen van bootloaders, BROM/EDL of flashen.
:::

De Lenovo Smart Clock 2 (`LenovoCD-24502F`, bord `Helios`) is een slimme klok van 4,0 inch voor op tafel of aan het bed. Hij draait standaard-Android 10 Go (`QP1A.190711.020`, `ro.config.low_ram=true`) met 1 GB RAM en een uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving. De behuizing heeft geen USB-poort. USB-data loopt via de veercontacten voor het magnetische dock aan de achterkant. Omdat de standaardfirmware (`user/release-keys`) geen `su` biedt, is het profiel uitsluitend bedoeld voor een door de eigenaar ingerichte launcher- en kioskconfiguratie zonder root.

|                               |                                                                                                                                                             |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielvingerafdruk           | model `lenovocd-24502f`                                                                                                                                     |
| SoC                           | MediaTek MT8167S (`mt8167s-som`)                                                                                                                            |
| Android                       | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                    |
| ABI van de gebruikersomgeving | Uitsluitend 32-bits `armeabi-v7a` (`ro.product.cpu.abilist64` is leeg)                                                                                      |
| Scherm                        | 480×800 WVGA, 4,0 inch, `ro.sf.lcd_density=240`                                                                                                             |
| RAM                           | 1 GB (`low_ram`)                                                                                                                                            |
| Root                          | Geen (`su_form: none`, `app_can_su: false`)                                                                                                                 |
| Sensoren                      | Android-omgevingslicht en nabijheid met twee mogelijke bronnen (`stk3x1x` / `ltr559`), plus een accelerometer voor tikken en sluimeren (`mc3416` / `da213`) |
| Fysieke bediening             | Volume omhoog en omlaag en een actief-lage schuifschakelaar achterop om de microfoon te dempen (`KEY_MICMUTE`, toetscode 248)                               |
| Camera / relais / radio’s     | Geen frontcamera (`camera: false`), geen ingebouwde relais en geen Zigbee- of Thread-radio                                                                  |
| Scherm uit                    | `brightness-zero` (behoudende standaardinstelling; standaard-Android 10 Go ondersteunt ook de gewone Android-slaapstand)                                    |

<a id="memory-webview-and-tls-trust"></a>

## Geheugen, WebView en TLS-vertrouwen

Met 1 GB RAM en de geheugenbeperkingen van Android 10 Go kan het systeem processen beëindigen bij geheugentekort, bijvoorbeeld door zware Home Assistant-dashboards of gelijktijdig gebruik van WebView en camerastreaming. Houd het dashboard licht, bijvoorbeeld met een nachtkastklok of compacte tegelkaarten die op het scherm van 480×800 passen.

Alle APK’s, bundels van de ingebouwde renderer en native hulpprogramma’s moeten uitvoerbare bestanden voor `armeabi-v7a` bevatten. 64-bits `arm64-v8a`-bestanden kunnen niet draaien. De standaard AOSP-`com.android.webview` op API 29 is verouderd. De systeemopslag voor CA’s bevat `ISRG Root X1` (`6187b673.0`), maar geen `ISRG Root X2` (`8794b4e3.0`). Werk `com.android.webview` voor `armeabi-v7a` bij (vermijd oudere Bromite-builds met problemen bij reverse proxy’s) of gebruik de ingebouwde renderer voor `armeabi-v7a`.

<a id="vendor-packages"></a>

## Pakketten van de fabrikant

Als de eigenaar Panel Assistant als launcher kiest, kun je de volgende standaardpakketten veilig uitschakelen of beperken:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-ontvanger)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` en `AsseccoryOTA` (OTA-updates voor het dock)

Laat `com.google.oem` ingeschakeld, tenzij je hebt vastgesteld dat het doelapparaat het niet gebruikt.

<a id="first-activation"></a>

## Eerste activering

Volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/) om `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (in Panel Assistant 1.1) te importeren, te valideren en te activeren terwijl iemand de klok kan zien en aanraken. Na herstart:

1. Controleer of de pagina Profielen `Unofficial Lenovo Smart Clock 2 (CD-24502F)` als actief toont en de app niet terugvalt op Generic.
2. Controleer via zowel de paneelinterface als Home Assistant of dimmen, het scherm uitschakelen en wekken werken.
3. Controleer of de licht- en nabijheidsmetingen reageren op echte veranderingen. Test ook de volumeknoppen en de schuifschakelaar achterop die de microfoon dempt.
4. Probeer **Terugdraaien** voordat je zonder toezicht op het profiel vertrouwt.
