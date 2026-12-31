---
title: Pregătește panoul
description: Activează depanarea înainte de a adăuga un panou și verifică dacă WebView poate afișa tabloul de bord.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Consultă mai întâi [pagina hardware](/ro/hardware/) a panoului tău. Pașii diferă în funcție de model și de firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Activează opțiunile pentru dezvoltatori și depanarea

1. Pe majoritatea panourilor, deschide **Setări**, apoi **Despre**. Apasă de șapte ori pe **Număr versiune** până când panoul îți confirmă că ești dezvoltator.
2. În Setări, deschide **Opțiuni pentru dezvoltatori**.
3. Pentru instalarea cu un cablu ([instalarea prin USB](/ro/install/install-over-usb/)), activează **Depanare prin USB**. Pentru instalarea prin rețea, activează **ADB prin rețea pe portul TCP 5555**.
4. Dacă pe ecranul panoului apare o cerere de autorizare a conexiunii, bifează **Permite întotdeauna de pe acest computer**, apoi apasă pe **Permite**. Astfel, Home Assistant poate instala și actualiza aplicația de pe panou.

Unii producători ascund sau redenumesc aceste setări. Pentru unele versiuni de firmware Sonoff NSPanel Pro, trebuie să folosești mai întâi [aplicația eWeLink pentru telefon sau un computer cu adb](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access).

Pe pagina hardware a modelului tău afli dacă există o opțiune pentru activarea ADB prin rețea. Dacă accesul prin rețea nu este disponibil, folosește instalarea prin USB. Dacă pagina indică faptul că nici accesul prin USB nu a fost verificat, cere instrucțiuni furnizorului înainte de instalare.

Pe un Sonoff NSPanel Pro 120P, instalarea prin USB poate șterge aplicațiile și setările panoului, așa că [încearcă mai întâi instalarea prin rețea](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access).

Funcția Android de depanare wireless, care necesită asociere, folosește o altă metodă de conectare, pe care acest program de instalare nu o acceptă.

Pentru instalare nu ai nevoie de acces root sau de o adresă fixă. Panel Assistant regăsește panoul dacă adresa lui se schimbă.

<a id="withdraw-the-approval"></a>

### Revocă autorizarea

Panoul reține autorizarea chiar dacă elimini aplicația. Versiunile mai noi de Android o pot șterge după șapte zile în care nu a fost folosită. Dacă Home Assistant are din nou nevoie de autorizare, ți-o va cere.

Pentru a o revoca pe majoritatea panourilor, deschide **Opțiuni pentru dezvoltatori** și selectează **Revocă autorizările pentru depanare prin USB**. Astfel revoci autorizarea tuturor computerelor.

<a id="2-the-system-webview-is-current"></a>

## 2. WebView de sistem este la zi

WebView de sistem afișează tabloul de bord. Dacă WebView este vechi, tabloul de bord poate rămâne gol sau se poate afișa doar parțial. Asistentul de configurare te avertizează dacă WebView este prea vechi.

Pe panourile compatibile, atât programul de instalare prin rețea, cât și cel prin USB pot solicita o actualizare verificată și compatibilă. Dacă actualizarea nu se finalizează, poți termina configurarea în asistentul panoului. Home Assistant așteaptă apoi până când panoul poate afișa tabloul tău de bord. Pentru a reîncerca, în Home Assistant, mergi la **Setări**, **Sistem**, **Remedieri**, deschide remedierea pentru actualizarea panoului și alege **Încearcă din nou**.

Dacă actualizarea nu se poate instala, urmează instrucțiunile din [Actualizarea WebView de sistem](/ro/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Înainte să obții acces root sau să rescrii firmware-ul unui panou

Panel Assistant nu obține acces root pe panouri și nu le rescrie firmware-ul. Dacă faci manual aceste operațiuni, unele modificări sunt ireversibile. Citește mai întâi despre [copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/) și [ce poți include într-o copie de rezervă](/ro/manage/updates-and-recovery/).
