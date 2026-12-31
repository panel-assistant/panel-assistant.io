---
title: Meta Portal+ (a doua generație)
description: Date hardware și linkuri de configurare pentru Meta Portal+ (a doua generație), modelul Portal de 14 inchi din 2021, netestat cu Panel Assistant.
vendor: Meta
model: Portal+ (a doua generație)
soc: Nepublicat
android: '10'
screen: 14 inchi, 2160 × 1440
support: Netestat
root: Fără root. Opțiunea ADB de la Meta ar trebui să fie suficientă
webview_ships_with: 'Versiune neconfirmată pentru acest model'
webview_can_reach: 'Versiune neconfirmată. Firmware-ul acceptă doar WebView de la Meta, așa că numai Meta poate trece la o versiune mai nouă. Aceste informații provin din analiza firmware-ului și nu au fost încă verificate pe un dispozitiv'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (a doua generație)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Netestat cu Panel Assistant.**

Urmează pașii pentru modelul testat [Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/). Ar trebui să se aplice și aici, deoarece ambele modele rulează același software Meta pe Android 10.

<a id="setup-and-use"></a>

## Configurare și utilizare

1. Citește [Înainte să cumperi](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy). Contul Meta trebuie să rămână autentificat, iar în mod implicit ADB se dezactivează la repornire.
2. [Activează ADB](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Instalează Panel Assistant](/ro/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opțional, dacă folosești profilul familiei Meta Portal, activează **Menține ADB prin USB activ** pe pagina **Configurare**, în setările avansate de **Sistem**. După o repornire, această opțiune poate reactiva depanarea prin USB, dar nu și depanarea prin rețea.
5. [Trimite-ne numele de cod al dispozitivului](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) raportat de Portal. Încă nu am văzut ce nume de cod raportează acest model.

Aplicația [își alege automat profilul](/ro/hardware/panels/meta/#how-to-tell-which-model-you-have). Dacă dispozitivul tău Portal+ raportează `cipher` sau `omni`, aplicația folosește profilul familiei Meta Portal. În celelalte cazuri folosește profilul Generic.

Potrivit cercetărilor comunității, numele de cod al acestui model este `cipher`. În versiunile anterioare versiunii 1.1.0-rc2, Panel Assistant nu dezactivează verificarea aplicațiilor de către Meta pe `cipher`, așa că actualizările aplicațiilor pot fi refuzate.

Ca ultimă soluție, [resetarea la setările din fabrică](/ro/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) pentru modelul de 10" ar trebui să funcționeze și aici. Aceasta șterge totul, iar pentru a configura din nou dispozitivul trebuie să te autentifici în contul Meta.

## Hardware

|                   | Portal+ (a doua generație)                                                  |
| ----------------- | --------------------------------------------------------------------------- |
| Ecran             | 14 inchi, 2160×1440, orientare peisaj, suport înclinabil                    |
| SoC               | Nepublicat                                                                  |
| Cameră            | 12 MP, câmp vizual de 131°                                                  |
| Audio             | Patru microfoane, două difuzoare și un subwoofer                            |
| Confidențialitate | Buton de oprire a camerei și microfonului, obturator integrat pentru cameră |
| Rețea             | Wi-Fi în două benzi, Bluetooth 5.1                                          |

Pentru comparație, vezi [specificațiile modelului de 10"](/ro/hardware/panels/meta/portal-10-gen2/#specifications). Modelul cu ecran rotativ de 15,6 inchi este [Portal+ (prima generație)](/ro/hardware/panels/meta/portal-gen1/).

<a id="firmware"></a>

## Versiuni de firmware

În [catalogul de firmware](/ro/hardware/firmware/builds/meta-portal-plus-gen2/) găsești versiunile și linkurile de descărcare.

Cercetările comunității indică firmware-ul `4051355900018050`, cu nucleul `4.9.227-perf+`, drept țintă testată pentru CVE-2026-43499. Panel Assistant nu are nevoie de această vulnerabilitate, iar noi nu am testat-o. Vezi [limitările și sursa acesteia](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Surse

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) și [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) pentru ecran, cameră, comenzile de confidențialitate și conexiunile radio.
- [Meta for Developers, configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) pentru versiunea Android și procedura ADB.
