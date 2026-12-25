---
title: Performanță
description: Accelerează un panou de perete lent prin filtrarea entităților, apoi află ce îl mai încetinește.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Dacă panoul răspunde greu, activează mai întâi **Filtrarea entităților**. Home Assistant va trimite apoi panoului doar entitățile pe care a învățat că le folosește tabloul de bord. Dacă vrei să faci mai întâi măsurători, mergi la [Află ce mai încetinește panoul](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtrează entitățile

Filtrul funcționează numai cu [motorul de randare integrat](/ro/manage/built-in-renderer/). Păstrează cealaltă aplicație pentru tabloul de bord dacă ai nevoie de notificări push prin aplicația Companion pentru Android.

Învățarea automată poate omite o entitate de care are nevoie un card personalizat sau un șablon dinamic. Dacă acel card nu se mai actualizează sau apare ca indisponibil, [fixează-i entitatea](#if-a-card-stops-updating). Dacă ai mai multe panouri, începe cu unul de care nu depinzi.

Selectează **Vizitează** pe pagina panoului din Home Assistant și caută fila **Entități**. Dacă fila lipsește, [Panel Assistant 1.1 gestionează filtrul](#if-panel-assistant-manages-the-filter).

Dacă fila există, urmează pașii de mai jos. Dacă dispare pe parcurs, Panel Assistant 1.1 a preluat gestionarea filtrului, așa că sari peste pașii rămași.

1. Dacă panoul folosește altă aplicație pentru tabloul de bord, deschide **Configurare** și afișează setările avansate de pe cardul **Tablou de bord**. La **Aplicația tabloului de bord**, selectează **Motor de randare integrat (Panel Assistant)**.
2. Pe cardul **Motor de randare integrat** de pe pagina **Configurare**, activează **Filtrarea entităților** și las-o activată.
3. Deschide fila **Entități** și selectează **Scanează acum tabloul de bord**. Dacă pe buton scrie **Se scanează…**, așteaptă să se termine scanarea.
4. Vizitează toate filele tabloului de bord și folosește comenzile, ferestrele pop-up și conținutul condițional din fiecare.
5. Verifică listele cu entități curente, sugerate și învechite sau prea active. Setează la **Fixată** orice entitate de care [are nevoie un card personalizat sau un șablon](/ro/manage/built-in-renderer/#templates-and-manual-pins), dar care lipsește din liste.
6. Rezolvă problemele semnalate de verificările filtrului de entități deasupra listelor. Restrânge regula prea largă sau dinamică a tabloului de bord ori fă o alegere explicită și acceptă avertismentul.
7. Dacă pe butonul de lângă **Scanează acum tabloul de bord** scrie **Aplică setul de reguli** sau **Activează actualizările automate**, selectează-l și confirmă. Dacă scrie **Abonament la zi**, filtrul este deja în uz.

<a id="if-a-card-stops-updating"></a>

### Dacă un card nu se mai actualizează

Lasă filtrul activat. Caută entitatea cardului în fila **Entități** și seteaz-o la **Fixată**. Dacă fila lipsește, [fixeaz-o în Panel Assistant](#if-panel-assistant-manages-the-filter).

Pentru a primi din nou toate entitățile, dezactivează **Filtrarea entităților** pe pagina **Configurare**, dacă opțiunea este afișată, și reîncarcă tabloul de bord. Dacă Panel Assistant 1.1 gestionează filtrul, fixează în schimb entitatea lipsă.

Dacă listele nu mai corespund tabloului de bord, [resetează datele învățate](/ro/manage/built-in-renderer/#reset-learned-data). Resetarea elimină și fixările tale.

<a id="if-panel-assistant-manages-the-filter"></a>

### Dacă Panel Assistant gestionează filtrul

Ai nevoie de Panel Assistant 1.1 și de versiunea 1.1 a aplicației panoului. Panel Assistant preia gestionarea filtrului numai după ce activezi **Filtrarea entităților**. Fila **Entități** și setarea **Filtrarea entităților** dispar apoi din interfața proprie a panoului.

1. Dacă pe pagina **Configurare** a panoului apare în continuare setarea **Filtrarea entităților** dezactivată, activeaz-o.
2. Deschide **Panel Assistant** din bara laterală Home Assistant, apoi **Toate panourile → Filtru de entități** și alege tabloul de bord.
3. Dacă un card nu se mai actualizează, fixează-i entitatea acolo. Modificarea se aplică tuturor panourilor care folosesc acel tablou de bord, ceea ce poate dura câteva minute.

<a id="2-lighten-the-dashboard"></a>

## 2. Simplifică tabloul de bord

- Împarte un tablou de bord aglomerat în vizualizări axate pe câte un scop și elimină cardurile de care panoul nu are nevoie niciodată.
- Preferă cardurile integrate celor personalizate care afișează animații continue sau execută mult cod JavaScript.
- Testează separat cardurile cu camere și grafice. Pot fi lente chiar dacă filtrul funcționează.
- Simplifică orice vizualizare mult mai lentă decât celelalte. Butonul **Reîncarcă tabloul de bord** de pe pagina panoului oferă o soluție temporară.

<a id="3-slow-down-noisy-entities"></a>

## 3. Redu frecvența actualizărilor entităților prea active

Filtrul nu reduce frecvența actualizărilor entităților afișate pe tabloul de bord. Aparatele de măsurare a puterii, senzorii Bluetooth de distanță și șabloanele care se schimbă rapid se pot actualiza foarte des.

Redu frecvența actualizărilor acolo unde integrarea permite. Folosește filtrele throttle și delta din ESPHome, intervalele de raportare Zigbee, `scan_interval` sau actualizări mai rare ale șabloanelor. Înainte să faci alte modificări, verifică dacă automatizările și vizualizările de istoric funcționează în continuare.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Adaptează tabloul de bord la hardware

Panourile PX30 și RK3566 pot afișa bine un tablou de bord cu un scop clar, dar au, de regulă, numai 2 GB de RAM. Evită fluxurile video de mare volum de la camere, animațiile complexe și graficele de istoric foarte mari. [Paginile despre hardware](/ro/hardware/) compară panourile compatibile.

<a id="find-what-is-still-slow"></a>

## Află ce mai încetinește panoul

Selectează **Vizitează**, apoi deschide fila **Tablou de bord** din aplicația panoului. Înainte și după fiecare modificare, folosește aceeași vizualizare a tabloului de bord pentru aproximativ aceeași durată. Apoi compară valorile.

După ce Panel Assistant 1.1 preia gestionarea panoului, folosește întotdeauna **Vizitează**. La adresa proprie a panoului, primele trei rubrici de mai jos afișează valori în timp real numai dacă opțiunea **API REST** este activată.

- **Timpul de răspuns al tabloului de bord**: timpul de încărcare, reîncărcările neașteptate și latența la atingere, acolo unde sunt disponibile măsurători WebView.
- **Flux de stări Home Assistant**: actualizările pe secundă și numărul de entități. Poate afișa și până la trei entități cu cel mai mult trafic.
- **Performanță** și **Procese cu consum ridicat**: utilizarea procesorului și a memoriei RAM, temperatura și procesele cele mai active, în funcție de datele disponibile.
- **Fluxul camerei**, pe un panou care pune la dispoziție o cameră: numărul de spectatori, rata de biți și frecvența cadrelor.

Dacă folosești o aplicație separată pentru tabloul de bord, aplicația panoului nu poate măsura latența la atingere. Afișează consumul de procesor al motorului de randare și datele despre randarea în Android numai dacă are acces root sau dispune de componenta auxiliară.

Dacă folosești motorul de randare integrat și o cauză iese în evidență, **Cauză probabilă** din **Timpul de răspuns al tabloului de bord** indică acea cauză și nivelul de încredere în estimare.

| Ce observi                                                                                                                   | Cauză probabilă                                                           |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Răspuns întârziat la atingere sau derulare sacadată când sunt multe actualizări pe secundă                                   | Un flux mare de entități, uneori și carduri solicitante                   |
| Răspuns întârziat la atingere sau derulare sacadată când sunt puține actualizări                                             | Carduri solicitante                                                       |
| O vizualizare se comportă mult mai rău decât celelalte                                                                       | Carduri solicitante, camere sau grafice de istoric                        |
| Vizualizarea devine goală sau motorul de randare se reîncarcă în mod repetat                                                 | Presiune asupra memoriei WebView sau defecțiune a motorului de randare    |
| Entitățile nu se mai actualizează, apoi actualizările vin toate odată                                                        | O conexiune întreruptă sau un motor de randare care nu face față ritmului |
| Un NSPanel Pro cu firmware original încetinește la aproximativ zece ore după pornire, iar `guard_process.sh` ocupă un nucleu | [Defectul monitorului Zigbee](#nspanel-pro-check-the-zigbee-watchdog)     |

Dacă valorile nu se mai schimbă din cauza suprasolicitării tabloului de bord, [fă măsurători de pe un calculator](/ro/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Dacă încă nu este clară cauza, copiază **Raportul de diagnostic** (`/diag`) de pe cardul **Capabilități** într-o sesizare de eroare.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: verifică monitorul Zigbee

Versiunile mai vechi de firmware original Sonoff NSPanel Pro pot avea un defect în scriptul `guard_process.sh` al furnizorului. Caută următoarele semne pe un panou care altfel este în repaus:

- `guard_process.sh` ocupă constant aproape 100% dintr-un nucleu al procesorului. Dimensiunea procesului depășește cu mult valoarea normală de aproximativ 9 MB.
- `zgateway` lipsește sau nu mai revine, iar Zigbee rămâne indisponibil.
- Repornirea ajută, dar încărcarea revine după aproximativ zece ore.

Scriptul defect execută `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` la fiecare cinci secunde.

O [investigație a comunității](https://github.com/panel-assistant/android/issues/34) a confirmat defectul pe un NSPanel Pro 120 cu firmware original 3.8.0.

Și alte versiuni de firmware de la 1.x la 3.x pot fi afectate, dar acest lucru nu a fost verificat. La examinarea versiunilor 4.0.12 și 4.6.0, comunitatea nu a găsit defectul.

[Senzorul de stare Zigbee](/ro/hardware/panels/sonoff/#zigbee-gateway) al panoului avertizează dacă găsește exact această linie.

:::caution
În sesizarea indicată, autorul propune o soluție care folosește accesul root și ADB pentru a modifica scriptul furnizorului. Proiectul nu a validat-o independent. Nu o aplica decât dacă linia apare exact în această formă, o singură dată în script.
:::

Dacă decizi să repari scriptul:

1. Verifică mai întâi copia de rezervă și asigură-te că nu este goală. Dacă rezultatul căutării nu este cel așteptat, oprește-te înainte să modifici ceva.
2. Păstrează proprietarul, grupul, modul de acces și metadatele SELinux ale fișierului.
3. Revino la starea anterioară dacă repornirea sau verificarea eșuează.
4. Readu `/vendor` în modul doar pentru citire.
5. Verifică `zgateway` și disponibilitatea sa în Home Assistant.

O actualizare de firmware care rescrie `/vendor` elimină remedierea. Defectul reapare numai dacă noul firmware conține în continuare linia respectivă.

<a id="remote-webview-debugging"></a>

## Depanare WebView de la distanță

Folosește cardul **Depanare WebView de la distanță** numai pentru a inspecta sursa paginii. Releul de rețea necesită acces root. Indiferent de tipul tabloului de bord, apasă **Oprește** pe card când ai terminat.

Pentru o aplicație separată de tablou de bord, activează întâi setarea de depanare la distanță a WebView din aplicația respectivă, apoi redeschide tabloul de bord.

Pentru motorul de randare integrat, releul necesită **ADB prin rețea**. Cât timp această opțiune este activată, este posibil ca oricine din rețeaua ta să poată controla panoul.

1. Pe pagina **Configurare** a panoului, activează **ADB prin rețea**, o setare avansată din secțiunea **Sistem**.
2. Repornește panoul.
3. Când ai terminat, dezactivează din nou **ADB prin rețea**.
