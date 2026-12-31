---
title: Motorul de randare integrat
description: Configurează afișarea tabloului de bord în aplicația panoului, filtrează entitățile și restabilește afișarea după o eroare.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Aplicația panoului afișează singură tabloul de bord Home Assistant, așa că nu ai nevoie de o aplicație separată pentru tabloul de bord. Configurarea ghidată selectează acest motor de randare integrat.

<a id="setting-it-up"></a>

## Configurare

Pe un panou nou sau resetat:

1. Alege **Configurează** pe panou sau deschide pagina de configurare de pe un laptop sau telefon. Cu portul implicit, adresa este `http://<panel>:8888/setup`.
2. Autentifică-te în Home Assistant pe ecranul panoului sau în browserul de pe laptop ori telefon.
3. Alege tabloul de bord implicit al contului, un alt tablou de bord sau o anumită filă a unui tablou de bord.
4. Dacă în timpul configurării apare o întrebare despre filtrarea entităților, alege dacă vrei să folosești [filtrul de entități](#entity-filter).

Pe un panou deja configurat:

1. Alege **Vizitează** pe pagina dispozitivului panoului din Home Assistant, apoi deschide **Configurare**.
2. La **Conexiune Home Assistant**, introdu adresa URL Home Assistant, apoi autentifică-te. Funcționează fără root.
3. Afișează setările avansate din cardul **Tablou de bord**.
4. La **Aplicația tabloului de bord**, selectează **Motor de randare integrat (Panel Assistant)**.

Dacă dimensiunea tabloului de bord este nepotrivită, modifică **Zoom tablou de bord (%)**, cu valoarea inițială de 100%, sau consultă [dimensionarea afișajului](/ro/manage/display-sizing/).

Pentru ca panoul să revină la tabloul de bord principal când nu îl atinge nimeni, setează **Revenire la tabloul principal după inactivitate (min)** în cardul **Motor de randare integrat**. Valoarea `0` dezactivează revenirea. Opțiunea **Tablou de bord principal** din cardul **Tablou de bord** stabilește unde revine panoul.

<a id="show-a-page-you-built-yourself"></a>

## Afișează o pagină creată de tine

Panoul poate afișa propria ta pagină web într-un tablou de bord Home Assistant obișnuit. Folosește cardul **Pagină web** inclus în Home Assistant, fără să instalezi nimic în plus.

1. Pune pagina în dosarul `www` din directorul de configurare Home Assistant, de exemplu ca `www/hallway.html`. Dacă a trebuit să creezi dosarul, repornește Home Assistant.
2. În Home Assistant, adaugă o vizualizare într-un tablou de bord și setează **Aspect** la **Panou (un singur card)**.
3. Adaugă în vizualizare un card **Pagină web** cu adresa `/local/hallway.html`.
4. Pe pagina de configurare a panoului, alege acel tablou de bord la **Tablou de bord principal**. Dacă este necesar, specifică vizualizarea acestuia folosind opțiunea de cale personalizată.

Pagina ocupă întregul tablou de bord sub bara de sus din Home Assistant, iar [notificările panoului](/ro/manage/notifications/) apar în continuare peste ea.

Oricine are acces la instanța ta Home Assistant poate deschide fișierele din `www` fără autentificare, așa că nu include în pagină parole sau tokenuri de acces. Dacă pagina citește entități Home Assistant prin tabloul de bord și [filtrul de entități](#entity-filter) este activ, fixează acele entități.

<a id="entity-filter"></a>

## Filtrul de entități

Cu acest filtru, Home Assistant trimite panoului doar entitățile folosite de tabloul său de bord. De obicei, aceasta este [cea mai importantă îmbunătățire pe un panou lent](/ro/manage/performance/). Filtrul funcționează numai cu motorul de randare integrat.

Filtrul poate omite entități necesare cardurilor personalizate sau șabloanelor, astfel încât unele carduri pot lipsi sau rămâne neactualizate. Pentru a primi din nou toate entitățile, oprește **Filtrarea entităților** pe pagina Configurare, dacă apare această opțiune, și reîncarcă tabloul de bord. Dacă Panel Assistant 1.1 gestionează filtrul, fixează în schimb entitatea lipsă.

<a id="automatic-workflow"></a>

### Procedura automată

1. Alege **Vizitează** pe pagina dispozitivului panoului, apoi deschide **Configurare**. În cardul **Motor de randare integrat**, pornește **Filtrarea entităților**. Dacă opțiunea lipsește, urmează pașii de mai jos pentru Panel Assistant 1.1.
2. Deschide fila **Entități** și alege **Scanează acum tabloul de bord**. Dacă fila lipsește, urmează aceiași pași pentru versiunea 1.1.
3. Parcurge toate filele tabloului de bord și folosește comenzile, ferestrele pop-up și conținutul condițional din fiecare.
4. Verifică listele de entități curente, sugerate și neactualizate sau cu actualizări prea frecvente. Rezolvă orice problemă semnalată de verificările filtrului de entități deasupra tabelelor.
5. Caută fiecare entitate folosită indirect de carduri personalizate sau șabloane și alege **Fixată**.
6. Dacă pe butonul de lângă **Scanează acum tabloul de bord** scrie **Activează actualizările automate** sau **Aplică setul de reguli**, apasă-l și confirmă. **Abonament la zi** înseamnă că filtrul este deja în uz.
7. Testează fiecare filă a tabloului de bord și fixează entitatea fiecărui element lipsă. Verifică din nou listele ori de câte ori modifici tabloul de bord.

![Fila Entități din interfața web a panoului, cu filtrul abonamentului la entități, entitățile la care panoul este abonat în prezent și entitățile sugerate](/screenshots/ui-entities-dark.png)

Cu Panel Assistant 1.1 și aplicația de panou 1.1, Panel Assistant poate prelua gestionarea filtrului după ce pornești **Filtrarea entităților**. Fila **Entități** și setarea **Filtrarea entităților** dispar atunci.

Deschide **Panel Assistant** în bara laterală, apoi **Toate panourile → Filtrul de entități** și alege tabloul de bord. Dacă un card dispare sau nu se mai actualizează, [fixează-i entitatea acolo](/ro/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Șabloane și fixări manuale

Fixează fiecare entitate pe care un șablon o returnează sub formă de card. Panoul nu poate descoperi singur aceste entități, iar dacă alegi să continui după o verificare a filtrului de entități, ele nu sunt adăugate. Entitățile pe care un șablon doar le citește nu trebuie fixate.

<a id="when-the-panel-holds-the-dashboard"></a>

### Când panoul amână deschiderea tabloului de bord

Panoul poate afișa un ecran de așteptare cât timp filtrul nu este gata. După aproximativ 90 de secunde, poate deschide tabloul de bord fără filtrare și continua verificările în fundal.

Panoul îți poate cere să iei o decizie. Poți ignora regulile eligibile și continua, poți opri filtrarea sau poți verifica regulile. Pentru a le verifica, alege **Deschide setările entităților** sau deschide `http://<panel>:8888/entities` de pe alt dispozitiv.

Poți reactiva regulile ignorate pe pagina Entități. După o actualizare a aplicației panoului, panoul poate ignora singur unele reguli.

<a id="reset-learned-data"></a>

### Resetarea datelor învățate

Dacă sugestiile sunt înșelătoare, folosește **Resetează datele învățate** pe pagina Entități. Se șterg fixările și excluderile manuale, deciziile de a ignora verificări de siguranță și tot ce a învățat panoul despre tabloul de bord. Filtrul activ rămâne în vigoare.

<a id="startup-and-recovery"></a>

## Pornire și recuperare

Glisează în jos pornind chiar de la marginea de sus a ecranului pentru a reîncărca tabloul de bord. În versiunea 1.0 a aplicației panoului, glisează rapid în jos de două ori pentru o reîncărcare completă.

| Ce vezi                                                                                                      | Ce trebuie să faci                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Se restabilește conexiunea la Home Assistant…** sau un anunț că Home Assistant se oprește ori este offline | Așteaptă. Panoul continuă să încerce reconectarea.                                                                                                                                 |
| Instrucțiuni de autentificare                                                                                | Home Assistant a respins autentificarea. Urmează instrucțiunile.                                                                                                                   |
| **Home Assistant trebuie actualizat**                                                                        | Actualizează Home Assistant la versiunea 2026.4.2 sau una mai nouă, apoi alege **Reîncearcă**.                                                                                     |
| **Vizualizatorul web al acestui panou este prea vechi**                                                      | [Actualizează WebView](/ro/hardware/guides/update-the-webview/). Dacă mesajul persistă, repornește panoul. Butonul **Reîncearcă** nu este suficient pentru a detecta noul WebView. |
| **Lansatorul panoului** în locul tabloului de bord                                                           | Pagina tabloului de bord s-a închis repetat din cauza unor erori. Consultă [depanarea](/ro/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).    |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Aspectul tabloului de bord și blocarea Android

Aceste comenzi se află în setările avansate de pe pagina Configurare:

| Opțiune în Configurare                                         | Ce face                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ascunde navigarea Home Assistant (nativ)** (oprită implicit) | Cere interfeței Home Assistant să-și ascundă navigarea. Opțiune disponibilă doar în motorul integrat. Nu blochează Android.                                                                                                                                                                                                                                                   |
| **Ascunde barele de sistem Android** (pornită implicit)        | Ascunde barele Android de stare și navigare. Glisează de la o margine pentru a le afișa. Opțiune disponibilă doar în motorul integrat. Nu împiedică ieșirea din aplicație.                                                                                                                                                                                                    |
| **Limitează Android la tabloul de bord** (oprită implicit)     | Ascunde barele de sistem Android și revine la tabloul de bord în aproximativ trei secunde după deschiderea altei aplicații sau a ecranului de aplicații recente. Necesită [acces root](/ro/hardware/guides/root-access/) și nu are efect fără acesta. Descurajează utilizarea ocazională în afara tabloului de bord, dar nu oferă protecție împotriva unei persoane hotărâte. |

Pornește **Ascunde navigarea Home Assistant (nativ)** doar când nimeni nu mai are nevoie de acea navigare pe panou.

Înainte să pornești **Limitează Android la tabloul de bord**, testează metodele de ieșire:

- pagina Configurare;
- comutatorul **Blocarea Android la tabloul de bord** al dispozitivului panoului din Home Assistant, care este dezactivat la creare, așa că activează-l mai întâi;
- `adb`;
- șapte atingeri rapide în colțul din stânga sus, care dezactivează blocarea;
- intervalul de 60 de secunde fără blocare după repornire, înainte ca blocarea să se aplice din nou.

Cu versiunea 1.1 a aplicației panoului și a integrării, **Toate panourile → Setări → Motor de randare integrat** stabilește valorile comune pentru tema tabloului de bord, revenirea după inactivitate, barele de sistem Android și navigarea Home Assistant. Un panou poate păstra o valoare proprie.

<a id="gestures"></a>

## Gesturi

În Panel Assistant 1.1, cu aplicația de panou 1.1, folosește cardul **Gesturi** din **Toate panourile → Setări**. Acesta stabilește ce face fiecare gest pe toate panourile. Pentru a schimba acțiunea pe un singur panou, folosește **Setează pentru acest panou** din cardul **Gesturi** de pe pagina Configurare a panoului.

Inițial, doar glisarea în jos de la marginea de sus are o acțiune. Poți configura:

- o glisare în jos de la marginea de sus sau o glisare spre interior de la marginea stângă ori dreaptă;
- o glisare cu două degete în orice direcție sau o atingere dublă cu două degete;
- o apăsare lungă în orice colț;
- o mișcare a mâinii în semn de salut.

Un gest poate schimba vizualizarea tabloului de bord, deschide sau reîncărca un tablou de bord, controla ecranul sau luminozitatea ori porni Assist. De asemenea, poate aprinde sau stinge luminile din zona panoului, rula un script sau o automatizare Home Assistant ori trimite un eveniment Gest.

Glisarea în sus de la marginea de jos, cele șapte atingeri în colțul din stânga sus și activarea ecranului prin atingere nu pot fi modificate.

<a id="theming"></a>

## Tema tabloului de bord

Setează **Tema tabloului de bord** pe pagina Configurare, la **Motor de randare integrat**:

- **Urmează Home Assistant** (implicit) lasă Home Assistant să aleagă între modul luminos și cel întunecat.
- **Ambiantă** se adaptează la lumina din încăpere și necesită activarea luminozității automate. Schimbarea modului necesită un minut întreg de lumină sau întuneric fără întrerupere.
- **Întunecată** și **Luminoasă** păstrează un aspect fix.

Cu **Urmează Home Assistant**, modul inițial depinde de versiunea Android:

- **Android 13 și versiunile mai noi:** urmărește în timp real setarea de sistem.
- **Android 10–12:** preia setarea de sistem la încărcarea tabloului de bord.
- **Android 9 și versiunile mai vechi:** urmează comutatorul **Mod întunecat** de pe pagina Configurare, la **Afișaj**.

Home Assistant poate avea în continuare prioritate față de alegerea panoului, de exemplu printr-o temă cu un singur mod.

<a id="limits"></a>

## Limitări

- Necesită **Home Assistant 2026.4.2 sau o versiune mai nouă**.
- Necesită un [Android System WebView la zi](/ro/hardware/guides/update-the-webview/) cu suport pentru ascultătorul WebMessage și scripturi executate la începutul încărcării documentului.
- Afișează un singur server Home Assistant pe tablou de bord.
- Nu primește notificările push Android ale aplicației Companion. Cu versiunea 1.1 a aplicației panoului și a integrării, acceptă [carduri de notificare pe panou](/ro/manage/notifications/).
- Nu are selector de fișiere și nu acceptă redarea prin casting. Redarea pe tot ecranul a videoclipurilor din tabloul de bord funcționează.
- HTTPS cu o autoritate de certificare privată funcționează. Cu Panel Assistant 1.1 și versiunea 1.1 a aplicației panoului, panoul acordă încredere certificatului propriei instanțe Home Assistant. În caz contrar, instalează autoritatea de certificare pe panou.

[Comenzile vocale Assist](/ro/manage/voice-assistant/) funcționează cu orice aplicație pentru tabloul de bord pe un panou cu microfon.

<a id="using-a-separate-dashboard-app-instead"></a>

## Folosirea unei aplicații separate pentru tabloul de bord

Folosește o aplicație separată dacă ai nevoie de mai multe servere Home Assistant sau de notificările push ale aplicației Companion.

1. Deschide pagina Configurare și afișează setările avansate din cardul **Tablou de bord**.
2. La **Aplicația tabloului de bord**, selectează cealaltă aplicație instalată. Schimbarea se aplică imediat. Nu alege **Automat**, deoarece această opțiune folosește motorul integrat ori de câte ori acesta este gata.
