---
title: Meta Portal Mini
description: Date hardware pentru Meta Portal Mini, un Portal de 8 inchi din a doua generație, cu aceeași platformă Qualcomm QCS605 ca exemplarul Portal 10 inchi (a doua generație) măsurat, și la ce te poți aștepta de la Panel Assistant pe acest model.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 inchi, 1280 × 800
support: Netestat
root: Fără root. Opțiunea ADB de la Meta ar trebui să fie suficientă
webview_ships_with: 'Versiune neconfirmată pentru acest model'
webview_can_reach: 'Neconfirmat. Restricția la furnizorul Meta pe firmware-ul din fabrică a fost verificată pe Portal 10" (a doua generație). Acest model nu a fost verificat'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Netestat.** Niciun Portal Mini nu a rulat încă cu Panel Assistant. Un proprietar spune că panoul se identifică drept `omni`, aceeași platformă Android ca [Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/). Cu acest identificator, primește profilul familiei Meta Portal.
:::

Portal Mini este cel mai mic model Portal din a doua generație, cu un ecran de 8 inchi. O analiză publicată după demontare indică același procesor Qualcomm **QCS605** măsurat la modelul de 10" (a doua generație) și aceeași cantitate de memorie. În afară de ecran, este de așteptat să se comporte ca acel model.

|               | Portal Mini                                                 | Portal 10" (a doua generație), măsurat |
| ------------- | ----------------------------------------------------------- | -------------------------------------- |
| Ecran         | 8 inchi, 1280×800                                           | 10,1 inchi, 1280×800                   |
| SoC           | Qualcomm QCS605 (demontare TechInsights)                    | Qualcomm QCS605                        |
| RAM           | 3 GB LPDDR4X                                                | Aproximativ 3 GB                       |
| Stocare       | 8 GB                                                        | 6,7 GB pentru aplicații și date        |
| Android       | 10                                                          | 10                                     |
| Conectivitate | Wi-Fi 5, Bluetooth 5.0, USB-C în spatele grilei difuzorului | Wi-Fi, Bluetooth LE, USB-C             |
| Lansare       | 2019                                                        | 2019                                   |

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

Potrivit cercetării comunității, Portal Mini, cu numele de cod `omni`, firmware `3051355900018050` și nucleu `4.9.227-perf+`, a fost testat în contextul CVE-2026-43499. Vezi [secțiunea despre securitate și configurare a familiei](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) pentru posibile avantaje, limite și sursă. Panel Assistant nu a testat independent acest exploit.

În [catalogul de firmware pentru Portal Mini](/ro/hardware/firmware/builds/meta-portal-mini-8/) găsești versiunile din index, adresele de descărcare originale Meta și copiile din Internet Archive.

<a id="sources"></a>

## Surse

- [TechInsights, demontarea Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) pentru procesorul QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) pentru ecran, memorie, stocare, versiunea Android, conectivitate și lansare.
