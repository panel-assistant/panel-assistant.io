---
title: Sunworld YC-SM55P
description: Notities over de onderbouwing van het communityprofiel voor de 5,5-inch Sunworld YC-SM55P van één bijdrager met de Portworld P76S01-printplaat.
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
Dit is een communityprofiel dat alleen via import beschikbaar is, gebaseerd op het diagnoserapport van één bijdrager en een firmware-image van de leverancier dat via GitHub [#129](https://github.com/panel-assistant/android/issues/129) is aangeleverd. Het wordt niet meegeleverd, automatisch geselecteerd of door het project gevalideerd.
:::

Het gemelde paneel wordt verkocht als een 5,5-inch Sunworld YC-SM55P en gebruikt de Portworld YC-P76S01-printplaat. Het draait Android 14 op een Rockchip RK3576S en is door de eigenaar met Magisk geroot. Het aangeleverde image van de leverancier bevestigt de hardware voor de printplaat, het scherm, de aanraakbediening en de toetsen, zonder alleen op het draaiende Android-systeem te vertrouwen.

|                                     |                                                                                                                                                      |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielvingerafdruk                 | model `rk3576s_u`, apparaat `rk3576s_u` en productversie `1.0.0`                                                                                     |
| SoC                                 | Rockchip RK3576S, vier Cortex-A72-kernen plus vier Cortex-A53-kernen                                                                                 |
| Android                             | Android 14 (API 34), userdebug                                                                                                                       |
| Gemelde firmware                    | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                    |
| Onderzocht image van de leverancier | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                        |
| Scherm                              | 720×1280, 5,5 inch; logische dichtheid van 240 dpi op het gemelde paneel                                                                             |
| RAM / opslag                        | 3,8 GB / 62,5 GB op het gemelde paneel                                                                                                               |
| Root                                | Magisk geïnstalleerd door de eigenaar; voor apps toegankelijke `su` in Android-stijl en de roothelper van ha-paneld waren volgens het rapport actief |
| Aanraakbediening / toetsen          | Capacitieve aanraakbediening van CHSC en standaard volumetoetsen van Android                                                                         |
| LED                                 | Geen RGB-led op het paneel. De eMMC-activiteitsled van de firmware is geen paneelverlichting voor de gebruiker en wordt ongemoeid gelaten            |
| Scherm uit                          | `brightness-zero`; de PWM-achtergrondverlichting is bevestigd, maar een methode om de paneelvoeding daadwerkelijk uit te schakelen is niet getest    |

## Waarom het alleen via import beschikbaar is

De firmware identificeert zichzelf als `rk3576s_u` met productversie `1.0.0`. Dit zijn generieke Rockchip-buildwaarden in plaats van een unieke vingerafdruk van het verkochte product. Als dit profiel zou worden meegeleverd, bestaat dus het risico dat het op een ander P76S01-paneel wordt geselecteerd. Handmatige import laat die keuze bij een eigenaar die kan bevestigen welk product er voor zich staat.

Het profiel declareert bewust geen fysieke pixeldichtheid van het scherm. De verkoopvermelding geeft een diagonaal van 5,5 inch aan, maar de paneelafmetingen in de firmware lijken generieke printplaatgegevens te zijn in plaats van een betrouwbare meting van het afgewerkte product.

## Nog te bevestigen hardware

Het image van de leverancier bevat vermeldingen in de device tree voor AHT20-temperatuur en -luchtvochtigheid, EM3071x-licht en -nabijheid en een GC2145-camera. Overeenkomstige vermeldingen verschijnen ook op de actieve I2C-bussen, maar een node in de device tree bewijst niet dat een onderdeel is ingebouwd, beschikbaar is voor Android of bruikbaar is door ha-paneld. De melder zegt dat het afgewerkte product geen camera of nabijheidssensor heeft, dus het eerste profiel laat al deze optionele apparaten uitgeschakeld.

De firmware bevat ook boot-start- en human-sensor-hulpprogramma's van Portworld. Deze worden door deze revisie niet uitgeschakeld, omdat hun doel en effect op dit specifieke product nog niet zijn gecontroleerd.

## Eerste activering

Volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/) om [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) te importeren, te valideren en te activeren terwijl iemand het paneel kan zien en aanraken. Na het herstarten:

1. Bevestig dat de pagina **Profiel** `Unofficial Sunworld YC-SM55P (P76S01)` als actief toont en niet terugvalt op Generic.
2. Controleer de helderheid, het uitschakelen van het scherm en het wekken door aanraking vanuit zowel de paneelinterface als Home Assistant.
3. Controleer de volumetoetsen, de audioweergave en de microfoon als het verkochte apparaat die heeft.
4. Leg vast of gegevens over omgevingslicht, nabijheid, temperatuur, luchtvochtigheid of camerabeelden fysiek beschikbaar zijn; leid dit niet alleen af uit de I2C-lijst.
5. Test **Terugdraaien** voordat je zonder toezicht op het profiel vertrouwt.

Het resultaat van de eerste activering kan ertoe leiden dat bevestigde firmware in `tested_firmware` wordt opgenomen en dat deze uit voorzorg weggelaten gegevens worden vervangen door hardwaredeclaraties die door een test op het werkelijke apparaat worden onderbouwd.
