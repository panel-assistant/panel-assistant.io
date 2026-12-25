---
title: Lenovo ThinkSmart View (LineageOS)
description: Stel het communityprofiel in voor een Lenovo ThinkSmart View die opnieuw is geflasht met LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importeer dit communityprofiel zodat Home Assistant het scherm volledig kan uit- en inschakelen. Als je alleen de helderheid op nul zet, blijft het scherm zichtbaar verlicht. Het profiel is alleen bedoeld voor een ThinkSmart View waarop al LineageOS 15.1 (Android 8.1) draait, niet voor de standaardfirmware van Lenovo.

Het project heeft dit profiel niet gevalideerd en de paneelapp selecteert het nooit automatisch. Eén bijdrager heeft [het profiel gemeld](https://github.com/panel-assistant/android/issues/130) en [bevestigd](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) dat Home Assistant het paneel kan dimmen, volledig kan uitschakelen en weer uit de slaapstand kan halen. Dat was met de firmware die onder [Hardwaregegevens](#hardware-details) staat vermeld.

<a id="first-activation"></a>

## Eerste activering

Blijf tijdens de hele procedure voor het paneel staan.

1. Verwijder elke ingestelde pincode, elk patroon of wachtwoord en stel er ook later geen in. Als er een is ingesteld, wordt het paneel bij het uitschakelen van **Scherm** alleen gedimd, omdat het bij het ontwaken op het vergrendelscherm kan blijven steken.
2. Download [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) voor paneelapp 1.1.0-rc1 of nieuwer. Gebruik je paneelapp 1.0, download dan het [oudere concept `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), dat niet controleert op LineageOS.
3. Importeer, controleer en activeer het bestand volgens de [stappen voor communityprofielen](/nl/reference/profiles/community/#trying-a-community-profile-safely).
4. Controleer na het opnieuw opstarten of het actieve profiel `Unofficial Lenovo ThinkSmart View (LineageOS)` is en niet Generic. Dimmen werkt alleen als de paneelapp de [machtiging **Systeeminstellingen wijzigen**](/nl/home-assistant/repairs/#panel-permissions) heeft.
5. Schakel **Scherm** uit vanuit Home Assistant en controleer of het paneel volledig in de slaapstand gaat. Aanraken mag het niet uit de slaapstand halen.
6. Schakel **Scherm** in en controleer of het dashboard zonder vergrendelscherm terugkomt. Als het scherm uit blijft, druk dan op een van de twee volumeknoppen.
7. Controleer of de waarden voor omgevingslicht en nabijheid op daadwerkelijke veranderingen reageren.
8. Test voordat je het paneel onbeheerd achterlaat of je kunt terugkeren naar het vorige profiel. Dit is de laatste stap van de procedure voor communityprofielen.

<a id="which-firmware-matches"></a>

## Welke firmware past bij dit profiel?

Het gekoppelde profiel is bedoeld voor paneelapp 1.1 of nieuwer en komt alleen overeen met `lenovo starview` / `starfire` als `ro.lineage.device=starfire` is ingesteld. De standaardfirmware van Lenovo komt nooit overeen met dit profiel. Het oudere concept `0.3.0` voor paneelapp 1.0 voert deze controle niet uit.

Voer `adb shell getprop ro.lineage.device` uit om je build te controleren. De uitvoer moet `starfire` zijn.

<a id="hardware-details"></a>

## Hardwaregegevens

|                      |                                                                                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android-identiteit   | model `lenovo starview`, apparaat `starfire`                                                                                                                                 |
| SoC                  | Qualcomm Snapdragon 624 / MSM8953, acht Cortex-A53-kernen (uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving)                                                             |
| Android              | LineageOS 15.1 (Android 8.1, API 27), userdebug, permissieve SELinux-modus                                                                                                   |
| Gemelde firmware     | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                      |
| Scherm               | 1280×800, 8,0 inch (`ro.sf.lcd_density=260`), ongeveer 189 ppi                                                                                                               |
| RAM / opslag         | 1,8 GB / 7,8 GB op het gemelde paneel                                                                                                                                        |
| Root                 | Volgens het rapport waren `su` (toegankelijk voor apps) en de roothelper ha-paneld actief                                                                                    |
| Sensoren             | Omgevingslicht en nabijheid, zonder apparaatspecifieke kalibratie of drempelwaarden. Reactie op daadwerkelijke veranderingen niet bevestigd                                  |
| Led                  | Geen led ondersteund                                                                                                                                                         |
| Scherm uit           | `keyevent`: `KEYCODE_SLEEP` zet Android daadwerkelijk in de slaapstand. Bij `brightness-zero` (helderheid nul) blijft het scherm zichtbaar verlicht                          |
| Uit slaapstand halen | Via Home Assistant of een van beide volumeknoppen, niet door aanraking of alleen `KEYCODE_WAKEUP`                                                                            |
| Camera en microfoon  | Door Lenovo vermeld, hier niet aangetoond en niet opgenomen in het profiel. De instellingen **Camera** en **Spraakassistent** staan aanvankelijk uit als ze beschikbaar zijn |
