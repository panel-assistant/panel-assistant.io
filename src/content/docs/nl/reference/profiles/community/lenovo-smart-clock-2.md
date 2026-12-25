---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Zo probeer je het communityprofiel voor de Lenovo Smart Clock 2 (CD-24502F, Helios) met standaard-Android 10 Go.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Gebruik dit communityprofiel op een Lenovo Smart Clock 2 (`LenovoCD-24502F`, moederbord `Helios`) die je zelf al hebt voorbereid. Het profiel is gebaseerd op de standaardfirmware `1.2.2`. Het project heeft het niet op een echte klok getest.

Panel Assistant levert geen hulpmiddelen om de klok te ontgrendelen of te flashen. USB-gegevens worden via de magnetische dockcontacten overgedragen. Er is geen USB-poort. De klok heeft geen roottoegang, frontcamera, relais of Zigbee- of Thread-radio.

<a id="first-activation"></a>

## Eerste activering

1. Zorg dat je bij de klok kunt en volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/#trying-a-community-profile-safely) om `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` te importeren, te controleren en te activeren. Hiervoor heb je Panel Assistant 1.1 nodig. De [catalogus](/nl/reference/profiles/community/#catalogue) bevat een link naar de map met het bestand.
2. Controleer na de herstart of de pagina Profielen `Unofficial Lenovo Smart Clock 2 (CD-24502F)` als actief toont en niet Generiek.
3. Controleer zowel via de paneelinterface als via Home Assistant of je het scherm kunt dimmen, uitschakelen en weer activeren.
4. Controleer of de licht- en nabijheidsmetingen veranderen. Test daarna de volumeknoppen en de schuifschakelaar achterop die de microfoon dempt.
5. Oefen eerst met terugschakelen voordat je de klok onbeheerd achterlaat. Kies op de pagina Profielen onder **Je panelen** de optie **Automatisch**, controleer of het profiel verandert en kies daarna opnieuw dit profiel.

De optie **Terug naar het laatste werkende profiel** onder **Herstel** is niet beschikbaar zolang er een profiel voor de klok is gekozen. Kies in plaats daarvan **Automatisch**.

<a id="webview-and-memory"></a>

## WebView en geheugen

Werk de WebView van het systeem, `com.android.webview`, bij met een 32-bits build voor `armeabi-v7a`. De standaardversie is verouderd. Vermijd oudere Bromite-builds, want die hebben regressies bij het gebruik van reverse proxy’s.

De ingebouwde renderer gebruikt dezelfde WebView en heeft de update dus ook nodig. Het project heeft nog niet bevestigd welke build of installatiemethode op deze klok werkt.

Houd dashboards licht, bijvoorbeeld met een klok voor op je nachtkastje of compacte tegelkaarten die op het scherm van 480×800 passen. Met 1 GB RAM kan Android apps sluiten als je een zwaar dashboard gebruikt of naast een dashboard ook een camerastream weergeeft.

<a id="vendor-packages"></a>

## Pakketten van de fabrikant

Als je Panel Assistant als launcher gebruikt, kun je de volgende standaardpakketten veilig uitschakelen:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-ontvanger)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) en `com.tonly.helios.ota` (`AsseccoryOTA`, OTA-updates voor het dock)

Laat `com.google.oem` ingeschakeld, tenzij je hebt vastgesteld dat je klok het niet gebruikt.

<a id="hardware-and-software"></a>

## Hardware en software

|                               |                                                                                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielvingerafdruk           | model `lenovocd-24502f`                                                                                                                                         |
| SoC                           | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                |
| Android                       | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                        |
| ABI van de gebruikersomgeving | Uitsluitend 32-bits `armeabi-v7a` (`ro.product.cpu.abilist64` is leeg). Apps voor `arm64-v8a` kunnen niet draaien                                               |
| Scherm                        | 480×800 WVGA, 4,0 inch, `ro.sf.lcd_density=240`                                                                                                                 |
| RAM                           | 1 GB (`low_ram`)                                                                                                                                                |
| Root                          | Geen (`su_form: none`, `app_can_su: false`)                                                                                                                     |
| Sensoren                      | Android-sensoren voor omgevingslicht en nabijheid met twee bronnen (`stk3x1x` / `ltr559`), plus een accelerometer voor tikken en sluimeren (`mc3416` / `da213`) |
| Fysieke bediening             | Volumeknoppen voor harder en zachter en een schuifschakelaar achterop om de microfoon te dempen (actief bij laag signaal) (`KEY_MICMUTE`, toetscode 248)        |
| Camera / relais / radio’s     | Geen frontcamera (`camera: false`), geen ingebouwde relais en geen Zigbee- of Thread-radio                                                                      |
| Scherm uit                    | Standaard `brightness-zero` (standaard-Android 10 Go ondersteunt ook de gewone slaapstand)                                                                      |

De certificaatopslag van het systeem bevat `ISRG Root X1` (`6187b673.0`), maar geen `ISRG Root X2` (`8794b4e3.0`).
