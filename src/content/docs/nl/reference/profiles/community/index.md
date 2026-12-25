---
title: Paneelprofielen van de community
description: Importeer een profiel van de community, vooral voor panelen zonder meegeleverd profiel, of schakel een camera in die een profiel niet vermeldt.
sidebar:
  label: Overzicht
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Zoek je paneel in de [catalogus](#catalogue), download het YAML-bestand en volg de stappen voor jouw versie. Staat je paneel er niet bij, dan kun je [zelf een profiel schrijven](/nl/reference/profiles/).

De paneel-app selecteert deze profielen nooit automatisch. Een profiel kan een aangepast paneel of één gemelde installatie beschrijven. Een vermelding betekent niet dat de paneel-app ha-paneld draait op het paneel zoals het wordt verkocht.

<a id="trying-a-community-profile-safely"></a>

## Een profiel van de community veilig uitproberen

Doe dit alleen als iemand het paneel kan zien en aanraken. Volg de [controlelijst voor profieltests](/nl/reference/profiles/testing/).

Lees de YAML voordat je die importeert. De vermelde firmware, wijzigingen en alle regels in één volledige [matchgroep](/nl/reference/profiles/format/#match) moeten overeenkomen met je paneel.

Open `http://<panel-ip>:8888/diag` om de waarden van je paneel te bekijken. Aan het einde van `Device` staat het model, gevolgd door de apparaatnaam tussen haakjes. `Firmware` is `build_display` en `ha-paneld` is de appversie. Voor een waarde met de naam `ro.…` in de catalogus voer je `adb shell getprop` uit, gevolgd door die naam.

<a id="released-panel-app-10"></a>

### Uitgebrachte paneel-app 1.0

1. Open de apparaatpagina van het paneel in Home Assistant, selecteer **Bezoeken** en open **Profiel**. Of open `http://<panel-ip>:8888/profiles` (standaardpoort).
2. Exporteer de actieve revisie en [maak een volledige paneelback-up](/nl/manage/updates-and-recovery/#make-a-backup).
3. Selecteer **Importeren** en daarna **YAML valideren**. Ga niet verder als de identiteit niet volledig overeenkomt, een vereiste driver ontbreekt of een onveilige invoertoewijzing wordt gemeld.
4. Selecteer **Revisie opslaan**.
5. Selecteer **Activeren**. De paneel-app start opnieuw op.
6. Controleer de actieve revisie en test daarna de bediening en de Home Assistant-entiteiten. Een geslaagde activering bewijst niet dat ze allemaal werken.
7. Test **Terugdraaien** voordat je het paneel onbeheerd achterlaat. Als de app niet goed opstart, kan die automatisch terugkeren naar het laatste werkende profiel.

Met **Automatische selectie gebruiken** keert het paneel terug naar het meegeleverde profiel of naar Generic als geen enkel profiel overeenkomt.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 met paneel-app 1.1

1. [Maak een volledige paneelback-up](/nl/manage/updates-and-recovery/#make-a-backup).

   Open in Home Assistant **Alle panelen** → **Profielen** en daarna het actieve profiel. Kopieer de volledige tekst en bewaar die bij de nieuwe YAML.

2. Selecteer **Nieuw profiel** en vervang de tekst in de editor door de nieuwe YAML.
3. Kies het paneel onder **Controleren op** en selecteer **Controleren**. Ga niet verder als een vereiste driver ontbreekt of een onveilige invoertoewijzing wordt gemeld.

   **Controleren** waarschuwt je niet als het profiel voor andere hardware is bedoeld. Vergelijk daarom zelf de matchregels met je paneel.

4. Selecteer **Profiel opslaan**. Als je in plaats daarvan een gedeeld profiel bewerkt, kunnen alle panelen waaraan het is toegewezen worden bijgewerkt.
5. Gebruik de knop **Uitproberen op** met de naam van je paneel. De paneel-app start opnieuw op.
6. Controleer welke revisie draait en test daarna de bediening en de Home Assistant-entiteiten. Een geslaagde activering bewijst niet dat ze allemaal werken.
7. Test of je kunt terugkeren voordat je het paneel onbeheerd achterlaat. Kies onder **Jouw panelen** voor **Automatisch** of het vorige profiel van het paneel.

Volg in beide versies [deze herstelstappen](/nl/reference/profiles/testing/#the-panel-is-dark-or-unresponsive) als het scherm donker wordt of niet meer reageert.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## De camera inschakelen op een paneel waarvan het profiel er geen vermeldt

Bij de meeste panelen met een werkende camera hoef je het profiel niet te wijzigen. Wordt de camera niet aangeboden, open dan de apparaatpagina van het paneel in Home Assistant, selecteer **Bezoeken** en daarna **Configureren**. De kaart Camera vermeldt een van deze redenen:

- **Het profiel onderdrukt de camera.** `hardware.camera: false` geeft aan dat een apparaat niet geschikt is om een ruimte in beeld te brengen, zoals een HDMI-captureapparaat. Verwijder de regel of stel de waarde in op `true` om de camera aan te bieden.
- **Android heeft geen camera gevonden.** Als het paneel er wel een heeft, stel dan `hardware.camera: true` in het profiel in.
- **Android heeft nog niet geantwoord.** Wacht enkele seconden en laad **Configureren** opnieuw.

Maak een kopie van het profiel, pas die aan en gebruik die op het paneel. Volg de [stappen voor 1.1](/nl/reference/profiles/#panel-assistant-11) of de [stappen voor 1.0](/nl/reference/profiles/#panel-app-10). De [formaatreferentie](/nl/reference/profiles/format/#platform-and-hardware) beschrijft `hardware.camera`.

Als je een camera vermeldt die het paneel niet heeft, mislukt het openen met de fout `no_camera_id`. Bij een uitgeschakeld scherm werkt de camera alleen als het paneel een werkende ledindicator heeft.

De camera blijft uit totdat je die inschakelt. Als je de camera via de Home Assistant-entiteit inschakelt, verschijnt er op het paneelscherm een verzoek om goedkeuring.

<a id="catalogue"></a>

## Catalogus

Dit zijn allemaal concepten. Bestanden zonder eigen link staan in [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) en vereisen Panel Assistant 1.1 met paneel-app 1.1.

Ontgrendelen, flashen en ROM-onderhoud vallen buiten het bestek van deze gids.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 en Echo Spot

Voor MT8163-apparaten waarop de eigenaar LineageOS 18.1 heeft geïnstalleerd. De standaardversie van Fire OS wordt niet ondersteund. Zoek je codenaam in de [modeltabel](/nl/hardware/panels/amazon/echo-show-5-gen2/#models) en lees daarna de [onderbouwing](/nl/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` en `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Het gekoppelde `cronos`-concept vereist paneel-app 1.1. Gebruik op 1.0 de [1.0-versie van het `cronos`-concept](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml). Die schakelt het scherm uit met `brightness-zero`.

De 1.0-versie controleert niet op LineageOS en verwacht dat apps roottoegang hebben. Alleen de exacte Android-modelnaam `AMZN Echo Show 5 (2nd Generation)` komt overeen.

In Panel Assistant 1.1 geldt voor alle drie de concepten het volgende:

- Ze vereisen `ro.product.system.device` en een LineageOS-buildidentiteit.
- Ze werken volledig zonder root via Android `AccessibilityService`, zonder `su` op appniveau.
- Ze schakelen het scherm standaard uit met `brightness-zero`.
- Ze verwachten geen nabijheidssensor op `rook`. De `OPT3001` meet alleen omgevingslicht.
- Ze staan alleen het uitlezen van de schakelaar van het privacyschuifje voor de camera van de Show 5/8 toe.

Het gekoppelde `cronos`-concept stelt ook `dashboard_zoom: 85` in.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 en S1 Pro

Voor apparaten die de eigenaar zelf heeft ingericht. Bij apparaten met de fabriekssoftware heeft de eigenaar geen toegang tot een ADB-instelling. Voor de inrichting is FEL (S1) of MediaTek BROM/fastboot (S1 Pro) nodig.

|                  | MagicPad S1                          | MagicPad S1 Pro                                 |
| ---------------- | ------------------------------------ | ----------------------------------------------- |
| Bestand          | `community-aqara-magicpad-s1.yaml`   | `community-aqara-magicpad-s1-pro.yaml`          |
| Model            | `lumi.controller.a4acn1`             | `lumi.controller.acn002` / `AIP10A`             |
| Processor        | Allwinner R311                       | MediaTek MT8788                                 |
| Android          | 8.1                                  | 9                                               |
| ABI              | Alleen `armeabi-v7a`                 | `arm64-v8a` + `armeabi-v7a`                     |
| Nabijheidssensor | Omgekeerde `Si1151` `TYPE_PROXIMITY` | Omgekeerde `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Radio            | UART `EFR32MG21` op `/dev/ttyS2`     | Geen Zigbee-radio                               |
| Relais           | Geen                                 | Geen                                            |

### JBL Link View

- `community-jbl-link-view.yaml`: door de eigenaar ingerichte `opal`-apparaten met Android Things 8.1 (`OIMK.211005.001`).
- Het profiel vereist dat `ro.oem.product.brand` de waarde `jbl` heeft, ongeacht het hoofdlettergebruik. Daardoor komt het nooit overeen met een Lenovo Smart Display 8/10.
- Het schakelt het scherm uit met `brightness-zero`.
- Laat `com.google.android.things.sparrow.oem` ingeschakeld. Zie de [onderbouwing](/nl/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: door de eigenaar ingerichte `CD-24502F`-apparaten (`Helios`) met de standaardversie van Android 10 Go.
- Het profiel is bedoeld voor een 32-bits `armeabi-v7a`-launcher of kioskconfiguratie zonder root. Zie de [onderbouwing](/nl/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 en 10

- `community-lenovo-smart-display-8-10.yaml`: door de eigenaar ingerichte modellen 8 (`amber`) en 10 (`blueberry`) met Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: uitsluitend voor door de eigenaar ingerichte modellen 7 (`ivy`) met `OIMC`. Het profiel komt niet overeen met het `ivy-aosp81`-systeem van de community.
- Vergelijk je modelnummer en firmware met de [onderbouwing](/nl/reference/profiles/community/lenovo-smart-display/).
- Beide profielen ondersteunen alleen 32-bits `armeabi-v7a` en schakelen het scherm uit met `brightness-zero`.
- Laat `com.google.android.things.sparrow.oem` ingeschakeld.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) is bedoeld voor apparaten waarop de eigenaar LineageOS 15.1 (Android 8.1) heeft geïnstalleerd. Het profiel komt overeen met `lenovo starview` / `starfire`.

- Het schakelt het scherm uit met `KEYCODE_SLEEP`.
- Het paneel ontwaakt niet bij aanraking, maar wel als je op een volumeknop drukt.
- De bijdrager heeft bevestigd dat je het scherm vanuit Home Assistant kunt dimmen, uitschakelen en weer wekken. Zie de [installatiestappen](/nl/reference/profiles/community/lenovo-thinksmart-view/).

Het gekoppelde concept (`0.4.1`) vereist paneel-app 1.1 en `ro.lineage.device=starfire`. Gebruik op 1.0 het [concept `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) is bedoeld voor de versie van de [Portworld YC-SM10P](/nl/hardware/panels/portworld/yc-sm10p/) met RK3566 en Android 11. Apps moeten roottoegang hebben. Gebruik hetzelfde bestand voor 1.0 en 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) is bedoeld voor KonstaKANG LineageOS (Android 16) met een apart gekocht aanraakscherm. Het scherm reageert pas op aanraking om te ontwaken nadat je voor het aanraakscherm een Android-invoerconfiguratiebestand hebt toegevoegd. Gebruik hetzelfde bestand voor 1.0 en 1.1.

### Sunworld YC-SM55P

Probeer eerst het meegeleverde profiel `sunworld-p76s01`. Sinds paneel-app 1.0.10 herkent het de weergegeven buildnaam aan het voorvoegsel `P76S01-` op zowel de YC-SM55P als de YC-SM08P. In 1.1 leest het ook de bewegingssensor uit als die aanwezig is.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) is gebaseerd op de 5,5-inch YC-SM55P van één bijdrager, met een RK3576S.

- Dit apparaat gebruikt het Portworld P76S01-bord, dat ook in de 8-inch YC-SM08P en de versies van Wiren Board, ALLNET en herry-24 zit.
- Optionele sensoren en de camera blijven uitgeschakeld totdat ze op een echt paneel zijn getest. Zie de [onderbouwing](/nl/reference/profiles/community/sunworld-yc-sm55p/).
- Het gekoppelde concept vereist paneel-app 1.1. Gebruik op 1.0 [revisie `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
