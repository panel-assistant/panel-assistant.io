---
title: Echo Show 5 Gen 2 (ejerrapport om LineageOS)
description: Hvad én ejer rapporterede om en Echo Show 5 fra 2021 med LineageOS 18.1, og hvad der endnu ikke er bekræftet.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Hvis du skal købe et betjeningspanel til Home Assistant, så vælg et andet panel fra [panelguiden](/da/install/supported-panels/). Kontrollér den præcise model og firmware, før du køber. Vægpaneler kan også kræve en monteringsdåse, tilslutning til elnettet og en installatør.

Britiske priser kontrolleret den 22. november 2026:

- Brugt Echo Show 5 fra 2021: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) inklusive levering, i god stand.
- Ny [Sonoff NSPanel Pro 86P](/da/hardware/panels/sonoff/nspanel-pro-86p/), et kompakt vægpanel til nogle få betjeningselementer: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/) inklusive standardlevering.
- Ny [Shelly Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/), et større vægpanel: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) med gratis standardlevering på sælgerens vilkår.

Hvis du allerede har en Echo Show 5 fra 2021 (2. generation, `cronos`), så kontrollér, hvilket system den kører:

- **Fire OS (Amazons egen software):** Systemet understøttes ikke, så brug enheden som Echo. Projektet yder ikke support til installation af LineageOS, vedligeholdelse af fællesskabets ROM'er eller gendannelse af enheden.
- **LineageOS 18.1 (fællesskabets version af Android 11):** Du kan afprøve et profiludkast, som er en fil med indstillinger. Én ejer rapporterede, at panelappen (ha-paneld) kørte godt. Projektet har endnu ikke bekræftet det på en enhed.

<a id="try-the-draft-profile"></a>

## Afprøv profiludkastet

1. Hent `cronos`-udkastet til din version af panelappen:
   - **1.1.0-rc1 eller nyere:** Den [linkede fil](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) er 1.1-udkastet. Panelappen i version 1.0 afviser det.
   - **1.0:** Det ældre [1.0-udkast](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) bruger også `brightness-zero` til skærmslukning. Det kontrollerer ikke, om enheden kører LineageOS, og forudsætter, at apps kan få rootadgang. Det matcher kun, hvis Android angiver modellen som `AMZN Echo Show 5 (2nd Generation)`, inklusive `AMZN`.
2. Følg [fremgangsmåden til manuel import](/da/reference/profiles/community/#trying-a-community-profile-safely).
3. Når panelappen er genstartet, skal du kontrollere den aktive profil og forbindelsen til Home Assistant. Afprøv alle de skærmfunktioner, du har brug for, før du efterlader panelet uden opsyn.

<a id="what-is-unverified"></a>

## Hvad er endnu ikke bekræftet?

Rapporterne fra juli 2026 dækker én enhed. Appen kørte med profilen Generic, og en senere, foreløbig indbygget profil genkendte enheden. Følgende er endnu ikke bekræftet:

- Forbindelsen til Home Assistant, betjeningspanelet og berøringsfunktionen
- Dæmpning, dvale og vækning
- Målinger af omgivelseslys
- Det aktuelle profiludkast
- Andre Echo Show-modeller og Kids-udgaven

De rapporterede værdier for bagbelysningen dokumenterer hverken en understøttet lysstyrkedriver eller sikre grænser for hardwaren. Den rapporterede enhed har en skærm på 5,5 tommer og 1 GB RAM.

Læs ejerens [første rapport](https://github.com/panel-assistant/android/issues/28), [opfølgende diagnosticering](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) og [rå observationer](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="profiles-in-panel-assistant-11"></a>

## Profiler i Panel Assistant 1.1

Tre profiler, der kun kan tilføjes ved import, dækker MT8163-familien. Hent de sidste to fra [profilmappen](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), og følg samme fremgangsmåde til import:

| Profil                                        | Revision | Modeller                                                                                                | Bemærkninger                                                                                            |
| --------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`  | `cronos`                                                                                                | `setting_defaults.dashboard_zoom: 85` til skærmen på 960×480                                            |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`  | Echo Show 5: `checkers` (1. generation), `cronos` (2. generation). Echo Show 8: `crown` (1. generation) | Solteam `JSA1214`-sensor                                                                                |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`  | Echo Spot af 1. generation `rook`, rund skærm på 2,5 tommer med 480×480                                 | TI `OPT3001`-sensor kun til omgivelseslys, `sensors.proximity: false`, ingen tjeneste til kameraskodden |

`rook` er ikke Echo Show 8 (2. generation). Følgende regler gælder for alle tre profiler:

- **Match:** `ro.product.system.device` skal optræde sammen med en LineageOS-buildidentitet (`ro.build.display.id` eller `ro.lineage.device`). Fabriksudgaven af Fire OS matcher aldrig.
- **Styring:** Profilerne kører uden rootadgang, også kaldet zero-root (`platform.su_form: none`, `platform.app_can_su: false`). Androids `AccessibilityService` håndterer fjerntryk, skærmbilleder og styring af navigationslinjen.
- **Skærmslukning:** Standardindstillingen er `brightness-zero`. Det er ikke afprøvet, om `accessibility-lock` tillader vækning ved berøring eller kræver et tryk på en lydstyrkeknap.
- **Kameraskodde:** Appen kan aflæse den fysiske kontakt til beskyttelse af privatlivet på Show 5/8, men kan aldrig ændre dens indstilling.
