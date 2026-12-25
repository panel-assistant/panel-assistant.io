---
title: Panelprofiler fra fellesskapet
description: Importer en profil fra fellesskapet, først og fremst for paneler uten innebygd profil, eller aktiver et kamera som profilen ikke angir.
sidebar:
  label: Oversikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Finn panelet ditt i [katalogen](#catalogue), last ned YAML-filen og følg fremgangsmåten for din versjon. Hvis panelet ikke står i katalogen, kan du [skrive en profil](/nb/reference/profiles/).

Panelappen velger aldri disse profilene automatisk. En profil kan beskrive et modifisert panel eller én rapportert installasjon. At et panel står i katalogen, betyr ikke at panelappen ha-paneld fungerer på panelet slik det selges.

<a id="trying-a-community-profile-safely"></a>

## Slik tester du en fellesskapsprofil på en trygg måte

Gjør dette bare mens noen kan se og berøre panelet. Følg [sjekklisten for profiltesting](/nb/reference/profiles/testing/).

Les YAML-filen før du importerer den. Fastvaren, endringene og alle reglene i minst én hel [samsvarsgruppe](/nb/reference/profiles/format/#match) må stemme med panelet ditt.

Åpne `http://<panel-ip>:8888/diag` for å se verdiene for panelet. Sist i `Device` står modellen etterfulgt av enhetsnavnet i parentes. `Firmware` er `build_display`, og `ha-paneld` er appversjonen. For verdier med navn som `ro.…` i katalogen kjører du `adb shell getprop` etterfulgt av navnet.

<a id="released-panel-app-10"></a>

### Utgitt panelapp 1.0

1. Åpne panelets enhetsside i Home Assistant, velg **Besøk** og åpne deretter **Profil**. Du kan også åpne `http://<panel-ip>:8888/profiles` (standardport).
2. Eksporter den aktive revisjonen og [ta en fullstendig sikkerhetskopi av panelet](/nb/manage/updates-and-recovery/#make-a-backup).
3. Velg **Importer** og deretter **Valider YAML**. Stopp hvis identiteten ikke samsvarer fullt ut, en påkrevd driver mangler eller systemet rapporterer en usikker kobling av inndata.
4. Velg **Lagre revisjon**.
5. Velg **Aktiver**. Panelappen starter på nytt.
6. Kontroller den aktive revisjonen og test deretter kontrollene og Home Assistant-entitetene. En vellykket aktivering er ingen garanti for at alle fungerer.
7. Test **Rull tilbake** før du lar panelet stå uten tilsyn. Hvis appen ikke starter som den skal, kan den selv gå tilbake til den siste fungerende profilen.

**Bruk automatisk valg** får panelet til å gå tilbake til den innebygde profilen eller til Generic hvis ingen profil samsvarer.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 med panelapp 1.1

1. [Ta en fullstendig sikkerhetskopi av panelet](/nb/manage/updates-and-recovery/#make-a-backup).

   Åpne **Alle paneler** → **Profiler** i Home Assistant og deretter den aktive profilen. Kopier hele teksten og oppbevar den sammen med den nye YAML-filen.

2. Velg **Ny profil** og erstatt teksten i redigeringsfeltet med den nye YAML-koden.
3. Velg panelet under **Kontroller på** og velg **Kontroller**. Stopp hvis en påkrevd driver mangler eller systemet rapporterer en usikker kobling av inndata.

   **Kontroller** varsler deg ikke hvis profilen er laget for annen maskinvare, så sammenlign samsvarsreglene selv.

4. Velg **Lagre profil**. Hvis du i stedet redigerer en delt profil, kan alle panelene som er tilordnet profilen, bli oppdatert.
5. Bruk knappen **Prøv på** med navnet på panelet ditt. Panelappen starter på nytt.
6. Kontroller hvilken revisjon som kjører, og test deretter kontrollene og Home Assistant-entitetene. En vellykket aktivering er ingen garanti for at alle fungerer.
7. Test at du kan gå tilbake før du lar panelet stå uten tilsyn. Velg **Automatisk** eller panelets forrige profil under **Dine paneler**.

Hvis skjermen blir mørk eller slutter å reagere, følger du [denne fremgangsmåten for gjenoppretting](/nb/reference/profiles/testing/#the-panel-is-dark-or-unresponsive). Dette gjelder begge versjonene.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Slik aktiverer du kameraet når panelprofilen ikke angir noe kamera

På de fleste paneler med fungerende kamera trenger du ikke endre profilen. Hvis kameraet ikke tilbys, åpner du panelets enhetsside i Home Assistant, velger **Besøk** og deretter **Konfigurer**. Kortet Kamera viser én av disse årsakene:

- **Profilen skjuler kameraet.** `hardware.camera: false` markerer en enhet som ikke kan brukes som romkamera, for eksempel en HDMI-inngang for opptak. Fjern linjen eller sett verdien til `true` for å tilby kameraet.
- **Android registrerte ikke noe kamera.** Hvis panelet har et kamera, angir du `hardware.camera: true` i profilen.
- **Android har ikke svart ennå.** Vent noen sekunder og last inn **Konfigurer** på nytt.

For å endre profilen lager du en redigert kopi og bruker den på panelet. Følg [fremgangsmåten for 1.1](/nb/reference/profiles/#panel-assistant-11) eller [fremgangsmåten for 1.0](/nb/reference/profiles/#panel-app-10). [Formatreferansen](/nb/reference/profiles/format/#platform-and-hardware) beskriver `hardware.camera`.

Hvis du angir et kamera som panelet ikke har, får du feilen `no_camera_id` når du prøver å åpne det. Når skjermen er av, fungerer kameraet bare hvis panelet har en fungerende LED-indikator.

Kameraet er avslått til du aktiverer det. Hvis du slår det på via kameraentiteten i Home Assistant, blir du bedt om å godkjenne det på panelets skjerm.

<a id="catalogue"></a>

## Katalog

Alle profilene her er utkast. Filer uten egen lenke ligger i [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) og krever Panel Assistant 1.1 med panelapp 1.1.

Opplåsing, flashing og vedlikehold av ROM-er dekkes ikke her.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 og Echo Spot

For MT8163-enheter med LineageOS 18.1 installert av eieren. Den opprinnelige versjonen av Fire OS støttes ikke. Finn panelets kodenavn i [modelltabellen](/nb/hardware/panels/amazon/echo-show-5-gen2/#models) og les deretter [merknadene om hva som er bekreftet](/nb/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` og `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Det lenkede `cronos`-utkastet krever panelapp 1.1. På 1.0 bruker du [1.0-versjonen av `cronos`-utkastet](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), som bruker `brightness-zero` til å slå av skjermen.

1.0-versjonen ser ikke etter LineageOS og forutsetter at apper har root-tilgang. Den samsvarer bare med det nøyaktige Android-modellnavnet `AMZN Echo Show 5 (2nd Generation)`.

I Panel Assistant 1.1 gjelder følgende for alle tre utkastene:

- De krever `ro.product.system.device` og en byggidentitet for LineageOS.
- De kjører uten root og bruker Androids `AccessibilityService` uten `su` for appen.
- De bruker som standard `brightness-zero` til å slå av skjermen.
- De forutsetter at `rook` ikke har nærhetssensor. `OPT3001` måler bare omgivelseslys.
- De har bare lesetilgang til bryteren for kameradekselet på Show 5/8.

Det lenkede `cronos`-utkastet angir også `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 og S1 Pro

For enheter klargjort av eieren. Fabrikkversjonene har ingen ADB-innstilling som eieren har tilgang til. Klargjøring krever FEL (S1) eller MediaTek BROM/fastboot (S1 Pro).

|               | MagicPad S1                         | MagicPad S1 Pro                                |
| ------------- | ----------------------------------- | ---------------------------------------------- |
| Fil           | `community-aqara-magicpad-s1.yaml`  | `community-aqara-magicpad-s1-pro.yaml`         |
| Modell        | `lumi.controller.a4acn1`            | `lumi.controller.acn002` / `AIP10A`            |
| Prosessor     | Allwinner R311                      | MediaTek MT8788                                |
| Android       | 8.1                                 | 9                                              |
| ABI           | Kun `armeabi-v7a`                   | `arm64-v8a` + `armeabi-v7a`                    |
| Nærhetssensor | Invertert `Si1151` `TYPE_PROXIMITY` | Invertert `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Radio         | UART `EFR32MG21` på `/dev/ttyS2`    | Ingen Zigbee-radio                             |
| Releer        | Ingen                               | Ingen                                          |

### JBL Link View

- `community-jbl-link-view.yaml`: `opal`-enheter klargjort av eieren med Android Things 8.1 (`OIMK.211005.001`).
- Profilen krever at `ro.oem.product.brand` er `jbl`, uavhengig av store og små bokstaver. Den samsvarer derfor aldri med Lenovo Smart Display 8/10.
- Den bruker `brightness-zero` til å slå av skjermen.
- La `com.google.android.things.sparrow.oem` være aktivert. Se [merknadene om hva som er bekreftet](/nb/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: `CD-24502F`-enheter (`Helios`) klargjort av eieren med den opprinnelige versjonen av Android 10 Go.
- Profilen er beregnet på et 32-biters `armeabi-v7a`-oppsett med startapp eller kioskmodus uten root. Se [merknadene om hva som er bekreftet](/nb/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 og 10

- `community-lenovo-smart-display-8-10.yaml`: modell 8 (`amber`) og 10 (`blueberry`) klargjort av eieren med Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: bare modell 7 (`ivy`) klargjort av eieren med `OIMC`. Profilen samsvarer ikke med fellesskapets `ivy-aosp81`-system.
- Sammenlign modellnummeret og fastvaren med [merknadene om hva som er bekreftet](/nb/reference/profiles/community/lenovo-smart-display/).
- Begge profilene støtter bare 32-biters `armeabi-v7a` og bruker `brightness-zero` til å slå av skjermen.
- La `com.google.android.things.sparrow.oem` være aktivert.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) er for enheter med LineageOS 15.1 (Android 8.1) installert av eieren. Profilen samsvarer med `lenovo starview` / `starfire`.

- Den bruker `KEYCODE_SLEEP` til å slå av skjermen.
- Berøring vekker ikke panelet, men en volumknapp gjør det.
- Bidragsyteren har bekreftet at Home Assistant kan dimme skjermen, slå den av og vekke panelet. Se [oppsettsveiledningen](/nb/reference/profiles/community/lenovo-thinksmart-view/).

Det lenkede utkastet (`0.4.1`) krever panelapp 1.1 og `ro.lineage.device=starfire`. På 1.0 bruker du [utkast `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) er for versjonen av [Portworld YC-SM10P](/nb/hardware/panels/portworld/yc-sm10p/) med RK3566 og Android 11. Profilen krever at apper har root-tilgang. Bruk samme fil på 1.0 og 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) er for KonstaKANG LineageOS (Android 16) med en berøringsskjerm som er kjøpt separat. Berøring vekker skjermen først når du har lagt til en Android-konfigurasjonsfil for inndata fra skjermen. Bruk samme fil på 1.0 og 1.1.

### Sunworld YC-SM55P

Prøv den medfølgende `sunworld-p76s01`-profilen først. Fra og med panelapp 1.0.10 gjenkjenner den prefikset `P76S01-` i visningsnavnet for Android-bygget på både YC-SM55P og YC-SM08P. I 1.1 leser den også av bevegelsessensoren hvis panelet har en.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) er basert på én bidragsyters 5,5-tommers YC-SM55P med RK3576S.

- Panelet bruker Portworld P76S01-kortet, som også finnes i 8-tommers YC-SM08P og variantene som selges under navnene Wiren Board, ALLNET og herry-24.
- Valgfrie sensorer og kameraet forblir deaktivert til de er testet på et fysisk panel. Se [merknadene om hva som er bekreftet](/nb/reference/profiles/community/sunworld-yc-sm55p/).
- Det lenkede utkastet krever panelapp 1.1. På 1.0 bruker du [revisjon `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
