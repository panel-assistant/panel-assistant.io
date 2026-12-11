---
title: Shelly Wall Display X1i
description: Date hardware pentru Shelly Wall Display X1i, un panou de 4 inchi cu RK3326-S și Android 11, cu numele de cod Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 inchi, 720 × 720
support: Netestat
root: Acces root neconfirmat pe acest model
webview_ships_with: 'Neconfirmat'
webview_can_reach: 'Neconfirmat. Nu a fost verificată nicio metodă de actualizare a furnizorului WebView pe acest model'
released: '2026-07 (estimativ)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Nu a fost testat niciun exemplar al acestui model.** Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru surse, mecanismul de actualizare OTA a firmware-ului, modul de acces și observațiile despre securitate comune întregii game.
:::

Wall Display X1i, cu numele de cod de firmware **Cally**, are un ecran de 4 inchi, 720×720, un Rockchip RK3326-S (Cortex-A35) și Android 11. Folosește ramura OTA modernă **WallDisplayV2** (arm64-v8a), ca și [X2i](/ro/hardware/panels/shelly/wall-display-x2i/), [XL](/ro/hardware/panels/shelly/wall-display-xl/), Maverick și Dayna, și are acces la magazinul integrat AppStore.

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

**ADB prin rețea pe portul TCP 5555 fără computer nu a fost verificat pe acest model.** Nici activarea inițială a depanării prin USB și nici deblocarea din meniul producătorului nu au fost verificate pe acest model. [Procedura pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) este confirmată doar pe X2i. Firmware-ul comun nu dovedește că funcționează și aici. Cere de la Shelly procedura pentru modelul și firmware-ul tău. Folosește [programul de instalare prin USB](/ro/install/install-over-usb/) abia după ce ai acces la depanarea prin USB și la o conexiune USB de date. O versiune de firmware care permite acces root nu activează singură depanarea.

<a id="also-sold-as"></a>

## Alte denumiri

Shelly Wall Display X1i, nume de cod de firmware Cally.

|         |                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                                                                                                                  |
| Ecran   | **720×720, pătrat**, 4 inchi                                                                                                                                                                                                                                                                                                                                                                                                       |
| Android | 11                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ABI     | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Senzori | Sunt documentați senzori de lumină ambiantă și de proximitate. Nu are senzori de temperatură sau umiditate. Accesul prin API-ul Android nu a fost verificat.                                                                                                                                                                                                                                                                       |
| Releu   | Bază interschimbabilă, cu 1 ieșire standard sau 2 ieșiri cu baza opțională                                                                                                                                                                                                                                                                                                                                                         |
| Root    | Accesul root nu a fost confirmat pe acest model. OTA din ramura modernă nu indică tipul de compilare. Pe un [Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/) testat cu firmware-ul din fabrică 2.5.4, opțiunile pentru dezvoltatori și depanarea prin USB se deblochează din aplicația Settings. ADB se conectează apoi în continuare fără root. Nu s-a testat dacă procedura este valabilă și pentru acest model. |
| Lansare | Aproximativ în iulie 2026. Shelly a anunțat X1i la 15 iulie 2026 ([articol despre lansare, TechBuzz Ireland, iulie 2026](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/)).                                                                                                                                                                                |

Începând cu Panel Assistant 1.0, X1i folosește profilul comun Shelly. Acesta preia funcțiile observate pe [X2i](/ro/hardware/panels/shelly/wall-display-x2i/) cu acest firmware: stingerea completă a ecranului fără root și comenzile Înapoi și Acasă, fără Aplicații recente. Panel Assistant verifică senzorii proprii ai panoului la pornire. Nu a fost confirmat încă niciun X1i, așa că un raport de la un proprietar este binevenit. Vezi [Ce înseamnă rezultatele de pe X2i pentru restul gamei](/ro/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru explicația completă a modului de acces, adresele de actualizare OTA (ramura `WallDisplayV2`) și istoricul versiunilor de firmware.

<a id="source"></a>

## Sursă

[Baza de cunoștințe pentru Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
