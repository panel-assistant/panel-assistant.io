---
title: Sunworld YC-SM55P
description: Sådan vælger du en profil til 5,5-tommers Sunworld YC-SM55P med Portworld P76S01-printkortet, og hvad der stadig mangler at blive bekræftet.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Åbn **Indstillinger → Om tabletten** på panelet, og læs **Buildnummer**. Hvis det begynder med `P76S01-`, genkender panelappen i version 1.0.10 eller nyere panelet, uden at du behøver at importere en profil. Den medfølgende profil hedder `sunworld-p76s01` og dækker både YC-SM55P og 8-tommers YC-SM08P.

Fællesskabsprofilen nedenfor skal importeres manuelt og er ikke valideret af projektet. Den bygger på en rapport fra én ejer og et firmwarebillede fra producenten i GitHub-sag [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Afprøv fællesskabsprofilen

Prøv først den medfølgende profil. Bekræft, at dit panel er en 5,5-tommers YC-SM55P, før du importerer. Fællesskabsprofilen kan også matche et andet P76S01-panel.

1. Download filen til din version:
   - Panelapp 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Panelapp 1.0: [revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Sørg for, at der er en person ved panelet, som kan se og røre det, og følg [trinnene til at afprøve en fællesskabsprofil](/da/reference/profiles/community/#trying-a-community-profile-safely).
3. Når panelappen kører igen, skal du bekræfte, at den bruger `Unofficial Sunworld YC-SM55P (P76S01)` med den revision, du afprøvede.
4. Kontrollér lysstyrke, skærmslukning og opvågning ved berøring fra både panelet og Home Assistant.
5. Kontrollér lydstyrkeknapper, lyd og en eventuel mikrofon.
6. Afprøv, om du kan skifte tilbage til den tidligere profil, før du efterlader panelet uden opsyn.
   - Panelapp 1.0: Brug **Gendan** på fanen **Profil**, når funktionen er tilgængelig.
   - Panel Assistant 1.1 med panelapp 1.1: Find panelet under **Dine paneler**. Vælg **Automatisk** eller den profil, panelet brugte før.

<a id="motion-sensor"></a>

## Bevægelsessensor

I Panel Assistant 1.1 aflæser den medfølgende profil bevægelsesindgangen. Det gør fællesskabsprofilen ikke. Realtidsmålingerne kommer fra en YC-SM08P.

Se [Skærmdvale](/da/manage/adaptive-proximity/#screen-sleep) for at vælge, hvornår skærmen går i dvale.

Portworlds app `com.portworld.humansensor` kan også styre skærmen. Når `persist.sys.humansensor.switch=true`, sætter den skærmen i dvale 30 sekunder efter, at bevægelsen ophører. Når Panel Assistant styrer skærmen, skal du lade egenskaben stå på `false` eller deaktivere appen.

<a id="hardware-not-confirmed"></a>

## Hardware, der ikke er bekræftet

Ifølge ejeren har panelet hverken kamera eller nærhedssensor. Producentens firmware angiver følgende komponenter, som ikke er bekræftet og ikke indgår i fællesskabsprofilen:

- AHT20-temperatur- og luftfugtighedssensor
- EM3071x-lys- og nærhedssensor
- GC2145-kamera

<a id="panel-facts"></a>

## Fakta om panelet

|                                           |                                                                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Kriterier for fællesskabsprofilen         | Model `rk3576s_u`, enhed `rk3576s_u` og produktversion `1.0.0`                                                                 |
| Printkort                                 | Portworld YC-P76S01                                                                                                            |
| Varianter                                 | 5,5-tommers `YC-SM55P` (`P76S01-…-55P-…`) og 8-tommers `YC-SM08P` (`P76S01-…-SM08P-…`)                                         |
| YC-SM08P sælges også som                  | Wiren Board "Wall panel 8 inches Portworld", ALLNET "Touch Display Tablet 8 Zoll" og herry-24 "Android Panel 8 Zoll POR-Serie" |
| SoC                                       | Rockchip RK3576S, fire Cortex-A72- og fire Cortex-A53-kerner                                                                   |
| Android                                   | Android 14 (API 34), userdebug, kun `arm64-v8a`                                                                                |
| WebView                                   | Kun `com.google.android.webview`                                                                                               |
| Rapporteret firmware                      | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                              |
| Undersøgt firmwarebillede fra producenten | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                  |
| Skærm                                     | 720×1280, 5,5 tommer, logisk tæthed på 240 dpi på det rapporterede panel                                                       |
| RAM / lager                               | 3,8 GB / 62,5 GB på det rapporterede panel                                                                                     |
| Root                                      | Magisk installeret af ejeren. Ifølge rapporten var både `su` og roothjælperen ha-paneld aktive, og appen havde adgang til `su` |
| Berøring / knapper                        | Kapacitiv CHSC-berøringsskærm og Androids standardknapper til lydstyrke                                                        |
| Bevægelsesindgang                         | `/sys/ex_ctl/human`: `"0"` = bevægelse, `"1"` = ingen bevægelse. Rå aflæsninger slutter med `\n\0`. Fjern begge tegn           |
| LED                                       | Ingen RGB-LED på panelet                                                                                                       |
| Skærmslukning                             | Fællesskabsprofil: `brightness-zero`. PWM-bagbelysning er bekræftet. Afbrydelse af strømmen til panelet er ikke testet         |

Følg [Hvad du skal registrere](/da/reference/profiles/testing/#what-to-record) for at indberette dine resultater.
