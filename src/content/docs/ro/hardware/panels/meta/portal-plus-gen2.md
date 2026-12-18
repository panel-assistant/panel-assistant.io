---
title: Meta Portal+ (a doua generație)
description: Date hardware pentru Meta Portal+ (a doua generație), modelul de 14 inchi din 2021, și la ce te poți aștepta de la Panel Assistant pe baza măsurătorilor făcute pe Portal 10 inchi (a doua generație).
vendor: Meta
model: Portal+ (a doua generație)
soc: Nepublicat
android: '10'
screen: 14 inchi, 2160 × 1440
support: Netestat
root: Fără root. Opțiunea ADB de la Meta ar trebui să fie suficientă
webview_ships_with: 'Versiune neconfirmată pentru acest model'
webview_can_reach: 'Neconfirmat. Restricția la furnizorul Meta pe firmware-ul din fabrică a fost verificată pe Portal 10" (a doua generație). Acest model nu a fost verificat'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (a doua generație)
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Netestat.** Panel Assistant nu a rulat încă pe niciun Portal+ din a doua generație, iar proiectul nu a observat numele de cod pe care îl raportează Android. Aplicația panoului alege profilul de familie Meta Portal dacă dispozitivul raportează `cipher`, numele de cod indicat de comunitate pentru acest model, sau `omni`. În celelalte cazuri folosește profilul Generic.
:::

Portal+ (a doua generație) este modelul Portal cu ecran mare din 2021. Are un ecran de 14 inchi în orientare peisaj, pe un suport înclinabil, și înlocuiește [Portal+ (prima generație)](/ro/hardware/panels/meta/portal-gen1/), cu ecran rotativ de 15,6 inchi. Meta nu a publicat procesorul, dar modelul rulează același software Portal cu Android 10 ca modelul de 10" (a doua generație). Pentru utilizarea ca panou, diferențele care contează sunt ecranul mai mare și mai clar și camera.

|                   | Portal+ (a doua generație)                                                  | Portal 10" (a doua generație), măsurat |
| ----------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| Ecran             | 14 inchi, 2160×1440, orientare peisaj, suport înclinabil                    | 10,1 inchi, 1280×800                   |
| SoC               | Nepublicat                                                                  | Qualcomm QCS605                        |
| Cameră            | 12 MP, câmp vizual de 131°                                                  | Senzor de 13 MP                        |
| Confidențialitate | Buton de oprire a camerei și microfonului, obturator integrat pentru cameră | Comutator glisant cu trei poziții      |
| Rețea             | Wi-Fi în două benzi, Bluetooth 5.1                                          | Wi-Fi, Bluetooth LE                    |
| Android           | 10                                                                          | 10                                     |
| Lansare           | 2021                                                                        | 2019                                   |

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

Potrivit cercetării comunității, Portal+ (a doua generație), cu numele de cod `cipher`, firmware `4051355900018050` și nucleu `4.9.227-perf+`, a fost testat în contextul CVE-2026-43499. Vezi [secțiunea despre securitate și configurare a familiei](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) pentru posibile avantaje, limite și sursă. Panel Assistant nu a testat independent acest exploit.

În [catalogul de firmware pentru Portal+ (a doua generație)](/ro/hardware/firmware/builds/meta-portal-plus-gen2/) găsești versiunile din index, adresele de descărcare originale Meta și copiile din Internet Archive.

<a id="sources"></a>

## Surse

- [Testul practic Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) și [recenzia Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) pentru ecran, cameră, comenzile de confidențialitate și conexiunile radio.
- [Meta for Developers, configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) pentru versiunea Android și procedura ADB.
