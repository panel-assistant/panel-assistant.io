---
title: Meta Portal Go
description: Date hardware pentru Meta Portal Go, modelul de 10,1 inchi cu baterie din 2021, și la ce te poți aștepta de la Panel Assistant pe baza măsurătorilor făcute pe Portal 10 inchi (a doua generație).
vendor: Meta
model: Portal Go
soc: Nepublicat
android: '10'
screen: 10,1 inchi, 1280 × 800
support: Netestat
root: Fără root. Opțiunea ADB de la Meta ar trebui să fie suficientă
webview_ships_with: 'Versiune neconfirmată pentru acest model'
webview_can_reach: 'Neconfirmat. Restricția la furnizorul Meta pe firmware-ul din fabrică a fost verificată pe Portal 10" (a doua generație). Acest model nu a fost verificat'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Netestat.** Proiectul nu a rulat încă Panel Assistant pe un Portal Go și nu a observat numele de cod pe care îl raportează Android. În Panel Assistant 1.1, Portal Go are un profil propriu. Aplicația panoului îl alege când Portal raportează `terry`, numele de cod indicat de comunitate pentru acest model. Profilul rămâne de confirmat pe un exemplar. Camera și microfonul rămân dezactivate până la verificarea lor pe acest model. Profilul declară bateria, astfel încât panoul oferă în Home Assistant senzori pentru nivelul, starea, temperatura și sănătatea bateriei, precum și un senzor binar pentru conectarea alimentării externe.
:::

Portal Go este modelul portabil din 2021. Are un ecran de aceeași dimensiune, de 10,1 inchi și 1280×800, ca modelul de 10" (a doua generație), o baterie de 44 Wh și un suport de încărcare. În rol de panou de perete, ar sta de obicei pe suport. Bateria contează mai ales pentru că un panou permanent pornit o ține complet încărcată. Documentația Meta pentru ADB acoperă acest model, al cărui port USB-C este acoperit de un capac de cauciuc.

|            | Portal Go                                               | Portal 10" (a doua generație), măsurat |
| ---------- | ------------------------------------------------------- | -------------------------------------- |
| Ecran      | 10,1 inchi, 1280×800                                    | 10,1 inchi, 1280×800                   |
| SoC        | Nepublicat                                              | Qualcomm QCS605                        |
| Cameră     | 12 MP, unghi ultralarg                                  | Senzor de 13 MP                        |
| Audio      | Patru microfoane, două difuzoare și un difuzor de joase | Două microfoane, un difuzor            |
| Alimentare | Baterie de 44 Wh și suport de încărcare                 | Adaptor de rețea                       |
| Android    | 10                                                      | 10                                     |
| Lansare    | 2021                                                    | 2019                                   |

<a id="setup-and-use"></a>

## Configurare și utilizare

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/ro/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Informațiile nu au fost verificate pe acest model. Consultă următoarele secțiuni din pagina respectivă:

- [Înainte să cumperi](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy), despre contul Meta care trebuie să rămână autentificat și ADB, care nu rămâne activ după repornire.
- [Activarea ADB](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb) și [instalarea Panel Assistant](/ro/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Ce funcționează](/ro/hardware/panels/meta/portal-10-gen2/#what-works) și [limitările actuale](/ro/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Actualizări](/ro/hardware/panels/meta/portal-10-gen2/#updates), [confidențialitate](/ro/hardware/panels/meta/portal-10-gen2/#privacy) și [resetarea la setările din fabrică](/ro/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

La prima pornire, aplicația panoului alege profilul după informațiile raportate de dispozitivul Portal. Vezi [cum recunoaște aplicația un Portal](/ro/hardware/panels/meta/#how-to-tell-which-model-you-have). Cea mai utilă informație pe care o poate [trimite](https://github.com/panel-assistant/android/issues) un proprietar este numele de cod raportat de dispozitiv.

<a id="firmware"></a>

## Versiuni de firmware

Potrivit cercetării comunității, Portal Go, cu numele de cod `terry`, firmware `5051355900018050` și nucleu `4.9.227-perf+`, a fost testat în contextul CVE-2026-43499. Vezi [secțiunea despre securitate și configurare a familiei](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) pentru posibile avantaje, limite și sursă. Panel Assistant nu a testat independent acest exploit.

În [catalogul de firmware pentru Portal Go](/ro/hardware/firmware/builds/meta-portal-go/) găsești versiunile din index, adresele de descărcare originale Meta și copiile din Internet Archive.

<a id="sources"></a>

## Surse

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) și [Meta, specificațiile Portal Go](https://www.meta.com/gb/portal/products/portal-go/tech-specs/) pentru ecran, cameră, sunet și baterie.
- [Meta for Developers, configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) pentru versiunea Android, procedura ADB și portul USB-C.
