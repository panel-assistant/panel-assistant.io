---
title: 'Primii pași'
description: 'De la un panou de perete cu Android neconfigurat la tabloul tău de bord în câteva minute, cu Home Assistant care te îndrumă la fiecare pas.'
---

Dacă ai mai configurat un panou de perete sau un terminal în mod chioșc, probabil îți amintești cum a fost. Ai instalat manual aplicații din afara magazinului, ai căutat un motor de browser care să poată afișa tabloul de bord, ai ales setările pe ghicite și ai așteptat cu emoții următoarea repornire. Cu Panel Assistant, configurarea te va surprinde plăcut. Poți termina în câteva minute, iar dacă panoul e deja montat pe perete, n-o să trebuiască să te ridici de pe scaun. Bine, poate o dată. ;-)

Prima oră e cea mai grea cu orice panou. Panel Assistant se ocupă de ea pentru tine din Home Assistant. Dacă panoul este deja în rețea, introdu adresa în integrare, iar aceasta se ocupă de restul. Dacă este încă în cutie, conectează-l la laptop cu un cablu USB și instalează direct din browser, înainte de a-l monta pe perete. Dacă panoul cere autorizarea depanării, acceptă cererea pe ecranul lui și urmărește instalarea până la capăt.

## 1. Instalează integrarea

În Home Assistant **2026.11 sau mai nou**, instalează Panel Assistant din **Configurare**, **Marketplace**. În versiunile mai vechi acceptate, **de la 2026.8.3 până la 2026.10**, instalează-l prin HACS și repornește Home Assistant. Din Marketplace poți uneori începe configurarea imediat. Dacă ți se cere o repornire, fă-o mai întâi. Acesta este singurul lucru pe care îl instalezi manual. Vezi [Instalează integrarea](/ro/home-assistant/custom-integration/) pentru ambele metode și pentru actualizări.

## 2. Activează depanarea pe panou

Deschide opțiunile pentru dezvoltatori pe panou. Pe majoritatea panourilor, deschide **Setări (Settings)**, apoi **Despre (About)** și apasă de șapte ori pe **Număr versiune (Build number)**. Activează apoi **Depanare prin USB (USB debugging)** dacă vei folosi cablul sau **ADB prin rețea pe portul TCP 5555** dacă vei instala prin rețea. Nu toate panourile au o opțiune pentru ADB prin rețea. [Paginile hardware](/ro/hardware/) enumeră metodele cunoscute și precizează când accesul inițial nu a fost verificat. Dacă accesul prin rețea nu este disponibil, folosește USB după ce confirmi că modelul permite depanarea prin USB și are un port USB de date. Detaliile sunt în [Pregătește panoul](/ro/install/prepare-a-panel/).

## 3. Adaugă panoul

În Home Assistant, mergi la **Configurare**, **Dispozitive și servicii**, **Adaugă integrare** și alege **Panel Assistant**. Selectează apoi cum este conectat panoul.

### Conectat la computerul tău

Poți configura un panou nou înainte de a-l monta pe perete. Conectează-l la computer cu un cablu USB și instalează direct din browser. Ai nevoie de Chrome sau Edge. După ce alegi **Instalează prin USB folosind acest computer (Install using USB on this computer)**, selectează **Deschide programul de instalare prin USB (Open the USB installer)**, păstrează versiunea recomandată și apasă **Continuă (Continue)**. Programul de instalare se deschide într-o fereastră nouă. Panoul mai are nevoie de Wi-Fi pentru a încheia configurarea. Conectează-l la rețeaua ta din aplicația Setări a panoului, înainte sau după instalare.

<div class="pa-steps" role="region" aria-label="Instalarea prin USB, pas cu pas" tabindex="0">
<figure>
<figcaption><span>1</span> Alege instalarea prin USB (Install using USB)</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Pasul de configurare a unui panou din Home Assistant (Set up a panel), cu opțiuni de adăugare prin rețea și de instalare prin USB folosind acest computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Pasul de configurare a unui panou din Home Assistant (Set up a panel), cu opțiuni de adăugare prin rețea și de instalare prin USB folosind acest computer">
</figure>
<figure>
<figcaption><span>2</span> Conectează panoul, apasă Găsește panoul (Find my panel) și alege panoul din lista browserului</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="Programul de instalare prin USB îți cere să conectezi panoul și să apeși Find my panel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="Programul de instalare prin USB îți cere să conectezi panoul și să apeși Find my panel">
</figure>
<figure>
<figcaption><span>3</span> Permite depanarea pe panou dacă ți se cere</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="Programul de instalare prin USB așteaptă să apeși Allow pe ecranul panoului">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="Programul de instalare prin USB așteaptă să apeși Allow pe ecranul panoului">
</figure>
<figure>
<figcaption><span>4</span> Apasă Instalează (Install)</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="Programul de instalare prin USB este gata de instalare și afișează un singur buton, Install">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="Programul de instalare prin USB este gata de instalare și afișează un singur buton, Install">
</figure>
<figure>
<figcaption><span>5</span> Urmărește progresul instalării</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="Bara de progres a programului de instalare prin USB în timpul instalării aplicației">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="Bara de progres a programului de instalare prin USB în timpul instalării aplicației">
</figure>
<figure>
<figcaption><span>6</span> Instalare terminată</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Programul de instalare prin USB confirmă instalarea și deschide configurarea panoului">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Programul de instalare prin USB confirmă instalarea și deschide configurarea panoului">
</figure>
</div>

### În rețeaua ta

Dacă panoul este deja pe perete, Home Assistant are nevoie doar de adresa lui.

<div class="pa-steps" role="region" aria-label="Adăugarea unui panou din rețea, pas cu pas" tabindex="0">
<figure>
<figcaption><span>1</span> Alege Adaugă un panou din rețea (Add a panel on your network)</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Pasul de configurare a unui panou din Home Assistant (Set up a panel), cu opțiuni de adăugare prin rețea și de instalare prin USB folosind acest computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Pasul de configurare a unui panou din Home Assistant (Set up a panel), cu opțiuni de adăugare prin rețea și de instalare prin USB folosind acest computer">
</figure>
<figure>
<figcaption><span>2</span> Introdu adresa panoului</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Pasul de adăugare a panoului (Add a panel), cu adresa IP a panoului introdusă">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Pasul de adăugare a panoului (Add a panel), cu adresa IP a panoului introdusă">
</figure>
<figure>
<figcaption><span>3</span> Alege o versiune dacă ți se oferă mai multe</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Pasul de alegere a versiunii (Choose a version), cu versiunea recomandată prima în listă">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Pasul de alegere a versiunii (Choose a version), cu versiunea recomandată prima în listă">
</figure>
<figure>
<figcaption><span>4</span> Permite depanarea pe panou dacă ți se cere</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant așteaptă să bifezi Always allow from this computer și să apeși Allow pe panou, apoi continuă automat">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant așteaptă să bifezi Always allow from this computer și să apeși Allow pe panou, apoi continuă automat">
</figure>
</div>

Dacă panoul te întreabă dacă permiți depanarea, bifează **Always allow from this computer** și apasă **Allow** pe panou. Home Assistant continuă automat. Confirmă apoi instalarea.

Ambele programe de instalare verifică ce se află deja pe panou. La o instalare nouă, programul instalează versiunea selectată, pornește aplicația și verifică dacă răspunde. Programul de instalare prin rețea poate conecta un panou pe care aplicația rulează deja fără să o reinstaleze. Când recunoaște modelul panoului, aplicația poate încărca profilul hardware corespunzător. Consultă [Adaugă un panou](/ro/install/installing-ha-paneld/).

## 4. Termină configurarea din asistentul panoului

Dacă mai ai de configurat panoul, termină configurarea pe ecranul panoului sau deschide pagina de configurare într-un browser pe un dispozitiv conectat la aceeași rețea ca panoul. După o instalare prin rețea, Home Assistant îți oferă un link către configurare și, de obicei, continuă când panoul semnalează că ai terminat. Dacă Home Assistant îți cere să verifici din nou, alege acolo **Trimite** după ce ai terminat configurarea. După o instalare prin USB, urmează indicațiile de configurare din fereastra programului de instalare.

Asistentul îți cere să dai un nume panoului, să îl autentifici în Home Assistant și să alegi ce tablou de bord să afișeze și în ce spațiu se află. Panoul se conectează cu contul Home Assistant cu care te autentifici. Dacă browserul este deja autentificat cu contul tău, panoul s-ar putea conecta cu acel cont. Dacă vrei să folosești un cont separat pentru panou, autentifică-te cu acel cont. Când filtrarea entităților este activată, panoul încarcă doar entitățile folosite de tabloul de bord și astfel răspunde rapid. Vezi [Conectează un panou](/ro/home-assistant/connect-a-panel/).

Configurarea se poate termina chiar dacă motorul browserului de pe panou e prea vechi ca rendererul integrat să afișeze un tablou de bord Home Assistant actual. Asistentul te avertizează dacă trebuie să intervii. Urmează [ghidul WebView](/ro/hardware/guides/update-the-webview/) înainte să te bazezi pe tabloul de bord. Faptul că ai terminat configurarea nu confirmă că tabloul de bord se poate încărca.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Asistentul de configurare a panoului, pas cu pas" tabindex="0">
<figure>
<figcaption><span>1</span> Dă un nume panoului</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Pasul „Dă un nume panoului” (Name this panel), cu câmpurile ID panou și Nume afișat și cu exemple de ID-uri de entități">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Pasul „Dă un nume panoului” (Name this panel), cu câmpurile ID panou și Nume afișat și cu exemple de ID-uri de entități">
</figure>
<figure>
<figcaption><span>2</span> Autentifică-te în Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Asistentul oferă autentificare din acest browser sau de pe panou, cu contul Home Assistant folosit de panou pentru conectare">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Asistentul oferă autentificare din acest browser sau de pe panou, cu contul Home Assistant folosit de panou pentru conectare">
</figure>
<figure>
<figcaption><span>3</span> Alege tabloul de bord și spațiul</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Asistentul afișează un tablou de bord și un spațiu Home Assistant selectate pentru panou">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Asistentul afișează un tablou de bord și un spațiu Home Assistant selectate pentru panou">
</figure>
<figure>
<figcaption><span>4</span> Activează filtrul de entități dacă ți se cere</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Asistentul recomandă filtrul pentru acest panou și afișează numărul entităților din Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Asistentul recomandă filtrul pentru acest panou și afișează numărul entităților din Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Aproape gata</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="Asistentul așteaptă ca panoul să filtreze lista de entități și să încarce tabloul de bord">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="Asistentul așteaptă ca panoul să filtreze lista de entități și să încarce tabloul de bord">
</figure>
<figure>
<figcaption><span>6</span> Gata de utilizare</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Asistentul confirmă configurarea panoului și afișează tabloul de bord">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Asistentul confirmă configurarea panoului și afișează tabloul de bord">
</figure>
</div>

## De ce ai nevoie

- Home Assistant 2026.8.3 sau mai nou. Folosește Marketplace integrat în 2026.11 sau în versiunile ulterioare, ori HACS în versiunile mai vechi acceptate.
- Un panou de perete cu procesor ARM, Android 8.0 sau mai nou și acces la depanare. [Ghidul panourilor](/ro/install/supported-panels/) prezintă cerințele de firmware și dovezile disponibile pentru fiecare model.
- Pentru instalarea prin USB, un browser bazat pe Chromium, de exemplu Chrome sau Edge.

## Unde găsești detalii

Paginile din **Utilizare și întreținere** descriu în detaliu funcțiile aplicației. Secțiunea de referințe documentează [API-ul](/ro/reference/api/), [profilurile hardware](/ro/reference/profiles/) și [modelul de securitate](/ro/reference/security/), iar [paginile hardware](/ro/hardware/) descriu fiecare panou acceptat.
