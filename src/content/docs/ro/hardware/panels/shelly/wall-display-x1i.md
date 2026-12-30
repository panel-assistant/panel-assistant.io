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
released: '2026-07 (estimare)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Păstrează firmware-ul 2.8.5 sau o versiune anterioară]
**Nu actualiza încă firmware-ul la versiunea 2.8.6 sau la una ulterioară.**

Versiunile 2.8.6 și 2.8.7 înlocuiesc Panel Assistant cu ecranul de pornire Shelly. Acest lucru se întâmplă de fiecare dată când rulează lansatorul Shelly sau se schimbă aplicația pentru ecranul de pornire. Aceste versiuni elimină și opțiunea **Dezinstalează toate actualizările**, așa că nu poți reveni la o versiune anterioară din setările Shelly.

Vezi [Firmware-ul actual și compatibilitatea](/ro/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Nu a fost testat niciun exemplar al acestui model.**

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

Procedura de activare a depanării prin USB pe X1i nu a fost verificată.

1. Întreabă Shelly cum să activezi depanarea prin USB pentru modelul și versiunea ta de firmware. [Procedura de deblocare pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) este confirmată doar pe X2i.
2. După ce funcționează atât depanarea prin USB, cât și conexiunea de date prin USB, folosește [programul de instalare prin USB](/ro/install/install-over-usb/).

**Accesul ADB prin rețea pe portul TCP 5555 fără computer nu a fost confirmat.**

<a id="what-to-expect"></a>

## La ce să te aștepți

Începând cu versiunea 1.0.10 a aplicației pentru panou, X1i are un profil propriu, bazat pe cel pentru [X2i](/ro/hardware/panels/shelly/wall-display-x2i/). Niciuna dintre funcțiile de mai jos nu a fost confirmată pe un X1i:

- Ecranul se poate stinge complet fără root.
- Comenzile Înapoi și Acasă funcționează. Nu există butonul Aplicații recente.
- Sunt disponibile până la două relee (ieșiri comutate) dacă aplicația poate citi și scrie fișierele releelor fără root. În caz contrar, folosește [integrarea Shelly din Home Assistant](/ro/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                              |                                                                                                                                                            |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nume de cod al firmware-ului | **Cally**                                                                                                                                                  |
| SoC                          | Rockchip **RK3326-S**, Cortex-A35                                                                                                                          |
| Ecran                        | **720×720, pătrat**, 4 inchi                                                                                                                               |
| Android                      | 11                                                                                                                                                         |
| ABI                          | arm64-v8a                                                                                                                                                  |
| Ramură de firmware           | **WallDisplayV2**, cu magazinul integrat AppStore                                                                                                          |
| Audio                        | Sunt documentate un **microfon** și un **difuzor** de 1 W. Funcțiile vocale nu au fost testate.                                                            |
| Senzori                      | Sunt documentați senzori de lumină ambiantă și de proximitate. Nu s-a verificat dacă aplicațiile îi pot citi. Nu are senzori de temperatură sau umiditate. |
| Releu                        | Bază interschimbabilă, cu 1 ieșire în varianta standard sau 2 ieșiri cu baza opțională                                                                     |
| Root                         | Neconfirmat                                                                                                                                                |

<a id="source"></a>

## Sursă

[Baza de cunoștințe pentru Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
