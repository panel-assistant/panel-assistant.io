---
title: SMT97T
description: Date tehnice despre Electron SMT97T, un panou de perete de 9,7 inchi cu Rockchip rk3566, două relee și un LED RGB controlat direct de aplicație, identificat prin șirul de compilare ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 inchi
support: Doar raportul unui proprietar
root: Neconfirmat
webview_ships_with: 'Neconfirmat'
webview_can_reach: 'Neconfirmat'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Întrebați furnizorul cum să activați depanarea prin USB pentru versiunea exactă de firmware pe care o aveți. Cereți-i să confirme că panoul are un port USB de date. Este posibil ca un port de încărcare să nu permită transferul de date.

Dacă depanarea prin USB este disponibilă, folosiți [programul de instalare prin USB](/ro/install/install-over-usb/) cu un computer și un cablu USB de date.

Acest panou necesită versiunea 1.0.5 sau o versiune ulterioară a aplicației de pe panou. Versiunea 1.0.5 adaugă profilul `zx-smt97`.

Aceste date despre panoul **Electron** (ELC) de 9,7 inchi provin din [raportul tehnic al unui proprietar](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Accesul inițial pentru depanare

- **Acces ADB prin rețea pe portul TCP 5555 fără computer:** neconfirmat. Nu se cunoaște încă nicio metodă.
- **Procedura inițială de depanare prin USB:** neconfirmată. Întrebați furnizorul.
- **Acces root:** neconfirmat. Verificarea accesului root necesită o conexiune ADB deja funcțională.

<a id="what-the-owner-reported"></a>

## Ce a raportat proprietarul

|                              |                                                                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------------- |
| Identificatori ai profilului | model și dispozitiv `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                 |
| SoC                          | Rockchip rk3566                                                                                     |
| Android                      | 13 (API 33), versiune `userdebug`, SELinux în mod permisiv                                          |
| Tablou de bord               | funcționează în orientare portret, inclusiv cu un card care afișează imagini în direct de la cameră |
| Luminozitate și repaus       | funcționează din Home Assistant. Butonul de alimentare nu este încă raportat acolo                  |
| LED RGB                      | funcționează, inclusiv culoarea și efectele                                                         |
| Senzor de lumină             | raportează valori doar în trepte mari                                                               |
| Proximitate                  | nu raportează valori. Trezirea la mișcarea mâinii nu funcționează                                   |
| Difuzor și microfon          | funcționează inclusiv cu detectarea locală a cuvântului de activare                                 |
| Relee                        | **două**, GPIO 4 (releul 1) și GPIO 5 (releul 2) pe `/dev/gpio_control`                             |

[SMT156](/ro/hardware/panels/electron/smt156/) raportează aceiași identificatori de model și dispozitiv. Pe SMT97T, numele firmware-ului (`ro.build.display.id`) începe cu `ZX-SMT97`.

<a id="relays"></a>

## Relee

Începând cu versiunea 1.0.5, aplicația de pe panou comută ambele relee fără acces root sau program auxiliar. Nimeni nu a confirmat încă acest lucru pe un SMT97T care rulează Panel Assistant. Releele apar în Home Assistant doar dacă este prezentă interfața de control al releelor oferită de producător, `/dev/gpio_control`.

Vă rugăm [să ne spuneți](https://github.com/panel-assistant/android/issues/new/choose) dacă ambele relee comută și își raportează starea.
