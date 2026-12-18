---
title: Depanare
description: Cele mai frecvente probleme ale unui panou de perete și ce să verifici mai întâi.
---

Începe de la pagina dispozitivului din Home Assistant, unde găsești un senzor de stare și poți descărca datele de diagnosticare. Ca să deschizi pagina de stare a panoului, apasă pe **Vizitează** pe pagina dispozitivului. Raportul `/diag` răspunde la majoritatea întrebărilor de mai jos.

Ca să vezi în timp real ce face panoul, deschide fila **Logs** (Jurnale) de pe acea pagină. Aceasta afișează în direct jurnalul aplicației de pe panou, cu tokenurile și parolele mascate. În Panel Assistant 1.1, dacă vrei să vezi într-o singură listă mesajele de la toate panourile conectate, deschide **Toate panourile** în bara laterală Panel Assistant și alege fila **Jurnale**. Poți filtra mesajele după panou, sursă (Aplicație, Sistem sau Consola browserului) și nivelul minim. Când destinația din **Setări**, pe aceeași pagină, este setată la **Dezactivat**, fila afișează mesajele în timp real doar cât timp este deschisă. Fila păstrează mesajele doar în memorie, așa că o repornire a Home Assistant le șterge. Destinația aleasă își poate păstra propria copie.

![Fila Jurnale din interfața web a panoului, cu jurnalul aplicației în timp real, un câmp de filtrare și comenzi pentru urmărire și pauză](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Tabloul de bord e gol, se afișează parțial sau are multe erori de script

Verifică mai întâi componenta WebView a sistemului. Este de departe cea mai frecventă cauză a problemelor de la prima pornire. O versiune veche de WebView poate da exact aceste simptome și poate lăsa impresia că problema e în aplicația de pe panou. Ghidul [Actualizează componenta WebView a sistemului](/ro/hardware/guides/update-the-webview/) arată ce metodă de actualizare are fiecare panou.

Dacă ai o versiune actuală de WebView, secțiunea despre [pornire și recuperare](/ro/manage/built-in-renderer/#startup-and-recovery) explică ce face panoul când tabloul de bord nu se încarcă și cum poți afla cauza.

<a id="the-dashboard-is-slow"></a>

## Tabloul de bord răspunde lent

Viteza depinde atât de panou, cât și de tabloul de bord. Pagina despre [performanță](/ro/manage/performance/) explică ce poți măsura pe pagina de stare a panoului și ce măsuri ajută de obicei. [Referința hardware](/ro/hardware/) prezintă panourile compatibile în ordinea performanței, ca să poți vedea dacă tabloul de bord solicită prea mult panoul.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Erori de certificat HTTPS și Let's Encrypt

Dacă Home Assistant se încarcă prin HTTPS în browserul de pe computer, dar un panou de perete raportează că nu are încredere în certificat, verifică lanțul de certificate Let's Encrypt trimis de proxy-ul invers și compară certificatul său rădăcină cu cele de mai jos. În Panel Assistant 1.1, linia `[tls-trust]` din raportul `/diag` al panoului arată în care dintre ele are încredere panoul.

- **ISRG Root X1 (`6187b673.0`):** prezent în depozitul Android de certificate de încredere al tuturor panourilor de perete cu ROM complet arhivat. Lanțurile RSA standard Let's Encrypt și certificatele ECDSA implicite cu lanț ancorat în X1 se validează fără configurare suplimentară pe aceste panouri.
- **ISRG Root X2 (`8794b4e3.0`):** dintre panourile de perete cu ROM complet arhivat, este prezent în depozitul de certificate al sistemului numai pe panourile Android 14 (precum Sunworld P76S01 și ZHICAI SMT1019) și pe Shelly Wall Display cu firmware 2.8.5 sau mai nou. Lipsește de pe toate celelalte panouri arhivate cu Android 8.1, 9, 10 și 11.

Dacă un panou fără `ISRG Root X2` nu validează TLS printr-un proxy invers cu Let's Encrypt, dar browserele de pe computer reușesc, verifică dacă proxy-ul servește un lanț ECDSA ancorat doar în `ISRG Root X2`, fără semnătura încrucișată `ISRG Root X1`. Configurează proxy-ul invers sau clientul ACME să servească certificatul implicit cu lanț ancorat în `ISRG Root X1`, astfel încât fiecare panou să valideze lanțul fără să slăbească verificarea TLS.

<a id="the-installer-cannot-reach-the-panel"></a>

## Programul de instalare nu se poate conecta la panou

Dacă instalezi prin rețea, confirmă adresa panoului și verifică în aplicația Setări a panoului dacă depanarea prin rețea (ADB prin rețea pe portul TCP 5555) este încă activă. Unele panouri o dezactivează după repornire. Dacă panoul cere autorizarea, acceptă solicitarea pe ecranul său. Dacă instalezi prin USB, verifică dacă folosești un browser bazat pe Chromium, dacă ai conectat cablul la computerul pe care rulează browserul și dacă depanarea USB este activă. Pașii pentru a deschide opțiunile pentru dezvoltatori și a activa depanarea diferă în funcție de model. Consultă [Pregătește panoul](/ro/install/prepare-a-panel/) și [paginile despre hardware](/ro/hardware/). Dacă panoul nu acceptă conexiuni prin rețea, [instalează prin USB](/ro/install/install-over-usb/). Panoul nu are nevoie de ADB prin rețea, iar browserul rămâne conectat la Home Assistant ca să primească versiunea verificată.

<a id="a-network-install-stopped-partway"></a>

## O instalare prin rețea s-a oprit înainte de final

Când Home Assistant oprește o instalare prin rețea, mesajul îți spune până unde a ajuns instalarea. Caută mai jos formularea care corespunde mesajului tău. În toate cazurile, nu dezinstala Panel Assistant, nu șterge datele aplicației și nu reseta panoul. Starea panoului îți arată unde s-a oprit instalarea.

Unii dintre pașii de mai jos îți cer să adaugi din nou integrarea. Dacă panoul este deja adăugat și mesajul a apărut când încercai să permiți actualizările din **Configurare** sau dintr-o remediere, reîncearcă de acolo, fără să mai adaugi integrarea.

<a id="no-apk-was-installed"></a>

### Nu s-a instalat niciun APK

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> Home Assistant verifică din nou panoul înainte de orice modificare. Dacă instalarea se oprește iar în același punct, verifică panoul. Dacă Panel Assistant este instalat, urmează indicațiile din secțiunea următoare.

<a id="installed-but-not-started-or-checked"></a>

### Aplicația este instalată, dar nu a pornit sau nu a trecut verificarea

Dacă mesajul spune că APK-ul este instalat, dar Panel Assistant nu a pornit sau nu a trecut verificarea, aplicația e deja pe panou și mai lipsește doar ultimul pas. Deschide Panel Assistant din lista de aplicații a panoului și așteaptă să apară ecranul de configurare. Adaugă din nou integrarea Panel Assistant folosind aceeași adresă. Când aplicația răspunde, Home Assistant îți oferă s-o conectezi („Panel Assistant este instalat, dar nu este conectat”) fără să instaleze nimic. <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> Dacă Panel Assistant nu se deschide sau nu apare ecranul de configurare, nu reîncerca instalarea automată. Cere ajutor conform indicațiilor din secțiunea următoare.

<a id="the-install-may-have-changed-the-panel"></a>

### Instalarea este posibil să fi modificat panoul

Mesajul poate spune că programul de instalare s-a oprit cu un rezultat nerecunoscut, că instalarea este posibil să fi modificat panoul sau că Home Assistant nu a putut verifica rezultatul ori confirma că poate continua în siguranță. În aceste cazuri Home Assistant oprește instalarea deoarece nu a putut stabili cât de departe a ajuns. Nu reîncerca încă instalarea automată. Verifică mai întâi panoul. Dacă vezi ecranul de configurare Panel Assistant ori tabloul de bord sau dacă poți deschide aplicația din lista de aplicații a panoului, urmează secțiunea anterioară ca s-o conectezi. Dacă Panel Assistant nu este pe panou, cere ajutor pe [pagina de probleme a integrării](https://github.com/panel-assistant/ha-integration/issues). Include modelul panoului, versiunea aleasă, mesajul complet și liniile din jurnalul Home Assistant de la instalare (caută `panel_assistant` în jurnal).

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Componentele panoului nu apar în Home Assistant

Dacă unele entități apar, iar altele lipsesc, cauza este de obicei profilul hardware al modelului. [Paginile despre hardware](/ro/hardware/) arată ce componente pune la dispoziție fiecare panou.

## Panoul a rămas cu ecranul negru sau cu o aplicație blocată

Majoritatea panourilor de perete nu au butoane fizice de volum sau de pornire, așa că instrucțiunile obișnuite de recuperare pentru Android nu se aplică. Ghidul [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/) începe cu măsurile de siguranță electrică și remediile care păstrează datele, apoi prezintă procedura producătorului pentru fiecare panou.

## Ora sau fusul orar al panoului este greșit

În Panel Assistant 1.1, cu aplicația de panou 1.1, opțiunea **Folosește ora și fusul orar din Home Assistant** este pornită implicit. La fiecare cinci minute, panoul verifică ora din Home Assistant prin conexiunea existentă și actualizează ora și fusul orar dacă dispozitivul permite. Panoul afișează un avertisment dacă ora diferă mult sau dacă nu poate corecta fusul orar. Setările automate pentru oră din Android și eventualul server NTP configurat sunt păstrate. Oprește opțiunea pentru a lăsa Android să gestioneze ora. Dacă ora diferă atât de mult încât panoul nu poate stabili o conexiune securizată, poate fi nevoie să corectezi ceasul manual.

<a id="something-else"></a>

## Alte probleme

Dacă nu găsești răspunsul pe acest site sau în documentația de referință indicată, cere ajutor pe [pagina de probleme a integrării](https://github.com/panel-assistant/ha-integration/issues). Pentru întrebări despre aplicația de pe panou, folosește [pagina de probleme a ha-paneld](https://github.com/panel-assistant/android/issues). Include modelul panoului, versiunea de pe pagina dispozitivului și fișierul de diagnosticare descărcat. Aceste informații sunt punctul de plecare al investigației. Datele sensibile din fișierul de diagnosticare sunt deja mascate. Citește-l înainte să-l publici și elimină orice informație rămasă care ar putea identifica panoul, rețeaua sau configurația ta Home Assistant.
