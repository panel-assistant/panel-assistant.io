---
title: Profiluri de panou în timpul funcționării
description: Cum descriu profilurile un model de panou Android de perete și cum să scrii, să testezi și să activezi un profil.
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Profilurile descriu particularitățile unui model de panou Android de perete: cum îl recunoaște ha-paneld, ce drivere hardware compilate poate folosi, caracteristicile cunoscute ale ecranului și senzorilor și variantele care depind de firmware. Profilurile sunt fișiere YAML ușor de citit. Le poți consulta, exporta, edita, importa și activa dintr-o instalare ha-paneld în funcțiune, fără a recompila aplicația Android.

Această pagină este ghidul practic pentru crearea profilurilor. Consultă [formatul și compatibilitatea](/ro/reference/profiles/format/) (în engleză) pentru modelul documentului, [testarea și depanarea](/ro/reference/profiles/testing/) (în engleză) înainte de a activa comenzile hardware și [ghidul de distribuire și contribuție](/ro/reference/profiles/sharing/) (în engleză) înainte de a publica un profil. Există și un catalog separat de [profiluri ale comunității](/ro/reference/profiles/community/) (în engleză). Aceste fișiere se importă manual; aplicația nu le include în suportul oferit implicit.

Profilurile incluse în aplicație se află în depozitul ha-paneld, la [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Pagina Profile a panoului în 1.0, cu fișierul YAML al unei revizii incluse afișat în editor, marcaje de verificare pentru recomandări de dezactivare a pachetelor, căi root și metadate ale pachetelor WebView, iar mai jos datele observate ale dispozitivului](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## Ce poate face un profil

Un profil poate selecta drivere și transformări deja furnizate de ha-paneld și poate specifica parametrii lor tipizați. Poate descrie caracteristici hardware, reguli de identificare, variante de firmware, recomandări pentru ecran, funcții candidate și nivelul de privilegii Android care ar putea fi util pe panou.

Un profil nu poate adăuga cod executabil, comenzi shell, operațiuni ale serviciului auxiliar, apeluri ioctl ale nucleului, biblioteci native sau protocoale hardware noi. Dacă panoul are nevoie de un mecanism care nu apare în editorul de profiluri sau în documentația formatului, mecanismul trebuie mai întâi implementat și verificat în ha-paneld. Această limită permite inspectarea unui fișier YAML primit și împiedică folosirea profilului ca script root arbitrar.

Profilurile nici nu acordă privilegii. Un driver privilegiat rămâne indisponibil dacă nu funcționează calea de acces necesară. Vezi [Privilegii: Android standard și căi de acces privilegiat](#authority-standard-android-and-privileged-routes).

<a id="quick-start-without-a-development-environment"></a>

## Pornire rapidă fără mediu de dezvoltare

Ai nevoie de o instalare ha-paneld care acceptă profiluri și de un browser web. Nu ai nevoie de Android Studio, Gradle, Android SDK sau de o copie a depozitului.

**Versiunea publicată 1.0 a aplicației panoului:** folosește pagina separată <span lang="en">**Profile**</span> (Profil) a panoului. În pașii de mai jos, etichetele de pe acea pagină sunt în engleză.

1. Deschide pagina dispozitivului panoului în Home Assistant, selectează **Vizitează**, apoi deschide <span lang="en">**Profile**</span>. Dacă te conectezi direct, folosește portul HTTP raportat de panou (`http://<panel-ip>:8888/profiles` pentru portul implicit).
2. Dacă ha-paneld recunoaște deja panoul, folosește <span lang="en">**Export**</span> (Exportă) pentru a păstra revizia activă exactă a profilului. Profilurile incluse în aplicație sunt imuabile. <span lang="en">**Fork**</span> (Creează o copie) creează o copie locală independentă pe care o poți edita.
3. Dacă panoul folosește **Generic**, selectează <span lang="en">**Generate device draft**</span> (Generează o schiță pentru dispozitiv). Schița include amprenta panoului și valori marcate explicit ca necunoscute sau de completat (TODO). Nu face presupuneri despre hardware-ul care necesită privilegii și nu rulează verificări active.
4. Atribuie profilului un ID stabil cu litere mici și o versiune, completează metadatele despre proveniență și compatibilitate și începe cu reguli de identificare exacte. Folosește [exemplul de mai jos](#examples) și [documentația formatului](/ro/reference/profiles/format/) (în engleză).
5. Folosește <span lang="en">**Import**</span> (Importă) și <span lang="en">**Validate YAML**</span> (Validează YAML) pentru a previzualiza profilul candidat. Verifică amprenta, căile driverelor și ale componentelor hardware, modificările entităților Home Assistant și privilegiile necesare.
6. Selectează <span lang="en">**Save revision**</span> (Salvează revizia) pentru a stoca local o revizie imuabilă, inactivă.
7. Urmează [lista de verificări pentru testare](/ro/reference/profiles/testing/) (în engleză). Asigură-te că cineva se află fizic lângă panou când modifici ecranul, intrările, LED-urile, releele, pachetele sau alte funcții privilegiate. <span lang="en">**Activate**</span> (Activează) cere confirmarea reviziei exacte și repornește aplicația panoului.
8. După repornire, confirmă revizia activă, funcțiile și entitățile Home Assistant așteptate, apoi testează <span lang="en">**Rollback**</span> (Revino la revizia anterioară). Dacă activarea eșuează, panoul poate reveni la ultima revizie cunoscută ca funcțională.

**Versiunile de dezvoltare Panel Assistant 1.1 cu o aplicație de panou compatibilă:** deschide **Toate panourile** → **Profiluri** în Home Assistant. Aplicația compatibilă 1.1 a panoului afișează instrucțiuni pentru integrările mai vechi în pagina încorporată.

1. Lipește conținutul YAML în editor. La **Verifică pe**, alege panoul țintă, apoi selectează **Verifică**. Înainte de a salva, consultă rezultatul validării pe panou și comparația. Verificarea nu modifică nici biblioteca, nici panoul în funcțiune.
2. Selectează **Salvează profilul** pentru a stoca revizia în Home Assistant. Un profil independent nou trebuie atribuit înainte ca un panou să-l folosească. Salvarea unei actualizări a unui profil partajat poate actualiza automat panourile cărora le este atribuit profilul, inclusiv pe cele deconectate, după reconectare.
3. Cu cineva prezent fizic lângă panou, folosește butonul **Încearcă pe** urmat de numele panoului selectat pentru a testa un profil independent. După revenirea aplicației, verifică revizia în execuție și funcțiile disponibile. Alege panoul la **Instrumente pentru panou**, apoi deschide **Recuperare** pentru a vedea acțiunile disponibile. O atribuire centrală sau politica pentru profilul implicit poate avea prioritate față de o acțiune de recuperare ori o poate împiedica.

Păstrează fișierul YAML exportat ca sursă pe care o poți distribui, împreună cu informațiile despre proveniență și rezultatele testelor hardware făcute în etape.

<a id="examples"></a>

## Exemple

Exemplul [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) folosește schema publică a profilurilor. Este material didactic pentru un model fictiv. Oferă un punct de plecare conservator bazat pe Android standard, fără a activa protocoale ale producătorului, căi root sau prin serviciul auxiliar, relee, intrări evdev, pachete de actualizare, stări dorite pentru pachete ori rețete de configurare.

Schimbă ID-ul, proveniența, amprenta exactă, firmware-ul testat și limitările înainte de a verifica profilul pe un panou real. Pentru testare, salvează-l ca revizie inactivă în pagina <span lang="en">**Profile**</span> din versiunea 1.0 sau ca profil independent în editorul **Profiluri** din versiunea de dezvoltare 1.1. O potrivire nu atribuie singură un profil al comunității.

Pentru exemple complete folosite în producție, exportă un profil imuabil inclus în aplicație de pe un panou în funcțiune sau citește [fișierele YAML incluse în aplicație](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Aceste profiluri folosesc aceeași schemă, dar pot selecta drivere privilegiate compilate și pachete gestionate de nucleu, care nu ar trebui copiate fără dovezi de pe hardware.

<a id="the-profile-lifecycle"></a>

## Ciclul de viață al unui profil

ha-paneld tratează conținutul unui profil ca o serie de revizii imuabile. Acesta nu este un obiect de configurare care poate fi editat în timpul funcționării. Ciclul de mai jos descrie catalogul propriu al panoului și starea la pornire, inclusiv fluxul separat din versiunea publicată 1.0.

- **Inclus în aplicație**. Este furnizat cu ha-paneld și este imuabil. Poate fi exportat sau copiat pentru editare.
- **Revizie locală inactivă**. A fost importată sau creată pe acest panou, validată și salvată. Controlerele în execuție nu o folosesc.
- **În așteptare**. Revizia exactă a fost acceptată pentru activare, iar serviciul repornește.
- **Activă**. Revizia folosită pentru a configura senzorii actuali, controlerele hardware, modelul de capabilități al interfeței și informațiile publicate pentru detectarea în Home Assistant.
- **Ultima revizie cunoscută ca funcțională**. Selecția anterioară verificată, păstrată ca destinație pentru recuperare și revenire manuală după ce noua revizie a pornit complet.
- **Revenire automată**. Revizia propusă nu s-a activat cu succes și a fost înlocuită automat cu ultima revizie cunoscută ca funcțională.

Salvarea leagă o revizie imuabilă de conținutul YAML exact din previzualizarea validării. Activarea și ștergerea verifică și generația catalogului. Dacă alt browser sau administrator a modificat catalogul între timp, aceste operațiuni sunt refuzate. Reîncarcă și compară din nou înainte de a acționa pe baza stării noi.

Ștergerea unei revizii locale inactive nu schimbă profilul activ pe panou. O revizie activă sau ultima cunoscută ca funcțională nu trebuie ștearsă până când nu există o altă cale validă de recuperare.

<span lang="en">**Use automatic**</span> (Folosește selecția automată) readuce un panou cu profil fixat la identificarea automată dintre profilurile incluse, la următoarea repornire controlată. Reviziile importate și cele ale comunității nu participă niciodată la această alegere. Ele rămân disponibile numai prin activare explicită, cu fixarea reviziei.

<a id="starting-from-generic"></a>

## Pornirea de la Generic

`Generic` este profilul de rezervă conservator pentru un panou nerecunoscut. Folosește verificările obișnuite ale funcțiilor Android și verificări sigure în timpul funcționării. Nu presupune existența unor componente ale producătorului, butoane evdev, relee, radiouri, senzori de temperatură și umiditate, pachete de actualizare sau acțiuni asupra pachetelor.

De aceea, Generic este punctul de plecare când creezi un profil pentru comunitate:

1. În pagina <span lang="en">**Profile**</span> din versiunea publicată 1.0, folosește <span lang="en">**Generate device draft**</span> pentru a prelua modelul, dispozitivul și indicii despre versiunea produsului din datele de compilare disponibile în ha-paneld, împreună cu observații pasive selectate. Înainte de a le distribui, verifică raportul pasiv separat, limitat ca volum și curățat de date sensibile.
2. Elimină datele sensibile și verifică raportul înainte de a-l distribui. Este destinat asistenței, dar autorul răspunde de eliminarea numelor și adreselor panourilor, detaliilor Home Assistant, datelor de autentificare și conținutului tablourilor de bord.
3. Începe cu identitatea și proveniența. Folosește un ID stabil cu litere mici, cu un prefix de autor sau organizație, cum ar fi `org.example.wallpanel-x1`. Adaugă versiunea de început a profilului, date despre autor, sursă și licență, nivelul de maturitate, intervalul versiunilor de firmware testate și limitările cunoscute.
4. Adaugă reguli precise și restrânse pentru amprentă. Modelul producătorului sau un prefix pentru versiunea produsului este de obicei mai sigur decât un alias SoC general, precum `px30`, `rk3326`, `rk3566` sau `rk3576`, pe care îl pot folosi și alte panouri fără legătură.
5. Omite secțiunile despre funcțiile necunoscute sau marchează-le explicit ca necunoscute. Numele unui fișier, o listare comercială sau un driver de nucleu compilat în firmware nu dovedește că hardware-ul există și funcționează sau că o aplicație Android îl poate accesa.
6. Adaugă o singură funcție susținută de dovezi odată, apoi validează, compară și testează înainte de a continua.

Schița lucrează pasiv, doar prin citire. Nu transforma comenzi shell de explorare sau experimente root punctuale în câmpuri ale profilului. Dacă este într-adevăr necesară o nouă verificare activă sau un driver nou, propune o implementare cu domeniu limitat în ha-paneld, cu validare și teste proprii.

<a id="matching-a-panel-safely"></a>

## Identificarea sigură a unui panou

Identificarea corectă ține de siguranță. O potrivire greșită poate alege un driver nepotrivit sau declara funcții care aparțin unui alt produs construit pe aceeași placă de referință.

Preferă identificarea exactă a produsului, în ordinea următoare:

1. modelul producătorului sau numele de cod al dispozitivului, dacă este unic pentru produs;
2. un format exact al versiunii produsului sau un prefix strict ancorat;
3. o combinație de câmpuri independente din datele de compilare;
4. un alias general pentru SoC sau pentru platforma de referință, doar ca soluție de compatibilitate aleasă în mod deliberat.

Acordă fiecărui grup cu potrivire exactă o prioritate a ramurii mai mare decât alternativei generale. ha-paneld compară mai întâi prioritatea grupului potrivit, apoi pe cea a profilului. Dacă profilurile incluse rămân la egalitate, alege Generic ca opțiune sigură. Prioritățile reproduc ordinea deliberată a ramurilor. Amprenta trebuie să rămână precisă.

Reviziile comunității și cele importate nu participă niciodată la identificarea automată nativă a panoului, chiar dacă se potrivesc exact. Potrivirea îl ajută pe administrator să evalueze fișierul. În fluxul separat al panoului, numai activarea explicită fixează revizia locală și amprenta hash exacte. Un panou gestionat urmează profilul care i-a fost atribuit din bibliotecă sau profilul implicit comun care i se aplică.

Pentru o diferență acceptată în aceeași familie hardware, cum ar fi o etichetă de produs sau o regulă de densitate, folosește un câmp de strategie denumit și definit de nucleu. Formatul nu are un limbaj general de expresii și nu permite modificarea arbitrară a variantelor. Scara, polaritatea și comportamentul binar sau pe interval al proximității sunt excluse în mod deliberat din strategiile de profil. Profilul poate include o calibrare măsurată în `sensors.proximity_calibration`, în funcție de verificările sursei efectuate în timpul funcționării. Folosește profiluri separate când strategiile disponibile nu pot descrie o diferență reală de achiziție a datelor, de driver, de limite ale privilegiilor sau de recuperare.

<a id="authority-standard-android-and-privileged-routes"></a>

## Privilegii: Android standard și căi de acces privilegiat

Profilurile descriu mecanisme posibile. Verificările în timpul funcționării stabilesc dacă panoul le poate folosi.

<a id="standard-android"></a>

### Android standard

Începe aici. Afișarea tabloului de bord, asocierea cu Panel Assistant, senzorii Android obișnuiți, reglarea luminozității, sunetul, navigarea și interfața web locală nu cer acces root. Pentru un profil nou, verifică mai întâi identitatea și funcționarea cu Android standard, apoi adaugă eventual un driver privilegiat.

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### Acces root de la producător sau serviciul auxiliar ha-paneld

Un driver compilat poate avea nevoie de o cale funcțională prin `su` oferită de producător sau de serviciul auxiliar cu acces root al ha-paneld, instalat separat. Declararea cerinței nu creează calea respectivă, nu instalează serviciul și nu îi extinde lista de operațiuni permise. Serviciul auxiliar acceptă doar comenzi compilate, cu limite definite, și autentifică celălalt capăt al conexiunii. Profilul îi transmite parametri validați pentru aceste comenzi, niciodată textul comenzilor.

Nu recomanda obținerea accesului root pe un dispozitiv livrat fără root doar pentru a satisface cerințele unui profil. Documentează exact funcțiile care rămân disponibile. Consultă [Acces root](/ro/hardware/guides/root-access/) (în engleză) pentru aspectele legate de hardware.

<a id="updating-an-installed-profile"></a>

## Actualizarea unui profil instalat

Versiunea conținutului profilului și versiunea schemei documentului au roluri diferite. Mărește versiunea profilului când se schimbă informațiile despre hardware sau comportamentul acestuia. Versiunea schemei se schimbă numai când ha-paneld modifică limbajul documentului.

Înainte de a salva o actualizare, compar-o cu revizia activă și citește raportul de compatibilitate. Pentru un profil partajat în editorul versiunii de dezvoltare 1.1, verifică modificarea înainte de salvare, deoarece panourile cărora le este atribuit pot trece automat la noua revizie. După o actualizare, ha-paneld validează din nou profilurile instalate înainte de a le folosi. Un fișier care necesită un nucleu mai nou, un driver indisponibil sau o schemă viitoare neacceptată nu poate deveni activ.

Tratează ca semnificativă pentru comportament orice modificare a identificării, unui driver privilegiat, unei căi, unei variante de firmware, stării dorite pentru pachete, selecției unei rețete sau a unui pachet de actualizare gestionat de nucleu, chiar dacă diferența din YAML este mică. Repetă etapele de testare relevante și mărește versiunea profilului.

<a id="next-steps"></a>

## Pașii următori

- [Formatul profilurilor și compatibilitatea](/ro/reference/profiles/format/) (în engleză)
- [Testare și depanare](/ro/reference/profiles/testing/) (în engleză)
- [Distribuirea profilurilor și contribuții](/ro/reference/profiles/sharing/) (în engleză)
- [Arhitectura profilurilor de dispozitiv](/ro/reference/profiles/architecture/) (în engleză)
- [Modelul de securitate](/ro/reference/security/)
- [Hardware-ul panourilor](/ro/hardware/)
