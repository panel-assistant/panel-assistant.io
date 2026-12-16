---
title: Lenovo Smart Display 7, 8 og 10
description: Dokumentasjon for de separate fellesskapsprofilene for Lenovo Smart Display 7 (ivy), 8 (amber) og 10 (blueberry) klargjort av eieren.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Disse fellesskapsprofilene kan bare importeres manuelt. De bygger på statisk analyse av fastvaren for Android Things 8.1 (`OIMK` / `OIMC`) `userdebug`-bygg klargjort av eieren. De hører bare hjemme i den separate fellesskapskategorien. Prosjektet leverer dem ikke med appen, velger dem ikke automatisk og har ikke verifisert dem på fysisk maskinvare. Panel Assistant leverer ingen verktøy for å låse opp oppstartslasteren, bruke EDL eller flashe fastvaren. Klargjøring, gjenoppretting og ROM-vedlikehold ligger utenfor prosjektet.
:::

Lenovos smartskjermer med Android Things har mistet støtten fra skytjenesten. De finnes i to maskinvarefamilier med samme rene 32-biters `armeabi-v7a`-brukermiljø på Android 8.1 (API 27) og samme håndtering av periferiutstyr i Android Things. 8- og 10-tommersmodellene (`amber` og `blueberry`) har Qualcomm Snapdragon 624, og 7-tommersmodellen (`ivy`) har MediaTek MT8167S.

|                          | Smart Display 8 (`amber`) og 10 (`blueberry`)                                                                                                                                          | Smart Display 7 (`ivy`)                                                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfil                | `community-lenovo-smart-display-8-10.yaml` (i Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (i Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Modellnumre              | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10"), `SD-X501F` (M10 Japan uten høyttalerforsterker)                                                                                        | `CD-17302F` (7")                                                                                                                                                                    |
| Profilens identifikasjon | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                         | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, eller `oem_product_name: cd-17302f`, eller `model: cd-17302f`                                                                       |
| SoC                      | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                         | MediaTek `MT8167S` (kort `mt8516`)                                                                                                                                                  |
| Android / ABI            | Android Things 8.1 (`OIMK`, API 27, `userdebug`), kun `armeabi-v7a`                                                                                                                    | Android Things 8.1 (`OIMC`, API 27, `userdebug`) eller fellesskapets `ivy-aosp81`, kun `armeabi-v7a`                                                                                |
| Skjerm                   | 800×1280 (8,0", `amber`) eller 1200×1920 (10,1", `blueberry`)                                                                                                                          | 600×1024 (7,0", `ivy`)                                                                                                                                                              |
| Omgivelseslys            | Android `TYPE_LIGHT` via `com.google.android.things.sparrow.oem`                                                                                                                       | VCNL4200 `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (`OIMC`) eller driveren i `ivy-aosp81`                                                                            |
| Skjerm av                | `brightness-zero` (baklys på 0 og svart overlegg med vekking ved trykk)                                                                                                                | `brightness-zero` på `OIMC`. Vanlig Android-hvilemodus er tilgjengelig på `ivy-aosp81`.                                                                                             |
| WebView / TLS            | Kun `com.android.webview` (`armeabi-v7a`, høyst Chromium 138) eller innebygd visning. Har `ISRG Root X1`, mangler `ISRG Root X2`.                                                      | Kun `com.android.webview` (`armeabi-v7a`, høyst Chromium 138) eller innebygd visning. Har `ISRG Root X1`, mangler `ISRG Root X2`.                                                   |

<a id="scope-and-owner-provisioned-boundary"></a>

## Omfang og eierens ansvar for klargjøring

Panel Assistant låser aldri opp oppstartslastere, kjører aldri EDL-lastere og flasher aldri systempartisjoner. Profilene gjelder bare når eieren allerede har klargjort sin egen maskinvare med et `userdebug`-bygg av Android Things 8.1 (`OIMK` / `OIMC`) eller fellesskapets fullstendige AOSP-system (`ivy-aosp81`). Låst fabrikkfastvare støttes ikke.

<a id="screen-off-and-wake-behaviour"></a>

## Skjermavslåing og vekking

På Android Things-byggene `OIMK` og `OIMC` avviser `PowerManagerService` alle forespørsler om hvile (`goToSleep()` og `lockNow()`). Hvis strømmen til Himax MIPI-DSI-panelet slås av på `amber` eller `blueberry`, slutter også vekking ved berøring å virke. Begge fellesskapsprofilene bruker derfor `brightness-zero`. Baklyset blir helt mørkt når lysstyrken settes til `0`, mens et heldekkende svart overlegg beholder berøringsfunksjonen for vekking ved trykk. Eiere med fellesskapets fullstendige AOSP (`ivy-aosp81`) på 7-tommersmodellen har vanlig Android-hvilemodus tilgjengelig hvis de vil endre metoden lokalt.

<a id="keep-list-and-package-disable-recommendations"></a>

## Pakker du bør beholde eller kan deaktivere

Begge profiler har valgfrie og anbefalte oppføringer for deaktivering av ubrukte skall- og telemetripakker fra Google og Android Things. Tjenesten for produsentens periferiutstyr skal beholdes:

- **Deaktiver aldri `com.google.android.things.sparrow.oem`.** På Android Things `OIMK` og `OIMC` kjører Android Things' PIO-driver for omgivelseslyssensoren (inkludert VCNL4200-sensoren på `ivy`) og de fysiske volumknappene i brukermiljøet i `sparrow.oem`. Deaktivering stopper omgivelseslysmåling og de fysiske volumknappene. Behold også `com.google.assistant.gallium.client.androidthingshost` på `OIMK`.
- **Kan trygt deaktiveres på `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` og `com.google.android.things.customcheckin`.
- **Kan trygt deaktiveres på `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` og `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Maskinvare og kjente særtrekk

- **Slik skilles 8-tommers (`amber`) og 10-tommers (`blueberry`).** Mange eiere kjører 10-tommersavbildningen `blueberry` for `OIMK` på 8-tommers `amber`. Da rapporterer `ro.oem.product.model` verdien `Lenovo Smart Display 10` på begge. Profilen sjekker `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` og `ro.oem.product.brand=Lenovo` (slik at `iot_msm8x53_som`-enheter fra andre produsenter utelates). Den skiller størrelsene ved hjelp av fysisk skjermoppløsning (`800×1280` mot `1200×1920`).
- **Japansk M10-variant uten høyttaler.** `SD-X501F` (Japan M10) kombinerer `blueberry`-kortet med et 8-tommers panel uten høyttalerforsterkeren. Høyttaleravspilling er derfor utilgjengelig på denne varianten.
- **Mikrofonforsterkning på `amber` / `blueberry` (`mixer_paths.xml`).** Fabrikkens `/system/etc/mixer_paths.xml` definerer verken `DEC1 Volume` eller `DEC2 Volume` på `speaker-dmic-endfire-TERT_MI2S_TX` (0 dB som standard, for svakt for vekkeord eller taleopptak med Assist). Eiere som ønsker taleopptak på `userdebug`-bygg, må legge til `DEC1 Volume=108` og `DEC2 Volume=108` i `/system/etc/mixer_paths.xml`.
- **Rent 32-biters `armeabi-v7a`-brukermiljø og betrodde TLS-sertifikater.** `ro.product.cpu.abilist64` er tom på alle tre modellene, så 64-biters `arm64-v8a`-APK-er og binærpakker kan ikke kjøres. Systemets WebView kan oppgraderes til `armeabi-v7a`-utgaver av `com.android.webview` opp til Chromium 138 på Android 8.1 (API 27). Du kan også bruke `armeabi-v7a`-utgaven av den innebygde visningen. Systemets CA-lager har `ISRG Root X1` (`6187b673.0`) og mangler `ISRG Root X2` (`8794b4e3.0`). Omvendte proxyer som bruker Let's Encrypt-sertifikater, bør levere standardsertifikatet med kjede til `ISRG Root X1`.
- **Skjermtastatur og tidssonedatabase.** Lenovos skjermtastatur kan utebli på 10-tommers `SD-X701B` med `OIMK`. Bruk da et annet skjermtastatur (IME) eller sett opp Wi-Fi med ADB. Standardbyggene `OIMK` (2021) og `OIMC` (2019) har eldre versjoner av `/system/usr/share/zoneinfo/tzdata`. Klokken kan vise én time feil i sommertidsperioden hvis eieren ikke oppdaterer filene.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåten i fellesskapskatalogen](/nb/reference/profiles/community/) for å importere `community-lenovo-smart-display-8-10.yaml` eller `community-lenovo-smart-display-7.yaml` fra [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (tilgjengelig i Panel Assistant 1.1). Sjekk at opplysningene i forhåndsvisningen stemmer med enheten din, og aktiver profilen mens du kan se og berøre panelet.
