---
title: Testarea și depanarea profilurilor
description: Cum verifici în etape un profil pe hardware real, ce dovezi păstrezi și cum recuperezi panoul dacă revizia propusă nu funcționează.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Un fișier YAML valid nu este încă un profil verificat pe hardware. Validarea arată că structura documentului poate fi interpretată în siguranță de ha-paneld. Testele în etape arată dacă informațiile și driverele alese corespund panoului fizic.

<a id="before-activation"></a>

## Înainte de activare

Asigură-te că cineva se află lângă panou, îl poate vedea și îl poate atinge ori de câte ori profilul propus afectează alimentarea ecranului, capturarea intrărilor, LED-urile, releele, lansatoarele, pachetele sau hardware-ul care necesită privilegii. Nu reporni, nu dezinstala aplicația și nu rescrie firmware-ul unui panou de la distanță ca parte a testării profilului. Nu reporni de la distanță un panou blocat cu PIN. Criptarea Android la nivel de fișier poate împiedica pornirea ha-paneld înainte de deblocare.

Confirmă că revizia activă funcționează și verifică destinația de recuperare înainte să pregătești schimbarea. În versiunea publicată 1.0 a aplicației panoului, folosește pagina separată <span lang="en">**Profile**</span> (Profil). Cu versiunile de dezvoltare Panel Assistant 1.1 compatibile, deschide **Toate panourile** → **Profiluri**, alege panoul la **Instrumente pentru panou**, apoi deschide **Recuperare**. Exportă sau păstrează conținutul YAML exact al reviziei active și al reviziei propuse. Înainte de a testa comportamentul ecranului, verifică dacă poți ajunge în continuare la panou din interfața locală de administrare și dacă este configurat un tablou de bord obișnuit.

<a id="staged-test-sequence"></a>

## Testarea în etape

<a id="stage-1-identity-and-matching-only"></a>

### Etapa 1: doar identitatea și potrivirea

Începe cu metadatele, cerințele și regulile de identificare exacte. Lasă hardware-ul opțional nedeclarat. În pagina <span lang="en">**Profile**</span> din 1.0, importă și validează fără activare. În editorul versiunii de dezvoltare 1.1, alege panoul țintă la **Verifică pe** și selectează **Verifică** pentru a valida și compara pe acel panou conținutul YAML nesalvat. Verifică dacă se potrivește amprenta dorită și sunt respinse amprentele asemănătoare, mai ales la panourile care folosesc același model de referință Rockchip. Dacă un profil are și o regulă generală de rezervă, dă acelui grup o prioritate mai mică și testează cazul în care regula exactă a altui profil trebuie să câștige.

Activează mai întâi această revizie minimă. În 1.0, salvează o revizie locală inactivă înainte de activare. În fluxul gestionat din versiunea de dezvoltare 1.1, salvează un profil independent înainte de a-l atribui panoului de test. Salvarea modificărilor unui profil partajat poate actualiza panourile care îl urmăresc. Confirmă că serviciul revine, că rulează revizia dorită, că funcțiile sigure oferite de Generic încă funcționează și că revenirea restaurează revizia anterioară. Verifică atribuirea centrală sau profilul implicit aplicabil înainte să te bazezi pe păstrarea reviziei recuperate pe un panou gestionat.

<a id="stage-2-standard-android-capabilities"></a>

### Etapa 2: funcții Android standard

Adaugă informații descriptive despre ecran și senzori, precum și mecanisme Android obișnuite. Verifică luminozitatea, sunetul, navigarea, randarea tabloului de bord, senzorii de lumină și proximitate expuși de Android și raportul funcțiilor. Profilul trebuie să continue să funcționeze în siguranță cu funcții reduse dacă Android nu expune un senzor opțional.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etapa 3: candidați din observații pasive și dovezi obținute numai prin citire

Adaugă căi candidate sau variante de firmware susținute de datele de diagnostic pasive. Compară în diagnostic rezultatul declarat cu cel observat în timpul funcționării. Prezența unui driver compilat sau a unui nume de nod în firmware nu este suficientă. Panoul țintă trebuie să expună interfața în timpul funcționării și să permită accesul la ea.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etapa 4: câte o comandă hardware vizibilă utilizatorului

Testează câte un mecanism pentru LED, buton, releu sau ecran în fiecare revizie. Asigură-te că rezultatul fizic poate fi observat și păstrează o cale de recuperare independentă de noua comandă. Pentru un mecanism de stingere a ecranului, verifică mai întâi că panoul se trezește la o acțiune locală, cum ar fi o atingere sau apăsarea unui buton fizic. Abia apoi te poți baza pe Home Assistant sau pe proximitate. ha-paneld nu trebuie să lase panoul cu ecranul stins și fără răspuns.

Pentru dispozitivele de intrare, confirmă nodul de evenimente, tipul, codul, comportamentul la apăsare și eliberare și dacă preluarea exclusivă a intrării împiedică o acțiune esențială în Android. Nu prelua exclusiv o intrare pentru alimentare sau navigare doar pentru că numărul evenimentului pare plauzibil.

Pentru relee și hardware conectat la rețeaua electrică, folosește o sarcină de test sigură electric, cu supraveghere fizică. Verifică atât pornirea, cât și oprirea. Prezența unor noduri sysfs care par a indica relee nu dovedește singură existența unui releu fizic.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etapa 5: comportament care depinde de privilegii

Testează o cale privilegiată declarată abia după ce calea standard funcționează. Verifică privilegiile efectiv disponibile separat de declarația din profil.

Un driver care folosește root sau serviciul auxiliar trebuie să rămână limitat la operațiunea compilată și la parametrii validați. Testează drept cazuri normale de eșec lipsa serviciului auxiliar, refuzul accesului la `su`, un nod inaccesibil și date citite într-un format nevalid.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etapa 6: repornire, actualizare și recuperare

Repornește ha-paneld prin fluxul de activare a profilului. Testează apoi o repornire obișnuită a dispozitivului numai pe hardware supravegheat fizic și numai dacă repornirea este sigură și din celelalte puncte de vedere. Confirmă că revine revizia selectată, că pierderea privilegiilor este raportată și că interfața de administrare rămâne disponibilă dacă verificarea unui driver eșuează.

Previzualizează un profil propus deliberat nevalid sau incompatibil și confirmă că fluxul obișnuit nu îl poate activa. În 1.0, validarea din previzualizarea nativă trebuie să reușească înainte de <span lang="en">**Save revision**</span> (Salvează revizia). În editorul de dezvoltare 1.1, folosește **Verifică** pe panoul țintă înainte de a salva sau atribui. Într-un punct de test din mediul de dezvoltare, verifică și cazul în care o revizie deja instalată devine incompatibilă după actualizarea nucleului. Confirmă revenirea automată la ultima revizie cunoscută ca funcțională. Verifică dacă schimbarea funcțiilor elimină din Home Assistant entitățile vechi publicate prin detectare, pe lângă adăugarea celor noi.

<a id="what-to-record"></a>

## Ce date să păstrezi

Pentru fiecare funcție testată, sunt utile:

- producătorul, modelul panoului și șirul exact al versiunii de produs Android;
- ID-ul, versiunea, revizia și amprenta hash a conținutului profilului;
- versiunea ha-paneld;
- versiunea Android și ABI-ul;
- calea de acces efectiv disponibilă: Android standard, serviciul auxiliar, `su` de la producător sau alternativa declarată explicit;
- observațiile din diagnosticul pasiv care susțin alegerea driverului;
- rezultatul fizic observat și rezultatul recuperării;
- versiunile de firmware testate și versiunile importante netestate;
- orice funcție care lipsește, este refuzată sau funcționează cu limitări.

Nu publica adresele sau ID-urile panourilor, detaliile Wi-Fi, datele de autentificare MQTT, adresele URL sau jetoanele Home Assistant, conținutul tablourilor de bord ori datele private ale pachetelor sau aplicațiilor.

<a id="troubleshooting"></a>

## Depanare

<a id="the-yaml-will-not-import"></a>

### Fișierul YAML nu poate fi importat

Consultă calea câmpului, linia și coloana din mesajul de eroare. Cauzele obișnuite sunt cheile duplicate, indentarea, un câmp necunoscut, o valoare scalară de tip greșit, o valoare de enumerare sau un ID de driver neacceptat ori un document creat pentru o schemă mai nouă. Nu ascunde un câmp necunoscut mutându-l în altă secțiune. Validează documentul cu schema și catalogul de drivere ale panoului țintă.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Validarea cere un nucleu mai nou sau semnalează un driver lipsă

Versiunea ha-paneld prezentă nu poate interpreta în siguranță comportamentul cerut. Actualizează ha-paneld la o versiune compatibilă sau modifică profilul ca să folosească doar mecanismele de care are nevoie. Instalarea serviciului auxiliar sau acordarea accesului root nu poate adăuga un driver necompilat în aplicație.

<a id="the-profile-does-not-match"></a>

### Profilul nu se potrivește

Compară exact amprenta din schiță cu regula de identificare, inclusiv punctuația folosită de producător și formatul versiunii produsului. Preferă corectarea unei reguli precise în loc să adaugi un alias SoC larg. Când profilurile incluse au priorități egale, se alege Generic ca soluție sigură. Corectează dovezile și ordinea deliberată a regulilor exacte înaintea celor de rezervă. O revizie locală sau a comunității trebuie totuși selectată explicit, indiferent de prioritatea potrivirii.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilul este valid, dar o funcție rămâne indisponibilă

Validarea confirmă declarația și parametrii. Disponibilitatea hardware trebuie verificată separat. Verifică pe panou rezultatul probei în timpul funcționării și privilegiile disponibile. Este posibil ca nodul să lipsească din firmware, SELinux să refuze accesul aplicației, o cale privilegiată declarată să fie indisponibilă sau modelul comercial să nu includă hardware prezent pe o variantă înrudită.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Activarea rămâne în așteptare, iar pagina se deconectează

Este normal să se întrerupă temporar conexiunea cât timp serviciul repornește. Pagina <span lang="en">**Profile**</span> din versiunea publicată 1.0 interoghează starea și catalogul. Reconectează-te la același panou și confirmă dacă revizia propusă a devenit activă, a rămas puțin timp în așteptare sau a fost înlocuită prin revenire automată. În editorul de dezvoltare 1.1, verifică versiunea raportată ca fiind în execuție după reconectarea panoului. Salvarea atribuirii nu confirmă singură activarea.

<a id="the-candidate-auto-rolled-back"></a>

### Panoul a revenit automat la revizia anterioară

Păstrează activă ultima revizie cunoscută ca funcțională. Pe un panou gestionat central, verifică dacă atribuirea sau profilul implicit comun are prioritate față de recuperare ori poate împiedica o acțiune de recuperare. Exportă sau păstrează revizia care a eșuat și inspectează diagnosticul de activare înainte de a o edita ca revizie nouă. Nu reactiva în mod repetat aceiași octeți. Limitează modificarea la o singură funcție, confirmă cerințele și privilegiile, apoi testează din nou.

<a id="a-save-preview-or-activation-is-stale"></a>

### Previzualizarea pentru salvare sau activarea nu mai este actuală

În pagina <span lang="en">**Profile**</span> din 1.0, validează din nou conținutul YAML nemodificat dacă previzualizarea a expirat, apoi reîncearcă <span lang="en">**Save revision**</span>. Salvarea nativă folosește un jeton de unică folosință, cu valabilitate scurtă, legat de octeții exacți ai conținutului YAML. Dacă activarea semnalează că revizia catalogului s-a schimbat, reîncarcă-l, compară din nou și reîncearcă activarea reviziei exacte pe care ai inspectat-o. În editorul de dezvoltare 1.1, dacă altcineva a actualizat revizia partajată, reîncarcă și compară din nou sau folosește **Editează o copie** pentru a păstra schița ca profil independent.

<a id="the-local-profile-catalogue-is-full"></a>

### Catalogul de profiluri locale este plin

Exportă reviziile de care mai ai nevoie, apoi șterge reviziile locale inactive depășite. Catalogul limitează în mod deliberat numărul total de revizii, numărul de revizii cu același ID de profil și numărul total de octeți YAML. Revizia activă, cea în așteptare și ultima cunoscută ca funcțională nu pot fi șterse. Activează și verifică un înlocuitor înainte de a renunța la o destinație de revenire protejată.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant afișează încă o entitate eliminată

Lasă aplicația repornită a panoului să se reconecteze, ca eliminarea să ajungă la Home Assistant. Dacă panoul este deconectat, modificarea nu poate ajunge încă la Home Assistant. Confirmă că panoul este conectat înainte să ștergi manual entitățile.

<a id="the-panel-is-dark-or-unresponsive"></a>

### Ecranul este stins sau panoul nu răspunde

Folosește imediat calea de recuperare locală stabilită și întrerupe experimentele cu profiluri. Restabilește luminozitatea sau iluminarea de fundal și ultimul profil cunoscut ca funcțional. Un profil care poate stinge ecranul fără a permite trezirea panoului nu este acceptabil, chiar dacă trezirea de la distanță prin Home Assistant funcționează în cazul obișnuit.
