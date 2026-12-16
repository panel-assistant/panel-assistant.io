---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Maskinvare og oppsett for den manuelt importerbare fellesskapsprofilen for Lenovo Smart Clock 2 (CD-24502F, Helios) med original Android 10 Go.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Denne fellesskapsprofilen kan bare importeres manuelt. Den bygger på statisk analyse av fabrikkfastvaren for Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Prosjektet leverer den ikke med appen, velger den ikke automatisk og har ikke verifisert den på fysisk maskinvare. Panel Assistant leverer ingen verktøy for å låse opp oppstartslasteren, bruke BROM/EDL eller flashe fastvaren.
:::

Lenovo Smart Clock 2 (`LenovoCD-24502F`, kort `Helios`) er en 4,0-tommers smartklokke som står på en benk. Den kjører original Android 10 Go (`QP1A.190711.020`, `ro.config.low_ram=true`) med 1 GB RAM og et rent 32-biters `armeabi-v7a`-brukermiljø. Kabinettet har ingen tilgjengelig USB-port (USB-data går via fjærkontaktene til den magnetiske dokken på baksiden), og fabrikkfastvaren med `user/release-keys` mangler `su`. Profilen er derfor bare beregnet på oppsett med startapp og kioskmodus uten root, klargjort av eieren.

|                           |                                                                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifikasjon  | modell `lenovocd-24502f`                                                                                                                          |
| SoC                       | MediaTek MT8167S (`mt8167s-som`)                                                                                                                  |
| Android                   | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                          |
| ABI i brukermiljøet       | Kun 32-biters `armeabi-v7a` (`ro.product.cpu.abilist64` er tom)                                                                                   |
| Skjerm                    | 480×800 WVGA, 4,0 tommer, `ro.sf.lcd_density=240`                                                                                                 |
| RAM                       | 1 GB (`low_ram`)                                                                                                                                  |
| Root                      | Ingen (`su_form: none`, `app_can_su: false`)                                                                                                      |
| Sensorer                  | Omgivelseslys og nærhet via to alternative Android-sensorer (`stk3x1x` / `ltr559`), samt akselerometer for trykk og slumring (`mc3416` / `da213`) |
| Fysiske kontroller        | Volum opp, volum ned og en aktivt lav skyvebryter på baksiden som demper mikrofonen (`KEY_MICMUTE`, tastekode 248)                                |
| Kamera / releer / radioer | Ingen frontkamera (`camera: false`), ingen innebygde releer og ingen Zigbee- eller Thread-radio                                                   |
| Skjerm av                 | `brightness-zero` er forsiktig standardvalg. Original Android 10 Go støtter også vanlig Android-hvilemodus.                                       |

<a id="memory-webview-and-tls-trust"></a>

## Minne, WebView og betrodde TLS-sertifikater

Med 1 GB RAM og minnebegrensningene i Android 10 Go kan tunge Home Assistant-dashbord eller samtidig bruk av WebView og kamerastreaming få systemet til å avslutte prosesser når minnet tar slutt. Hold dashbordet lett, for eksempel med en nattbordsklokke eller kompakte fliskort tilpasset skjermen på 480×800.

Alle APK-er, pakker for den innebygde visningen og plattformspesifikke hjelpeprogrammer må inneholde `armeabi-v7a`-binærfiler, siden 64-biters `arm64-v8a`-binærfiler ikke kan kjøres. Fabrikkens AOSP `com.android.webview` på API 29 er utdatert. Systemets CA-lager inneholder `ISRG Root X1` (`6187b673.0`), men mangler `ISRG Root X2` (`8794b4e3.0`). Oppgrader `armeabi-v7a`-utgaven av `com.android.webview` (unngå eldre Bromite-bygg med feil i bruk med omvendt proxy) eller bruk `armeabi-v7a`-utgaven av den innebygde visningen.

<a id="vendor-packages"></a>

## Produsentpakker

Når eieren har valgt Panel Assistant som startapp, kan disse fabrikkpakkene trygt deaktiveres eller begrenses:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-mottaker)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` og `AsseccoryOTA` (OTA for dokken)

Behold `com.google.oem` aktiv med mindre du har bekreftet at pakken er ubrukt på den aktuelle enheten.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåten i fellesskapskatalogen](/nb/reference/profiles/community/) for å importere `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (i Panel Assistant 1.1). Valider og aktiver profilen mens noen kan se og berøre klokken. Etter omstart:

1. Sjekk at profilsiden viser `Unofficial Lenovo Smart Clock 2 (CD-24502F)` som aktiv, og at profilen ikke går tilbake til Generic.
2. Sjekk dimming, skjermavslåing og vekking fra både panelgrensesnittet og Home Assistant.
3. Sjekk at målingene av omgivelseslys og nærhet reagerer på faktiske endringer. Prøv også volumknappene og skyvebryteren for mikrofonen på baksiden.
4. Prøv **Roll back** før du lar klokken bruke profilen uten tilsyn.
