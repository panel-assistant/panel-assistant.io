---
title: Actualizări și recuperare
description: Cum actualizezi aplicația de pe panou și ce poți recupera când ceva nu funcționează.
---

## Actualizarea unui panou

**Din Home Assistant.** Fiecare panou are o entitate de actualizare. Când se publică o versiune mai nouă, entitatea o oferă, iar pentru a o instala apeși un buton. Panel Assistant instalează actualizarea și confirmă că panoul funcționează din nou normal. Folosește această metodă. [Notele de versiune](/ro/release-notes/) arată ce s-a schimbat în fiecare versiune.

O actualizare începe când Panel Assistant sau tu o soliciți explicit. Aplicația de pe panou nu instalează actualizări programate. Instalează actualizările aplicației de pe panou prin Home Assistant. În fila **Install** (Instalare) a panoului nu mai poți alege separat versiunea aplicației.

Pe panourile compatibile, o actualizare a aplicației pornită din Home Assistant poate instala și o versiune verificată și compatibilă de System WebView. Dacă etapa de actualizare a motorului de browser nu s-a încheiat, folosește acțiunea **Try again** (Încearcă din nou) din remedierea de actualizare. Aceasta verifică ce s-a făcut deja înainte de a solicita o nouă încercare. Nu există reîncercări programate. Pentru celelalte panouri rămân necesare Play Store, firmware-ul producătorului sau metoda manuală descrisă în [actualizarea componentei WebView a sistemului](/ro/hardware/guides/update-the-webview/).

Începând cu versiunea 1.0.5 a aplicației de pe panou, un panou compatibil cu acces root lasă ADB prin rețea în starea stabilită de firmware. Pentru a-l menține oprit, proprietarul poate activa **Keep ADB off** (Menține ADB oprit) în pagina de setări a panoului. În ambele cazuri, Panel Assistant gestionează panoul prin conexiunea autentificată a aplicației. Actualizările aplicației și operațiunile de întreținere compatibile folosesc această conexiune și programul de instalare cu privilegii al panoului. Serviciul local de recuperare poate redeschide ADB prin rețea dacă legătura cu aplicația nu mai este reînnoită sau dacă recuperarea o cere.

### Panouri care au nevoie de ADB

Când instalezi o actualizare din Home Assistant, Panel Assistant folosește automat ADB pentru panourile care nu pot instala singure actualizarea. Dacă panoul acceptă conexiunea fără să fie nevoie să apeși pe ecran, acordul inițial pentru instalarea Panel Assistant acoperă și crearea și stocarea unei chei ADB pentru actualizările viitoare. Dacă panoul cere aprobare pe ecran, Home Assistant afișează o remediere care identifică panoul și pornește autorizarea. Urmează instrucțiunile din remediere pentru a aproba solicitarea pe acel panou.

<a id="a-panel-that-cannot-be-updated"></a>

### Un panou care nu poate fi actualizat

Unele panouri se pot actualiza doar prin ADB, pentru că nu pot instala singure aplicații. Pentru ele, ADB este singura cale de actualizare. Dacă ADB nu mai funcționează, panoul continuă să funcționeze normal și rămâne pe versiunea instalată, fără vreun avertisment pe panou. În acest caz, Home Assistant afișează o remediere care identifică panoul.

Cauza obișnuită este o modificare făcută pe panou, nu în Home Assistant. O actualizare a firmware-ului producătorului, o revenire la setările din fabrică sau o opțiune a producătorului care restaurează software-ul livrat pot dezactiva din nou opțiunile pentru dezvoltatori din Android și, odată cu ele, ADB. În acel moment nu apare niciun avertisment, pentru că din perspectiva panoului totul funcționează normal.

Pe majoritatea panourilor, reactivarea opțiunilor pentru dezvoltatori și a depanării USB restabilește posibilitatea de actualizare. Pașii sunt aceiași ca la pregătirea inițială a panoului. Vezi [pregătirea unui panou](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Accesul la aceste setări diferă de la un panou la altul, iar unii producători le ascund în spatele unei serii de atingeri pe ecranul cu informații despre dispozitiv.

Dacă remedierea apare în continuare sau dacă panoul dezactivează singur depanarea prin rețea, conectează panoul la computer prin USB. Acest lucru se poate întâmpla, de exemplu, după repornirea unui Meta Portal sau după resetarea unui Shelly Wall Display. Pornește programul de instalare prin USB din Home Assistant, așa cum se arată în [Instalarea prin USB](/ro/install/install-over-usb/#it-starts-inside-home-assistant). Nu trebuie să elimini nimic în prealabil. Dacă aplicația se află deja pe panou, programul de instalare nu instalează nimic. Dacă panoul îți cere permisiunea, bifează **Always allow from this computer** (Permite întotdeauna de pe acest computer) și apasă **Allow** (Permite). Programul de instalare reactivează apoi depanarea prin rețea și te anunță că Panel Assistant poate comunica din nou cu panoul. Home Assistant îți oferă apoi actualizarea panoului. Actualizarea păstrează setările și istoricul panoului.

Dacă Home Assistant afișează pentru panou și remedierea **Allow updates on …** (Permite actualizările pe …), panoul este accesibil, dar încă nu a autorizat această instanță Home Assistant. Deschide remedierea sau mergi la **Configurare** → **Dispozitive și servicii** → **Panel Assistant**, selectează **Configurare** pentru panou și alege **Allow updates** (Permite actualizările), apoi apasă **Allow** (Permite) pe panou când apare solicitarea.

## Ce protejează o actualizare

Panel Assistant verifică panoul înainte de a face vreo modificare. Înainte de a actualiza aplicația panoului din Home Assistant, Panel Assistant verifică o copie de rezervă a setărilor panoului. În Panel Assistant 1.0.3 se păstrează până la cinci copii de rezervă pe panou. În Panel Assistant 1.1, copiile se păstrează în funcție de vechime, iar pentru fiecare panou se păstrează și până la cinci dintre cele mai recente instantanee făcute înainte de actualizare.

Înaintea unei modificări de care nu ești sigur, fă manual o copie de rezervă. În interfața web a panoului, deschide fila **Install** (Instalare), alege **Download backup** (Descarcă copia de rezervă) în secțiunea **Backup & restore** (Copii de rezervă și restaurare) și păstrează fișierul descărcat. Dacă folosești o frază de acces, se creează un fișier `.hpb` criptat. Dacă alegi explicit o copie necriptată, primești un fișier `.zip`.

În Panel Assistant 1.1, dacă o restaurare nu se finalizează, se activează opțiunea **REST API** a panoului. Astfel, panoul rămâne accesibil prin rețea în timp ce verifici rezultatul restaurării și încerci din nou. Acest lucru se întâmplă dacă restaurarea eșuează sau dacă se restaurează doar o parte din copia de rezervă. Dacă restaurarea se întrerupe, aplicația panoului activează opțiunea la următoarea pornire a aplicației. Pentru a o dezactiva din nou, deschide pagina de setări a panoului și mergi la **Configurare** → **Sistem** → **REST API**. O restaurare finalizată păstrează setarea actuală pentru REST API. Dacă panoul nu poate salva modificarea, rezultatul restaurării indică acest lucru, iar aplicația panoului încearcă din nou la următoarea pornire.

## Recuperare

Dacă un tablou de bord nu se încarcă după o actualizare, cauza este de obicei componenta WebView a sistemului sau tabloul de bord în sine. În astfel de situații se aplică mecanismele proprii ale panoului de [pornire și recuperare](/ro/manage/built-in-renderer/#startup-and-recovery). Pagina de [depanare](/ro/manage/troubleshooting/) acoperă cauzele obișnuite.

Dacă un panou de perete fără butoane a rămas cu ecranul negru, cu lansatorul blocat sau într-o buclă de pornire, începe cu ghidul [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/). Acesta include verificările de siguranță, pașii de recuperare care păstrează datele și procedurile producătorilor pentru fiecare panou.

Recuperarea la un nivel mai jos decât cel al aplicației este o operațiune separată. Panel Assistant nu modifică niciodată firmware-ul panoului, dar pe unele panouri cu acces root poți copia și restaura manual partițiile de firmware. Pașii sunt descriși în [copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/).

:::danger
Restaurarea firmware-ului este experimentală și nu a fost testată pe un dispozitiv devenit nefuncțional. Operațiunile la nivel de partiții pot face panoul inutilizabil. Citește în întregime documentul respectiv înainte de a începe.
:::
