---
title: Meta Portal Mini
description: Configurează Panel Assistant pe Meta Portal Mini de 8 inchi, un model netestat, și consultă specificațiile hardware.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 inchi, 1280 × 800
support: Netestat
root: Fără root. Opțiunea ADB de la Meta ar trebui să fie suficientă
webview_ships_with: 'Versiune neconfirmată pentru acest model'
webview_can_reach: 'Versiune neconfirmată. Firmware-ul acceptă doar WebView de la Meta, deci numai Meta poate trece la o versiune mai nouă. Aceste informații provin din analiza firmware-ului și nu au fost încă verificate pe un dispozitiv'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Netestat.** Panel Assistant nu a fost rulat încă pe niciun Portal Mini.

Urmează pașii pentru [Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/). Ar trebui să funcționeze și pe acest model.

<a id="set-it-up"></a>

## Configurare

1. Citește [Înainte să cumperi](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy). Trebuie să rămâi autentificat în contul Facebook, altfel s-ar putea să nu mai poți activa ADB.
2. [Activează ADB](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb) (depanare prin USB). În mod implicit, ADB nu rămâne activ după repornire.
3. [Instalează Panel Assistant](/ro/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Pe Portal Mini, valoarea inițială pentru **Zoom (%)** este 100, nu 85. Schimb-o doar dacă tabloul de bord nu se afișează corect.
4. Opțional, activează setarea **Menține activ ADB prin USB** din aplicația panoului. După o repornire, aceasta poate reactiva depanarea prin USB, nu și depanarea prin rețea.

[Actualizările](/ro/hardware/panels/meta/portal-10-gen2/#updates) obișnuite nu necesită depanare prin USB sau prin rețea.

Consultă apoi [ce funcționează](/ro/hardware/panels/meta/portal-10-gen2/#what-works), [limitările actuale](/ro/hardware/panels/meta/portal-10-gen2/#current-limitations) și [informațiile despre confidențialitate](/ro/hardware/panels/meta/portal-10-gen2/#privacy).

Folosește [resetarea la setările din fabrică](/ro/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) doar ca ultimă soluție. Aceasta șterge totul, inclusiv aplicația panoului și setările ei. Pentru a configura din nou dispozitivul, trebuie să te autentifici la Meta.

Un proprietar spune că Portal Mini se identifică drept `omni`, așa că primește [profilul familiei Meta Portal](/ro/hardware/panels/meta/#how-to-tell-which-model-you-have). Dacă ai un Portal Mini, te rugăm să [raportezi numele de cod al dispozitivului](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|               | Portal Mini                                                 |
| ------------- | ----------------------------------------------------------- |
| Ecran         | 8 inchi, 1280×800                                           |
| SoC           | Qualcomm QCS605                                             |
| RAM           | 3 GB LPDDR4X                                                |
| Stocare       | 8 GB                                                        |
| Android       | 10                                                          |
| Audio         | Difuzor, prezența microfoanelor nu este confirmată          |
| Conectivitate | Wi-Fi 5, Bluetooth 5.0, USB-C în spatele grilei difuzorului |
| Lansare       | 2019                                                        |

<a id="firmware"></a>

## Versiuni de firmware

Găsești versiunile în [catalogul de firmware pentru Portal Mini](/ro/hardware/firmware/builds/meta-portal-mini-8/).

Potrivit cercetărilor comunității, firmware-ul `3051355900018050` a fost testat ca țintă pentru [CVE-2026-43499](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant nu are nevoie de acest exploit și nu l-a testat.

<a id="sources"></a>

## Surse

- [TechInsights, demontarea Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) pentru procesorul QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) pentru ecran, memorie, stocare, versiunea Android, conectivitate și lansare.
