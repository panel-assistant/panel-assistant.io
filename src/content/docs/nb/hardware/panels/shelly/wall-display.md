---
title: Shelly Wall Display (originalmodellen)
description: Maskinvareopplysninger om den opprinnelige Shelly Wall Display, et 4-tommers panel med MT6580, Android 7 og kodenavnet Stargate.
vendor: Shelly
model: Wall Display (originalmodellen)
soc: MT6580
android: '7.0'
screen: 4 tommer, 480 × 480
support: Under utredning
root: 'Ikke fastslått. Ubekreftet grunnbygg av typen userdebug.'
webview_ships_with: 'Fabrikkversjonen er ikke fastslått'
webview_can_reach: 'Chromium 119.0.6045.194 via Shellys offisielle WebView-ZIP. Dette er øvre hovedversjon for Android 7.'
released: '2023-09 (anslag)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (originalmodellen)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Kun undersøkt. Ingen enheter av denne modellen er testet.** På [seriesiden for Wall Display](/nb/hardware/panels/shelly/) finner du kilder, OTA-mekanismen for fastvare, tilgangsmåten og sikkerhetsmerknadene som gjelder hele serien.
:::

:::caution
**Leveres med Android 7.0**, som er eldre enn den eldste Android-versjonen Panel Assistant støtter.
:::

Den opprinnelige Wall Display, med fastvarekodenavn **Stargate**, er grunnmodellen i [Shelly Wall Display-serien](/nb/hardware/panels/shelly/). Den har et panel på 4 tommer og 480×480, MediaTek MT6580 og Android 7. Den følger den eldre OTA-kanalen **WallDisplay** (armeabi-v7a) sammen med [X2](/nb/hardware/panels/shelly/wall-display-x2/).

<a id="initial-debugging-access"></a>

## Førstegangstilgang til feilsøking

**ADB over nettverket på TCP-port 5555 uten datamaskin er ikke bekreftet på denne modellen.** Førstegangsaktivering av USB-feilsøking og opplåsing gjennom leverandørens meny er også ubekreftet. [Fremgangsmåten for X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er bare bekreftet på X2i. Felles fastvare er ingen garanti for at den virker her. Be Shelly om fremgangsmåten for din modell og fastvare. Selv med feilsøkingstilgang kan Panel Assistant ikke installeres. Android 7.0 er eldre enn minstekravet, så ingen installasjonsmetode gjelder for denne modellen.

<a id="also-sold-as"></a>

## Selges også som

Shelly Wall Display, SAWD-0A1XX10EU1, fastvarekodenavn Stargate, enhets-ID k400_mt6580_32_n.

|          |                                                                                                                                                                                                                                                                                                      |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | MediaTek **MT6580**                                                                                                                                                                                                                                                                                  |
| Skjerm   | **Kvadratisk, 480×480**, 4 tommer                                                                                                                                                                                                                                                                    |
| Android  | 7.0                                                                                                                                                                                                                                                                                                  |
| ABI      | armeabi-v7a                                                                                                                                                                                                                                                                                          |
| Sensorer | Temperatur, luftfuktighet og omgivelseslys er dokumentert. Tilgang via Androids API er ubekreftet.                                                                                                                                                                                                   |
| Relé     | 1 utgang                                                                                                                                                                                                                                                                                             |
| WebView  | Ikke med i den vanlige OTA-oppdateringen. Shelly publiserer en egen ZIP-fil som installerer `com.google.android.webview` **119.0.6045.194**.                                                                                                                                                         |
| Root     | Ikke fastslått på denne modellen. OTA-oppdateringen oppgir et grunnbygg av typen `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), så `adb root` kan fungere **hvis** en ADB-tilkobling kan opprettes. Dette er ikke bekreftet på noen enhet.                              |
| Lansert  | Rundt september 2023 (anslag). Shelly viste Wall Display for første gang på IFA i Berlin i september 2023 ([omtale av Shellys produkter på IFA Berlin 2023, Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)). |

Se [seriesiden for Wall Display](/nb/hardware/panels/shelly/) for bakgrunnen for tilgangsmåten, endepunktene for OTA-oppdatering (kanalen `WallDisplay`) og fastvarehistorikken.

<a id="source"></a>

## Kilde

[Shellys kunnskapsbase for Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
