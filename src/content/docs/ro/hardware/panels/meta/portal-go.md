---
title: Meta Portal Go
description: La ce te poți aștepta când rulezi Panel Assistant pe Meta Portal Go, modelul Portal de 10,1 inchi cu baterie din 2021. Netestat până acum.
vendor: Meta
model: Portal Go
soc: Nepublicat
android: '10'
screen: 10,1 inchi, 1280 × 800
support: Netestat
root: Fără root. Opțiunea ADB de la Meta ar trebui să fie suficientă
webview_ships_with: 'Versiune neconfirmată pentru acest model'
webview_can_reach: 'Versiune neconfirmată. Firmware-ul acceptă doar WebView de la Meta, deci numai Meta poate trece la o versiune mai nouă. Informația provine din analiza firmware-ului și nu a fost încă verificată pe un dispozitiv'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Netestat:** Panel Assistant nu a rulat încă pe niciun Portal Go. Linkurile de mai jos duc la instrucțiunile pentru [Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/), modelul pe care l-am testat. Majoritatea ar trebui să se aplice și aici, deoarece ambele modele rulează același software Meta pe Android 10.

Două lucruri pot fi diferite pe Portal Go:

- **În versiunile anterioare versiunii 1.1.0-rc2, actualizările aplicației pot fi refuzate.** Versiunile anterioare nu dezactivează verificarea aplicațiilor de către Meta, economizorul de ecran sau bara pentru glisarea în sus pe dispozitivele cu numele de cod `terry`. Cercetările comunității indică acest nume de cod pentru modelul de față.
- **Resetarea la setările din fabrică s-ar putea să nu funcționeze.** Primul pas este deconectarea de la sursa de alimentare, iar acest model are baterie. Resetarea șterge totul, iar pentru a configura din nou dispozitivul trebuie să te autentifici în contul Meta.

<a id="setup"></a>

## Configurare

1. Citește [Înainte să cumperi](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy). Contul Meta trebuie să rămână autentificat, altfel s-ar putea să nu mai poți reactiva ADB.
2. [Activează ADB](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb) pentru a putea instala aplicația de pe computer printr-un cablu de date USB-C. Portul USB-C se află sub un capac de cauciuc.
3. [Instalează Panel Assistant](/ro/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opțional: activează **Menține ADB prin USB activ** în setările avansate din secțiunea **Sistem** de pe pagina **Configurare** a panoului. După o repornire, această opțiune poate reactiva depanarea prin USB, dar nu și depanarea prin rețea.

Vezi și [ce funcționează](/ro/hardware/panels/meta/portal-10-gen2/#what-works), [limitările actuale](/ro/hardware/panels/meta/portal-10-gen2/#current-limitations), [actualizările](/ro/hardware/panels/meta/portal-10-gen2/#updates), [confidențialitatea](/ro/hardware/panels/meta/portal-10-gen2/#privacy) și [resetarea la setările din fabrică](/ro/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Cameră, voce și baterie

Nimic din cele de mai jos nu a fost verificat pe un Portal Go.

- **Camera și asistentul vocal:** ambele funcții sunt dezactivate inițial. Le poți activa în **Configurare** dacă Android raportează o cameră și un microfon.
- **Baterie:** în Home Assistant ar trebui să apară senzori pentru nivelul, starea, temperatura și sănătatea bateriei, precum și un senzor binar **Alimentare externă conectată**. Pentru aceasta ai nevoie de Panel Assistant 1.1 și de un panou care raportează `terry`.

Dacă ai un Portal Go, te rugăm să ne [trimiți](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [numele de cod pe care îl raportează](/ro/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|            | Portal Go                                               |
| ---------- | ------------------------------------------------------- |
| Ecran      | 10,1 inchi, 1280×800                                    |
| SoC        | Nepublicat                                              |
| Cameră     | 12 MP, unghi ultralarg                                  |
| Audio      | Patru microfoane, două difuzoare și un difuzor de joase |
| Alimentare | Baterie de 44 Wh, suport de încărcare                   |
| Android    | 10                                                      |
| Lansare    | 2021                                                    |

## Firmware

[Versiuni de firmware și descărcări pentru Portal Go](/ro/hardware/firmware/builds/meta-portal-go/).

Potrivit cercetărilor comunității, `terry`, cu firmware `5051355900018050` și nucleu `4.9.227-perf+`, a fost testat pentru vulnerabilitatea CVE-2026-43499. Panel Assistant nu are nevoie de această vulnerabilitate, nu o folosește și nu a testat-o. Vezi [nota de securitate](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Surse

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) și [specificațiile tehnice Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): ecran, cameră, sunet și baterie.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): versiunea Android, ADB și portul USB-C.
