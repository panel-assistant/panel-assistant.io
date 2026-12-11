---
title: Shelly Wall Display X2
description: Maskinvareopplysninger om Shelly Wall Display X2, et 6,9-tommers panel med SC7731E, Android 8.1 og kodenavnet Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 tommer, 1440 × 720
support: Ikke testet
root: Ikke fastslått på denne modellen
webview_ships_with: 'Ikke fastslått'
webview_can_reach: 'Ikke fastslått. Ingen verifisert måte å oppdatere WebView-implementeringen på denne modellen.'
released: '2025-01 (anslag)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ingen enheter av denne modellen er testet.** Panel Assistant velger den medfølgende profilen for eldre Shelly-modeller, som ennå ikke er kjørt på noen X2. På [seriesiden for Wall Display](/nb/hardware/panels/shelly/) finner du kilder, OTA-mekanismen for fastvare, tilgangsmåten og sikkerhetsmerknadene som gjelder hele serien.
:::

Wall Display X2, med fastvarekodenavn **Pegasus**, er et panel på 6,9 tommer og 1440×720 med Spreadtrum/UNISOC SC7731E (Cortex-A7) og Android 8.1. Den følger den eldre OTA-kanalen **WallDisplay** (armeabi-v7a) sammen med [originalmodellen](/nb/hardware/panels/shelly/wall-display/).

<a id="initial-debugging-access"></a>

## Førstegangstilgang til feilsøking

**ADB over nettverket på TCP-port 5555 uten datamaskin er ikke bekreftet på denne modellen.** Førstegangsaktivering av USB-feilsøking og opplåsing gjennom leverandørens meny er også ubekreftet. [Fremgangsmåten for X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er bare bekreftet på X2i. Felles fastvare er ingen garanti for at den virker her. Be Shelly om fremgangsmåten for din modell og fastvare. Bruk [USB-installasjonsprogrammet](/nb/install/install-over-usb/) først når USB-feilsøking og en USB-datatilkobling er tilgjengelige. Et bygg med mulighet for root aktiverer ikke feilsøking i seg selv.

<a id="also-sold-as"></a>

## Selges også som

Shelly Wall Display X2, SAWD-2A1XX10EU1, fastvarekodenavn Pegasus, enhets-ID e500_7731e_32u_o.

|          |                                                                                                                                                                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                                                                                                           |
| Skjerm   | **1440×720**, 6,9 tommer                                                                                                                                                                                                                           |
| Android  | 8.1                                                                                                                                                                                                                                                |
| ABI      | armeabi-v7a                                                                                                                                                                                                                                        |
| Sensorer | Temperatur, luftfuktighet, omgivelseslys og nærhet er dokumentert. Tilgang via Androids API er ubekreftet.                                                                                                                                         |
| Relé     | 1 utgang                                                                                                                                                                                                                                           |
| Root     | Ikke fastslått på denne modellen. Det er ingen bekreftede opplysninger om byggtype i OTA-oppdateringen for akkurat denne modellen.                                                                                                                 |
| Lansert  | Rundt januar 2025 (anslag). Kunngjort sammen med Shellys Gen4-serie på CES 2025 ([Shellys egen presseside for CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)). |

Se [seriesiden for Wall Display](/nb/hardware/panels/shelly/) for bakgrunnen for tilgangsmåten, endepunktene for OTA-oppdatering (kanalen `WallDisplay`) og fastvarehistorikken.

<a id="source"></a>

## Kilde

[Shellys kunnskapsbase for Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2).
