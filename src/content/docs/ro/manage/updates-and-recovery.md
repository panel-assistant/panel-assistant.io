---
title: Actualizări și recuperare
description: Cum actualizezi aplicația de pe panou și ce poți recupera când ceva nu funcționează.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Actualizarea unui panou

1. Ca să fii sigur că ai o copie de rezervă, [fă una](#make-a-backup) mai întâi.
2. În Home Assistant, deschide **Setări → Sistem → Actualizări** și caută entitatea de actualizare a panoului.
3. Dacă îți oferă o versiune mai nouă, instaleaz-o. Panel Assistant confirmă că panoul funcționează din nou normal.

Pe panourile compatibile, actualizarea poate instala și o versiune compatibilă de System WebView, componenta care afișează tabloul de bord. Dacă această etapă nu se finalizează, folosește **Încearcă din nou** din [remedierea](/ro/home-assistant/repairs/) pentru actualizarea panoului. Pentru celelalte panouri, vezi [actualizarea componentei WebView a sistemului](/ro/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Actualizări automate

Panel Assistant 1.0 actualizează panoul doar la cererea ta. În Panel Assistant 1.1, deschide **Toate panourile → Setări** și caută **Actualizează automat panourile** în secțiunea **Sistem**.

- **Activat:** când actualizezi Panel Assistant, se instalează și versiunea corespunzătoare a aplicației pe toate panourile, pe rând. Dacă un panou este oprit, primește actualizarea când pornește din nou.
- **Dezactivat:** actualizările pornesc doar la cererea ta.

Opțiunea este activată implicit la instalările noi și dezactivată dacă aveai deja panouri înainte de versiunea 1.1.

<a id="panels-that-need-adb"></a>

### Panouri care au nevoie de ADB

Unele panouri nu pot instala singure actualizările aplicației. Panel Assistant le actualizează prin ADB, conexiunea de depanare a sistemului Android.

Dacă un panou are nevoie de aprobare, Home Assistant afișează o remediere care indică numele panoului. Urmează instrucțiunile din remediere și aprobă solicitarea pe acel panou.

Poți [retrage aprobarea](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) ulterior.

<a id="a-panel-that-cannot-be-updated"></a>

### Un panou care nu poate fi actualizat

Dacă ADB nu mai funcționează pe un panou care are nevoie de această conexiune, panoul continuă să ruleze versiunea actuală. Când detectează problema, Home Assistant afișează o remediere care indică numele panoului. În Panel Assistant 1.1, dacă panoul este conectat, problema este detectată de obicei după ce o actualizare eșuează.

O actualizare a firmware-ului producătorului, o revenire la setările din fabrică sau o opțiune a producătorului care restaurează software-ul livrat pot dezactiva ADB. Pe majoritatea panourilor, reactivarea opțiunilor pentru dezvoltatori și a depanării USB restabilește posibilitatea de actualizare. Vezi [pregătirea unui panou](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Folosește un cablu USB dacă remedierea apare în continuare sau dacă panoul dezactivează singur depanarea prin rețea. Acest lucru se poate întâmpla, de exemplu, după repornirea unui Meta Portal sau după resetarea unui Shelly Wall Display.

Pe un Sonoff NSPanel Pro 120P, conectarea prin USB poate șterge aplicațiile și setările panoului, așa că [încearcă mai întâi prin rețea](/ro/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Dacă panoul este legat direct la rețeaua electrică, decuplează siguranța înainte de a-l scoate de pe perete. Lasă siguranța decuplată cât timp panoul este conectat la un computer.
2. Conectează panoul la computer prin USB.
3. Pornește programul de instalare prin USB din Home Assistant, așa cum se arată în [Instalarea prin USB](/ro/install/install-over-usb/#it-starts-inside-home-assistant). Nu trebuie să dezinstalezi aplicația în prealabil.
4. Dacă panoul îți cere permisiunea, bifează **Permite întotdeauna de pe acest computer** și apasă **Permite**. Așteaptă până când programul de instalare te anunță că Panel Assistant poate comunica din nou cu panoul.
5. Instalează actualizarea panoului din Home Assistant. Setările și istoricul panoului se păstrează.

Dacă Home Assistant afișează și **Permite actualizările pe …**, panoul nu a autorizat încă această instanță Home Assistant:

1. Deschide remedierea respectivă. Sau mergi la **Setări**, **Dispozitive și servicii**, **Panel Assistant**, selectează **Configurare** pentru panou și alege **Permite actualizările**.
2. Când panoul îți cere permisiunea, bifează **Permite întotdeauna de pe acest computer** și apasă **Permite**.

<a id="what-an-update-protects"></a>

## Ce protejează o actualizare

Înainte de a actualiza aplicația de pe panou din Home Assistant, Panel Assistant încearcă să creeze și să verifice o copie de rezervă a setărilor panoului. Dacă operațiunea eșuează:

- **Panel Assistant 1.0** oprește actualizarea.
- **Panel Assistant 1.1** oprește actualizarea dacă panoul rămâne ocupat. În majoritatea celorlalte cazuri, continuă fără o copie de rezervă nouă și afișează notificarea **Crearea copiei de rezervă înainte de actualizare a eșuat**.

Vezi [ce conțin copiile de rezervă și cum restaurezi una](/ro/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Creează o copie de rezervă

Fă acest lucru înainte de orice modificare de care nu ești sigur.

1. În bara laterală Panel Assistant, alege panoul și deschide **Instalare**.
2. În secțiunea **Copii de rezervă și restaurare**, alege **Descarcă copia de rezervă**. Introdu o frază de acces pentru un fișier `.hpb` criptat sau alege un fișier `.zip` necriptat și păstrează fișierul descărcat.

Pentru a folosi o copie de rezervă pe alt panou, vezi [Înlocuirea unui panou defect](/ro/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Dacă restaurarea nu se finalizează

În Panel Assistant 1.1, dacă restaurarea eșuează, este parțială sau se întrerupe, se activează opțiunea **REST API** a panoului. Astfel, poți accesa în continuare panoul prin rețea pentru a încerca din nou.

După o întrerupere, opțiunea se activează la următoarea pornire a aplicației. Dacă panoul nu poate salva modificarea, rezultatul restaurării indică acest lucru. Aplicația încearcă din nou la următoarea pornire.

Pentru a dezactiva opțiunea, deschide **Configurare** pe panou sau pe pagina acestuia din bara laterală Panel Assistant. Găsești **REST API** în secțiunea **Sistem**, în setările avansate. Nu poți modifica opțiunea de pe o pagină deschisă la adresa panoului pe un alt dispozitiv.

<a id="recovery"></a>

## Recuperare

- **Tabloul de bord nu se încarcă după o actualizare:** vezi [Depanare](/ro/manage/troubleshooting/).
- **Ecran negru, lansator blocat sau buclă de pornire pe un panou de perete fără butoane:** vezi [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant nu îl modifică niciodată. Pe unele panouri cu acces root poți [crea o copie de rezervă a firmware-ului și îl poți restaura](/ro/hardware/guides/firmware-backup-and-restore/) manual.

:::danger
Restaurarea firmware-ului este experimentală și nu a fost testată pe un dispozitiv devenit nefuncțional. Orice operațiune la nivel de partiții poate face panoul inutilizabil. Citește ghidul în întregime înainte de a începe.
:::
