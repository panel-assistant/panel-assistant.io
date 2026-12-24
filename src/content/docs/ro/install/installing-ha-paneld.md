---
title: 'Adaugă un panou'
description: 'Adaugă un panou din Home Assistant, prin rețea sau cu un cablu USB.'
---

Adaugi panoul din Home Assistant, fără a folosi linia de comandă. Ai la dispoziție două metode, iar la finalul oricăreia panoul apare ca dispozitiv.

Indiferent de metodă, începe cu pașii din [Pregătește panoul](/ro/install/prepare-a-panel/).

Pe un Sonoff NSPanel Pro nou, deschide aplicația eWeLink inclusă pe panou cel puțin o dată înainte de a porni oricare dintre cele două programe de instalare.

## Prin rețea

Folosește această metodă pentru un panou conectat deja la rețeaua ta. Accesează **Configurare** → **Dispozitive și servicii**, adaugă **Panel Assistant** și introdu adresa panoului. Integrarea verifică ce se află pe panou, îți cere să aprobi o solicitare de depanare pe ecranul panoului dacă este necesar, îți cere să confirmi instalarea, instalează aplicația, o pornește și abia apoi creează dispozitivul. Dacă aplicația rulează deja pe panou, integrarea o preia direct, iar procesul durează mai puțin.

## Prin USB

Alege această metodă pentru un panou încă nemontat sau pentru unul al cărui software de la producător îngreunează accesul prin rețea. Conectează-l la laptop și instalează aplicația din browser prin cablul USB. Browserul rămâne conectat la Home Assistant, care furnizează versiunea verificată. Panoul nu are nevoie de ADB prin rețea. Pornește instalarea din **Configurare** → **Dispozitive și servicii** → **Adaugă integrare** → **Panel Assistant** → **Instalează prin USB folosind acest computer**. Ai nevoie de un browser bazat pe Chromium. Consultă [Instalează prin USB](/ro/install/install-over-usb/).

Pe panourile compatibile, ambele programe de instalare pot solicita și o actualizare verificată și compatibilă a motorului de browser. Dacă actualizarea nu se finalizează, configurarea și asocierea pot continua. Pentru remediere, consultă [Pregătește panoul](/ro/install/prepare-a-panel/).

## Verificări înainte de instalare

Ambele metode verifică panoul înainte de a face modificări. Instalarea prin rețea preia aplicația existentă fără a o reinstala. Programul de instalare USB nu suprascrie o altă versiune deja instalată. Dacă versiunea exactă selectată este deja instalată, îi finalizează configurarea. Programul de instalare USB poate relua progresul salvat pentru același panou și aceeași versiune dacă verificările reușesc. Pentru copii de rezervă înaintea unei actualizări a aplicației, consultă [Actualizări și recuperare](/ro/manage/updates-and-recovery/).

## Ce modifică procesul de configurare

### Pe panou

Panel Assistant face aceste modificări doar în timpul unei instalări sau actualizări pe care o pornești tu ori când confirmi remedierea care o finalizează. Verificările periodice ale panoului din Home Assistant, reconectarea și repornirea nu reaplică modificările decât dacă finalizează o instalare pornită de tine. Astfel, dacă readuci o setare de pe panou la valoarea anterioară, rămâne așa până la următoarea actualizare. Excepțiile sunt serviciul de accesibilitate și depanarea prin rețea pe panourile cu acces root, descrise mai jos.

- **Ecran de pornire.** Aplicația devine ecranul de pornire al panoului. Fiecare instalare sau actualizare o configurează din nou ca ecran de pornire.
- **Permisiuni.** Acces la cameră și microfon pe panourile care le au, notificări pe Android 13 sau mai nou și permisiuni pentru modificarea setărilor de sistem, afișarea peste alte aplicații, instalarea actualizărilor proprii și modificarea setărilor securizate. Dacă dezactivezi o permisiune, aceasta rămâne dezactivată.
- **Depanare prin rețea.** Panel Assistant actualizează aplicația prin depanare în rețea (ADB pe portul 5555). La o instalare nouă prin USB, programul de instalare încearcă să activeze depanarea prin rețea. Menținerea depanării prin rețea după repornire depinde de firmware-ul panoului și de modul în care a fost activată. Începând cu versiunea 1.0.5 a aplicației de pe panou, un panou cu acces root păstrează starea depanării prin rețea stabilită de firmware. Dacă activezi setarea **Menține ADB dezactivat** (Keep ADB off) de pe panou, care este dezactivată implicit, portul se închide după ce panoul se conectează la Home Assistant și rămâne închis, deoarece Panel Assistant folosește conexiunea proprie a aplicației.
- **Administrator al dispozitivului.** După configurare, Panel Assistant poate acorda aplicației panoului permisiunea de a bloca ecranul. Aplicația are nevoie de această permisiune numai dacă panoul poate folosi blocarea ecranului din Android pentru a stinge ecranul, chiar și numai ca soluție de rezervă.
- **Serviciu de accesibilitate.** Este activat și se reactivează la fiecare pornire a aplicației. Aplicația îl folosește în următoarele scopuri.
  - să trimită către Home Assistant apăsările butoanelor fizice
  - să afișeze Înapoi și Recente pe panourile fără taste de navigare
  - să facă capturi de ecran (pe Android 11 sau mai nou) și să simuleze atingeri din pagina panoului, pe panourile fără acces root
  - să se aleagă ca aplicație pentru ecranul de pornire când Android întreabă ce aplicație să folosească
  - să apese pe Instalează când Android cere confirmarea actualizării acestei aplicații
  - pe un Meta Portal, să închidă solicitarea Meta de afișare peste alte aplicații care apare la pornire și să seteze numele dispozitivului
- **Motor de browser.** Pe panourile care au nevoie, instalarea sau actualizarea poate actualiza WebView din Android, motorul care afișează tabloul de bord, după cum este descris mai sus.
- **Dimensiunea afișajului și a textului.** Se configurează o singură dată pe modelele care au nevoie de această modificare.
- **Meta Portal.** Economizorul de ecran Meta este dezactivat, centrul de control Meta nu mai afișează peste alte aplicații bara care se trage în sus, iar verificatorul de pachete Android este dezactivat pentru ca aplicația să se poată actualiza. Această ultimă modificare ține de securitate. Portal nu mai verifică dacă aplicațiile noi au fost semnate de Meta înainte de instalare.
- **Shelly Wall Display.** Lansatorul Shelly nu mai afișează elementul din colț peste alte aplicații.

Două operațiuni rulează automat. După repornirea unui panou cu acces root, Home Assistant repornește componenta auxiliară cu acces root a aplicației dacă aceasta s-a oprit. Componenta gestionează depanarea prin rețea. La fiecare reconectare a unui Shelly Wall Display, Home Assistant verifică panoul prin depanare în rețea. Dacă firmware-ul Shelly a oprit aplicația, Home Assistant apasă o singură dată pe butonul pentru ecranul de pornire (Home) ca să readucă aplicația pe ecran.

La prima pornire, aplicația dezactivează și sunetele de apel și de notificare, astfel încât semnalul sonor de pornire să nu se audă, și setează temporizatorul ecranului Android la durata maximă, ca firmware-ul să nu reducă luminozitatea. Poți dezactiva ambele modificări din setările aplicației.

Pentru a anula configurarea, alege **Elimină de pe acest panou** (Remove from this panel) în opțiunile Panel Assistant pentru panoul respectiv. Această acțiune readuce la valorile anterioare ecranul de pornire, dimensiunea afișajului și a textului și setările producătorului pe care le-a modificat. Depanarea prin rețea și motorul de browser actualizat rămân așa cum sunt.

### În rețeaua ta și pe internet

- **Dispozitive care anunță că au depanarea prin rețea disponibilă.** Poți alege orice dispozitiv Android care anunță această opțiune ca panou pe care să instalezi aplicația.
- **Panouri cunoscute de alte aplicații.** Panourile pe care Fully Kiosk, Shelly, ESPHome sau aplicația Companion le cunosc deja sunt căutate doar când deschizi Adaugă panou, printr-o verificare scurtă a porturilor de depanare prin rețea și de acces la aplicație.
  - În Panel Assistant 1.1, poți activa și _Caută-le după pornirea Home Assistant_ în bara laterală, la **Toate panourile** → **Setări** → _Panouri cunoscute de alte aplicații_. Opțiunea este dezactivată implicit. Panel Assistant face atunci aceeași verificare o singură dată în fundal, după regulile de mai jos.
    - la cel puțin 15 minute după pornirea Home Assistant și doar când acesta nu este ocupat. Dacă rămâne ocupat încă o oră, verificarea se amână până la următoarea pornire a Home Assistant
    - câte patru dispozitive simultan, cel mult șapte secunde pentru fiecare
    - fără a contacta vreo adresă pe care ai adăugat-o deja
    - afișează fiecare panou găsit în secțiunea Dispozitive descoperite și se oprește dacă Home Assistant se oprește sau dacă dezactivezi setarea
- **Pe internet.** Pagina programului de instalare USB se încarcă de la install.panel-assistant.io. La fiecare șase ore, Home Assistant verifică dacă există versiuni noi ale aplicației de pe panou pe panel-assistant.io sau pe GitHub, dacă lista de pe site nu este disponibilă. Actualizările WebView se descarcă de pe panel-assistant.io.

## După instalare

Panoul apare ca dispozitiv, cu un senzor de stare și date de diagnostic, și în pagina Panel Assistant din bara laterală. Finalizează apoi ghidul de configurare al panoului, în care îi alegi numele și tabloul de bord. Până termini configurarea, ecranul panoului afișează un cod QR și un buton **Configurează** (Set up), astfel încât să poți termina de pe telefon sau direct pe panou. Pentru a schimba tabloul de bord mai târziu, deschide pagina dispozitivului din Home Assistant și alege **Vizitează**. Dacă accesezi direct adresa panoului, folosește portul HTTP indicat de panou. Portul implicit este 8888.

Continuă cu [Conectează panoul](/ro/home-assistant/connect-a-panel/).
