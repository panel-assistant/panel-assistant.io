---
title: Lenovo ThinkSmart View (LineageOS)
description: Sett opp fellesskapsprofilen for en Lenovo ThinkSmart View der LineageOS 15.1 (Android 8.1) er installert i stedet for Lenovos originale fastvare.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importer denne fellesskapsprofilen slik at Home Assistant kan slå skjermen helt av og på igjen. Skjermen lyser fortsatt synlig hvis du bare setter lysstyrken til null. Profilen er bare for ThinkSmart View som allerede kjører LineageOS 15.1 (Android 8.1). Den fungerer ikke med Lenovos originale fastvare.

Prosjektet har ikke validert profilen, og panelappen velger den aldri automatisk. Én bidragsyter [rapporterte om profilen](https://github.com/panel-assistant/android/issues/130) og [bekreftet](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) at Home Assistant kan dimme panelet, slå det helt av og vekke det igjen. Dette gjaldt fastvaren som er oppgitt under [Maskinvaredetaljer](#hardware-details).

<a id="first-activation"></a>

## Første aktivering

Bli stående foran panelet hele tiden.

1. Fjern eventuell PIN-kode, låsemønster eller passord, og ikke sett opp noe av dette senere. Med en slik skjermlås dimmes panelet bare når du slår av **Skjerm**, fordi det kan bli stående på låseskjermen når det våkner.
2. Last ned [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) for panelapp 1.1.0-rc1 eller nyere. Hvis du bruker panelapp 1.0, laster du ned [det eldre `0.3.0`-utkastet](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), som ikke sjekker om panelet kjører LineageOS.
3. Følg [fremgangsmåten for fellesskapsprofiler](/nb/reference/profiles/community/#trying-a-community-profile-safely) for å importere, kontrollere og aktivere filen.
4. Etter omstart bekrefter du at den aktive profilen er `Unofficial Lenovo ThinkSmart View (LineageOS)`, ikke Generic. Dimming fungerer bare hvis panelappen har [tillatelsen **Endre systeminnstillinger**](/nb/home-assistant/repairs/#panel-permissions).
5. Slå av **Skjerm** fra Home Assistant og bekreft at panelet går helt i hvilemodus. Berøring skal ikke vekke det.
6. Slå på **Skjerm** og bekreft at dashbordet kommer tilbake uten låseskjerm. Hvis skjermen forblir av, trykker du på en av volumknappene.
7. Sjekk at verdiene for omgivelseslys og nærhet reagerer på faktiske endringer.
8. Før du lar panelet stå uten tilsyn, må du prøve å gå tilbake til den forrige profilen. Dette er det siste trinnet i fremgangsmåten for fellesskapsprofiler.

<a id="which-firmware-matches"></a>

## Hvilken fastvare passer profilen til?

Profilen det er lenket til, er for panelapp 1.1 eller nyere og samsvarer med `lenovo starview` / `starfire` bare når `ro.lineage.device=starfire` er satt. Lenovos originale fastvare samsvarer aldri med profilen. Det eldre `0.3.0`-utkastet for panelapp 1.0 har ingen slik kontroll.

Kjør `adb shell getprop ro.lineage.device` for å sjekke systemversjonen din. Kommandoen må skrive ut `starfire`.

<a id="hardware-details"></a>

## Maskinvaredetaljer

|                     |                                                                                                                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android-identitet   | modell `lenovo starview`, enhet `starfire`                                                                                                                                                |
| SoC                 | Qualcomm Snapdragon 624 / MSM8953, åtte Cortex-A53-kjerner (kun 32-biters `armeabi-v7a`-brukermiljø)                                                                                      |
| Android             | LineageOS 15.1 (Android 8.1, API 27), userdebug, permissiv SELinux                                                                                                                        |
| Rapportert fastvare | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                   |
| Skjerm              | 1280×800, 8,0 tommer (`ro.sf.lcd_density=260`), omtrent 189 ppi                                                                                                                           |
| RAM og lagring      | 1,8 GB / 7,8 GB på panelet i rapporten                                                                                                                                                    |
| Root                | Ifølge rapporten var både `su` (tilgjengelig for appen) og root-hjelpeprogrammet ha-paneld aktive                                                                                         |
| Sensorer            | Omgivelseslys og nærhet, uten enhetsspesifikk kalibrering eller terskelverdier. Det er ikke bekreftet at sensorene reagerer på faktiske endringer                                         |
| Lysdiode            | Ingen lysdioder støttes                                                                                                                                                                   |
| Skjerm av           | `keyevent`: `KEYCODE_SLEEP` setter Android helt i hvilemodus. Med `brightness-zero` (null lysstyrke) lyser skjermen fortsatt synlig                                                       |
| Vekking             | Home Assistant eller en av volumknappene. Berøring eller `KEYCODE_WAKEUP` alene vekker ikke panelet                                                                                       |
| Kamera og mikrofon  | Oppgitt av Lenovo, men funksjonen er ikke bekreftet her. Ingen av dem er med i profilen. Innstillingene **Kamera** og **Taleassistent** er slått av som standard hvis de er tilgjengelige |
