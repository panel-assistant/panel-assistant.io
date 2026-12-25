---
title: Lenovo ThinkSmart View (LineageOS)
description: Konfigurer fællesskabsprofilen til en Lenovo ThinkSmart View, der er blevet flashet med LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importér denne fællesskabsprofil, så Home Assistant kan slukke skærmen helt og tænde den igen. Skærmen lyser stadig synligt, hvis du blot sætter lysstyrken til nul. Profilen er kun til en ThinkSmart View, der allerede kører LineageOS 15.1 (Android 8.1), og ikke til Lenovos fabriksfirmware.

Projektet har ikke valideret profilen, og panelappen vælger den aldrig automatisk. Én bidragyder [indberettede profilen](https://github.com/panel-assistant/android/issues/130) og [bekræftede](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655), at Home Assistant kan dæmpe panelet, slukke det helt og vække det igen. Det var med den rapporterede firmware under [Hardwareoplysninger](#hardware-details).

<a id="first-activation"></a>

## Første aktivering

Bliv foran panelet under hele forløbet.

1. Fjern en eventuel pinkode, et låsemønster eller en adgangskode, og indstil ikke nogen af dem senere. Ellers dæmpes panelet kun, når du slår **Skærm** fra, fordi det kan sidde fast på låseskærmen, når det vågner.
2. Download [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) til panelappen 1.1.0-rc1 eller nyere. Hvis du bruger panelappen 1.0, skal du downloade [det ældre `0.3.0`-udkast](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), som ikke kontrollerer, om panelet kører LineageOS.
3. Importér, kontrollér og aktivér filen ved at følge [vejledningen til fællesskabsprofiler](/da/reference/profiles/community/#trying-a-community-profile-safely).
4. Kontrollér efter genstart, at den aktive profil er `Unofficial Lenovo ThinkSmart View (LineageOS)` og ikke Generic. Dæmpning virker kun, hvis panelappen har [tilladelsen **Rediger systemindstillinger**](/da/home-assistant/repairs/#panel-permissions).
5. Slå **Skærm** fra i Home Assistant, og kontrollér, at panelet går helt i dvale. Berøring bør ikke vække det.
6. Slå **Skærm** til, og kontrollér, at betjeningspanelet vises igen uden en låseskærm. Hvis skærmen forbliver slukket, skal du trykke på en af de to lydstyrkeknapper.
7. Kontrollér, at værdierne for omgivelseslys og nærhed reagerer på faktiske ændringer.
8. Afprøv, om du kan gå tilbage til den forrige profil, før du lader panelet stå uden opsyn. Det er sidste trin i vejledningen til fællesskabsprofiler.

<a id="which-firmware-matches"></a>

## Hvilken firmware matcher profilen?

Den linkede profil er til panelappen 1.1 eller nyere og matcher kun `lenovo starview` / `starfire`, når `ro.lineage.device=starfire` er angivet. Lenovos fabriksfirmware matcher aldrig profilen. Det ældre `0.3.0`-udkast til panelappen 1.0 har ingen sådan kontrol.

Kør `adb shell getprop ro.lineage.device` for at kontrollere din systemversion. Kommandoen skal returnere `starfire`.

<a id="hardware-details"></a>

## Hardwareoplysninger

|                      |                                                                                                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android-identitet    | model `lenovo starview`, enhed `starfire`                                                                                                                              |
| SoC                  | Qualcomm Snapdragon 624 / MSM8953, otte Cortex-A53-kerner (kun 32-bit `armeabi-v7a`-brugermiljø)                                                                       |
| Android              | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux i permissive-tilstand                                                                                         |
| Rapporteret firmware | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                |
| Skærm                | 1280×800, 8,0 tommer (`ro.sf.lcd_density=260`), cirka 189 ppi                                                                                                          |
| RAM / lager          | 1,8 GB / 7,8 GB på det rapporterede panel                                                                                                                              |
| Root                 | Ifølge rapporten var både `su`, som appen kunne bruge, og root-hjælpeprogrammet ha-paneld aktive                                                                       |
| Sensorer             | Omgivelseslys og nærhed uden enhedsspecifik kalibrering eller tærskelværdier. Det er ikke bekræftet, at sensorerne reagerer på faktiske ændringer                      |
| LED                  | Ingen understøttet                                                                                                                                                     |
| Sluk skærm           | `keyevent`: `KEYCODE_SLEEP` sætter Android helt i dvale. Med `brightness-zero` (lysstyrke nul) lyser skærmen stadig synligt                                            |
| Vækning              | Home Assistant eller en af de to lydstyrkeknapper, ikke berøring eller `KEYCODE_WAKEUP` alene                                                                          |
| Kamera og mikrofon   | Angivet af Lenovo, men ikke bekræftet her og ikke med i profilen. Indstillingerne **Kamera** og **Stemmeassistent** er som standard slået fra, hvis de er tilgængelige |
