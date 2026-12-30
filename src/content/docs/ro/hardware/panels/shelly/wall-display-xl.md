---
title: Shelly Wall Display XL
description: Date hardware pentru Shelly Wall Display XL, un panou de 10,1 inchi cu RK3566 și Android 11, cu numele de cod Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 inchi
support: Netestat
root: Acces root neconfirmat pe acest model
webview_ships_with: 'Google WebView 131.0.6778.105 pe firmware-ul din raportul proprietarului'
webview_can_reach: 'Neconfirmat. Semnatarul versiunii instalate și metoda de actualizare nu au fost verificate'
released: '2025-09 (estimare)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Păstrează firmware-ul 2.8.5 sau o versiune anterioară]
**Nu actualiza încă la firmware-ul 2.8.6 sau la o versiune ulterioară.** Versiunile 2.8.6 și 2.8.7 înlocuiesc ecranul de pornire ales de tine cu cel de la Shelly. Acest lucru se întâmplă de fiecare dată când rulează aplicația Shelly sau când se schimbă aplicația pentru ecranul de pornire.

Nu poți reveni la versiunea anterioară din meniul Setări de la Shelly, deoarece opțiunea **Dezinstalează toate actualizările** a fost eliminată. Vezi [avertismentul privind firmware-ul](/ro/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalarea Panel Assistant

<a id="initial-debugging-access"></a>

### Acces inițial la depanare

Instalarea necesită depanare prin USB, iar pentru XL nu s-a confirmat nicio metodă de activare a acesteia. Nici accesul ADB prin rețea pe portul TCP 5555 fără computer nu a fost confirmat.

1. Întreabă echipa Shelly cum să activezi depanarea prin USB pentru modelul și versiunea ta de firmware. [Procedura pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), un panou Shelly mai mic, este confirmată doar pe acel model.
2. După ce depanarea prin USB funcționează printr-o conexiune USB de date, folosește [programul de instalare prin USB](/ro/install/install-over-usb/).

<a id="what-to-expect"></a>

## La ce să te aștepți

Nimeni nu a confirmat încă pe un XL acțiunile butoanelor, trezirea la apropiere sau comutarea releului.

- **Butoane și trezire la apropiere:** aceste funcții sunt disponibile în aplicația panoului de la versiunea 1.0.1. Necesită [serviciul de accesibilitate](/ro/install/installing-ha-paneld/#on-the-panel), pe care aplicația îl activează la pornire.
- **Releu (întrerupătorul integrat):** necesită versiunea 1.1 a aplicației panoului. Aplicația oferă acces la releu doar dacă poate citi și scrie fișierul acestuia fără root. Releul nu funcționează când panoul este alimentat prin USB.
- **Ecran:** [rezultatele pentru X2i](/ro/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) includ stingerea completă a ecranului fără root și butoanele Înapoi și Acasă, fără Aplicații recente. Aceste funcții nu au fost verificate pe un XL.
- **Repornire:** nu s-a confirmat că Panel Assistant poate reporni panoul fără root sau un utilitar privilegiat.
- **Browserul Home Assistant integrat de Shelly:** a avut [probleme de afișare](https://github.com/home-assistant/frontend/issues/28755) cu interfața Home Assistant 2025.12 și cu o versiune preliminară 2026.1. O aplicație care folosea WebView de sistem a afișat corect interfața.

<a id="specifications"></a>

## Specificații

[Baza de cunoștințe Shelly](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                    |                                                                                                                                                           |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                | Rockchip **RK3566**, Cortex-A55                                                                                                                           |
| Ecran              | 10,1 inchi, 1280×800                                                                                                                                      |
| Android            | 11                                                                                                                                                        |
| ABI                | arm64-v8a                                                                                                                                                 |
| WebView            | Google WebView 131.0.6778.105 pe firmware-ul din raport                                                                                                   |
| Ramură de firmware | **WallDisplayV2**, cu magazinul integrat AppStore                                                                                                         |
| Audio              | Documentația menționează **patru microfoane** și două **difuzoare** de 2 W fiecare. Nu s-a înregistrat niciun test vocal                                  |
| Senzori            | Lumină și proximitate pentru trezirea panoului                                                                                                            |
| Releu              | 1 ieșire                                                                                                                                                  |
| Root               | Neconfirmat                                                                                                                                               |
| Lansare            | [Lansare în Europa în jurul datei de 10 septembrie 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Date hardware raportate de proprietari

Datele provin din [diagnosticele și capturile de evenimente de intrare trimise de proprietari](https://github.com/panel-assistant/android/issues/165). Panoul se identifică drept **Shelly Blake**.

| Dispozitiv de intrare | Evenimente raportate | Ce s-a stabilit                                                              |
| --------------------- | -------------------- | ---------------------------------------------------------------------------- |
| `adc-keys`            | `KEY_F1`–`KEY_F4`    | Patru butoane în față, în ordine de sus în jos                               |
| `rk805 pwrkey`        | `KEY_F10`            | Butonul de pornire și oprire a ecranului                                     |
| `gpio_keys`           | `KEY_F5`, `KEY_F6`   | Evenimente de mișcare. Se presupune că F5 indică apropierea și F6 depărtarea |

- **Senzor de lumină:** furnizează valori fără a necesita permisiuni.
- **Senzor de proximitate:** apare în listă și nu necesită permisiuni. Citirile calibrate și comportamentul la trezire nu au fost confirmate.
- **Fișier cu valorile brute de proximitate:** `/sys/class/st_psensor/psensor_value` lipsea.
- **Fișierul releului:** `/sys/class/strelay/relay1`, cu logică inversată (`0` activează releul).
