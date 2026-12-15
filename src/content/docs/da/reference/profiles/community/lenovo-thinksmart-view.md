---
title: Lenovo ThinkSmart View (LineageOS)
description: Dokumentation for fællesskabsprofilen til en bidragyders Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1) installeret i stedet for fabriksfirmwaren.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Denne fællesskabsprofil kan kun bruges ved manuel import. Den bygger på én bidragyders diagnoserapport og skærmtest med en person ved panelet i GitHub-sag [#130](https://github.com/panel-assistant/android/issues/130). Den gælder en Lenovo ThinkSmart View, der er blevet flashet med LineageOS 15.1 (Android 8.1), og ikke Lenovos fabriksfirmware. Profilen følger ikke med appen, vælges ikke automatisk og er ikke valideret af projektet.
:::

Det rapporterede panel er en Lenovo ThinkSmart View med Android-identiteterne `lenovo starview` / `starfire`, som kører et LineageOS 15.1 (Android 8.1)-systemimage fra fællesskabet med rootadgang. Profilen Generic kan dæmpe skærmen, når tilladelsen **Modify system settings** (tilladelse til at ændre systemindstillinger) er givet. Skærmen lyser dog stadig synligt ved Android-lysstyrke nul, fordi firmwaren ikke stiller nogen Linux-enhed i bagbelysningsklassen til rådighed. En test med en person ved panelet bekræftede, at `KEYCODE_SLEEP` sætter Android helt i dvale.

|                      |                                                                                                                                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profilens kendetegn  | model `lenovo starview` og enhed `starfire` i det linkede `0.3.0`-udkast; profilrevision `0.4.0` (til panelappen 1.1.0+) kræver også `ro.lineage.device=starfire`, så Lenovos fabriksfirmware aldrig matcher |
| SoC                  | Qualcomm Snapdragon 624 / MSM8953, otte Cortex-A53-kerner (kun 32-bit `armeabi-v7a`-brugermiljø)                                                                                                             |
| Android              | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux i permissive-tilstand                                                                                                                               |
| Rapporteret firmware | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                      |
| Skærm                | 1280×800, 8,0 tommer (`ro.sf.lcd_density=260`), cirka 189 ppi                                                                                                                                                |
| RAM / lager          | 1,8 GB / 7,8 GB på det rapporterede panel                                                                                                                                                                    |
| Root                 | Rapporten viste, at både Android-varianten af `su`, som appen kan bruge, og ha-panelds root-hjælpeprogram var aktive                                                                                         |
| Sensorer             | Androids sensorer for omgivelseslys og nærhed fremgår af det eksporterede profiludkast. Lenovo angiver begge for denne model                                                                                 |
| LED                  | Ingen understøttet RGB-LED på panelet. Linux-LED'erne i diagnoserapporten er ikke angivet som lys, brugeren kan styre                                                                                        |
| Sluk skærm           | `keyevent`. Testen viste, at `KEYCODE_SLEEP` faktisk sætter Android i dvale                                                                                                                                  |

<a id="screen-and-wake-behaviour"></a>

## Skærm og vækning

Profilen [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) ændrer metoden til at slukke skærmen fra `brightness-zero` til `keyevent`. Dermed beder Home Assistants styring **Skærm** (**Screen**) Android om at gå i dvale i stedet for at sænke lysstyrken til firmwarens laveste niveau, hvor skærmen stadig lyser. Det linkede `0.3.0`-udkast matcher `lenovo starview` / `starfire` uden en LineageOS-egenskabskontrol; profilrevision `0.4.0` (til panelappen 1.1.0+) tilføjer `ro.lineage.device=starfire`, så Lenovos fabriksfirmware aldrig matcher.

Hardwaretesten viste, hvad der sker på selve panelet. Berøring vækker ikke panelet fra dvale, mens hver af de to fysiske lydstyrkeknapper kan vække det. Med profilen aktiveret bekræftede bidragyderen derefter, at Home Assistant kunne dæmpe panelet, slukke det helt og vække det igen ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). En direkte `KEYCODE_WAKEUP`-kommando vækkede ikke panelet med denne firmware. ha-panelds `keyevent`-metode bruger også kortvarigt en wakelock, der ikke kræver særlige rettigheder.

Panelet må ikke være konfigureret med pinkode, mønster eller adgangskode. `keyevent`-metoden afviser at sætte et låsebeskyttet panel i dvale og dæmper det i stedet, fordi et vægmonteret panel ellers kan blive stående ved låseskærmen, når det vågner.

<a id="sensors-and-other-hardware"></a>

## Sensorer og anden hardware

Det eksporterede profiludkast for enheden indeholdt observationer fra både Androids sensor for omgivelseslys og nærhedssensoren. Lenovos produktspecifikation angiver de samme sensorer. Profilen angiver derfor den almindelige Android-sensordriver uden enhedsspecifikke tærskler eller kalibrering. Kontrollér efter aktivering, at begge værdier reagerer på faktiske ændringer.

Lenovo angiver kamera og mikrofon for ThinkSmart View-konfigurationerne, men hverken video- eller lydoptagelse er bekræftet på denne firmware fra fællesskabet. Begge funktioner er fortsat deaktiveret i denne version. GPIO- og Linux-LED-navnene i diagnoserapporten bruges heller ikke, fordi der endnu ikke er påvist en understøttet måde for brugeren at styre en LED på.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåden i fællesskabets profilkatalog](/da/reference/profiles/community/) for at importere [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (det linkede `0.3.0`-udkast mangler kontrollen `ro.lineage.device=starfire`, som blev tilføjet i profilrevision `0.4.0` til panelappen 1.1.0+), validere den og aktivere den, mens nogen står foran panelet. Efter genstart:

1. Kontrollér, at `Unofficial Lenovo ThinkSmart View (LineageOS)` er den aktive profil, og at panelet ikke er faldet tilbage til Generic.
2. Slå **Skærm** fra i Home Assistant, og kontrollér, at Android går helt i dvale.
3. Slå **Skærm** til i Home Assistant, og kontrollér, at betjeningspanelet vises igen uden en låseskærm. Brug en fysisk lydstyrkeknap til at vække panelet, hvis det ikke lykkes.
4. Kontrollér, at berøring alene ikke vækker panelet, som i den oprindelige hardwaretest.
5. Kontrollér, at værdierne for omgivelseslys og nærhed reagerer på fysiske ændringer.
6. Afprøv gendannelsesproceduren i fællesskabets vejledning, mens der stadig er nogen ved panelet, før du lader det køre uden opsyn med profilen.

Bidragyderens rapport dækker trin 2 og 3 på den rapporterede firmware. Det er det, `tested_firmware` angiver.
