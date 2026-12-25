---
title: Echo Show 5 Gen 2 (eierrapport om LineageOS)
description: Dette rapporterte én eier av en Echo Show 5 fra 2021 med LineageOS 18.1, og dette er fortsatt ubekreftet.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Skal du kjøpe en skjerm til Home Assistant-dashbordet, bør du velge et annet panel fra [panelveiledningen](/nb/install/supported-panels/). Sjekk nøyaktig modell og fastvare før du kjøper. Veggpaneler kan også kreve en monteringsboks, tilkobling til strømnettet og en installatør.

Britiske priser sjekket 22. november 2026:

- Brukt Echo Show 5 fra 2021: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) inkludert levering, i god stand.
- Nytt [Sonoff NSPanel Pro 86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/), et kompakt veggpanel for noen få kontroller: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/) inkludert standardlevering.
- Nytt [Shelly Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/), et større veggpanel: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) med gratis standardlevering på selgerens vilkår.

Hvis du allerede har en Echo Show 5 fra 2021 (2. generasjon, `cronos`), sjekker du hvilken programvare den kjører:

- **Fire OS (Amazons egen programvare):** støttes ikke, så bruk enheten som en Echo. Prosjektet støtter ikke installasjon av LineageOS, vedlikehold av ROM-er fra fellesskapet eller gjenoppretting av enheten.
- **LineageOS 18.1 (en versjon av Android 11 fra fellesskapet):** du kan prøve et profilutkast, som er en fil med innstillinger. Én eier rapporterte at panelappen (ha-paneld) fungerte godt. Prosjektet har ennå ikke bekreftet dette på en enhet.

<a id="try-the-draft-profile"></a>

## Prøv profilutkastet

1. Last ned `cronos`-utkastet for din versjon av panelappen:
   - **1.1.0-rc1 eller nyere:** [denne filen](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) er 1.1-utkastet. Panelappen i versjon 1.0 avviser det.
   - **1.0:** det eldre [1.0-utkastet](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) bruker også `brightness-zero` til å slå av skjermen. Det sjekker ikke om enheten kjører LineageOS, og forutsetter at apper har tilgang til root. Profilen passer bare hvis Android oppgir modellen som `AMZN Echo Show 5 (2nd Generation)`, inkludert `AMZN`.
2. Følg [fremgangsmåten for manuell import](/nb/reference/profiles/community/#trying-a-community-profile-safely).
3. Når panelappen har startet på nytt, sjekker du den aktive profilen og tilkoblingen til Home Assistant. Test hver skjermfunksjon du trenger, før du lar panelet stå uten tilsyn.

<a id="what-is-unverified"></a>

## Hva er fortsatt ubekreftet?

Rapportene fra juli 2026 gjelder én enhet. Appen kjørte med Generic-profilen, og en senere, foreløpig innebygd profil gjenkjente enheten. Dette er fortsatt ubekreftet:

- tilkobling til Home Assistant, dashbord og berøring
- dimming, hvilemodus og vekking
- målinger av omgivelseslys
- det nåværende profilutkastet
- andre Echo Show-modeller og Kids-utgaven

De rapporterte verdiene for bakgrunnsbelysning bekrefter verken en støttet lysstyrkedriver eller trygge grenser for maskinvaren. Enheten i rapporten har en skjerm på 5,5 tommer og 1 GB RAM.

Les eierens [første rapport](https://github.com/panel-assistant/android/issues/28), [oppfølgende diagnostikk](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) og [ubearbeidede observasjoner](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="profiles-in-panel-assistant-11"></a>

## Profiler i Panel Assistant 1.1

Tre profiler for MT8163-familien er bare tilgjengelige via import. Hent de to siste fra [profilmappen](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), og følg deretter samme fremgangsmåte for import:

| Profil                                        | Revisjon | Modeller                                                                                                | Merknader                                                                                                       |
| --------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`  | `cronos`                                                                                                | `setting_defaults.dashboard_zoom: 85` for skjermen på 960×480                                                   |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`  | Echo Show 5: `checkers` (1. generasjon), `cronos` (2. generasjon); Echo Show 8: `crown` (1. generasjon) | Solteam `JSA1214`-sensor                                                                                        |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`  | Første generasjon Echo Spot `rook`, rund 2,5-tommers skjerm på 480×480                                  | TI `OPT3001`-sensor som bare måler omgivelseslys, `sensors.proximity: false`, ingen tjeneste for kameradekselet |

`rook` er ikke Echo Show 8 (2. generasjon). Disse reglene gjelder for alle tre profilene:

- **Samsvar:** `ro.product.system.device` må forekomme sammen med en identifikator for en LineageOS-versjon (`ro.build.display.id` eller `ro.lineage.device`). Originalversjonen av Fire OS gir aldri samsvar.
- **Styring:** profilene kjører uten root-tilgang, også kalt zero-root (`platform.su_form: none`, `platform.app_can_su: false`). Androids `AccessibilityService` håndterer fjernstyrte trykk, skjermbilder og styring av navigasjonsfeltet.
- **Skjerm av:** standardinnstillingen er `brightness-zero`. Det er ikke testet om `accessibility-lock` lar deg vekke skjermen ved berøring eller krever at du trykker på en volumknapp.
- **Kameradeksel:** appen kan lese av den fysiske personvernbryteren på Show 5/8, men aldri endre den.
