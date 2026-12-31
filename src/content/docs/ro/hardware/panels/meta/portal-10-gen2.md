---
title: Meta Portal 10" (a doua generație)
description: Date tehnice și sfaturi de cumpărare pentru Meta Portal de 10 inchi (a doua generație), modelul WD50JM, un ecran inteligent cu Qualcomm QCS605 și Android 10. Măsurătorile au fost făcute pe un dispozitiv fizic care rulează Panel Assistant fără root.
vendor: Meta
model: Portal 10" (a doua generație), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 inchi, 1280 × 800
support: Preliminar
root: Fără root. Opțiunea ADB de la Meta este suficientă pentru configurare
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 pe firmware 3051355900018050'
webview_can_reach: 'Chromium 138 — doar de la producător. Meta și-a actualizat WebView la 16.0.1 în noiembrie 2026. Niciun alt furnizor nu este acceptat. Această versiune majoră nu mai primește remedieri de securitate Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (a doua generație)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Portal 10" (a doua generație), modelul **WD50JM**, funcționează ca panou Home Assistant fără root. Autentifică-te cu Facebook, apoi [activează ADB](#enabling-adb) pentru a permite computerului să instaleze aplicația. Apoi [instalează aplicația prin USB](#installing-panel-assistant).

Pentru Portal este necesară versiunea 1.0 sau mai nouă a aplicației panoului.

:::caution
**Rămâi autentificat în contul Meta și nu dezactiva aplicația de configurare Meta (`com.facebook.alohaapps.devicesetup`).** În lipsa acestora, pe dispozitivul Portal testat au dispărut atât opțiunea ADB, cât și opțiunea Meta de resetare la setările din fabrică de pe ecran. Am putut recupera dispozitivul doar prin [resetarea cu ajutorul butoanelor](#recovery-factory-reset), care șterge tot.
:::

<a id="enabling-adb"></a>

## Activarea ADB

Ai nevoie de un computer cu Chrome, Edge sau alt browser bazat pe Chromium și de un cablu USB-C de date.

1. În timpul configurării Meta, autentifică-te cu Facebook. Dacă poți, refuză descărcarea firmware-ului. Meta nu publică o metodă de revenire la o versiune anterioară.
2. Pe Portal, deschide **Setări › Depanare**.
3. Apasă o singură dată pe **ADB activat**. Când ți se cere, introdu codul PIN al contului Meta cu care te-ai autentificat.
4. Conectează Portal la computer prin USB-C.
5. La prima conectare, apasă **Permite** pe Portal. Dacă folosești programul de instalare prin USB, mesajul apare după ce apeși **Găsește-mi panoul**.

**Opțiunea ADB activat arată la fel indiferent dacă ADB este activ sau inactiv, iar fiecare apăsare schimbă starea.** Pentru a verifica, pornește [programul de instalare prin USB](/ro/install/install-over-usb/) și apasă **Găsește-mi panoul**. Dacă Portal nu apare în listă, mai apasă o dată pe **ADB activat** și verifică din nou.

Dacă aplicația panoului este deja instalată, înlocuiește pașii 2 și 3. Apasă **Lansator** în meniul de navigare al aplicației, deschide **Opțiuni pentru dezvoltatori** și activează **Depanare USB**.

Nu există o metodă verificată de a activa depanarea prin rețea (ADB prin rețeaua ta) fără computer.

<a id="installing-panel-assistant"></a>

## Instalarea Panel Assistant

1. Pornește [programul de instalare prin USB](/ro/install/install-over-usb/) din Home Assistant.
2. Când apare pe Portal ecranul de configurare a tabloului de bord, [adaugă panoul](/ro/install/installing-ha-paneld/) în Panel Assistant.

Programul de instalare setează aplicația panoului ca ecran de pornire și acordă permisiunile pentru microfon și cameră. De asemenea, dezactivează economizorul de ecran Meta și bara Meta pentru glisare în sus.

Încearcă și să dezactiveze verificatorul de pachete Android. Dacă reușește, Portal nu mai verifică dacă aplicațiile noi au fost semnate de Meta.

Dacă tabloul de bord nu are dimensiunea potrivită, modifică **Zoom (%)** în setările [motorului de randare integrat](/ro/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Înainte să cumperi

- **Ai nevoie de un cont Facebook.** Poți folosi și un cont nou, creat pentru panou. Autentificarea prin WhatsApp nu a funcționat în testul nostru.
- **Contul trebuie să rămână autentificat.** Fără el, nu am găsit nicio metodă de a reactiva ADB.
- **ADB nu rămâne activ.** Conform relatărilor, se dezactivează la fiecare repornire, iar în testele noastre depanarea prin rețea s-a dezactivat la fiecare repornire. [Actualizările](#updates) obișnuite nu necesită niciuna dintre aceste opțiuni.
- **Meta renunță treptat la Portal.** Serviciile sale și, posibil, metodele de autentificare ar putea să nu mai funcționeze.

Dacă vrei ca depanarea USB să se reactiveze după fiecare repornire, activează **Menține ADB prin USB activ**. Găsești opțiunea pe pagina **Configurare** a panoului, în setările avansate din **Sistem**.

<a id="what-works"></a>

## Ce funcționează

Am testat un singur exemplar Portal din comerț, fără root, cu firmware-ul `QKQ1.210213.001.3051355900018050` (actualizare de securitate 2020-08-05). Între timp s-a actualizat la firmware-ul `3051392000021050`, iar aplicația funcționează în continuare.

- **Tabloul de bord:** funcționează fără întreruperi.
- **Camera:** este oprită implicit. O pornești din cardul **Cameră** din Configurare.
- **Vocea:** microfoanele, cuvântul de activare și răspunsurile vocale funcționează cu [asistentul vocal](/ro/manage/voice-assistant/).
- **Lumina ambiantă:** luminozitate și culoare.
- **Stingerea ecranului:** iluminarea de fundal se stinge complet.
- **Reactivarea ecranului:** atinge ecranul de două ori. Ecranul se reactivează și la mișcare în apropiere.

<a id="current-limitations"></a>

## Limitări actuale

- **Lasă repausul automat dezactivat, așa cum este implicit.** Ecranul se poate stinge și reaprinde în mod repetat chiar dacă ești în fața lui.
- **Este posibil să nu auzi primul răspuns vocal.** Volumul media poate fi inițial la zero. Reglează-l din entitatea **Player media** a panoului din Home Assistant.
- **Aplicația Setări de la Meta o ascunde pe cea din Android.** Pentru a deschide setările Android, apasă **Lansator** în meniul de navigare al aplicației panoului, apoi **Setări**.
- **În versiunile aplicației panoului anterioare versiunii 1.1.0-rc2, indicatorul camerei afișat pe ecran de aplicație nu poate fi dezactivat.**

<a id="updates"></a>

## Actualizări

Pornește actualizarea din Home Assistant. Dacă solicitarea de instalare Android rămâne pe ecranul Portalului, apasă **Instalează**. Începând cu versiunea 1.0, actualizările funcționează și după repornire, fără root sau depanare prin rețea.

Dacă aplicația panoului nu are permisiunea de a instala actualizări, Home Assistant afișează o remediere după repornirea Portalului. Începând cu 1.1.0-rc2, apare o remediere și dacă verificatorul de pachete Android refuză o actualizare. În ambele cazuri:

1. Activează [ADB](#enabling-adb) și conectează Portal la computer prin USB.
2. Pornește programul de instalare prin USB din Home Assistant, conform pașilor pentru [un panou care nu se poate actualiza](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Programul reactivează depanarea prin rețea pentru a permite actualizarea.
3. Pornește din nou actualizarea, apoi verifică dacă Portal continuă să deschidă tabloul de bord ca ecran de pornire.

<a id="privacy"></a>

## Confidențialitate

Portal rulează în continuare software-ul Meta. Nu am efectuat un audit complet.

- **Meta analizează imaginile camerei fără să aprindă indicatorul verde.** Funcțiile sale de detectare a mișcării și a prezenței monitorizează permanent încăperea printr-un flux video separat, în format redus.
- **Indicatorul verde rămâne aprins cât timp aplicația panoului folosește camera.** Aplicația nu poate accesa fluxul Meta.
- **Aplicațiile Meta comunică cu Meta.** Au trimis aproximativ 3 MB în circa 25 de minute după o resetare la setările din fabrică. Nu am observat nicio încărcare video, dar testul a fost prea scurt pentru a exclude această posibilitate.
- **Meta înregistrează activitatea,** inclusiv folosirea comutatorului glisant de confidențialitate și starea indicatorului luminos al camerei.
- **Comutatorul glisant de confidențialitate funcționează pentru aplicația panoului.** Când camera este acoperită, aplicația nu primește imagini. În poziția cu microfoanele oprite, asistentul vocal nu a auzit nimic.
- **Începând cu versiunea 1.0, aplicația raportează că microfonul este oprit în această poziție.** Nu am verificat acest lucru în Home Assistant.
- **Fluxul video al aplicației panoului este disponibil în rețeaua ta locală cât timp camera este pornită.** Include sunetul din încăpere dacă este permis accesul la microfon.

<a id="recovery-factory-reset"></a>

## Recuperare prin resetarea la setările din fabrică

Resetarea șterge tot, inclusiv aplicația panoului și setările sale. Funcționează fără aplicațiile Meta, fără un ecran funcțional și fără ADB. Pentru a configura din nou dispozitivul, trebuie să te autentifici la Meta, așa că nu reseta un Portal care funcționează.

1. Deconectează alimentarea și **scoate orice cablu USB conectat la un computer**.
2. Ține apăsate **ambele butoane de volum** și reconectează alimentarea. Ține butoanele apăsate până când Portal afișează că șterge datele.
3. Parcurge din nou configurarea Meta, [activează ADB](#enabling-adb) și [instalează Panel Assistant](#installing-panel-assistant).

Dacă Portal apare pe computer ca dispozitiv USB Qualcomm, resetarea nu a început. Nu s-a schimbat nimic. Reia procedura de la pasul 1.

<a id="specifications"></a>

## Specificații

Se vinde și sub denumirile Meta Portal, Facebook Portal, Portal (a doua generație) și Portal 10". Android raportează modelul `Portal` și dispozitivul `omni`.

|                     |                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| SoC                 | Qualcomm **QCS605**, 8 nuclee                                                                                 |
| RAM                 | Aproximativ **3 GB**                                                                                          |
| Stocare             | 6,7 GB pentru aplicații și date, aproximativ 3,9 GB liberi după configurare. Fără slot pentru card de memorie |
| Ecran               | **1280×800**, peisaj, 10,1 inchi                                                                              |
| Android             | 10 (API 29), arm64-v8a                                                                                        |
| Senzori             | Accelerometru și senzor de înclinare. Lumină ambiantă, inclusiv culoarea. **Fără senzor de proximitate**      |
| Cameră              | **13 MP**. Aplicațiile au la dispoziție rezoluția 1280×720                                                    |
| Audio               | Două microfoane, un difuzor                                                                                   |
| Confidențialitate   | Comutator glisant cu trei poziții: totul activ, camera acoperită, camera acoperită și microfoanele oprite     |
| Butoane             | Doar pentru volum. Fără buton de pornire                                                                      |
| Conectivitate radio | Wi-Fi, Bluetooth cu Bluetooth Low Energy                                                                      |
| Root                | Fără root. Nu se cunoaște nicio metodă de deblocare a încărcătorului de pornire                               |

<a id="firmware"></a>

## Versiuni de firmware

În [catalogul de firmware](/ro/hardware/firmware/builds/meta-portal-10-gen2/) găsești versiunile și linkurile de descărcare. Încărcătorul de pornire este blocat, așa că nu poți scrie o imagine de firmware pe dispozitiv. Pentru cercetările comunității privind acest firmware, vezi [CVE-2026-43499](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant nu a testat cele descrise de comunitate.
