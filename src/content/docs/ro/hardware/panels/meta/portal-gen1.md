---
title: Meta Portal (generația 1) și Portal+ (generația 1)
description: Facebook Portal și Portal+ din 2018 cu Android 9, diferențele dintre modele și cum să încercați Panel Assistant.
vendor: Meta
model: Portal (generația 1), Portal+ (generația 1)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 inchi, 1280 × 800; Portal+ 15,6 inchi, 1920 × 1080
support: Netestat
root: Nu este documentat accesul root; Meta documentează un comutator ADB, iar instalarea nu a fost testată
webview_ships_with: 'Nu s-a stabilit pentru acest model'
webview_can_reach: 'Doar de la producător: firmware-ul acceptă numai WebView de la Meta. Această informație provine din analiza firmware-ului și nu a fost încă verificată pe un dispozitiv. Nu s-a stabilit care este cea mai nouă versiune oferită de Meta pentru acest model'
released: '2018'
sold_as_note: 'Ecran de 10,1 inchi, 1280×800, peisaj; două difuzoare de bandă largă'
covers:
  - name: 'Portal+ (1st gen)'
    note: 'Ecran de 15,6 inchi, 1920×1080, care se rotește între peisaj și portret; două tweetere și un woofer de 4 inchi'
evidence: [documented]
sidebar:
  label: Portal (generația 1)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Netestat.** Nimeni nu a rulat încă Panel Assistant pe un Portal sau Portal+ din prima generație (2018). Instalarea și comenzile hardware încă trebuie testate.

<a id="if-you-want-to-try-one"></a>

## Dacă doriți să încercați unul dintre modele

1. Înainte de a cumpăra, verificați [anul lansării și ecranul](/ro/hardware/panels/meta/#models-and-support). Modelul de 10 inchi (generația a 2-a) are un ecran de aceeași dimensiune, dar poartă eticheta **WD50JM** și are un comutator glisant de confidențialitate cu trei poziții.
2. Citiți secțiunea [Înainte de a cumpăra](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy) pentru informații despre contul Meta și ADB după repornire, precum și pașii pentru [resetarea la setările din fabrică](/ro/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Aceste informații se referă la modelul de 10 inchi (generația a 2-a), care are componente hardware diferite, așa că verificați fiecare aspect pe dispozitivul dvs.
3. Pentru a permite computerului să instaleze aplicația, activați **Setări › Depanare › ADB activat**, opțiune documentată de Meta pentru ambele modele. Urmați [pașii pentru activarea ADB](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb), verificați pe un dispozitiv din generația a 2-a.
4. Încercați [instalarea prin USB](/ro/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), încă netestată pe aceste modele.
5. [Trimiteți un raport hardware](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) cu numele de cod al dispozitivului și versiunea Android din datele de diagnosticare ale aplicației panoului.

<a id="how-the-two-differ"></a>

## Diferențele dintre cele două modele

|                   | Portal (generația 1)                                                       | Portal+ (generația 1)                                     |
| ----------------- | -------------------------------------------------------------------------- | --------------------------------------------------------- |
| Ecran             | 10,1 inchi, 1280×800, peisaj                                               | 15,6 inchi, 1920×1080, se rotește între peisaj și portret |
| Difuzoare         | Două difuzoare de bandă largă, 10 W                                        | Două tweetere și un woofer de 4 inchi                     |
| Cameră            | 12 MP, câmp vizual de 140°                                                 | La fel                                                    |
| Microfoane        | Patru                                                                      | La fel                                                    |
| Confidențialitate | Buton care deconectează camera și microfoanele; capac de obiectiv cu clemă | La fel                                                    |
| Radio             | Wi-Fi și Bluetooth                                                         | La fel                                                    |
| Procesor          | Qualcomm Snapdragon 835 (MSM8998)                                          | La fel                                                    |

Portal+ are o bază fixă, așa că este potrivit pentru birou sau raft, nu pentru perete.

<a id="what-to-expect"></a>

## La ce să vă așteptați

- **Android.** Ambele modele rulează Android 9, peste versiunea minimă 8.0 cerută de Panel Assistant.
- **Senzori.** Proprietarii raportează că există un senzor de lumină ambientală, dar niciun senzor de mișcare, așa că nu vă așteptați ca ecranul să se activeze la mișcare.
- **Profiluri.** Panel Assistant 1.1 are câte un profil pentru fiecare model, încă neconfirmat pe un dispozitiv. Proprietarii raportează că ambele modele se identifică drept `aloha`, așa că aplicația panoului verifică și numele hardware:

| Ce raportează Android                                     | Profil                |
| --------------------------------------------------------- | --------------------- |
| Hardware `ohana`                                          | Portal (generația 1)  |
| Dispozitiv și hardware `aloha`                            | Portal+ (generația 1) |
| Niciuna dintre variante, pe un Portal din prima generație | Familia Meta Portal   |

## Firmware

Versiuni și descărcări pentru fiecare model:

- [Portal (generația 1)](/ro/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (generația 1)](/ro/hardware/firmware/builds/meta-portal-plus-gen1/)

Cercetătorii din comunitate raportează un exploit, CVE-2026-43499, testat pe ambele modele cu firmware-ul `1041515800015050`. Panel Assistant nu are nevoie de acest exploit, nu îl folosește și nu l-a testat. Consultați [versiunile, riscurile și sursa](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Surse

- [TechCrunch, octombrie 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Recenzie GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
