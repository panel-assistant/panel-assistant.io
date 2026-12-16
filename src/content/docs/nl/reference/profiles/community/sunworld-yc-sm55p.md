---
title: Sunworld YC-SM55P
description: Notities over de onderbouwing van het communityprofiel voor de 5,5-inch Sunworld YC-SM55P van één bijdrager met de Portworld P76S01-printplaat.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
Dit is een communityprofiel dat alleen via import beschikbaar is, gebaseerd op het diagnoserapport van één bijdrager en een firmware-image van de leverancier dat via GitHub [#129](https://github.com/panel-assistant/android/issues/129) is aangeleverd. Het wordt niet meegeleverd, automatisch geselecteerd of door het project gevalideerd.
:::

Het gemelde paneel wordt verkocht als een 5,5-inch Sunworld YC-SM55P en gebruikt de Portworld YC-P76S01-printplaat. Het draait Android 14 op een Rockchip RK3576S en is door de eigenaar met Magisk geroot. Het aangeleverde image van de leverancier bevestigt de hardware voor de printplaat, het scherm, de aanraakbediening en de toetsen, zonder alleen op het draaiende Android-systeem te vertrouwen. Dezelfde P76S01-bordfamilie zit ook in de 8-inch **YC-SM08P** (`P76S01-…-SM08P-…`, ook verkocht als Wiren Board “Wall panel 8 inches Portworld”, ALLNET “Touch Display Tablet 8 Zoll” en herry-24 “Android Panel 8 Zoll POR-Serie”). Deze heeft dezelfde `rk3576s_u`-buildidentiteit, een uitsluitend 64-bits `arm64-v8a`-gebruikersomgeving, alleen `com.google.android.webview` als toegestane WebView en de actief-lage bewegingsingang `/sys/ex_ctl/human`.

|                                     |                                                                                                                                                                                                                |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielvingerafdruk                 | model `rk3576s_u`, apparaat `rk3576s_u` en productversie `1.0.0` (in Panel Assistant 1.1 herkent het meegeleverde profiel `sunworld-p76s01` het patroon `P76S01-*`)                                            |
| Varianten                           | 5,5-inch `YC-SM55P` (`P76S01-…-55P-…`) en 8-inch `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                                                                               |
| SoC                                 | Rockchip RK3576S, vier Cortex-A72-kernen plus vier Cortex-A53-kernen                                                                                                                                           |
| Android                             | Android 14 (API 34), userdebug                                                                                                                                                                                 |
| Gemelde firmware                    | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                                              |
| Onderzocht image van de leverancier | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                                                  |
| Scherm                              | 720×1280, 5,5 inch; logische dichtheid van 240 dpi op het gemelde paneel                                                                                                                                       |
| RAM / opslag                        | 3,8 GB / 62,5 GB op het gemelde paneel                                                                                                                                                                         |
| Root                                | Magisk geïnstalleerd door de eigenaar; voor apps toegankelijke `su` in Android-stijl en de roothelper van ha-paneld waren volgens het rapport actief                                                           |
| Aanraakbediening / toetsen          | Capacitieve aanraakbediening van CHSC en standaard volumetoetsen van Android                                                                                                                                   |
| Bewegingsingang                     | `/sys/ex_ctl/human` (actief laag: `"0"` = beweging gedetecteerd, `"1"` = geen beweging; onbewerkte waarden eindigen op `\n\0`, inclusief een NUL-byte, en moeten samen met ASCII-witruimte worden bijgesneden) |
| LED                                 | Geen RGB-led op het paneel. De eMMC-activiteitsled van de firmware is geen paneelverlichting voor de gebruiker en wordt ongemoeid gelaten                                                                      |
| Scherm uit                          | `brightness-zero`; de PWM-achtergrondverlichting is bevestigd, maar een methode om de paneelvoeding daadwerkelijk uit te schakelen is niet getest                                                              |

## Waarom het alleen via import beschikbaar is

De firmware identificeert zichzelf als `rk3576s_u` met productversie `1.0.0`. Dit zijn generieke Rockchip-buildwaarden in plaats van een unieke vingerafdruk van het verkochte product. Als dit profiel zou worden meegeleverd, bestaat dus het risico dat het op een ander P76S01-paneel wordt geselecteerd. Handmatige import laat die keuze bij een eigenaar die kan bevestigen welk product er voor zich staat. In Panel Assistant 1.1 herkent het meegeleverde profiel `sunworld-p76s01` zowel `YC-SM55P` als `YC-SM08P` aan het bordspecifieke begin `P76S01-` van de weergegeven buildnaam.

Het profiel declareert bewust geen fysieke pixeldichtheid van het scherm. De verkoopvermelding geeft een diagonaal van 5,5 inch aan, maar de paneelafmetingen in de firmware lijken generieke printplaatgegevens te zijn in plaats van een betrouwbare meting van het afgewerkte product.

## Nog te bevestigen hardware

Het image van de leverancier bevat vermeldingen in de device tree voor AHT20-temperatuur en -luchtvochtigheid, EM3071x-licht en -nabijheid en een GC2145-camera. Overeenkomstige vermeldingen verschijnen ook op de actieve I2C-bussen, maar een node in de device tree bewijst niet dat een onderdeel is ingebouwd, beschikbaar is voor Android of bruikbaar is door ha-paneld. De melder zegt dat het afgewerkte product geen camera of nabijheidssensor heeft, dus dit concept declareert geen van deze optionele apparaten.

De firmware bevat ook Portworlds toepassing `com.portworld.humansensor` (`BodyInductionService`). Deze leest `/sys/ex_ctl/human` elke 2 seconden uit en zet het scherm 30 seconden nadat de beweging is gestopt in de slaapstand als `persist.sys.humansensor.switch=true`. Een test op echte `YC-SM08P`-hardware bevestigt dat `/sys/ex_ctl/human` actief-laag `"0\n\0"` (beweging gedetecteerd) of `"1\n\0"` (geen beweging) teruggeeft, met een afsluitende NUL-byte (`0x00`). In Panel Assistant 1.1 verwijdert de paneelapp die byte samen met ASCII-witruimte. Laat `persist.sys.humansensor.switch=false` staan of schakel `com.portworld.humansensor` uit wanneer Panel Assistant het wekken en de slaapstand van het scherm regelt.

## Eerste activering

Volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/) voor je geïnstalleerde versie om [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) te controleren en te proberen. Zorg dat iemand bij het paneel is die het kan zien en aanraken. Wanneer de paneelapp terugkeert:

1. Bevestig dat het actieve profiel `Unofficial Sunworld YC-SM55P (P76S01)` is, met de revisie die je hebt geprobeerd. Controleer dat de app het vorige profiel niet heeft hersteld.
2. Controleer de helderheid, het uitschakelen van het scherm en het wekken door aanraking vanuit zowel de paneelinterface als Home Assistant.
3. Controleer de volumetoetsen, de audioweergave en de microfoon als het verkochte apparaat die heeft.
4. Leg vast of gegevens over omgevingslicht, nabijheid, temperatuur, luchtvochtigheid of camerabeelden fysiek beschikbaar zijn. Een apparaatvermelding op de I2C-bus bewijst niet dat het onderdeel is ingebouwd.
5. Controleer en test herstel terwijl er nog iemand bij het paneel staat, voordat je zonder toezicht op het profiel vertrouwt. Gebruik in de uitgebrachte paneelapp 1.0 <span lang="en">**Rollback**</span> op het tabblad <span lang="en">**Profile**</span> als die optie beschikbaar is. Kies in ontwikkelbuilds van Panel Assistant 1.1 met een compatibele paneelapp het testpaneel onder <span lang="en">**Panel tools**</span> en controleer <span lang="en">**Recovery**</span>. Een centrale toewijzing of standaardprofielbeleid kan herstel overrulen of verhinderen.

Voeg een firmwarebuild pas toe aan `tested_firmware` nadat de exacte revisie op die build is getest en het resultaat is vastgelegd. Declareer een optioneel apparaat alleen als een test op het werkelijke apparaat bevestigt dat het is ingebouwd en bruikbaar is.
