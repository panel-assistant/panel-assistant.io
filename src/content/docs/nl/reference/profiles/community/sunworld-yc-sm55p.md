---
title: Sunworld YC-SM55P
description: Hoe je een profiel kiest voor de 5,5-inch Sunworld YC-SM55P met de Portworld P76S01-printplaat en wat nog niet is bevestigd.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Open op het paneel **Instellingen → Over de tablet** en bekijk het **Buildnummer**. Begint het met `P76S01-`, dan herkent de paneelapp vanaf versie 1.0.10 het paneel en hoef je niets te importeren. Het meegeleverde profiel `sunworld-p76s01` ondersteunt de YC-SM55P en de 8-inch YC-SM08P.

Het onderstaande communityprofiel moet je handmatig importeren. Het project heeft het niet gevalideerd. Het is gebaseerd op het rapport van één eigenaar en een firmware-image van de leverancier uit GitHub-issue [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Het communityprofiel proberen

Probeer eerst het meegeleverde profiel. Controleer vóór het importeren of je paneel de 5,5-inch YC-SM55P is. Het communityprofiel kan ook overeenkomen met een ander P76S01-paneel.

1. Download het bestand voor jouw versie:
   - Paneelapp 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Paneelapp 1.0: [revisie `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Zorg dat iemand bij het paneel is die het kan zien en aanraken. Volg de [stappen om een communityprofiel te proberen](/nl/reference/profiles/community/#trying-a-community-profile-safely).
3. Controleer zodra de paneelapp terugkeert of `Unofficial Sunworld YC-SM55P (P76S01)` actief is met de revisie die je hebt geprobeerd.
4. Controleer de helderheid, het uitschakelen van het scherm en het wekken door aanraking vanuit zowel het paneel als Home Assistant.
5. Controleer de volumetoetsen, de audio en de microfoon als die aanwezig is.
6. Test of je kunt terugkeren naar het vorige profiel voordat je het paneel onbeheerd achterlaat.
   - Paneelapp 1.0: gebruik **Terugzetten** op het tabblad **Profiel** als die optie beschikbaar is.
   - Panel Assistant 1.1 met paneelapp 1.1: zoek het paneel onder **Je panelen**. Kies **Automatisch** of het profiel dat het paneel eerder gebruikte.

<a id="motion-sensor"></a>

## Bewegingssensor

In Panel Assistant 1.1 leest het meegeleverde profiel de bewegingsingang uit. Het communityprofiel doet dat niet. De live meetwaarden komen van een YC-SM08P.

Zie [Slaapstand van het scherm](/nl/manage/adaptive-proximity/#screen-sleep) om te kiezen wanneer het scherm in de slaapstand gaat.

Ook de app `com.portworld.humansensor` van Portworld kan het scherm aansturen. Met `persist.sys.humansensor.switch=true` zet de app het scherm in de slaapstand zodra er 30 seconden geen beweging meer is. Laat die eigenschap op `false` staan of schakel de app uit wanneer Panel Assistant het scherm aanstuurt.

<a id="hardware-not-confirmed"></a>

## Nog te bevestigen hardware

Volgens de eigenaar heeft het paneel geen camera of nabijheidssensor. De firmware van de leverancier vermeldt de volgende onderdelen. De aanwezigheid ervan is niet bevestigd en ze zijn niet opgenomen in het communityprofiel:

- AHT20-temperatuur- en luchtvochtigheidssensor
- EM3071x-licht- en nabijheidssensor
- GC2145-camera

<a id="panel-facts"></a>

## Paneelgegevens

|                                      |                                                                                                                                     |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Herkenningscriteria communityprofiel | Model `rk3576s_u`, apparaat `rk3576s_u` en productversie `1.0.0`                                                                    |
| Printplaat                           | Portworld YC-P76S01                                                                                                                 |
| Varianten                            | 5,5-inch `YC-SM55P` (`P76S01-…-55P-…`) en 8-inch `YC-SM08P` (`P76S01-…-SM08P-…`)                                                    |
| YC-SM08P ook verkocht als            | Wiren Board "Wall panel 8 inches Portworld", ALLNET "Touch Display Tablet 8 Zoll" en herry-24 "Android Panel 8 Zoll POR-Serie"      |
| SoC                                  | Rockchip RK3576S, vier Cortex-A72-kernen plus vier Cortex-A53-kernen                                                                |
| Android                              | Android 14 (API 34), userdebug, alleen `arm64-v8a`                                                                                  |
| WebView                              | Alleen `com.google.android.webview`                                                                                                 |
| Gemelde firmware                     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                   |
| Onderzocht image van de leverancier  | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                       |
| Scherm                               | 720×1280, 5,5 inch, logische dichtheid van 240 dpi op het gemelde paneel                                                            |
| RAM / opslag                         | 3,8 GB / 62,5 GB op het gemelde paneel                                                                                              |
| Root                                 | Magisk, geïnstalleerd door de eigenaar. Volgens het rapport waren de voor apps toegankelijke `su` en de roothelper ha-paneld actief |
| Aanraakbediening / toetsen           | Capacitieve aanraakbediening van CHSC en standaardvolumetoetsen van Android                                                         |
| Bewegingsingang                      | `/sys/ex_ctl/human`: `"0"` = beweging, `"1"` = geen beweging. Onbewerkte waarden eindigen op `\n\0`. Verwijder beide tekens         |
| LED                                  | Geen RGB-led op het paneel                                                                                                          |
| Scherm uit                           | Communityprofiel: `brightness-zero`. PWM-achtergrondverlichting bevestigd, uitschakelen van de paneelvoeding niet getest            |

Volg [Wat je moet vastleggen](/nl/reference/profiles/testing/#what-to-record) om je resultaten te melden.
