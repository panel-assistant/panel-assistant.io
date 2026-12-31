---
title: Depanare
description: Cele mai frecvente probleme ale unui panou de perete și ce să verifici mai întâi.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Dacă problema ta nu se regăsește în secțiunile de mai jos, deschide raportul panoului:

1. În Home Assistant, deschide **Setări → Dispozitive și servicii → Panel Assistant**. Deschide pagina dispozitivului corespunzător panoului și verifică senzorul de stare.
2. Selectează **Vizitează**.
3. Pe cardul **Capabilități**, deschide **Raport de diagnosticare** (`/diag`).

Dacă Home Assistant nu se poate conecta la panou, verifică alimentarea panoului și conexiunea la rețea. Apoi deschide `http://<panel-address>:8888/diag` într-un browser.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Tabloul de bord e gol, se afișează parțial sau are multe erori de script

1. Verifică componenta WebView a sistemului, care afișează tabloul de bord. O versiune veche este cea mai frecventă cauză. Ghidul [Actualizează componenta WebView a sistemului](/ro/hardware/guides/update-the-webview/) arată cum o poți actualiza pe panoul tău.
2. Apasă pe **Reîncarcă tabloul de bord** pe pagina dispozitivului corespunzător panoului.
3. În Panel Assistant 1.1, [activează și apasă **Repornește aplicația tabloului de bord**](/ro/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) dacă tabloul de bord încorporat rămâne blocat. Butonul este disponibil numai pe panourile compatibile.

Dacă ai o versiune actuală de WebView, consultă secțiunea despre [pornire și recuperare](/ro/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Tabloul de bord răspunde lent

Pagina despre [performanță](/ro/manage/performance/) explică ce să măsori și ce măsuri ajută de obicei.

<a id="the-installer-cannot-reach-the-panel"></a>

## Programul de instalare nu se poate conecta la panou

Prin rețea:

1. Verifică adresa panoului în lista de dispozitive a routerului.
2. În Setările panoului, verifică dacă depanarea prin rețea (ADB prin rețea pe portul TCP 5555) este încă activă. Unele panouri o dezactivează după repornire.
3. Dacă panoul cere autorizarea conexiunii, acceptă solicitarea.

Prin USB:

1. Folosește Chrome, Edge sau alt browser bazat pe Chromium pe computerul la care este conectat cablul.
2. Verifică dacă depanarea USB este activă, apoi încearcă alt cablu.

Ghidul [Pregătește panoul](/ro/install/prepare-a-panel/) și [paginile despre hardware](/ro/hardware/) explică cum să activezi depanarea. Dacă panoul nu acceptă conexiuni prin rețea, [instalează prin USB](/ro/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## O instalare prin rețea s-a oprit înainte de final

Nu dezinstala Panel Assistant, nu șterge datele aplicației și nu reseta panoul.

Caută mai jos mesajul tău și urmează pașii indicați.

Panoul este deja adăugat și încercai să permiți actualizările din **Configurare** sau dintr-o remediere? Atunci reîncearcă de acolo. Nu adăuga din nou integrarea, chiar dacă unul dintre pași îți cere asta.

<a id="no-apk-was-installed"></a>

### Nu s-a instalat niciun APK

Mesajul spune că nu s-a instalat nimic, că nu s-a instalat aplicația sau APK-ul (fișierul ei de instalare) ori că nu s-a făcut nicio modificare pe panou.

1. Verifică dacă panoul este pornit și conectat la rețeaua ta la aceeași adresă.
2. Adaugă din nou integrarea Panel Assistant și introdu acea adresă.
3. Dacă instalarea se oprește iar în același punct și Panel Assistant este pe panou, urmează indicațiile din secțiunea următoare. În caz contrar, [cere ajutor](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Aplicația este instalată, dar nu a fost pornită sau verificată

Mesajul spune că Panel Assistant este instalat, dar Home Assistant nu a putut să pornească aplicația, să se conecteze la ea sau să termine verificarea.

1. Deschide Panel Assistant din lista de aplicații a panoului și așteaptă să apară ecranul de configurare sau tabloul de bord. Dacă nu apare niciunul, nu reîncerca instalarea automată. [Cere ajutor](#the-install-may-have-changed-the-panel).
2. Adaugă din nou integrarea Panel Assistant folosind aceeași adresă. Când aplicația răspunde, Home Assistant nu instalează nimic.
3. Dacă vezi „Finalizează configurarea acestui panou”, alege **Deschide asistentul de configurare** și parcurge toți pașii.
4. Dacă vezi „Panel Assistant este instalat, dar nu este conectat”, alege **Conectează-te la Home Assistant**.

Home Assistant poate semnala că pe panou este deja instalat un alt build al aplicației. În acest caz, deschide aplicația pe panou, închide caseta de dialog și adaugă din nou panoul.

<a id="the-install-may-have-changed-the-panel"></a>

### Este posibil ca instalarea să fi modificat panoul

Mesajul indică faptul că instalarea s-a oprit pe parcurs, că este posibil să nu se fi încheiat sau că finalizarea ei nu a putut fi confirmată. În versiunile anterioare, programul de instalare „s-a oprit cu un rezultat nerecunoscut” sau nu poate confirma că este sigur să continue.

Nu încerca din nou instalarea automată deocamdată. În detaliile unei reparații, alege **Încearcă din nou** numai după ce ai verificat panoul și [raportul de asistență](/ro/home-assistant/support-report/). Uită-te la panou:

- **Panel Assistant este afișat sau se deschide din lista de aplicații:** urmează indicațiile din [secțiunea anterioară](#installed-but-not-started-or-checked) ca să conectezi aplicația.
- **Panel Assistant nu este pe panou:** cere ajutor pe [pagina de probleme a integrării](https://github.com/panel-assistant/ha-integration/issues). Include modelul panoului, versiunea aleasă, mesajul complet și liniile din jurnalul Home Assistant care conțin `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Componentele hardware ale panoului nu apar în Home Assistant

[Paginile despre hardware](/ro/hardware/) arată ce componente pune la dispoziție fiecare panou.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Panoul a rămas cu ecranul negru sau cu o aplicație blocată

Urmează ghidul [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/). Citește mai întâi recomandările de siguranță electrică din ghid. Dacă panoul nu poate fi recuperat, consultă [Înlocuirea unui panou defect](/ro/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Erori de certificat HTTPS și Let's Encrypt

Aceste indicații se aplică dacă doar panoul raportează că nu are încredere în certificat. Verifică dacă proxy-ul invers servește un lanț exclusiv ECDSA ancorat în `ISRG Root X2`, fără semnătura încrucișată `ISRG Root X1`. Dacă da, configurează proxy-ul sau clientul ACME să servească certificatul implicit cu lanț ancorat în `ISRG Root X1`.

Panourile de perete cu ROM complet arhivat au următoarele certificate rădăcină:

- **ISRG Root X1 (`6187b673.0`):** prezent pe toate aceste panouri.
- **ISRG Root X2 (`8794b4e3.0`):** prezent pe panourile cu Android 14, precum Sunworld P76S01 și ZHICAI SMT1019. Este prezent și pe Shelly Wall Display cu firmware 2.8.5 sau mai nou. Lipsește de pe toate celelalte panouri arhivate cu Android 8.1, 9, 10 și 11.

În Panel Assistant 1.1, linia `[tls-trust]` din raportul `/diag` al panoului arată în care dintre aceste certificate are încredere panoul.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## Ora sau fusul orar al panoului este greșit

În Panel Assistant 1.1, cu versiunea 1.1 a aplicației de pe panou, verifică dacă opțiunea **Folosește ora și fusul orar din Home Assistant** este activată. La fiecare cinci minute, panoul verifică ora din Home Assistant.

Dacă ora diferă atât de mult încât panoul nu poate stabili o conexiune securizată, poate fi nevoie să corectezi ceasul manual.

<a id="see-the-panels-live-log"></a>

## Vezi jurnalul panoului în timp real

- **Panel Assistant 1.1:** deschide **Toate panourile** în bara laterală Panel Assistant și alege **Jurnale**.
- **Panel Assistant 1.0:** folosește fila **Jurnale** de pe pagina panoului.

În 1.1, ține fila deschisă. Dacă nu setezi o destinație pentru jurnal, fila afișează mesajele doar cât timp este deschisă. O repornire a Home Assistant le șterge.

<a id="something-else"></a>

## Alte probleme

Cere ajutor pe [pagina de probleme a integrării](https://github.com/panel-assistant/ha-integration/issues) sau, pentru aplicația de pe panou, pe [pagina de probleme a ha-paneld](https://github.com/panel-assistant/android/issues). Include modelul panoului, versiunea de pe pagina dispozitivului și fișierul de diagnosticare descărcat de acolo.

Citește fișierul de diagnosticare înainte să-l publici. Elimină orice informație care ar putea identifica panoul, rețeaua sau configurația ta Home Assistant.
