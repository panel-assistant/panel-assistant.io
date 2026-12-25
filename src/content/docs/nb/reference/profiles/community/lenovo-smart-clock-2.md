---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Slik prøver du fellesskapsprofilen for Lenovo Smart Clock 2 (CD-24502F, Helios) med original Android 10 Go.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bruk denne fellesskapsprofilen på en Lenovo Smart Clock 2 (`LenovoCD-24502F`, kort `Helios`) som du allerede har klargjort selv. Profilen bygger på fabrikkfastvaren `1.2.2`. Prosjektet har ikke testet den på en fysisk klokke.

Panel Assistant leverer ingen verktøy for å låse opp eller flashe klokken. USB-data går via kontaktene på den magnetiske dokken. Klokken har ingen USB-port. Den har heller ikke root-tilgang, frontkamera, releer eller Zigbee- eller Thread-radio.

<a id="first-activation"></a>

## Første aktivering

1. Hold deg innen rekkevidde av klokken og følg [fremgangsmåten i fellesskapskatalogen](/nb/reference/profiles/community/#trying-a-community-profile-safely) for å importere, kontrollere og aktivere `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Profilen krever Panel Assistant 1.1. [Katalogen](/nb/reference/profiles/community/#catalogue) har en lenke til mappen der filen ligger.
2. Etter omstart kontrollerer du at profilsiden viser `Unofficial Lenovo Smart Clock 2 (CD-24502F)` som aktiv profil, ikke Generic.
3. Sjekk dimming, skjermavslåing og vekking fra både panelgrensesnittet og Home Assistant.
4. Sjekk at målingene av omgivelseslys og nærhet endrer seg. Prøv deretter volumknappene og skyvebryteren for mikrofondemping på baksiden.
5. Øv på å bytte tilbake før du lar klokken stå uten tilsyn. På profilsiden velger du **Automatisk** under **Dine paneler**. Sjekk at profilen endres, og velg deretter denne profilen igjen.

**Gå tilbake til siste fungerende profil** under **Gjenoppretting** er ikke tilgjengelig så lenge en profil er valgt for klokken. Velg **Automatisk** i stedet.

<a id="webview-and-memory"></a>

## WebView og minne

Oppgrader systemets WebView, `com.android.webview`, med en 32-biters `armeabi-v7a`-utgave. Fabrikkversjonen er utdatert. Unngå eldre Bromite-utgaver fordi de har regresjonsfeil ved bruk av omvendt proxy.

Den innebygde gjengivelsesmotoren bruker samme WebView og trenger derfor også oppgraderingen. Prosjektet har ikke bekreftet at noen bestemt utgave eller installasjonsmetode fungerer på denne klokken.

Hold dashbordene lette, for eksempel med en nattbordsklokke eller kompakte fliskort tilpasset skjermen på 480×800. Med 1 GB RAM kan et tungt dashbord eller et dashbord som vises samtidig med en kamerastrøm, få Android til å lukke apper.

<a id="vendor-packages"></a>

## Produsentpakker

Når du har valgt Panel Assistant som startapp, kan du trygt deaktivere disse fabrikkpakkene:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-mottaker)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) og `com.tonly.helios.ota` (`AsseccoryOTA`, OTA for dokken)

La `com.google.oem` være aktivert med mindre du har bekreftet at klokken ikke bruker pakken.

<a id="hardware-and-software"></a>

## Maskinvare og programvare

|                           |                                                                                                                                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifikasjon  | modell `lenovocd-24502f`                                                                                                                             |
| SoC                       | MediaTek MT8167S (`mt8167s-som`)                                                                                                                     |
| Android                   | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                             |
| ABI i brukerrommet        | Kun 32-biters `armeabi-v7a` (`ro.product.cpu.abilist64` er tom). `arm64-v8a`-apper kan ikke kjøres                                                   |
| Skjerm                    | 480×800 WVGA, 4,0 tommer, `ro.sf.lcd_density=240`                                                                                                    |
| RAM                       | 1 GB (`low_ram`)                                                                                                                                     |
| Root                      | Ingen (`su_form: none`, `app_can_su: false`)                                                                                                         |
| Sensorer                  | Android-sensorer for omgivelseslys og nærhet med to datakilder (`stk3x1x` / `ltr559`), samt akselerometer for trykk og slumring (`mc3416` / `da213`) |
| Fysiske kontroller        | Volum opp, volum ned og en skyvebryter på baksiden som demper mikrofonen ved lavt signalnivå (`KEY_MICMUTE`, tastekode 248)                          |
| Kamera / releer / radioer | Ikke noe frontkamera (`camera: false`), ingen innebygde releer og ingen Zigbee- eller Thread-radio                                                   |
| Skjerm av                 | `brightness-zero` som standard (original Android 10 Go støtter også vanlig hvilemodus)                                                               |

Systemets sertifikatlager inneholder `ISRG Root X1` (`6187b673.0`), men mangler `ISRG Root X2` (`8794b4e3.0`).
