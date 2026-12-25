---
title: Echo Show 5 Gen 2 (raportul unui proprietar despre LineageOS)
description: Ce a raportat un proprietar despre Echo Show 5 din 2021 cu LineageOS 18.1 și ce rămâne neverificat.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Dacă vreți să cumpărați un panou pentru un tablou de bord Home Assistant, alegeți alt model din [ghidul pentru panouri](/ro/install/supported-panels/). Înainte de cumpărare, verificați modelul exact și firmware-ul. Panourile de perete pot necesita și o doză de montaj, cablare la rețeaua electrică și un instalator.

Prețuri din Regatul Unit verificate la 22 noiembrie 2026:

- Echo Show 5 din 2021, folosit: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) cu livrare inclusă, în stare bună.
- [Sonoff NSPanel Pro 86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/) nou, un panou de perete compact, potrivit pentru câteva comenzi: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), cu livrare standard inclusă.
- [Shelly Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/) nou, un panou de perete mai mare: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), cu livrare standard gratuită în condițiile stabilite de vânzător.

Dacă aveți deja un Echo Show 5 din 2021 (generația a 2-a, `cronos`), verificați ce sistem de operare rulează:

- **Fire OS (software-ul propriu al Amazon):** nu este acceptat, așa că folosiți dispozitivul ca Echo. Proiectul nu oferă asistență pentru instalarea LineageOS, întreținerea ROM-urilor comunității sau recuperarea dispozitivului.
- **LineageOS 18.1 (o versiune de Android 11 dezvoltată de comunitate):** puteți încerca un profil provizoriu, adică un fișier de setări. Un proprietar a raportat că aplicația panoului (ha-paneld) a funcționat bine. Proiectul încă nu a confirmat funcționarea pe un dispozitiv.

<a id="try-the-draft-profile"></a>

## Încercați profilul provizoriu

1. Descărcați profilul provizoriu `cronos` pentru versiunea aplicației panoului:
   - **1.1.0-rc1 sau o versiune mai nouă:** [acest fișier](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) este profilul provizoriu pentru 1.1. Versiunea 1.0 a aplicației panoului îl respinge.
   - **1.0:** [profilul provizoriu mai vechi pentru 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) folosește tot `brightness-zero` pentru stingerea ecranului. Nu verifică prezența LineageOS și presupune că aplicațiile pot folosi accesul root. Se potrivește numai dacă Android raportează modelul ca `AMZN Echo Show 5 (2nd Generation)`, inclusiv prefixul `AMZN`.
2. Urmați [pașii pentru importul manual](/ro/reference/profiles/community/#trying-a-community-profile-safely).
3. După repornirea aplicației panoului, verificați profilul activ și conexiunea la Home Assistant. Testați fiecare funcție a ecranului de care aveți nevoie înainte de a lăsa panoul nesupravegheat.

<a id="what-is-unverified"></a>

## Ce rămâne neverificat

Rapoartele din iulie 2026 se referă la un singur dispozitiv. Aplicația a rulat cu profilul Generic, iar un profil preliminar integrat ulterior în aplicație a recunoscut dispozitivul. Rămân neverificate:

- conexiunea la Home Assistant, tabloul de bord și comenzile tactile
- reducerea luminozității, repausul și trezirea
- valorile măsurate ale luminii ambientale
- profilul provizoriu actual
- alte modele Echo Show și ediția Kids

Valorile raportate pentru iluminarea de fundal nu confirmă nici existența unui driver de luminozitate compatibil, nici limite sigure pentru hardware. Dispozitivul raportat are un ecran de 5,5 inchi și 1 GB de RAM.

Citiți [primul raport](https://github.com/panel-assistant/android/issues/28), [raportul de diagnostic ulterior](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) și [observațiile brute](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989) ale proprietarului.

<a id="profiles-in-panel-assistant-11"></a>

## Profiluri în Panel Assistant 1.1

Trei profiluri disponibile numai prin import acoperă familia MT8163. Descărcați ultimele două din [dosarul cu profiluri](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), apoi urmați aceiași pași de import:

| Profil                                        | Revizie | Modele                                                                                              | Observații                                                                                                              |
| --------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                                            | `setting_defaults.dashboard_zoom: 85` pentru ecranul de 960×480                                                         |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5: `checkers` (prima generație), `cronos` (a 2-a); Echo Show 8: `crown` (prima generație) | Senzor Solteam `JSA1214`                                                                                                |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | Echo Spot din prima generație, `rook`, cu ecran circular de 2,5 inchi, 480×480                      | Senzor TI `OPT3001` doar pentru lumină ambientală, `sensors.proximity: false`, fără serviciu pentru obturatorul camerei |

`rook` nu este Echo Show 8 (generația a 2-a). Toate cele trei profiluri au aceleași reguli:

- **Potrivire:** `ro.product.system.device` trebuie să fie însoțit de un identificator al versiunii LineageOS (`ro.build.display.id` sau `ro.lineage.device`). Fire OS din fabrică nu se potrivește niciodată.
- **Control:** profilurile rulează fără acces root, mod de funcționare numit zero-root (`platform.su_form: none`, `platform.app_can_su: false`). Serviciul Android `AccessibilityService` gestionează atingerile de la distanță, capturile de ecran și controlul barei de navigare.
- **Stingerea ecranului:** metoda implicită este `brightness-zero`. Nu s-a testat dacă `accessibility-lock` permite trezirea la atingere sau necesită apăsarea unui buton de volum.
- **Obturatorul camerei:** aplicația poate citi starea comutatorului fizic de confidențialitate de pe Show 5/8, dar nu o poate modifica niciodată.
