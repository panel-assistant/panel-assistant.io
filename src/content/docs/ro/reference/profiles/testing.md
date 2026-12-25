---
title: Testarea și depanarea profilurilor
description: Cum testezi un profil de panou pe hardware real, ce date păstrezi și cum recuperezi panoul dacă profilul nu funcționează corect.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Testează profilul în etape, pe un panou pe care îl poți vedea și atinge. Validarea verifică doar dacă fișierul poate fi citit în siguranță, nu și dacă descrie corect panoul tău.

<a id="before-activation"></a>

## Înainte de activare

Când testezi un profil pe un panou aflat la distanță, nu reporni panoul, nu dezinstala aplicația și nu rescrie firmware-ul. După repornire, este posibil ca un panou blocat cu PIN să nu pornească ha-paneld până când cineva îl deblochează.

1. Deschide comenzile pentru profil disponibile în versiunea ta:
   - **Aplicația de panou 1.0:** pagina **Profil** a panoului.
   - **Panel Assistant 1.1 cu aplicația de panou 1.1:** **Toate panourile** → **Profiluri**. Alege panoul la **Instrumente pentru panou**, apoi deschide **Recuperare**.
2. Verifică dacă profilul actual funcționează și la ce profil poți reveni.
3. Păstrează copii YAML exacte ale reviziei active și ale celei noi.
4. Verifică dacă poți deschide [pagina locală a panoului](/ro/home-assistant/connect-a-panel/#open-the-status-page) și dacă este configurat un tablou de bord obișnuit.

<a id="staged-test-sequence"></a>

## Testarea în etape

<a id="stage-1-identity-and-matching-only"></a>

### Etapa 1: doar identitatea și potrivirea

1. Începe cu metadatele, cerințele și [regulile exacte de potrivire](/ro/reference/profiles/format/#match-rules). Lasă hardware-ul opțional nedeclarat.
2. Verifică fișierul YAML fără să îl activezi.
   - **1.0:** importă-l și validează-l.
   - **1.1:** alege panoul la **Verifică pe** și selectează **Verifică**.
3. Confirmă că profilul se potrivește panoului tău, dar nu și panourilor asemănătoare, mai ales celor care folosesc același model de referință Rockchip. Atribuie fiecărui grup de rezervă cu criterii largi o prioritate mai mică la nivel de ramură și verifică dacă regula exactă a altui produs are prioritate față de el.
4. Salvează profilul, apoi folosește-l.
   - **1.0:** salvează o revizie locală inactivă, apoi activeaz-o.
   - **1.1:** salvează un profil independent, apoi atribuie-l panoului de test. Salvarea modificărilor unui profil partajat poate actualiza toate panourile care îl urmăresc.
5. Confirmă că rulează revizia dorită și că funcțiile de bază sunt în continuare operaționale.
6. Verifică printr-un test că poți reveni la profilul anterior.
   - **1.0:** folosește **Revenire**.
   - **1.1:** găsește panoul la **Panourile tale** și alege profilul anterior sau **Automat**.

În 1.1, opțiunea **Revino la ultimul profil funcțional** este indisponibilă cât timp panoul sau tipul de panou are un profil atribuit. Urmează în schimb pasul 6.

<a id="stage-2-standard-android-capabilities"></a>

### Etapa 2: funcții Android standard

Adaugă date despre ecran și senzori, precum și funcții Android obișnuite. Verifică luminozitatea, sunetul, navigarea, tabloul de bord, senzorii de lumină și proximitate și raportul funcțiilor.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etapa 3: identificarea pasivă a candidaților și dovezi obținute doar prin citire

Adaugă căi candidate sau variante de firmware susținute de rezultatele diagnosticării pasive. Compară rezultatele declarate cu cele observate în timpul funcționării. Un nume găsit în firmware nu este o dovadă. Panoul trebuie să expună interfața respectivă și să permită utilizarea ei.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etapa 4: câte o comandă hardware vizibilă utilizatorului

Testează câte o singură comandă pentru LED, buton, releu sau ecran în fiecare revizie. Păstrează o cale de recuperare independentă de noua comandă.

- **Stingerea ecranului:** verifică mai întâi că panoul se trezește la atingere sau la apăsarea unui buton fizic. Trezirea din Home Assistant sau prin proximitate nu este suficientă.
- **Butoane și alte intrări:** confirmă nodul de evenimente, tipul, codul și comportamentul la apăsare și eliberare. Verifică dacă preluarea exclusivă a intrării blochează o acțiune esențială în Android. Nu prelua niciodată controlul exclusiv asupra unei intrări de alimentare sau de navigare doar pe baza numărului nodului de evenimente.
- **Relee și hardware conectat la rețeaua electrică:** rămâi lângă panou și folosește o sarcină de test sigură din punct de vedere electric. Verifică atât oprirea, cât și pornirea. Nu presupune niciodată că există un releu doar pe baza nodurilor sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etapa 5: comportament care depinde de privilegii

Testează o cale de acces prin root sau prin serviciul auxiliar doar după ce toate cele de mai sus funcționează. Verifică dacă este disponibilă calea de acces. Apoi testează lipsa serviciului auxiliar, refuzul accesului la `su`, un nod inaccesibil și date citite într-un format nevalid. În fiecare caz, operațiunea trebuie să eșueze în siguranță.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etapa 6: repornire, actualizare și recuperare

1. Repornește ha-paneld trecând la profilul anterior și apoi înapoi la cel testat. Repornește panoul numai dacă ești lângă el și sunt îndeplinite toate celelalte condiții de siguranță.
2. Confirmă că revine revizia selectată, că pierderea privilegiilor este raportată și că pagina locală a panoului rămâne disponibilă dacă verificarea unui driver eșuează.
3. Confirmă că modificarea funcțiilor adaugă entități noi în Home Assistant și le elimină pe cele vechi.

<a id="what-to-record"></a>

## Ce date să păstrezi

Datele de diagnostic de la `http://<panel-ip>:8888/diag` indică identitatea, versiunile și funcțiile panoului.

- producătorul, modelul panoului și șirul exact al versiunii de produs Android;
- ID-ul, versiunea, revizia și amprenta hash a conținutului profilului;
- versiunea ha-paneld;
- versiunea Android și ABI-ul;
- calea de acces efectiv disponibilă: Android standard, serviciul auxiliar, `su` de la producător sau alternativa declarată;
- datele de diagnostic care susțin alegerea driverului;
- rezultatul fizic observat și rezultatul recuperării;
- versiunile de firmware testate și versiunile importante netestate;
- orice funcție care lipsește, la care accesul este refuzat sau care funcționează cu limitări.

Nu publica adresele sau ID-urile panourilor, detaliile Wi-Fi ori datele de autentificare MQTT. Omite adresele URL și jetoanele Home Assistant, conținutul tablourilor de bord și datele private ale aplicațiilor.

<a id="troubleshooting"></a>

## Depanare

<a id="the-panel-is-dark-or-unresponsive"></a>

### Ecranul este stins sau panoul nu răspunde

Oprește testarea. De pe alt dispozitiv, revino la ultimul profil cunoscut ca funcțional urmând pasul 6 din [Etapa 1](#stage-1-identity-and-matching-only). Dacă nu poți reveni sau ecranul rămâne stins, urmează instrucțiunile din [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/) pentru a restabili luminozitatea sau iluminarea de fundal.

Nu păstra un profil care poate lăsa ecranul stins fără să poți trezi panoul printr-o acțiune locală.

<a id="the-yaml-will-not-import"></a>

### Fișierul YAML nu poate fi importat

Mergi la calea câmpului, linia și coloana indicate în mesajul de eroare. Verifică dacă există chei duplicate, indentări greșite, câmpuri necunoscute, valori de tip greșit, drivere sau opțiuni neacceptate ori o schemă mai nouă. Compară câmpurile cu [documentația formatului](/ro/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Validarea cere un nucleu mai nou sau semnalează un driver lipsă

Actualizează ha-paneld la o versiune compatibilă sau elimină elementele de care profilul nu are nevoie. Instalarea unui serviciu auxiliar sau acordarea accesului root nu poate adăuga un driver lipsă.

<a id="the-profile-does-not-match"></a>

### Profilul nu se potrivește

Compară exact [amprenta din schiță](/ro/reference/profiles/#starting-from-generic) cu regula de potrivire, inclusiv punctuația folosită de producător și formatul versiunii produsului. Corectează regula specifică în loc să adaugi un alias prea general pentru cip. Dacă două profiluri incluse au priorități egale, panoul folosește Generic. Corectează ordinea regulilor astfel încât cele exacte să aibă prioritate față de cele de rezervă.

Panoul nu alege niciodată un profil local sau al comunității pe baza priorității de potrivire. Pe un panou independent, activează-l manual. Un panou gestionat folosește profilul atribuit sau profilul implicit partajat care i se aplică.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilul este valid, dar o funcție rămâne indisponibilă

Verifică fișa **Funcții** de pe [pagina de stare](/ro/home-assistant/connect-a-panel/#open-the-status-page). Este posibil ca nodul să lipsească din firmware, sistemul de securitate Android (SELinux) să refuze accesul aplicației sau o cale de acces privilegiată să fie indisponibilă. Este posibil ca modelul tău să nu includă hardware-ul respectiv.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Activarea returnează starea „în așteptare”, iar pagina se deconectează

Este normal să se întrerupă temporar conexiunea cât timp aplicația repornește. Reconectează-te și verifică dacă noul profil este activ sau în așteptare ori dacă panoul a revenit automat la profilul anterior. În 1.1, verifică versiunea raportată ca fiind în execuție. Salvarea atribuirii nu confirmă singură activarea.

<a id="the-candidate-auto-rolled-back"></a>

### Panoul a revenit automat la revizia anterioară

1. Păstrează activă ultima revizie cunoscută ca funcțională. În 1.1, verifică dacă o atribuire sau un profil implicit partajat poate avea prioritate față de recuperare ori o poate bloca.
2. Exportă sau păstrează profilul care a eșuat și consultă datele de diagnostic ale activării. Nu reactiva în mod repetat același fișier.
3. Limitează modificarea la o singură funcție, confirmă cerințele și privilegiile necesare, apoi testeaz-o ca revizie nouă.

<a id="a-save-preview-or-activation-is-stale"></a>

### Previzualizarea pentru salvare sau activarea nu mai este actuală

- **1.0, la salvare:** validează din nou conținutul YAML nemodificat, apoi selectează din nou **Salvează revizia**.
- **1.0, la activare:** reîncarcă catalogul, compară din nou, apoi activează exact revizia pe care ai verificat-o.
- **1.1:** dacă altcineva a modificat profilul partajat, reîncarcă-l și compară din nou. Pentru a-ți păstra propria schiță, folosește în schimb **Editează o copie**.

<a id="the-local-profile-catalogue-is-full"></a>

### Catalogul de profiluri locale este plin

În 1.0, exportă reviziile de care mai ai nevoie, apoi șterge reviziile locale vechi și inactive de pe pagina **Profil**. Revizia activă, cea în așteptare și ultima cunoscută ca funcțională nu pot fi șterse.

Aplicația de panou 1.1 elimină reviziile importate mai vechi ale unui profil după ce începe să ruleze o revizie mai nouă din Panel Assistant. Aplicația păstrează toate reviziile necesare pentru recuperare. **Șterge această versiune…** elimină doar copia din Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant afișează încă o entitate eliminată

Așteaptă ca panoul să se reconecteze înainte să ștergi manual entitățile.
