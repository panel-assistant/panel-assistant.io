---
title: SMT97T
description: Date tehnice despre Electron SMT97T, un panou de perete de 9,7 inchi cu Rockchip rk3566, două relee și un LED RGB controlat direct de aplicație, identificat prin identificatorul de compilare ZX-SMT97.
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
---

:::note
Această pagină și profilul `zx-smt97` din aplicația de pe panou se bazează pe [raportul tehnic al unui proprietar](https://github.com/panel-assistant/ha-integration/issues/37). Profilul este inclus în versiunea 1.0.5 a aplicației de pe panou. Controlul releelor se bazează pe descrierea făcută de proprietar interfeței producătorului și încă nu a fost confirmat pe un dispozitiv care rulează Panel Assistant.
:::

SMT97T este un panou de perete de 9,7 inchi cu Android 13 de la **Electron** (ELC). Raportează exact aceiași identificatori de model și dispozitiv, `rk3566_t`, ca [SMT156](/ro/hardware/panels/electron/smt156/). Aplicația de pe panou le deosebește prin identificatorul de compilare al firmware-ului, `ro.build.display.id`, a cărui valoare începe cu `ZX-SMT97`.

<a id="initial-debugging-access"></a>

## Accesul inițial pentru depanare

**Accesul ADB prin rețea, pe portul TCP 5555, fără computer, nu este confirmat.** Raportul proprietarului nu arată cum se activează prima dată depanarea pe un panou nou.

**Nici procedura inițială de depanare prin USB nu este cunoscută.** Cereți furnizorului instrucțiunile de depanare pentru versiunea exactă de firmware și cereți-i să confirme că panoul are un port USB de date. Dacă panoul permite depanarea prin USB, folosiți [programul de instalare prin USB](/ro/install/install-over-usb/).

Verificarea accesului root necesită o conexiune ADB deja funcțională. Accesul root și accesul inițial pentru depanare se stabilesc separat.

<a id="what-the-owner-reported"></a>

## Ce a raportat proprietarul

| Caracteristică               | Observații                                                                                                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificatori ai profilului | model și dispozitiv `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                                           |
| SoC                          | Rockchip rk3566                                                                                                                                                               |
| Android                      | 13 (API 33), versiune `userdebug`, SELinux în mod permisiv                                                                                                                    |
| Tablou de bord               | funcționează în orientare portret, inclusiv cu un card cu imagine live de la cameră                                                                                           |
| Luminozitate și repaus       | funcționează din Home Assistant. Apăsarea butonului fizic de alimentare nu este încă raportată către Home Assistant                                                           |
| LED RGB                      | funcționează, inclusiv culoarea și efectele                                                                                                                                   |
| Senzor de lumină             | raportează doar câteva trepte de valori                                                                                                                                       |
| Proximitate                  | nu raportează valori. Trezirea la mișcarea mâinii nu funcționează                                                                                                             |
| Difuzor și microfon          | funcționează, inclusiv cuvântul de activare procesat pe dispozitiv                                                                                                            |
| Relee                        | **două**, pe GPIO 4 și 5, prin dispozitivul `/dev/gpio_control` al producătorului, accesibil unei aplicații obișnuite. Aplicația de pe panou le controlează începând cu 1.0.5 |

<a id="relays"></a>

## Relee

Releele nu sunt expuse ca o clasă sysfs, ca la [NSPanel Pro Gen2](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/). Aplicația de relee a producătorului le comută printr-un apel ioctl pe `/dev/gpio_control`, cu numărul GPIO ca argument: releul 1 folosește GPIO 4, iar releul 2 folosește GPIO 5. Orice utilizator poate citi și scrie în acest nod, astfel că aplicația de pe panou îl accesează cu propriul cod nativ, fără acces root sau program auxiliar. Releele apar în Home Assistant doar când nodul este prezent, iar profilul SMT97 nu poate fi selectat pe alt hardware.

Dacă aveți un SMT97T, este util să trimiteți [un raport de eroare sau o solicitare de asistență](https://github.com/panel-assistant/android/issues/new/choose), în special dacă puteți confirma că ambele relee comută și își raportează starea.
