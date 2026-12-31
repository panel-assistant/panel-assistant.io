---
title: Adaugă un panou
description: Adaugă un panou din Home Assistant, prin rețea sau cu un cablu USB.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Înlocuiești un panou defect? Citește mai întâi [Înlocuiește un panou defect](/ro/manage/replace-a-panel/).

Mai întâi, [pregătește panoul](/ro/install/prepare-a-panel/). Pe un Sonoff NSPanel Pro nou, deschide și aplicația eWeLink inclusă pe panou cel puțin o dată.

Dacă panoul este încă în cutie sau software-ul producătorului îngreunează accesul prin rețea, [instalează prin USB](/ro/install/install-over-usb/).

<a id="over-the-network"></a>

## Prin rețea

1. În Home Assistant, accesează **Setări**, **Dispozitive și servicii** și adaugă **Panel Assistant**.
2. Introdu adresa panoului. O găsești în lista dispozitivelor conectate la router.
3. Dacă panoul îți cere să permiți depanarea, bifează **Permite întotdeauna de pe acest computer** și atinge **Permite**.
4. Confirmă instalarea în Home Assistant.
5. Finalizează ghidul de configurare pe ecranul panoului sau scanează codul QR pentru a termina de pe telefon. Alege numele panoului și tabloul de bord.

Home Assistant adaugă apoi panoul ca dispozitiv.

Dacă Panel Assistant îți spune că pe panou rulează încă aplicația veche, [înlocuiește-o mai întâi](/ro/home-assistant/repairs/#old-app-needs-090). Dacă instalarea se oprește pe parcurs, consultă [Depanare](/ro/manage/troubleshooting/#a-network-install-stopped-partway).

Apoi, [conectează panoul](/ro/home-assistant/connect-a-panel/) pentru a-i folosi componentele hardware în Home Assistant.

<a id="what-setup-changes"></a>

## Ce modifică procesul de configurare

<a id="on-the-panel"></a>

### Pe panou

Panel Assistant face modificări doar în timpul unei instalări sau actualizări ori când confirmi o remediere pentru a finaliza instalarea sau actualizarea. Începând cu versiunea 1.1, actualizările pot fi [automate](/ro/manage/updates-and-recovery/#automatic-updates).

Dacă readuci o setare la valoarea anterioară, rămâne așa până la următoarea actualizare. Excepțiile sunt serviciul de accesibilitate și depanarea prin rețea pe panourile cu acces root, descrise mai jos.

- **Ecran de pornire.** La fiecare instalare sau actualizare, aplicația devine ecranul de pornire al panoului, dacă nu ai ales altă aplicație pentru tabloul de bord.
- **Permisiuni.** Dacă ai dezactivat o permisiune, aceasta rămâne dezactivată. Aplicația primește:
  - acces la cameră și microfon pe panourile care le au; [fluxul video al camerei](/ro/reference/security/#what-the-panel-opens) este dezactivat implicit
  - permisiunea de a afișa notificări pe Android 13 sau mai nou
  - permisiuni pentru modificarea setărilor de sistem, afișarea peste alte aplicații, instalarea actualizărilor proprii și modificarea setărilor securizate
- **Asistent vocal.** Pe multe panouri cu microfon, este activat de la început și așteaptă să audă un cuvânt de activare. Pentru a-l opri, dezactivează [**Asistent vocal**](/ro/manage/voice-assistant/#turn-it-on) pe cardul **Voce** din pagina **Configurează** a panoului.
- **Depanare prin rețea.** Panel Assistant actualizează aplicația prin ADB pe portul 5555. La o instalare nouă prin USB, programul de instalare încearcă să activeze depanarea prin rețea. Pe unele panouri, aceasta nu rămâne activată după repornire.
  - Începând cu versiunea 1.0.5 a aplicației de pe panou, un panou cu acces root păstrează starea depanării prin rețea stabilită de firmware.
  - Pe panourile cu acces root care acceptă această opțiune, poți activa **Menține ADB dezactivat** în setările panoului. Această opțiune închide portul cât timp panoul este conectat la Home Assistant. Panel Assistant folosește atunci conexiunea proprie a aplicației.
- **Administrator al dispozitivului.** Dacă blocarea ecranului din Android poate stinge ecranul, aplicația poate primi permisiunea de a-l bloca.
- **Serviciu de accesibilitate.** Aplicația îl activează la fiecare pornire și, dacă îl dezactivezi, îl reactivează de obicei în câteva secunde. Aplicația îl folosește pentru:
  - a trimite către Home Assistant apăsările butoanelor fizice
  - a afișa Înapoi și Recente pe panourile fără taste de navigare
  - a face capturi de ecran (pe Android 11 sau mai nou) și a simula atingeri din pagina panoului, pe panourile fără acces root
  - a se selecta ca aplicație pentru ecranul de pornire când Android întreabă ce aplicație să folosească
  - a apăsa pe Instalează când Android cere confirmarea actualizării aplicației înseși
  - a închide la pornire solicitarea Meta de a afișa conținut peste alte aplicații și a seta numele dispozitivului, pe un Meta Portal
- **Motor de browser.** Pe panourile compatibile care au nevoie de o actualizare, WebView din Android, care afișează tabloul de bord, poate fi actualizat. Dacă actualizarea eșuează, [poți totuși finaliza configurarea](/ro/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Dimensiunea afișajului și a textului.** Se configurează o singură dată pe modelele care au nevoie de această modificare.
- **Timp de așteptare până la stingerea ecranului.** La prima pornire, se setează durata maximă. Pentru a împiedica această modificare, dezactivează **Împiedică reducerea luminozității în caz de inactivitate** în setările aplicației.
- **Sunet de pornire.** Pe un panou cu acces root, la prima pornire, aplicația dezactivează sunetele de apel și de notificare. Pentru a împiedica această modificare, debifează opțiunea **Dezactivează sunetul de pornire**.
- **Meta Portal.**
  - Economizorul de ecran Meta este dezactivat.
  - Centrul de control Meta nu mai afișează peste alte aplicații bara care se trage în sus.
  - Panel Assistant încearcă să dezactiveze verificatorul de pachete Android pentru ca aplicația să se poată actualiza singură. Dacă reușește, Portal nu mai verifică dacă aplicațiile noi au fost semnate de Meta înainte de instalare.
- **Shelly Wall Display.** Lansatorul Shelly nu mai afișează elementul din colț peste alte aplicații.

Home Assistant efectuează și următoarele operațiuni automat:

- După repornirea unui panou cu acces root, repornește componenta auxiliară cu acces root a aplicației dacă aceasta s-a oprit.
- Dacă firmware-ul Shelly oprește aplicația pe un Wall Display X2i, o redeschide apăsând pe butonul Acasă prin depanare prin rețea.

Înainte de a anula configurarea, citește [Înainte de a elimina ha-paneld](/ro/manage/removal-risks/). Eliminarea șterge aplicația și setările ei. Pe unele panouri, nu mai ai nicio modalitate de a reveni la setările Android.

Apoi deschide meniul **Configurează** al panoului în Home Assistant și alege **Elimină de pe acest panou**. Panel Assistant încearcă să restabilească ecranul de pornire, dimensiunea afișajului și a textului și setările producătorului pe care le-a modificat.

Eliminarea nu dezactivează depanarea prin rețea. Începând cu versiunea 1.1.0-rc2, eliminarea anulează și actualizarea motorului browserului instalată cu versiunea 1.1.0-rc2 sau ulterioară a aplicației panoului. Orice altă actualizare se păstrează.

<a id="on-your-network-and-online"></a>

### În rețeaua ta și pe internet

- **Dispozitive care își anunță prezența.** Orice dispozitiv Android care anunță că are depanarea prin rețea disponibilă este propus ca panou. La fel și orice Shelly Wall Display care își anunță prezența.
- **Panouri cunoscute de alte aplicații.** Când deschizi Adaugă panou, Panel Assistant caută panourile cunoscute de Fully Kiosk, Shelly, ESPHome sau aplicația Companion. Verifică rapid porturile de depanare prin rețea și de acces la aplicație ale acestora.
- **Verificare în fundal.** Începând cu versiunea 1.1, această verificare rulează și la cel puțin 15 minute după pornirea Home Assistant, dacă acesta nu rămâne ocupat. Panourile găsite apar în secțiunea Descoperite.
  - Pentru a o opri, deschide **Toate panourile**, **Setări** din bara laterală. În secțiunea _Panouri cunoscute de alte aplicații_, dezactivează _Caută-le după pornirea Home Assistant_.
- **Pe internet.**
  - Pagina programului de instalare USB se încarcă de la install.panel-assistant.io.
  - La fiecare șase ore, Home Assistant verifică dacă există versiuni noi ale aplicației pe panel-assistant.io sau, dacă verificarea eșuează, pe GitHub.
  - Actualizările WebView se descarcă de pe panel-assistant.io.
