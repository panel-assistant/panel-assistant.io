---
title: Arhitectura profilurilor de dispozitiv
description: Cum stabilește aplicația un singur profil imuabil pe durata funcționării serviciului, cum identifică panourile și cum separă informațiile hardware de driverele compilate.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Fiecare panou acceptat are un profil de referință care declară tot ce face ha-paneld în mod specific pentru acel hardware. Modulele funcționale generice folosesc profilul selectat, fără să încorporeze căi sau particularități hardware. Astfel, profilul este sursa unică de informații despre ce face ha-paneld pentru acel panou.

Profilurile sunt documente YAML cu versiune, încărcate în timpul funcționării. ha-paneld include profiluri imuabile pentru hardware-ul întreținut de proiect. Administratorii pot consulta profiluri, crea copii, importa și activa revizii locale fără a recompila aplicația Android. Ambele surse folosesc același analizor, același validator, aceleași reguli de identificare și același catalog de drivere compilate. Fișierul YAML păstrează toate informațiile hardware despre un panou într-un singur loc, independent de ciclul de lansare al aplicației. Driverele compilate implementează fiecare funcție.

Pentru crearea profilurilor, consultă [Profiluri de panou în timpul funcționării](/ro/reference/profiles/). Pentru modelul documentului, consultă [Formatul profilurilor și compatibilitatea](/ro/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Profiluri și drivere

Un profil descrie caracteristicile hardware și alege mecanismele. Un driver implementează un mecanism.

- **Profil**. Identitatea panoului, reguli de amprentă, strategii denumite pentru firmware sau model, funcții candidate, parametri tipizați ai driverelor, metadate despre ecran, senzori și SoC, linkuri informative, recomandări de actualizare și indicații de acces.
- **Driver**. Cod compilat care verifică sau folosește un API Android, un nod de dispozitiv, o clasă sysfs, o comandă a serviciului auxiliar sau alt mecanism cu domeniu limitat.

Separarea stabilește o limită de securitate și întreținere. Un profil importat poate selecta numai drivere cunoscute de nucleul în execuție. Nu poate conține cod executabil, comenzi shell, operațiuni ale serviciului auxiliar, biblioteci native, date pentru apeluri ioctl sau un protocol nou. Linkurile HTTPS către produs și referințe sunt doar afișate. Aplicația nu preia conținutul lor și nu le interpretează ca instrucțiuni de configurare. Un mecanism nou trebuie implementat și publicat prin procesul obișnuit ha-paneld. Odată ce mecanismul intră în catalog, alte panouri îl pot selecta în YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Un singur profil pentru durata de funcționare a serviciului

Serviciul din prim-plan stabilește profilul o dată, la pornire, apoi furnizează același rezultat imuabil senzorilor, controlerelor hardware, interfeței web și entităților Panel Assistant. Activarea are deci loc odată cu repornirea. Înlocuirea câmpurilor în timpul funcționării ar face ca anumite controlere, ascultătoare evdev și entități Home Assistant să folosească informații diferite despre același panou.

Activarea nativă, disponibilă în pagina separată <span lang="en">**Profile**</span> (Profil) din versiunea publicată 1.0, urmează acești pași:

1. Analizează și validează conținutul YAML tratat ca nefiind de încredere, fără a schimba starea în execuție.
2. Afișează amprenta hash exactă a reviziei propuse, compatibilitatea, rezultatul potrivirii, riscurile și diferențele față de revizia activă.
3. Salvează o revizie imuabilă, inactivă. Salvarea sau importul nu schimbă singure selecția.
4. La activarea explicită, înregistrează revizia exactă dorită și generația, trimite răspunsul HTTP, apoi repornește serviciul.
5. Stabilește profilul și creează toate controlerele folosind acea revizie.
6. Marchează activarea ca reușită abia când pornirea ajunge la punctul de verificare necesar.
7. Dacă stabilirea profilului sau pornirea eșuează ori serviciul nu pornește, selectează ultima revizie cunoscută ca funcțională și repornește în condiții sigure.

La pasul 4, răspunsul HTTP este trimis _înainte_ de repornire, ca solicitantul să primească rezultatul înainte să piardă conexiunea.

Aplicația păstrează administrarea locală disponibilă și la eșecul profilului. Când niciun profil instalat specific panoului nu poate rula, ha-paneld selectează de obicei profilul de rezervă inclus `generic.yaml`. Dacă și acesta lipsește sau este corupt, o configurație de urgență fără funcții hardware menține accesul la administrarea locală fără a declara suport hardware neconfirmat.

Cu versiunile de dezvoltare Panel Assistant 1.1 compatibile, Home Assistant găzduiește biblioteca de profiluri gestionate. **Verifică** previzualizează conținutul YAML nesalvat pe panoul selectat. **Salvează profilul** stochează o revizie în bibliotecă și poate actualiza revizia urmărită de panourile cărora le este atribuită. O atribuire specifică panoului are prioritate față de profilul implicit partajat pentru tipul respectiv. Trimiterea trece în continuare prin validarea pe panou și activarea prin repornire. **Recuperare** este separată de bibliotecă, iar o atribuire centrală sau politica de selectare a profilului implicit poate avea prioritate față de o acțiune de recuperare ori o poate împiedica.

<a id="sources-and-immutability"></a>

## Surse și imutabilitate

Reviziile incluse se află în APK și nu pot fi editate sau șterse. Editarea creează o copie locală completă, astfel încât fișierul local să nu depindă de o stare internă modificabilă a copiei incluse. Fișierele incluse se află în depozitul ha-paneld, la [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

Pe panou, reviziile importate sunt stocate după ID-ul stabil al profilului și amprenta SHA-256 cu litere mici a conținutului YAML exact. Jetoanele de previzualizare leagă importul nativ de octeții inspectați. Generația catalogului nativ împiedică o operațiune bazată pe date vechi să selecteze altă revizie după ce un administrator a modificat catalogul.

Panoul selectează fie o revizie fixată explicit, fie rezultatul potrivirii automate. Salvarea unei revizii inactive pe panou nu schimbă selecția.

<a id="matching"></a>

## Potrivirea profilului

Potrivirea automată se bazează exclusiv pe date imuabile din compilare: modelul și dispozitivul Android, proprietatea producătorului pentru versiunea produsului și ID-ul de afișare al versiunii compilate Android (`ro.build.display.id`, folosit ca `build_display` în profilul YAML). Nu verifică sysfs și nu rulează comenzi privilegiate.

Identitățile exacte ale produselor din profilurile incluse se evaluează înaintea soluțiilor de rezervă pentru platforme de referință precum `px30`, `rk3326`, `rk3566` și `rk3576`, deoarece producători fără legătură pot folosi același SoC. Se compară mai întâi cea mai mare prioritate a grupurilor potrivite, apoi prioritatea profilului. La egalitate exactă se alege în siguranță profilul inclus Generic sau configurația de urgență fără funcții hardware dacă fișierul lipsește. Cele două niveluri permit aceluiași profil să aibă o identitate exactă și o opțiune generală de compatibilitate cu prioritate mai mică, fără ca regula lui generală să învingă regula exactă pentru alt produs. Regulile profilurilor locale și ale comunității sunt dovezi pentru previzualizare și nu intră în selecția automată. O revizie locală poate înlocui detectarea profilurilor incluse numai prin activare explicită. Odată fixată, panoul păstrează acea revizie exactă, indiferent de importurile ulterioare.

Ordinea de selecție este:

1. folosește revizia fixată explicit, dacă există;
2. altfel, citește datele imuabile din compilare și adună profilurile incluse care se potrivesc prin identitatea exactă a produsului sau prin regula de rezervă pentru platforma de referință;
3. ordonează candidații după cea mai mare prioritate a grupului potrivit, apoi după prioritatea profilului;
4. alege profilul inclus `generic.yaml` dacă nu se potrivește nimic sau dacă primii candidați sunt la egalitate exactă;
5. alege configurația de urgență fără funcții hardware dacă profilul inclus Generic lipsește sau este nevalid.

În caz de incertitudine, selecția trece la Generic și apoi la configurația de urgență, fără a presupune ce hardware există.

Strategiile denumite și definite de nucleu pot deduce din aceleași date un număr mic de valori limitate, de exemplu o variantă de produs care schimbă eticheta modelului sau densitatea recomandată. Schema nu are scripturi generale, expresii arbitrare sau o secțiune de modificări condiționate. Profilurile pot include măsurători de calibrare a proximității, inclusiv observații în lipsa unui obiect apropiat, observații la distanță mică și un model validat al gestului cu mâna. Aplicația verifică în continuare sursa în timpul funcționării înainte să o folosească.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Verificarea funcțiilor declarate

Profilul declară **funcții candidate și particularități**. Driverul verifică în timpul funcționării ori de câte ori platforma oferă o probă fiabilă. Profilul indică unde sau cum să caute, iar proba stabilește dacă interfața există și este accesibilă.

Unele date nu pot fi descoperite generic și rămân declarate explicit în profil: modelul SoC și clasa nucleelor CPU, un nod separat pentru iluminarea butoanelor, o asociere a butoanelor evdev, comportamentul senzorilor specific firmware-ului, densitatea fizică a ecranului sau ID-ul unui pachet de actualizare verificat, gestionat de nucleu. Adresa URL, versiunea și amprenta hash a semnatarului sunt compilate în nucleu. Fișierul YAML nu le furnizează. Când distribui profilul, trebuie să susții aceste informații cu dovezi și să indici compatibilitatea.

Consecințe:

- **Generic este conservator.** Pot fi observați senzorii Android standard, regulatorii CPU disponibili și alte căi sigure. Releele, butoanele evdev, radiourile producătorului, cipurile pentru temperatură și umiditate, pachetele de actualizare și căile privilegiate rămân absente până când un profil verificat le declară.
- **Declarația nu acordă privilegii.** Un driver care necesită root rămâne indisponibil dacă verificările efective pentru `su` sau serviciul auxiliar eșuează.
- **Funcțiile indisponibile sunt raportate ca atare.** Interfața și diagnosticul disting declarația din profil, disponibilitatea efectivă și lipsa unei căi privilegiate.
- **Profilul nu extinde niciodată protocolul auxiliar.** Comenzile root și ale serviciului auxiliar sunt compilate, autentificate, limitate la lista permisă și la operațiunile definite, independent de YAML.

<a id="generic-passive-draft"></a>

## Schița pasivă din Generic

Un panou nerecunoscut poate exporta o schiță bazată numai pe dovezi pasive. Generarea citește amprenta imuabilă și un set limitat de observații Android. Nu trebuie să scrie în hardware, să modifice setări, să execute `su`, să apeleze serviciul auxiliar sau să facă probe active de explorare.

Schița conține intenționat valori necunoscute sau de completat (TODO). Ea oferă autorului din comunitate un punct de plecare sigur și reproductibil, fără a prezenta nume de fișiere și afirmații comerciale drept funcții certe. Consultă [Pornirea de la Generic](/ro/reference/profiles/#starting-from-generic).

<a id="schema-and-compatibility"></a>

## Schemă și compatibilitate

Descriptorul schemei și catalogul de drivere sunt contracte tipizate furnizate în timpul funcționării și folosite la validare. Pagina separată <span lang="en">**Profile**</span> din 1.0 afișează aceste informații. În editorul de dezvoltare 1.1, panoul selectat furnizează schema și validează conținutul YAML. Câmpurile obișnuite pe care schema nu le recunoaște duc la eroare de validare, ID-urile obligatorii de driver și de rețetă trebuie să existe în nucleul în execuție, iar schema 2 este singurul format acceptat. Reviziile stocate cu schema 1 pot fi încă identificate, exportate și șterse, dar nu pot fi activate sau folosite ca destinații de revenire.

Versiunea conținutului profilului este independentă de schema documentului. Profilurile instalate sunt validate din nou după actualizarea aplicației, iar o revizie locală incompatibilă nu poate înlocui un profil activ funcțional.

<a id="risks-highlighted-before-import"></a>

## Riscuri evidențiate înainte de import

Validarea evidențiază comportamentele cu efecte neobișnuit de importante separat de metadatele obișnuite. Previzualizarea indică rutele controlate prin root, scrierile către relee sau GPIO, citirea și preluarea exclusivă a intrărilor evdev, recomandările de dezactivare a pachetelor, metadatele vechi pentru pachetele WebView și profilurile locale care înlocuiesc o potrivire cu un profil inclus. Aceste indicații cer verificare și nu acordă permisiuni. Activarea necesită confirmarea reviziei exacte, iar fiecare driver validează în continuare propriii parametri și verifică disponibilitatea pe panou.

:::note
Pentru limitele de încredere în timpul funcționării la importul profilurilor, serviciul auxiliar cu acces root, `su` și accesul HTTP din LAN, vezi [Modelul de securitate](/ro/reference/security/).
:::
