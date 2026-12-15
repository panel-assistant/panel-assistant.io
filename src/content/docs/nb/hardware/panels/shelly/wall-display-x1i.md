---
title: Shelly Wall Display X1i
description: Maskinvareopplysninger om Shelly Wall Display X1i, et 4-tommers panel med RK3326-S, Android 11 og kodenavnet Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 tommer, 720 × 720
support: Ikke testet
root: Ikke fastslått på denne modellen
webview_ships_with: 'Ikke fastslått'
webview_can_reach: 'Ikke fastslått. Ingen verifisert måte å oppdatere WebView-implementeringen på denne modellen.'
released: '2026-07 (anslag)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader din Shelly Wall Display X1i til fastvare 2.8.6 eller 2.8.7 før kompatibiliteten er verifisert.** I fastvare 2.8.6 og 2.8.7 er kontrollen som kunne unnta enkelte modeller fra enhetseierens låsing av startappen, fjernet. I stedet er det lagt til overvåking av `ACTION_PREFERRED_ACTIVITY_CHANGED`. Hver gang Stargates hovedaktivitet kjører eller HOME-appen endres, setter overvåkingen uten vilkår Shellys Stargate tilbake som vedvarende foretrukket HOME-app. Fastvare 2.8.6 fjerner også **Uninstall all updates**. Se [fastvareadvarselen for modellserien](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Ingen enheter av denne modellen er testet.** På [seriesiden for Wall Display](/nb/hardware/panels/shelly/) finner du kilder, OTA-mekanismen for fastvare, tilgangsmåten og sikkerhetsmerknadene som gjelder hele serien.
:::

Wall Display X1i, med fastvarekodenavn **Cally**, er et panel på 4 tommer og 720×720 med Rockchip RK3326-S (Cortex-A35) og Android 11. Den følger den nyere OTA-kanalen **WallDisplayV2** (arm64-v8a) sammen med [X2i](/nb/hardware/panels/shelly/wall-display-x2i/), [XL](/nb/hardware/panels/shelly/wall-display-xl/), Maverick og Dayna, og har tilgang til den innebygde AppStore.

<a id="initial-debugging-access"></a>

## Førstegangstilgang til feilsøking

**ADB over nettverket på TCP-port 5555 uten datamaskin er ikke bekreftet på denne modellen.** Førstegangsaktivering av USB-feilsøking og opplåsing gjennom leverandørens meny er også ubekreftet. [Fremgangsmåten for X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er bare bekreftet på X2i. Felles fastvare er ingen garanti for at den virker her. Be Shelly om fremgangsmåten for din modell og fastvare. Bruk [USB-installasjonsprogrammet](/nb/install/install-over-usb/) først når USB-feilsøking og en USB-datatilkobling er tilgjengelige. Et bygg med mulighet for root aktiverer ikke feilsøking i seg selv.

<a id="also-sold-as"></a>

## Selges også som

Shelly Wall Display X1i, fastvarekodenavn Cally.

|          |                                                                                                                                                                                                                                                                                                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                                                       |
| Skjerm   | **Kvadratisk, 720×720**, 4 tommer                                                                                                                                                                                                                                                                                                                                       |
| Android  | 11                                                                                                                                                                                                                                                                                                                                                                      |
| ABI      | arm64-v8a                                                                                                                                                                                                                                                                                                                                                               |
| Sensorer | Omgivelseslys og nærhet er dokumentert. Ingen temperatur- eller fuktighetssensor. Tilgang via Androids API er ubekreftet.                                                                                                                                                                                                                                               |
| Relé     | Utskiftbar sokkel med 1 utgang som standard. Sokkel med 2 utganger er tilvalg.                                                                                                                                                                                                                                                                                          |
| Root     | Ikke fastslått på denne modellen. Den nyere OTA-oppdateringen oppgir ingen byggtype. På en [Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/) testet med fabrikkfastvare 2.5.4 kan utvikleralternativer og USB-feilsøking låses opp i Innstillinger. Deretter kan ADB koble til, fortsatt uten root. Om det samme gjelder denne modellen, er ikke testet. |
| Lansert  | Rundt juli 2026 (anslag). Shelly kunngjorde X1i 15. juli 2026 ([lanseringsomtale, TechBuzz Ireland, juli 2026](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/)).                                                                                                                               |

Fra Panel Assistant 1.0 bruker X1i den felles Shelly-profilen. Den bygger på det [X2i](/nb/hardware/panels/shelly/wall-display-x2i/) viste om fastvaren: at skjermen kan slås helt av uten root, og at Tilbake og Hjem fungerer uten Nylige apper. X1is egne sensorer sjekkes på panelet når Panel Assistant starter. Oppførselen er ennå ikke bekreftet på noen X1i, så rapporter fra eiere er velkomne. Se [Hva X2i betyr for de andre modellene](/nb/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

Se [seriesiden for Wall Display](/nb/hardware/panels/shelly/) for bakgrunnen for tilgangsmåten, endepunktene for OTA-oppdatering (kanalen `WallDisplayV2`) og fastvarehistorikken.

<a id="source"></a>

## Kilde

[Shellys kunnskapsbase for Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
