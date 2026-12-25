---
title: Sunworld YC-SM55P
description: Slik velger du profil for 5,5-tommers Sunworld YC-SM55P med Portworld P76S01-kortet, og hva som fortsatt er ubekreftet.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Åpne **Innstillinger → Om nettbrettet** på panelet og les av **Byggnummer**. Hvis det begynner med `P76S01-`, gjenkjenner panelappen i versjon 1.0.10 eller nyere panelet uten at du trenger å importere en profil. Den medfølgende profilen heter `sunworld-p76s01` og dekker både YC-SM55P og 8-tommers YC-SM08P.

Fellesskapsprofilen nedenfor importeres manuelt og er ikke validert av prosjektet. Den bygger på en rapport fra én eier og et fastvarebilde fra produsenten i GitHub-sak [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Prøv fellesskapsprofilen

Prøv den medfølgende profilen først. Bekreft at panelet ditt er en 5,5-tommers YC-SM55P før du importerer. Fellesskapsprofilen kan også samsvare med et annet P76S01-panel.

1. Last ned filen for din versjon:
   - Panelapp 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Panelapp 1.0: [revisjon `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Sørg for at noen er ved panelet og kan se og berøre det. Følg [fremgangsmåten for å prøve en fellesskapsprofil](/nb/reference/profiles/community/#trying-a-community-profile-safely).
3. Når panelappen er tilbake, bekrefter du at den kjører `Unofficial Sunworld YC-SM55P (P76S01)` med revisjonen du prøvde.
4. Kontroller lysstyrke, avslåing av skjermen og vekking ved berøring fra både panelet og Home Assistant.
5. Kontroller volumtastene, lyden og mikrofonen hvis panelet har en.
6. Test at du kan gå tilbake til den forrige profilen før du lar panelet stå uten tilsyn.
   - Panelapp 1.0: Bruk **Rull tilbake** på fanen **Profil** når valget er tilgjengelig.
   - Panel Assistant 1.1 med panelapp 1.1: Finn panelet under **Dine paneler**. Velg **Automatisk** eller profilen panelet brukte før.

<a id="motion-sensor"></a>

## Bevegelsessensor

I Panel Assistant 1.1 leser den medfølgende profilen av bevegelsesinngangen. Det gjør ikke fellesskapsprofilen. Sanntidsmålingene kommer fra en YC-SM08P.

Se [Skjermhvile](/nb/manage/adaptive-proximity/#screen-sleep) for å velge når skjermen skal gå i hvilemodus.

Portworld-appen `com.portworld.humansensor` kan også styre skjermen. Med `persist.sys.humansensor.switch=true` setter den skjermen i hvilemodus 30 sekunder etter at bevegelsen opphører. Når Panel Assistant styrer skjermen, lar du denne egenskapen stå på `false` eller deaktiverer appen.

<a id="hardware-not-confirmed"></a>

## Maskinvare som ikke er bekreftet

Eieren oppgir at panelet verken har kamera eller nærhetssensor. Produsentens fastvare viser følgende komponenter, som ikke er bekreftet og ikke inngår i fellesskapsprofilen:

- Temperatur- og luftfuktighetssensoren AHT20
- Lys- og nærhetssensoren EM3071x
- Kameraet GC2145

<a id="panel-facts"></a>

## Fakta om panelet

|                                         |                                                                                                                                |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Fellesskapsprofilens kriterier          | Modell `rk3576s_u`, enhet `rk3576s_u` og produktversjon `1.0.0`                                                                |
| Kort                                    | Portworld YC-P76S01                                                                                                            |
| Varianter                               | 5,5-tommers `YC-SM55P` (`P76S01-…-55P-…`) og 8-tommers `YC-SM08P` (`P76S01-…-SM08P-…`)                                         |
| YC-SM08P selges også som                | Wiren Board «Wall panel 8 inches Portworld», ALLNET «Touch Display Tablet 8 Zoll» og herry-24 «Android Panel 8 Zoll POR-Serie» |
| SoC                                     | Rockchip RK3576S, fire Cortex-A72- og fire Cortex-A53-kjerner                                                                  |
| Android                                 | Android 14 (API 34), userdebug, kun `arm64-v8a`                                                                                |
| WebView                                 | Kun `com.google.android.webview`                                                                                               |
| Rapportert fastvare                     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                              |
| Undersøkt fastvarebilde fra produsenten | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                  |
| Skjerm                                  | 720×1280, 5,5 tommer. Logisk skjermtetthet på 240 dpi på det rapporterte panelet                                               |
| RAM / lagring                           | 3,8 GB / 62,5 GB på det rapporterte panelet                                                                                    |
| Root                                    | Eieren installerte Magisk. Ifølge rapporten var både `su` og root-hjelperen ha-paneld aktive, og appen hadde tilgang til `su`  |
| Berøring / taster                       | Kapasitiv CHSC-berøring og Androids vanlige volumtaster                                                                        |
| Bevegelsesinngang                       | `/sys/ex_ctl/human`: `"0"` = bevegelse, `"1"` = ingen bevegelse. Rådata slutter med `\n\0`. Fjern begge tegnene                |
| LED                                     | Ingen RGB-LED på panelet                                                                                                       |
| Skjerm av                               | Fellesskapsprofil: `brightness-zero`. PWM-baklys er bekreftet. Det er ikke testet å slå av strømmen til panelet                |

Følg [Hva du bør registrere](/nb/reference/profiles/testing/#what-to-record) for å rapportere resultatene dine.
