---
title: 'Shelly Wall Display X1i'
description: 'Hardwareoplysninger om Shelly Wall Display X1i, et RK3326-S-panel på 4 tommer med Android 11 og kodenavnet Cally.'
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: '4 tommer, 720 × 720'
support: 'Ikke testet'
root: 'Ikke fastslået på denne model'
webview_ships_with: 'Ikke fastslået'
webview_can_reach: 'Ikke fastslået. Ingen verificeret metode til at opdatere WebView-implementeringen på denne model'
released: '2026-07 (estimat)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Behold firmware 2.8.5 eller ældre]
**Opgrader ikke din Shelly Wall Display X1i til firmware 2.8.6 eller 2.8.7, før kompatibiliteten er verificeret.** I firmware 2.8.6 og 2.8.7 er den kontrol, der kunne undtage enkelte modeller fra enhedsejerens låsning af startappen, fjernet. I stedet er der tilføjet overvågning af `ACTION_PREFERRED_ACTIVITY_CHANGED`. Hver gang Stargates hovedaktivitet kører, eller HOME-appen skifter, sætter overvågningen ubetinget Shellys Stargate tilbage som vedvarende foretrukken HOME-app. Firmware 2.8.6 fjerner også **Uninstall all updates**. Se [firmwareadvarslen for modelserien](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Ingen enhed af denne model er testet.** [Siden om Wall Display-serien](/da/hardware/panels/shelly/) beskriver, hvor panelerne fås, hvordan OTA-opdateringerne fungerer, hvordan du får adgang, og hvilke sikkerhedsforhold der gælder for serien.
:::

Wall Display X1i har firmwarekodenavnet **Cally**. Det er et 4-tommers panel på 720×720 med Rockchip RK3326-S (Cortex-A35) og Android 11. Det følger det nyere OTA-spor **WallDisplayV2** (arm64-v8a) sammen med [X2i](/da/hardware/panels/shelly/wall-display-x2i/), [XL](/da/hardware/panels/shelly/wall-display-xl/), Maverick og Dayna og har adgang til den indbyggede AppStore.

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

**Netværks-ADB på TCP-port 5555 uden en computer er ikke fastslået på denne model.** Hverken den første adgang via USB-fejlfinding eller oplåsning af producentens menu er verificeret på modellen. Fremgangsmåden for [X2i](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er kun bekræftet på X2i. Fælles firmware viser ikke, at den virker her. Spørg Shelly om fremgangsmåden til din model og firmware. Brug først [USB-installationsprogrammet](/da/install/install-over-usb/), når USB-fejlfinding og en USB-dataforbindelse er tilgængelige. Et build med mulighed for root slår ikke i sig selv fejlfinding til.

<a id="also-sold-as"></a>

## Sælges også som

Shelly Wall Display X1i, firmwarekodenavn Cally.

|          |                                                                                                                                                                                                                                                                                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                                                                             |
| Skærm    | **720×720, kvadratisk**, 4 tommer                                                                                                                                                                                                                                                                                                                                                             |
| Android  | 11                                                                                                                                                                                                                                                                                                                                                                                            |
| ABI      | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                     |
| Sensorer | Omgivelseslys og nærhed er dokumenteret. Ingen sensor til temperatur eller luftfugtighed. Adgang via Androids API er ikke verificeret                                                                                                                                                                                                                                                         |
| Relæ     | Udskiftelig base med 1 udgang som standard og mulighed for en base med 2 udgange                                                                                                                                                                                                                                                                                                              |
| Root     | Root er ikke fastslået på denne model. Den nyere OTA-pakke angiver ingen buildtype. På en [Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/) med fabriksfirmware 2.5.4 kunne vi åbne udviklerindstillingerne og slå USB-fejlfinding til fra appen Indstillinger. Derefter kunne ADB oprette forbindelse, stadig uden root. Det er ikke testet, om det samme gælder denne model. |
| Udgivet  | Ca. juli 2026 (estimat). Shelly præsenterede X1i den 15. juli 2026 ([omtale af lanceringen, TechBuzz Ireland, juli 2026](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/))                                                                                                                                            |

Fra Panel Assistant 1.0 bruger X1i den fælles Shelly-profil. Den bygger på firmwaretestene af [X2i](/da/hardware/panels/shelly/wall-display-x2i/), hvor skærmen kunne slukkes helt uden root, og Tilbage og Start var tilgængelige, mens Seneste apps ikke var det. Panel Assistant kontrollerer X1i’s egne sensorer på panelet ved opstart. Det er endnu ikke bekræftet på en X1i, så ejere må gerne sende en rapport. Se [hvad erfaringerne med X2i betyder for resten af serien](/da/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

Se [siden om Wall Display-serien](/da/hardware/panels/shelly/) for baggrunden for adgangsmetoden, OTA-adresserne til sporet `WallDisplayV2` og oversigten over firmwareversioner.

<a id="source"></a>

## Kilde

[Shellys vidensbase om Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
