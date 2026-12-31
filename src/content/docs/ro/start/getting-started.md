---
title: 'Primii pași'
description: 'În câteva minute, configurezi un panou de perete cu Android de la zero pentru a afișa tabloul tău de bord Home Assistant. Home Assistant te îndrumă la fiecare pas.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ai nevoie de Home Assistant 2026.8.3 sau mai nou și de un panou de perete cu procesor ARM, Android 8.0 sau mai nou și acces la depanare. Verifică mai întâi modelul tău în [ghidul panourilor](/ro/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Instalează integrarea

- **2026.11 sau mai nou:** deschide **Configurare**, apoi **Marketplace** și instalează Panel Assistant. Dacă ți se cere o repornire, urmează instrucțiunile.
- **De la 2026.8.3 până la 2026.10:** [instalează integrarea prin HACS](/ro/home-assistant/custom-integration/), apoi repornește Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Activează depanarea

1. Pe majoritatea panourilor, deschide **Setări**, apoi **Despre** și apasă de șapte ori pe **Număr versiune**.
2. În **Setări**, deschide **Opțiuni pentru dezvoltatori**.
3. Pentru USB, activează **Depanare prin USB**. Pentru instalarea prin rețea, activează în schimb **ADB prin rețea pe portul TCP 5555**.
4. Pe un Sonoff NSPanel Pro nou, deschide cel puțin o dată aplicația eWeLink preinstalată pe panou înainte de instalare.

Nu toate panourile au o opțiune pentru ADB prin rețea, așa că verifică [pagina hardware](/ro/hardware/) a modelului tău pentru a găsi o altă metodă. Dacă accesul prin rețea nu este disponibil, folosește USB după ce confirmi că modelul permite depanarea prin USB și are un port USB de date. Vezi [Pregătește panoul](/ro/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Adaugă panoul

În Home Assistant, mergi la **Configurare**, **Dispozitive și servicii**, **Adaugă integrare** și alege **Panel Assistant**.

<a id="over-usb"></a>

### Prin USB

Poți configura un panou nou înainte de a-l monta pe perete. Dacă panoul este conectat direct la rețeaua electrică, decuplează siguranța înainte de a-l demonta de pe perete. Lasă siguranța decuplată cât timp panoul este conectat la un computer.

Folosește un computer cu Chrome, Edge sau alt browser bazat pe Chromium și un cablu USB de date. Pe un Sonoff NSPanel Pro 120P, instalarea prin USB poate șterge aplicațiile și setările panoului, așa că [încearcă mai întâi prin rețea](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access).

Înainte sau după instalare, conectează panoul la Wi-Fi din aplicația Setări a panoului. Pentru ajutor, vezi [Instalează prin USB](/ro/install/install-over-usb/).

Alege **Instalează prin USB folosind acest computer**, apoi **Deschide programul de instalare prin USB**. Păstrează versiunea recomandată și apasă **Continuă**.

<div class="pa-steps" role="region" aria-label="Instalarea prin USB, pas cu pas" tabindex="0">
<figure>
<figcaption><span>1</span> Alege „Instalează prin USB”</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Pasul „Configurează un panou” din Home Assistant, cu opțiunile „Adaugă un panou din rețea” și „Instalează prin USB folosind acest computer”">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Pasul „Configurează un panou” din Home Assistant, cu opțiunile „Adaugă un panou din rețea” și „Instalează prin USB folosind acest computer”">
</figure>
<figure>
<figcaption><span>2</span> Conectează panoul, apasă „Găsește panoul meu” și alege-l din lista browserului</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="Programul de instalare prin USB îți cere să conectezi panoul și să apeși „Găsește panoul meu”">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="Programul de instalare prin USB îți cere să conectezi panoul și să apeși „Găsește panoul meu”">
</figure>
<figure>
<figcaption><span>3</span> Permite depanarea pe panou dacă ți se cere</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="Programul de instalare prin USB așteaptă să apeși „Permite” pe ecranul panoului">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="Programul de instalare prin USB așteaptă să apeși „Permite” pe ecranul panoului">
</figure>
<figure>
<figcaption><span>4</span> Apasă „Instalează”</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="Programul de instalare prin USB este gata de instalare și afișează un singur buton, „Instalează”">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="Programul de instalare prin USB este gata de instalare și afișează un singur buton, „Instalează”">
</figure>
<figure>
<figcaption><span>5</span> Instalare terminată</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Programul de instalare prin USB confirmă instalarea și deschide configurarea panoului">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Programul de instalare prin USB confirmă instalarea și deschide configurarea panoului">
</figure>
</div>

<a id="on-your-network"></a>

### În rețeaua ta

Folosește această metodă dacă panoul este deja montat pe perete. Conectează-l la rețeaua ta din aplicația Setări a panoului. Găsești adresa panoului acolo, dacă este afișată, sau în lista de dispozitive conectate la router.

<div class="pa-steps" role="region" aria-label="Adăugarea unui panou din rețea, pas cu pas" tabindex="0">
<figure>
<figcaption><span>1</span> Alege „Adaugă un panou din rețea”</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Pasul „Configurează un panou” din Home Assistant, cu opțiunile „Adaugă un panou din rețea” și „Instalează prin USB folosind acest computer”">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Pasul „Configurează un panou” din Home Assistant, cu opțiunile „Adaugă un panou din rețea” și „Instalează prin USB folosind acest computer”">
</figure>
<figure>
<figcaption><span>2</span> Introdu adresa panoului</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Pasul „Adaugă un panou”, cu adresa IP a panoului introdusă">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Pasul „Adaugă un panou”, cu adresa IP a panoului introdusă">
</figure>
<figure>
<figcaption><span>3</span> Alege o versiune dacă ți se cere</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Pasul „Alege o versiune”, cu cea mai recentă versiune în fruntea listei">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Pasul „Alege o versiune”, cu cea mai recentă versiune în fruntea listei">
</figure>
<figure>
<figcaption><span>4</span> Permite depanarea dacă ți se cere</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant așteaptă să bifezi „Permite întotdeauna de pe acest computer” și să apeși „Permite” pe panou, apoi continuă automat">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant așteaptă să bifezi „Permite întotdeauna de pe acest computer” și să apeși „Permite” pe panou, apoi continuă automat">
</figure>
</div>

Dacă panoul îți cere permisiunea pentru depanare, bifează **Permite întotdeauna de pe acest computer** și apasă **Permite**. Confirmă apoi instalarea.

<a id="4-finish-the-setup-wizard"></a>

## 4. Parcurge până la capăt asistentul de configurare

După instalarea prin rețea, termină configurarea pe panou sau deschide linkul de configurare oferit de Home Assistant. Deschide linkul într-un browser de pe un dispozitiv conectat la aceeași rețea ca panoul. Dacă Home Assistant îți cere să verifici din nou, termină configurarea, apoi alege **Trimite** în Home Assistant.

După instalarea prin USB, urmează indicațiile din fereastra programului de instalare.

Panoul folosește contul Home Assistant cu care te autentifici. Dacă te-ai autentificat deja în browser cu contul tău, este posibil ca panoul să se conecteze cu același cont. Dacă vrei să folosești un cont separat pentru panou, autentifică-te cu acel cont.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Asistentul de configurare a panoului, pas cu pas" tabindex="0">
<figure>
<figcaption><span>1</span> Dă un nume panoului</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="Pasul „Dă un nume panoului”, cu câmpurile „ID panou” și „Nume afișat” și exemple de ID-uri de entități">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="Pasul „Dă un nume panoului”, cu câmpurile „ID panou” și „Nume afișat” și exemple de ID-uri de entități">
</figure>
<figure>
<figcaption><span>2</span> Autentifică-te în Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Asistentul îți permite să te autentifici din acest browser sau de pe panou, cu contul Home Assistant pe care îl va folosi panoul pentru conectare">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Asistentul îți permite să te autentifici din acest browser sau de pe panou, cu contul Home Assistant pe care îl va folosi panoul pentru conectare">
</figure>
<figure>
<figcaption><span>3</span> Alege tabloul de bord și spațiul</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Asistentul afișează un tablou de bord și un spațiu Home Assistant selectate pentru panou">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Asistentul afișează un tablou de bord și un spațiu Home Assistant selectate pentru panou">
</figure>
<figure>
<figcaption><span>4</span> Activează filtrul de entități dacă ți se cere</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Asistentul recomandă filtrul de entități pentru acest panou și afișează numărul entităților din Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Asistentul recomandă filtrul de entități pentru acest panou și afișează numărul entităților din Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Gata de utilizare</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Asistentul confirmă configurarea panoului și afișează tabloul de bord">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Asistentul confirmă configurarea panoului și afișează tabloul de bord">
</figure>
</div>

Dacă asistentul te avertizează în privința motorului browserului de pe panou, urmează [ghidul WebView](/ro/hardware/guides/update-the-webview/). Poți termina configurarea în asistent, dar Home Assistant așteaptă până când panoul poate afișa tabloul tău de bord.
