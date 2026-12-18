---
title: Meta Portal 10" (a doua generație)
description: Date hardware și sfaturi înainte de cumpărare pentru Meta Portal de 10 inchi (a doua generație), model WD50JM, un ecran inteligent cu Qualcomm QCS605 și Android 10, măsurat pe un exemplar care rulează Panel Assistant fără root.
vendor: Meta
model: Portal 10" (a doua generație), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 inchi, 1280 × 800
support: Preliminar
root: Fără root. Opțiunea ADB de la Meta este suficientă pentru configurare
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 pe firmware 3051355900018050'
webview_can_reach: 'Chromium 138 — doar furnizorul producătorului. Meta și-a actualizat WebView la 16.0.1 în noiembrie 2026. Niciun alt furnizor nu este acceptat. Această versiune majoră nu mai primește remedieri de securitate Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (a doua generație)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Configurarea și comportamentul Panel Assistant descrise aici au fost măsurate pe un singur exemplar Portal 10" (a doua generație) din comerț.** Acesta rula firmware-ul Meta `QKQ1.210213.001.3051355900018050` (Android 10, actualizare de securitate 2020-08-05) și Panel Assistant fără root. Pentru Portal este necesară versiunea 1.0 sau mai nouă a aplicației panoului. Rezultatele nu au fost verificate pe alte modele Portal. Vezi [pagina familiei Meta Portal](/ro/hardware/panels/meta/) pentru detalii despre acestea.
:::

Portal 10" (a doua generație), modelul **WD50JM**, este un ecran inteligent de 10,1 inchi în orientare peisaj, cu Qualcomm QCS605, aproximativ 3 GB RAM, o cameră de 13 MP cu indicator luminos propriu, două microfoane, un difuzor și un comutator fizic glisant pentru confidențialitate. [Opțiunea ADB](#enabling-adb) din setările Meta este suficientă pentru Panel Assistant. Aplicația panoului se instalează prin USB, recunoaște Portal și încarcă profilul său hardware. Tabloul de bord, camera, microfonul, cuvântul de activare, răspunsurile vocale, senzorul de lumină și stingerea completă a ecranului funcționează fără root.

Este un panou bun, cu câteva condiții neobișnuite, în mare parte impuse de Meta. Pe cele care contează înainte de achiziție le găsești în secțiunea [Înainte să cumperi](#before-you-buy).

:::tip
**Păstrează contul Meta autentificat**, deoarece opțiunea ADB cere codul PIN al contului. **Opțiunea ADB arată la fel indiferent dacă este activă**, așa că verifică starea din computer. **Așteaptă-te să reactivezi ADB după repornire.** Depanarea prin rețea pe care Panel Assistant o folosește pentru actualizări se dezactivează la repornire. Pentru a reseta panoul la setările din fabrică, ține apăsate **ambele butoane de volum în timp ce reconectezi alimentarea, fără un computer conectat prin USB**.
:::

<a id="also-sold-as"></a>

## Alte denumiri

Meta Portal, Facebook Portal, Portal (a doua generație), Portal 10", model WD50JM. Android raportează modelul `Portal`, dispozitivul și placa `omni`, produsul `omni_prod`, producătorul și marca `Facebook` și platforma hardware `atlas`.

|                     |                                                                                                                                                                                                                                     |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                 | Qualcomm **QCS605**, 8 nuclee                                                                                                                                                                                                       |
| RAM                 | Aproximativ **3 GB** (Android raportează 2,85 GB)                                                                                                                                                                                   |
| Stocare             | 6,7 GB pentru aplicații și date, aproximativ 3,9 GB liberi după configurare. Fără slot pentru card de memorie.                                                                                                                      |
| Ecran               | **1280×800**, peisaj, 10,1 inchi, **aproximativ 149 ppi**, la densitatea de bază Android de 160 dpi. Controler tactil FocalTech cu trezire prin atingere dublă.                                                                     |
| Android             | 10 (API 29), compilare de producție `user`, SELinux în modul enforcing, arm64-v8a                                                                                                                                                   |
| WebView             | WebView propriu Meta, cu Chromium **131** din fabrică și **138** după actualizarea Meta din noiembrie 2026. Este acceptat doar furnizorul producătorului. Această versiune majoră nu mai primește remedieri de securitate Chromium. |
| Senzori             | **Accelerometru** și înclinare, **lumină ambiantă, inclusiv culoarea**. **Fără senzor de proximitate.**                                                                                                                             |
| Cameră              | Senzor de **13 MP** în colțul din stânga sus al ramei, cu un **indicator luminos verde** alături. Aplicațiile, inclusiv aplicația panoului, au la dispoziție rezoluția 1280×720.                                                    |
| Audio               | **Două microfoane**, un difuzor                                                                                                                                                                                                     |
| Confidențialitate   | **Comutator glisant cu trei poziții**: camera și microfoanele active, camera acoperită, respectiv camera acoperită și microfoanele oprite                                                                                           |
| Butoane             | Mărire și reducere a volumului. Fără buton de pornire.                                                                                                                                                                              |
| Conectivitate radio | Wi-Fi, Bluetooth cu **Bluetooth Low Energy**                                                                                                                                                                                        |
| Conectori           | **USB-C**, folosit pentru ADB                                                                                                                                                                                                       |
| Root                | Fără root. Nu există `su` și nu este cunoscută o metodă de deblocare a încărcătorului de pornire. ADB se activează din setarea Debug a Meta.                                                                                        |
| Lansare             | 2019 (anunțat în septembrie, la vânzare în octombrie)                                                                                                                                                                               |

<a id="before-you-buy"></a>

## Înainte să cumperi

Aceste aspecte merită cunoscute din timp și nu exclud folosirea unui Portal ca panou.

- **Ai nevoie de un cont Facebook.** Configurarea Meta nu îți permite să ajungi la Settings fără autentificare. Poți alege între Facebook și WhatsApp. În testul nostru, codul QR pentru WhatsApp nu a apărut, iar autentificarea prin Facebook a funcționat. Poți folosi și un cont nou, creat pentru panou.
- **Contul trebuie să rămână autentificat.** Activarea ADB cere codul PIN al contului Meta creat în timpul configurării. Fără un cont autentificat, nu am putut reactiva ADB, iar opțiunea de resetare Meta de pe ecran nu a mai funcționat. Doar [resetarea prin butoane](#recovery-factory-reset) a recuperat panoul. Nu elimina contul și nu dezactiva aplicația de configurare Meta.
- **ADB nu rămâne activ.** Conform relatărilor, setarea ADB de la Meta se dezactivează la fiecare repornire, așa că așteaptă-te să o reactivezi. Conexiunea de depanare prin rețea pe care Panel Assistant o folosește pentru actualizări s-a pierdut la fiecare repornire testată. Vezi [Actualizări](#updates) pentru consecințe.
- **Dacă poți, refuză descărcarea firmware-ului în timpul configurării.** Asistentul Meta oferă descărcarea unei actualizări. Am refuzat-o, așa că tot ce descrie pagina a fost testat pe versiunea de firmware indicată la început. Nu se știe dacă un firmware Meta mai nou schimbă accesul ADB, iar Meta nu publică o metodă de revenire la o versiune anterioară.
- **Meta retrage treptat serviciile Portal.** Meta a oprit vânzările în 2022 și de atunci a retras unele funcții. Este de așteptat să nu mai funcționeze și alte servicii Meta și, posibil, unele metode de autentificare. Aplicația panoului nu depinde de ele.
- **Ai nevoie de un computer cu browser bazat pe Chromium și de un cablu USB-C de date**, ca la orice panou instalat [prin USB](/ro/install/install-over-usb/).

<a id="enabling-adb"></a>

## Activarea ADB

Meta documentează procedura pentru toate modelele Portal ([Meta, configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)):

1. Pe Portal, deschide **Settings › Debug**.
2. Apasă **ADB Enabled** și introdu codul PIN al contului Meta când ți se cere.
3. Conectează Portal la computer prin USB-C.
4. La prima conectare, apasă **Allow** pe Portal pentru a autoriza computerul.

:::caution
**Opțiunea ADB Enabled arată exact la fel indiferent de starea ADB. Fiecare apăsare schimbă starea.** Ecranul Portal nu arată dacă ADB este activ. Singura confirmare este pe computer, unde Portal apare în lista de dispozitive USB a browserului sau în rezultatul comenzii `adb devices`. Dacă nu apare, mai apasă o singură dată pe opțiune și verifică din nou.
:::

Nu există o metodă verificată de a activa ADB prin rețea pe portul TCP 5555 fără computer. Folosește mai întâi procedura prin USB de mai sus. Simpla activare a opțiunii ADB de la Meta nu constituie o metodă verificată de instalare prin rețea. Programul de instalare prin USB pregătește depanarea prin rețea pentru actualizările ulterioare. Nu ai nevoie de acces root.

<a id="installing-panel-assistant"></a>

## Instalarea Panel Assistant

Instalează aplicația panoului din Home Assistant cu [programul de instalare prin USB](/ro/install/install-over-usb/). Ține dispozitivul Portal conectat la computer prin USB-C și activează ADB cum este descris mai sus. Ai nevoie de Panel Assistant pentru a instala, conecta și actualiza aplicația. Pe Portalul testat, programul de instalare a terminat normal, aplicația a deschis ecranul de configurare a tabloului de bord și a selectat automat profilul Portal 10" (a doua generație) la prima pornire.

În timpul instalării, Panel Assistant pregătește și dispozitivul Portal. Setează aplicația panoului ca ecran de pornire, acordă permisiunea de microfon și dezactivează atât economizorul de ecran Meta, cât și bara Meta pentru glisare în sus. Aceste setări nu se pot schimba din aplicația Settings de la Meta. Permisiunea pentru cameră este cerută pe ecranul Portal prima dată când pornești camera.

**Mărirea tabloului de bord** este o setare pe care o poți alege. Cu densitatea nativă a Portalului, tabloul de bord se afișează la o scară mai mare decât pe alte panouri în orientare peisaj. Profilul setează implicit **Zoom tablou de bord (%)** la **85**, păstrând claritatea ecranelor Android. Dacă preferi altă dimensiune, modifică setarea în [motorul de randare integrat](/ro/manage/built-in-renderer/).

Apoi [adaugă panoul](/ro/install/installing-ha-paneld/) în Panel Assistant ca de obicei.

<a id="what-works"></a>

## Ce funcționează

- **Tabloul de bord** se afișează fluent în WebView de la Meta (Chromium 131, respectiv Chromium 138 de la actualizarea Meta din noiembrie 2026).
- **Camera** este oprită implicit, ca pe orice panou. O pornești din cardul **Cameră** din Configurare. Apoi furnizează flux video la 1280×720 și imagini către Home Assistant, iar indicatorul verde de pe Portal se aprinde cât timp este folosită.
- **Microfoanele, cuvântul de activare și răspunsurile vocale.** Cuvântul de activare a fost recunoscut, iar asistentul vocal Home Assistant a răspuns prin difuzorul Portalului. Vezi [Asistent vocal](/ro/manage/voice-assistant/).
- **Lumina ambiantă**, inclusiv culoarea, este disponibilă printr-un senzor Android obișnuit, pentru reglarea adaptivă a luminozității și pentru Home Assistant.
- **Stingerea completă a ecranului fără root.** Aplicația panoului stinge ecranul cu funcția de repaus temporizat Android, iar iluminarea de fundal se stinge complet. Dacă setezi doar luminozitatea la zero, imaginea rămâne vizibilă. Dacă repausul temporizat nu funcționează, aplicația încearcă mai întâi blocarea ecranului prin funcția Android de administrare a dispozitivului. Dacă nicio metodă nu funcționează, reduce luminozitatea ecranului.
- **Trezirea ecranului.** Îl poți trezi prin două atingeri sau prin detectarea mișcării de către Meta când cineva se mișcă în apropiere.
- **Butonul Lansator** din navigarea aplicației panoului deschide lansatorul propriu al aplicației. Profilul ocolește lansatorul Meta, care afișează un ceas în locul unei liste de aplicații.

<a id="current-limitations"></a>

## Limitări actuale

- **Repausul automat este dezactivat implicit și recomandăm să îl lași dezactivat.** Portal nu are senzor de proximitate, așa că aplicația panoului nu poate determina dacă cineva se află în fața lui. Repausul după o perioadă fără atingeri oprea ecranul chiar și când cineva stătea la panou, iar detectarea mișcării de către Meta îl trezea din nou în mod repetat. Această detecție trezește ecranul la orice mișcare, inclusiv când cineva trece pe lângă panou. Uneori a trezit ecranul fără să fie nimeni în încăpere. Alte aplicații nu au acces la detecție, deci aplicația panoului nu o poate folosi ca semnal de prezență. Poți în continuare să stingi și să aprinzi ecranul din Home Assistant.
- **Doi indicatori pentru cameră.** Aplicația panoului afișează propriul indicator în partea de sus, în centrul ecranului. Obiectivul și indicatorul verde ale Portalului se află în stânga sus. Indicatorul de pe ecran este redundant pe acest model și nu poate fi dezactivat.
- **Comanda de volum Meta nu modifică volumul media**, folosit pentru răspunsuri vocale și anunțuri. Volumul media poate fi inițial la zero, astfel încât primul răspuns să nu se audă. Reglează-l din **Volumul panoului** sau din entitatea de volum din Home Assistant. Comanda Meta nu îi schimbă valoarea.
- **Majoritatea setărilor Android sunt inaccesibile.** Meta înlocuiește aplicația Settings din Android cu o versiune proprie, simplificată. Panel Assistant aplică setările de care are nevoie în timpul instalării. Celelalte setări Android nu se pot modifica de pe panou.

:::danger
**Nu dezactiva aplicația de configurare Meta (`com.facebook.alohaapps.devicesetup`) și nu elimina contul Meta.** După eliminarea contului și dezactivarea aplicației, Portalul testat a pierdut atât opțiunea ADB, cât și resetarea Meta de pe ecran. Doar [resetarea prin butoane](#recovery-factory-reset) a recuperat dispozitivul. Lasă contul Meta și aplicațiile de setări și configurare active.
:::

<a id="updates"></a>

## Actualizări

Un Portal nu poate instala singur actualizările aplicației deoarece asta necesită acces root. Panel Assistant îl actualizează prin depanarea în rețea, pe care Portal o dezactivează la fiecare repornire, inclusiv după o întrerupere a alimentării. Panoul continuă să funcționeze cu versiunea instalată, iar Home Assistant afișează o remediere, așa cum este descris în [Actualizări și recuperare](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

Pentru ca Panel Assistant să îl poată actualiza din nou, activează [ADB](#enabling-adb), conectează Portal la computer prin USB și pornește programul de instalare prin USB din Home Assistant, conform pașilor pentru [un panou care nu se poate actualiza](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Dacă Portal are deja aplicația, programul reactivează depanarea prin rețea, fără să instaleze nimic, astfel încât Panel Assistant să poată face actualizarea. După actualizare, verifică dacă Portal continuă să deschidă tabloul de bord ca [ecran de pornire](#installing-panel-assistant).

<a id="privacy"></a>

## Confidențialitate

Portal rămâne un dispozitiv Meta și rulează software-ul Meta și după instalarea aplicației panoului. Informațiile de mai jos provin din măsurătorile făcute pe exemplarul testat. Auditul complet nu face parte din aceste măsurători.

**Software-ul Meta.** În aproximativ 25 de minute după o resetare la setările din fabrică, toate aplicațiile Meta au încărcat împreună aproximativ 3 MB, iar serviciile Meta de analiză a imaginii și detectare a prezenței au trimis fiecare mai puțin de 0,05 MB. Un flux video încărcat continuu ar fi avut un volum mult mai mare. Nu s-a observat nicio încărcare video în acest interval scurt, care nu exclude încărcări ocazionale. Mai multe servicii Meta păstrează conexiuni deschise către serverele Meta, iar software-ul de sistem Meta înregistrează evenimente de analiză, inclusiv fiecare folosire a comutatorului de confidențialitate și starea indicatorului luminos al camerei.

**Analiza imaginii realizată de Meta nu aprinde indicatorul verde.** Funcțiile proprii Meta de detectare a mișcării și a prezenței urmăresc încăperea printr-un flux video separat, redus, care rulează continuu fără să aprindă indicatorul camerei. Indicatorul verde semnalizează doar fluxul folosit de alte aplicații. Aplicația panoului nu are acces la fluxul de analiză Meta, așa că indicatorul verde se aprinde ori de câte ori aceasta folosește camera.

**Comutatorul de confidențialitate funcționează pentru aplicația panoului.** În poziția în care camera este acoperită, Android raportează camera ca indisponibilă, iar camera aplicației panoului nu mai furnizează imagini. În poziția cu microfoanele oprite, asistentul vocal al panoului nu a recepționat sunet. În 1.0, aplicația panoului urmărește evenimentul de confidențialitate de la Meta și starea de oprire a microfonului din Android și poate afișa când microfonul este oprit. Pentru acest mecanism de raportare, trecerile între pozițiile comutatorului fizic și pornirea cu microfonul activ nu au fost încă validate.

**Aplicația panoului.** Camera este oprită până când o activezi. Cât timp este activă, clienții din rețeaua ta locală au acces la fluxul video, cu sunet din încăpere dacă este permis accesul la microfon. Assist și entitățile Home Assistant folosesc conexiunea ta la Home Assistant.

<a id="recovery-factory-reset"></a>

## Recuperare prin resetarea la setările din fabrică

Resetarea Portal prin butoane funcționează fără aplicațiile Meta, fără un ecran funcțional și fără ADB:

1. Deconectează alimentarea și **scoate orice cablu USB conectat la un computer**.
2. Ține apăsate **ambele butoane de volum** și reconectează alimentarea. Ține butoanele apăsate până când Portal afișează că șterge datele.

Resetarea șterge tot, inclusiv aplicația panoului și setările sale. Apoi parcurge din nou configurarea Meta, [activează ADB](#enabling-adb) și [instalează Panel Assistant](#installing-panel-assistant).

:::caution
**Cu un cablu USB conectat la un computer, aceeași combinație de butoane nu resetează Portal.** Aceasta pornește modul de descărcare de urgență Qualcomm, iar dispozitivul apare pe computer ca dispozitiv USB Qualcomm. Intrarea în acest mod nu modifică nimic. Pentru a ieși, deconectează alimentarea, scoate cablul USB și încearcă din nou.
:::

<a id="firmware"></a>

## Versiuni de firmware

Potrivit cercetării comunității, acest model, cu numele de cod `omni`, firmware `3051355900018050` și nucleu `4.9.227-perf+`, a fost testat în contextul CVE-2026-43499. Vezi [secțiunea despre securitate și configurare a familiei](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) pentru posibile avantaje, limite și sursă. Panel Assistant nu a testat independent acest exploit.

În [catalogul de firmware pentru Portal 10" (a doua generație)](/ro/hardware/firmware/builds/meta-portal-10-gen2/) găsești versiunile din index, adresele de descărcare originale Meta și copiile din Internet Archive.

<a id="source"></a>

## Sursă

[Meta for Developers, configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) pentru procedura ADB și lista modelelor acceptate.
