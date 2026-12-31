---
title: Familia Meta Portal
description: Ce modele Meta Portal pot rula Panel Assistant, cum le deosebești și ce trebuie să știi înainte de a cumpăra unul la mâna a doua.
vendor: Meta
panelIndex: true
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Dacă vrei să cumperi un Portal, caută **Portal 10" (a doua generație)**, modelul **WD50JM**, singurul Portal pe care l-am testat. Trebuie să rămâi conectat la un cont Meta. Citește mai întâi [Înainte de a cumpăra](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy), deoarece, în mod implicit, conexiunea de depanare folosită la configurare (ADB) se pierde la repornire.

<a id="models-and-support"></a>

## Modele și compatibilitate

| Model                                                                         | Lansare | Ecran                                          | Android | Numele de cod al dispozitivului        | Stare în Panel Assistant                                                          |
| ----------------------------------------------------------------------------- | ------- | ---------------------------------------------- | ------- | -------------------------------------- | --------------------------------------------------------------------------------- |
| **[Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/)** | 2019    | 10,1 inchi, 1280×800                           | 10      | `omni` (măsurat)                       | **Preliminară**: un exemplar testat                                               |
| [Portal Mini](/ro/hardware/panels/meta/portal-mini/)                          | 2019    | 8 inchi, 1280×800                              | 10      | `omni` (relatarea unui proprietar)     | Netestat. Profil de familie                                                       |
| [Portal+ (a doua generație)](/ro/hardware/panels/meta/portal-plus-gen2/)      | 2021    | 14 inchi, 2160×1440                            | 10      | `cipher` (relatare din comunitate)     | Netestat. Profil de familie                                                       |
| [Portal Go](/ro/hardware/panels/meta/portal-go/)                              | 2021    | 10,1 inchi, 1280×800, cu baterie               | 10      | `terry` (relatare din comunitate)      | Netestat                                                                          |
| [Portal (prima generație)](/ro/hardware/panels/meta/portal-gen1/)             | 2018    | 10,1 inchi, 1280×800                           | 9       | `aloha` (relatări ale proprietarilor)  | Netestat. Potrivit relatărilor, are senzor de lumină, dar nu și senzor de mișcare |
| [Portal+ (prima generație)](/ro/hardware/panels/meta/portal-gen1/)            | 2018    | 15,6 inchi, 1920×1080, rotativ                 | 9       | `aloha` (relatări ale proprietarilor)  | Netestat                                                                          |
| Portal TV                                                                     | 2019    | Fără ecran propriu, se conectează la televizor | 9       | `ripley` (relatări ale proprietarilor) | **Incompatibil**: nu are ecran sau comenzi tactile proprii                        |

Profilurile Portal necesită versiunea 1.0 sau o versiune ulterioară a aplicației panoului. Profilurile din versiunea 1.1 nu au fost confirmate pe dispozitive fizice. Informațiile despre modelele netestate provin de la Meta și din relatări publice.

<a id="set-up-a-portal"></a>

## Configurarea unui Portal

:::caution
**Rămâi conectat la contul Meta și nu dezactiva aplicația de configurare Meta.** După ce am eliminat contul și am dezactivat aplicația, opțiunea ADB a dispărut de pe Portalul testat. Am recuperat-o doar printr-o [resetare hardware](/ro/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), care șterge totul.
:::

Acești pași au funcționat pe modelul de 10" (a doua generație) și nu au fost verificați pe alte modele. [Meta descrie opțiunea ADB](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) pentru fiecare model.

La pasul 3, Panel Assistant încearcă să dezactiveze verificatorul de pachete Android pe dispozitivele Portal care raportează `omni` sau `aloha`. Începând cu 1.1.0-rc2, face acest lucru și pe `cipher` și `terry`. Cu versiunile anterioare, aceste modele pot refuza actualizările aplicațiilor. Android nu mai verifică apoi semnătura Meta a aplicațiilor și actualizărilor.

Opțiunea **Elimină de pe acest panou** încearcă să restaureze setarea prin ADB în rețea, dar eliminarea poate continua dacă restaurarea eșuează.

1. În timpul configurării, autentifică-te în contul Meta prin Facebook, deoarece WhatsApp nu a funcționat la testare. Dacă poți, refuză descărcarea firmware-ului, deoarece Meta nu publică nicio metodă de revenire la versiunea anterioară.
2. Deschide **Setări › Depanare** și atinge [**ADB activat**](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb). Dacă ți se cere, introdu codul PIN stabilit pentru contul Meta în timpul configurării.
3. Instalează aplicația panoului din Home Assistant folosind [programul de instalare prin USB](/ro/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Cum afli ce model ai

Caută **WD50JM** pe eticheta modelului de 10" (a doua generație). Vânzătorii folosesc adesea numele „Portal” pentru toate generațiile. Modelul mai vechi, Portal (prima generație), are un ecran de aceeași dimensiune, dar nu are comutatorul glisant cu trei poziții pentru confidențialitate.

Pentru orice alt model, compară ecranul cu datele din [tabelul de mai sus](#models-and-support).

După instalare, [datele de diagnostic](/ro/manage/troubleshooting/) ale aplicației panoului arată profilul ales. Numele de cod apare între paranteze la sfârșitul liniei `Device=`. Proprietarii spun că ambele modele din prima generație folosesc numele de cod `aloha`, așa că aplicația verifică și numele hardware-ului.

| Ce raportează Android                              | Profil                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------- |
| Modelul **Portal** și dispozitivul `omni`          | [Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                            | Portal Go, de la versiunea 1.1                                            |
| Identificator hardware `ohana`                     | Portal (prima generație), de la versiunea 1.1                             |
| `aloha` pentru dispozitiv și hardware              | Portal+ (prima generație), de la versiunea 1.1                            |
| Orice alt `omni`, `aloha` sau `ohana` ori `cipher` | Familia Meta Portal                                                       |
| Orice altă valoare, inclusiv `ripley`              | [Generic](/ro/install/supported-panels/#every-other-android-panel)        |

Profilul de familie permite stingerea completă a ecranului. Aplicația panoului verifică singură dacă există cameră, microfon și senzor de lumină.

Dacă ai un model netestat, [trimite-ne](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) numele de cod și profilul acestuia.

<a id="limits-to-expect"></a>

## La ce limitări să te aștepți

- **Nu ai nevoie de acces root.** Dispozitivele Portal cu firmware din fabrică nu oferă acces root. În timpul unei [actualizări](/ro/hardware/panels/meta/portal-10-gen2/#updates) a aplicației panoului, dacă solicitarea de instalare Android rămâne pe ecran, atinge **Instalează**.
- **Vizualizare de la distanță:** de la versiunea 1.1, din Home Assistant poți vedea și controla prin atingere tabloul de bord integrat cât timp acesta este afișat. Pentru alte ecrane ai nevoie de acces root sau de Android 11, iar Portalul testat nu are niciuna dintre aceste opțiuni.
- **Doar Meta poate actualiza WebView** pe firmware-ul din fabrică verificat. Portalul testat avea din fabrică Chromium **131**, iar Meta l-a actualizat la versiunea **138** în noiembrie 2026.
- **Chromium 138 nu mai primește actualizările de securitate pentru Chromium.** Nu cunoaștem nicio defecțiune a tabloului de bord cauzată de această versiune. Versiunile WebView de pe celelalte modele nu au fost verificate.
- [Meta a încetat să mai vândă dispozitive Portal în 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Este de așteptat să nu mai funcționeze și alte servicii Meta, posibil chiar și autentificarea. Aplicația panoului nu depinde de aceste servicii.
- **Doar Meta controlează contul**, iar opțiunea ADB depinde de acesta. La fel și configurarea după o resetare la setările din fabrică.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 și metoda de configurare a comunității

Panel Assistant nu are nevoie de această metodă și nu o folosește. Încercările pot bloca sau reporni dispozitivul.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) este o vulnerabilitate a nucleului Linux care poate permite unei aplicații rău intenționate să preia controlul dispozitivului. Are un [nivel de severitate ridicat](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), cu un scor CVSS 3.1 de **7,8**.

[Cercetarea comunității](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) folosește vulnerabilitatea pentru a obține temporar acces privilegiat pe dispozitivele Portal. La 29 octombrie 2026, autorul [raporta că a testat aceste versiuni de firmware](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models):

| Model                                      | Numărul versiunii de firmware |
| ------------------------------------------ | ----------------------------- |
| Portal și Portal+ (prima generație)        | `1041515800015050`            |
| Portal 10" (a doua generație), Portal Mini | `3051355900018050`            |
| Portal+ (a doua generație)                 | `4051355900018050`            |
| Portal Go                                  | `5051355900018050`            |

Nu am testat aceste versiuni. Este posibil ca metoda să nu funcționeze pe alte versiuni.

- **Configurația prestabilită recomandată, `kiosk`, înlocuiește Panel Assistant.** Instalează altă aplicație ca ecran de pornire și îi atribuie rolul Device Owner, elimină conturile Meta și dezactivează servicii.
- **Metoda nu remediază vulnerabilitatea.** Cercetarea nu a stabilit o metodă de actualizare a WebView.

## Firmware

Versiuni de firmware, descărcări de la Meta și copii din Internet Archive. Linkurile Meta pot expira.

- [Portal (prima generație)](/ro/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (prima generație)](/ro/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (a doua generație)](/ro/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/ro/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (a doua generație)](/ro/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/ro/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/ro/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Alte denumiri comerciale

Facebook Portal, Portal Plus.
