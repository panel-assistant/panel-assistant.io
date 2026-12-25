---
title: Echo Show 5 Gen 2 (ägarrapport om LineageOS)
description: Vad en ägare rapporterade om en Echo Show 5 från 2021 med LineageOS 18.1 och vad som ännu inte har bekräftats.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Om du ska köpa en panel för att visa kontrollpanelen i Home Assistant, välj en annan modell i [panelguiden](/sv/install/supported-panels/). Kontrollera exakt modell och firmware innan du köper. Väggpaneler kan också behöva en monteringsdosa, anslutning till elnätet och en installatör.

Priser i Storbritannien kontrollerade den 22 november 2026:

- Begagnad Echo Show 5 från 2021 i gott skick: [44,98 £](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) inklusive frakt.
- Ny [Sonoff NSPanel Pro 86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/), en kompakt väggpanel för några få reglage: [75 £](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/) inklusive standardfrakt.
- Ny [Shelly Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/), en större väggpanel: [159,99 £](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) med kostnadsfri standardfrakt enligt säljarens villkor.

Om du redan äger en Echo Show 5 från 2021 (andra generationen, `cronos`) kontrollerar du vilket operativsystem den kör:

- **Fire OS (Amazons egen programvara):** stöds inte, så använd enheten som en Echo. Projektet ger ingen support för installation av LineageOS, underhåll av ROM-avbilder från gemenskapen eller återställning av enheten.
- **LineageOS 18.1 (en version av Android 11 från gemenskapen):** du kan prova ett profilutkast, som är en fil med inställningar. En ägare rapporterade att panelappen (ha-paneld) fungerade bra. Projektet har ännu inte bekräftat detta på någon enhet.

<a id="try-the-draft-profile"></a>

## Prova profilutkastet

1. Ladda ned utkastet för `cronos` som passar din version av panelappen:
   - **1.1.0-rc1 eller senare:** den [länkade filen](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) är utkastet för 1.1. Panelappen i version 1.0 avvisar det.
   - **1.0:** det äldre [utkastet för 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) använder också `brightness-zero` för att släcka skärmen. Det kontrollerar inte om enheten kör LineageOS och förutsätter att appar kan få rootåtkomst. Det matchar bara om Android anger modellen som `AMZN Echo Show 5 (2nd Generation)`, inklusive `AMZN`.
2. Följ [anvisningarna för manuell import](/sv/reference/profiles/community/#trying-a-community-profile-safely).
3. Kontrollera den aktiva profilen och anslutningen till Home Assistant när panelappen har startat om. Testa alla skärmfunktioner du behöver innan du lämnar panelen utan tillsyn.

<a id="what-is-unverified"></a>

## Vad som ännu inte har bekräftats

Rapporterna från juli 2026 gäller en enda enhet. Appen kördes med Generic-profilen och en senare, preliminär inbyggd profil kände igen enheten. Följande är fortfarande obekräftat:

- anslutning till Home Assistant, kontrollpanel och pekstyrning
- dimning, vila och väckning
- avläsning av omgivningsljus
- det aktuella profilutkastet
- andra Echo Show-modeller och Kids-utgåvan

De rapporterade värdena för bakgrundsbelysningen visar inte att det finns någon drivrutin för ljusstyrka som stöds eller vilka gränsvärden som är säkra för hårdvaran. Den rapporterade enheten har en skärm på 5,5 tum och 1 GB RAM.

Läs ägarens [första rapport](https://github.com/panel-assistant/android/issues/28), [uppföljande diagnostik](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) och [obearbetade observationer](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="profiles-in-panel-assistant-11"></a>

## Profiler i Panel Assistant 1.1

För MT8163-serien finns tre profiler som bara kan importeras manuellt. Hämta de två sista från [profilmappen](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) och följ sedan samma anvisningar för import:

| Profil                                        | Revision | Modeller                                                                                                                 | Anmärkningar                                                                                                   |
| --------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`  | `cronos`                                                                                                                 | `setting_defaults.dashboard_zoom: 85` för skärmen på 960×480                                                   |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`  | Echo Show 5: `checkers` (första generationen), `cronos` (andra generationen); Echo Show 8: `crown` (första generationen) | Solteam `JSA1214`-sensor                                                                                       |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`  | Första generationens Echo Spot `rook`, rund 2,5-tumsskärm på 480×480                                                     | TI `OPT3001`-sensor som enbart mäter omgivningsljus, `sensors.proximity: false`, ingen tjänst för kameraluckan |

`rook` är inte Echo Show 8 (andra generationen). Följande regler gäller för alla tre profilerna:

- **Matchning:** `ro.product.system.device` måste kombineras med en matchande byggidentitet för LineageOS (`ro.build.display.id` eller `ro.lineage.device`). Fire OS i originalutförande matchar aldrig.
- **Styrning:** profilerna körs utan rootåtkomst, ett läge som kallas zero-root (`platform.su_form: none`, `platform.app_can_su: false`). Androids `AccessibilityService` hanterar fjärrstyrda tryck, skärmbilder och styrning av navigeringsfältet.
- **Skärmsläckning:** standardinställningen är `brightness-zero`. Det är inte testat om `accessibility-lock` låter dig väcka skärmen genom att trycka på den eller om du måste använda en volymknapp.
- **Kameralucka:** appen kan läsa av den fysiska integritetsbrytaren på Show 5/8 men aldrig ändra dess läge.
