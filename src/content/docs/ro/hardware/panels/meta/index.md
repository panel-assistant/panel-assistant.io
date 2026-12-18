---
title: Familia Meta Portal
description: Ce modele Meta Portal pot rula Panel Assistant și cât de bine funcționează, cum le recunoaște aplicația panoului și ce trebuie să știi înainte de a cumpăra un Portal folosit sau în cutie sigilată ca panou de perete pentru Home Assistant.
vendor: Meta
panelIndex: true
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
---

Nu am găsit note de versiune ale producătorului care să corespundă numerelor de compilare Portal din index. Catalogul de firmware consemnează metadatele pachetelor și descărcările arhivate. Anunțurile de produs ale Meta nu permit stabilirea modificărilor dintr-o anumită compilare.

:::note
**Am examinat un singur model pe un dispozitiv fizic, [Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/).** Pagina sa arată ce am măsurat, ce funcționează, ce nu funcționează și ce pași de configurare contează. Compatibilitatea cu Portal, inclusiv cele două profiluri Portal, este disponibilă de la versiunea 1.0 a aplicației panoului. Versiunile anterioare folosesc profilul Generic pentru Portal. Panel Assistant 1.1 adaugă profiluri proprii pentru Portal și Portal+ din prima generație, precum și pentru Portal Go. Informațiile despre celelalte modele provin din documentația Meta pentru dezvoltatori și din relatările publice ale proprietarilor. Nu le-am verificat pe dispozitive.
:::

Meta (fosta Facebook) a vândut Portal ca ecran inteligent pentru apeluri video din 2018 până în 2022, când a încetat să mai vândă modelele pentru consumatori ([MobileSyrup, iunie 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Fiecare Portal rulează Android sub interfața proprie Meta, iar documentația Meta pentru dezvoltatori descrie opțiunea **ADB Enabled** din **Settings › Debug** pentru toate modelele ([Meta, configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Această opțiune permite instalarea aplicației panoului din Panel Assistant. Portal este astfel unul dintre puținele ecrane inteligente ieftine și ușor de găsit care pot servi ca panou Home Assistant fără acces root.

Merită luat în considerare la mâna a doua. Adesea costă foarte puțin și are un ecran de 10 inchi bine construit, o cameră, microfoane, un difuzor și un comutator glisant pentru confidențialitate. Are însă condiții pe care un panou de perete dedicat nu le impune. În primul rând, contul Meta trebuie să rămână autentificat, iar conexiunea de depanare se pierde la repornire. Citește [pagina modelului de 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy) înainte de a cumpăra.

<a id="also-sold-as"></a>

## Alte denumiri comerciale

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, modelul WD50JM (10", a doua generație), numele de cod ale dispozitivelor `omni`, `aloha`, `ohana`, `cipher` și `terry` și prefixul de pachet software Meta `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modele și compatibilitate

| Model                                                                    | Lansare | Ecran                                          | Android | Numele de cod al dispozitivului        | Stare în Panel Assistant                                                                                                                                                                                              |
| ------------------------------------------------------------------------ | ------- | ---------------------------------------------- | ------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (a doua generație)**                                            | 2019    | 10,1 inchi, 1280×800, orientare peisaj         | 10      | `omni` (măsurat)                       | **[Preliminară](/ro/hardware/panels/meta/portal-10-gen2/)** — un exemplar testat, cu profil hardware propriu                                                                                                          |
| [Portal Mini](/ro/hardware/panels/meta/portal-mini/)                     | 2019    | 8 inchi, 1280×800                              | 10      | `omni` (relatarea unui proprietar)     | Profil de familie, model netestat                                                                                                                                                                                     |
| [Portal+ (a doua generație)](/ro/hardware/panels/meta/portal-plus-gen2/) | 2021    | 14 inchi, 2160×1440                            | 10      | `cipher` (relatare din comunitate)     | Netestat. Profil de familie                                                                                                                                                                                           |
| [Portal Go](/ro/hardware/panels/meta/portal-go/)                         | 2021    | 10,1 inchi, 1280×800, cu baterie               | 10      | `terry` (relatare din comunitate)      | Netestat. Profilul propriu din Panel Assistant 1.1 rămâne de confirmat pe un exemplar                                                                                                                                 |
| [Portal (prima generație)](/ro/hardware/panels/meta/portal-gen1/)        | 2018    | 10,1 inchi, 1280×800                           | 9       | `aloha` (relatări ale proprietarilor)  | Netestat. Profilul propriu din Panel Assistant 1.1 rămâne de confirmat pe un exemplar. Platformă mai veche, cu mai puțini senzori. Potrivit relatărilor, are senzor de lumină ambientală, dar nu și senzor de mișcare |
| [Portal+ (prima generație)](/ro/hardware/panels/meta/portal-gen1/)       | 2018    | 15,6 inchi, 1920×1080, rotativ                 | 9       | `aloha` (relatări ale proprietarilor)  | Netestat. Profilul propriu din Panel Assistant 1.1 rămâne de confirmat pe un exemplar                                                                                                                                 |
| Portal TV                                                                | 2019    | Fără ecran propriu, se conectează la televizor | 9       | `ripley` (relatări ale proprietarilor) | **Incompatibil** — nu are ecran sau comenzi tactile proprii                                                                                                                                                           |

Versiunile Android provin din documentația Meta pentru dezvoltatori. Aceasta indică Android 10 pentru familia de a doua generație, Mini și Go, respectiv Android 9 pentru modelele din prima generație. Ambele depășesc cerința minimă a Panel Assistant, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Cum afli ce model ai

Modelul de **10" (a doua generație)** are numărul **WD50JM** pe etichetă. Caută acest număr într-un anunț de vânzare la mâna a doua. Vânzătorii folosesc adesea doar numele „Portal” pentru toate generațiile, iar prima generație are o platformă diferită și mai veche.

Când selecția profilului este automată, aplicația panoului identifică dispozitivul din informațiile raportate de Android, independent de denumirea imprimată de Meta pe cutie.

- Un Portal care raportează modelul **Portal** și numele de cod **`omni`** este tratat ca modelul de 10" (a doua generație) și primește [profilul său propriu](/ro/hardware/panels/meta/portal-10-gen2/). Profilul activează camera, microfoanele și senzorul de lumină, conform măsurătorilor.
- În Panel Assistant 1.1, un dispozitiv care raportează **`terry`** primește profilul propriu pentru Portal Go. Un dispozitiv din prima generație care raportează **`ohana`** ca identificator hardware primește profilul Portal (prima generație). Dacă raportează **`aloha`** atât ca identificator al dispozitivului, cât și ca identificator hardware, primește profilul Portal+ (prima generație). Aceste trei profiluri rămân de confirmat pe dispozitive fizice.
- Orice alt Portal care raportează **`omni`** (platforma Android 10, folosită și de Mini conform relatărilor), **`aloha`** sau **`ohana`** (platforma Android 9 a modelelor Portal și Portal+ din prima generație) ori **`cipher`** (raportat pentru Portal+ din a doua generație) primește **profilul de familie Meta Portal**. Profilul păstrează stingerea efectivă a ecranului și gestionarea lansatorului Meta. Verificările proprii ale panoului determină dacă sunt disponibile camera și microfonul. Profilul nu declară prezența unui senzor de lumină și nu specifică densitatea ecranului, deoarece niciuna dintre aceste caracteristici nu a fost măsurată pe modelele respective.
- Un Portal care raportează altceva, inclusiv `ripley` pentru Portal TV, rulează cu [profilul Generic](/ro/install/supported-panels/#every-other-android-panel).

Datele de diagnostic ale aplicației panoului arată profilul ales. Dacă ai un Portal Mini, Portal+ sau Portal Go, poți [trimite](https://github.com/panel-assistant/android/issues) numele de cod al dispozitivului și profilul selectat pentru a ajuta la verificarea modelului în [lista de panouri](/ro/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Ce se aplică întregii familii

Aceste informații provin din documentația Meta sau descriu caracteristici ale software-ului comun al Meta. Le-am confirmat pe modelul de 10" (a doua generație). Ne așteptăm să se aplice și celorlalte modele, dar nu le-am verificat acolo.

- **ADB se activează din setările Meta, separat de opțiunile Android pentru dezvoltatori.** Opțiunea este **Settings › Debug › ADB Enabled**. Documentația Meta arată că trebuie să introduci codul PIN dacă ți se cere. Pe exemplarul testat, acesta era PIN-ul stabilit pentru contul Meta în timpul configurării.
- **Pentru configurare trebuie să te autentifici într-un cont Meta** înainte de a putea deschide **Settings**. Meta oferă autentificare prin Facebook și WhatsApp. La testare a funcționat doar Facebook. Păstrează acel cont autentificat cât timp folosești Portal ca panou. [Pagina modelului de 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy) explică de ce.
- **Firmware-ul din fabrică nu oferă acces root.** Dispozitivele Portal din comerț vin cu versiuni de producție blocate, fără `su`, și nu se cunoaște nicio metodă de deblocare a încărcătorului de pornire. Cercetările comunității menționează acum configurarea temporară cu privilegii ridicate pe anumite versiuni. Vezi [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant nu are nevoie de acces root pe Portal. Actualizarea proprie care depinde de root și controlul de la distanță bazat pe capturi de ecran sunt însă indisponibile. Portalul testat rulează Android 10. Capturile prin serviciul de accesibilitate, fără root, necesită Android 11.
- **În timpul configurării, Panel Assistant încearcă să dezactiveze verificatorul de pachete pe dispozitivele Portal care raportează `omni` sau `aloha`.** Cu verificatorul dezactivat, programul de instalare Android omite verificarea semnăturii de către Meta pentru aplicații și actualizări, inclusiv actualizările aplicației panoului. Configurarea înregistrează valoarea setării care trebuie restaurată. Dacă verificatorul este deja dezactivat la prima înregistrare, configurarea înregistrează valoarea din fabrică, adică activat. Opțiunea **Elimină de pe acest panou** (Remove from this panel) din Panel Assistant încearcă să restaureze setarea înregistrată folosind ADB în rețea. Eliminarea aplicației poate continua dacă restaurarea eșuează.
- **WebView propriu Meta.** Firmware-ul din fabrică verificat acceptă numai furnizorul Meta, așa că doar Meta poate actualiza WebView. Portalul de 10 inchi (a doua generație) testat avea din fabrică Chromium **131**. În noiembrie 2026, serviciul de actualizare Meta a instalat WebView 16.0.1, bazat pe Chromium **138**. Chromium 138 nu mai primește remedieri de securitate Chromium, deși nu i-a fost atribuită nicio defecțiune a tabloului de bord. Cercetările comunității descrise mai jos nu au stabilit o metodă verificată de actualizare a WebView. Versiunile altor modele Portal și limitele lor de actualizare rămân neverificate.
- **Meta retrage treptat serviciile Portal.** Meta a încetat să mai vândă dispozitivele în 2022 și de atunci a retras unele funcții. În timp, este de așteptat să nu mai funcționeze și alte servicii Meta și, posibil, unele metode de autentificare. Aplicația panoului nu depinde de aceste servicii. Contul Meta și opțiunea ADB la care acesta dă acces depind exclusiv de Meta.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 și cercetările comunității privind configurarea

**Situația la 29 octombrie 2026.** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), publicată la 21 mai 2026, este o vulnerabilitate în mecanismul de blocare rtmutex/futex din nucleul Linux. Ea poate permite codului care rulează deja local să obțină privilegii mai mari. [Înregistrarea CVE oficială](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) o clasifică la nivel ridicat, cu scor CVSS 3.1 de **7,8**. Codul local de neîncredere, cum ar fi o aplicație rău intenționată, ar putea prelua astfel controlul dispozitivului. Vulnerabilitatea le permite și proprietarilor să modifice setări altfel restricționate.

[Cercetarea comunității privind configurarea Portal](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) adaptează exploitul GhostLock la firmware-ul Portal. Autorul [raportează că a testat exact aceste combinații](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Model                         | Nume de cod | Android | Număr de compilare al firmware-ului | Nucleu          |
| ----------------------------- | ----------- | ------- | ----------------------------------- | --------------- |
| Portal (prima generație)      | `aloha`     | 9       | `1041515800015050`                  | `4.4.153+`      |
| Portal+ (prima generație)     | `aloha`     | 9       | `1041515800015050`                  | `4.4.153+`      |
| Portal 10" (a doua generație) | `omni`      | 10      | `3051355900018050`                  | `4.9.227-perf+` |
| Portal Mini                   | `omni`      | 10      | `3051355900018050`                  | `4.9.227-perf+` |
| Portal+ (a doua generație)    | `cipher`    | 10      | `4051355900018050`                  | `4.9.227-perf+` |
| Portal Go                     | `terry`     | 10      | `5051355900018050`                  | `4.9.227-perf+` |

Aceste combinații au fost raportate de autorul cercetării. Panel Assistant nu le-a validat independent și lista nu implică compatibilitatea tuturor versiunilor de firmware. Sursa indicată consemnează amprentele complete ale firmware-ului. Proiectul de cercetare include și Portal TV, care rămâne incompatibil cu Panel Assistant.

Potrivit proiectului, executarea temporară cu privilegii ridicate poate păstra ADB wireless disponibil după repornire, poate modifica setări audio restricționate sau poate instala componente auxiliare cu atribuții limitate, fără a instala permanent `su` sau un serviciu root. Configurația prestabilită recomandată, `kiosk`, instalează altă aplicație ca ecran de pornire și îi atribuie rolul Device Owner, elimină conturile Meta și dezactivează servicii. Configurația înlocuiește Panel Assistant și nu pregătește panoul pentru acesta.

Panel Assistant continuă să folosească [instalarea prin USB pe firmware-ul din fabrică](/ro/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Nu integrează acest exploit. Încercările de exploatare pot bloca sau reporni dispozitivul, iar modificările persistente de configurare nu remediază vulnerabilitatea. Măsurătorile pe firmware-ul din fabrică și starea compatibilității modelelor din aceste pagini rămân valabile.

## Firmware

Aceste cataloage enumeră versiunile din index, adresele originale de descărcare Meta și copiile din Internet Archive. Adresele originale sunt linkuri CDN semnate și pot expira.

- [Portal (prima generație)](/ro/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (prima generație)](/ro/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (a doua generație)](/ro/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/ro/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (a doua generație)](/ro/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/ro/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/ro/hardware/firmware/builds/meta-portal-tv/), care nu poate fi folosit ca panou Panel Assistant.

<a id="sources"></a>

## Surse

- [Meta for Developers, configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) descrie procedura **Settings › Debug › ADB Enabled**, lista modelelor acceptate și versiunea Android a fiecărui model.
- [MobileSyrup, iunie 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/) anunță încetarea vânzărilor Meta Portal pentru consumatori.
