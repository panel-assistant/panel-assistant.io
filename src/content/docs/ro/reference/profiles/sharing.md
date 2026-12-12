---
title: Distribuirea profilurilor și contribuții
description: Cum pregătești, verifici și distribui în siguranță un profil de panou al comunității și ce condiții trebuie să îndeplinească pentru a fi inclus în aplicație.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Profilurile încărcate în timpul funcționării permit distribuirea suportului pentru panouri fără ca fiecare utilizator să compileze ha-paneld. Un fișier distribuit astfel nu beneficiază automat de suport oficial. Lasă loc pentru experimentele comunității și arată clar proveniența, dovezile și nivelul de maturitate.

<a id="community-and-curated-profiles"></a>

## Profilurile comunității și profilurile incluse în aplicație

Un **profil al comunității** este creat și distribuit independent, apoi instalat în mod deliberat de un administrator al panoului. Poate folosi întreaga schemă publică de profiluri și întregul catalog de drivere compilate. Prezența lui într-un tichet, pe un forum sau într-un depozit terț nu reprezintă o garanție de suport sau securitate din partea proiectului.

Un **profil inclus și întreținut de proiect** este distribuit cu ha-paneld. Rămâne imuabil în aplicația instalată și urmează standardele proiectului pentru lansare, verificare, testare și documentare. Utilizatorii îl pot exporta sau pot crea o copie locală pentru editare. Modificările locale nu schimbă sursa inclusă în aplicație.

Includerea unui profil al comunității este o decizie separată. Popularitatea sau o schemă validă nu sunt suficiente. Regulile de identificare, datele hardware care nu pot fi verificate direct, căile privilegiate, versiunile de firmware acoperite și funcționarea sigură cu funcții reduse au nevoie de dovezi verificabile.

<a id="metadata-and-provenance"></a>

## Metadate și proveniență

Completează metadatele profilului înainte de a-l distribui:

- ID stabil și versiunea conținutului profilului;
- familia sau modelul panoului, într-o formă ușor de citit;
- autorul sau organizația care îl întreține;
- sursa sau pagina principală unde sunt păstrate actualizările și dovezile;
- linkuri opționale către produs, producător, comunitate sau referințe, afișate împreună cu numele gazdei de destinație;
- o licență care permite redistribuirea;
- nivelul de maturitate, cum ar fi ciornă, experimental sau verificat;
- modelele, versiunile Android și firmware-ul exact pe care le-ai testat;
- variantele importante care nu au fost testate;
- limitările, funcțiile reduse și indicațiile de recuperare;
- referințele pentru datele hardware care nu pot fi verificate în timpul funcționării.

Alege **draft** (ciornă) când fișierul este generat în principal din Generic sau din informații despre firmware ori listări comerciale. Alege **experimental** când profilul a fost activat pe hardware, dar comenzi importante sau variante de firmware rămân neverificate. Alege **verified** (verificat) numai când comportamentul declarat a fost testat pe hardware-ul indicat și există dovezi despre revenire și recuperare. Aceste etichete descriu dovezile. Ele nu reprezintă încredere acordată prin semnarea codului.

Notează presupunerile ca limitări. De exemplu, un driver pentru un senzor prezent în configurația nucleului nu dovedește că senzorul este montat, conectat, expus de Android sau accesibil din ha-paneld.

Linkurile profilului ajută la navigare și nu au rol executabil sau de aprobare. Trebuie să folosească HTTPS și sunt deschise numai când administratorul le selectează. ha-paneld nu preia din ele imagini, metadate, scripturi sau actualizări de profil. Folosește `metadata.source` pentru pagina de referință a profilului și `metadata.links` pentru pagini suplimentare despre produs, producător sau documentația tehnică, precum și pentru Wikipedia ori depozite de cod.

<a id="what-to-share"></a>

## Ce să distribui

Un pachet util pentru un profil al comunității conține de obicei:

1. revizia YAML exportată;
2. un README scurt sau o postare care indică hardware-ul și firmware-ul testat;
3. date de diagnostic pasive, fără informații sensibile;
4. rezultatele testelor în etape din [Testare și depanare](/ro/reference/profiles/testing/);
5. linkuri către sursele datelor care nu sunt evidente;
6. pașii cunoscuți de recuperare și limitările.

Nu include în profil fișiere APK, biblioteci native, scripturi shell, imagini binare de firmware, date de autentificare sau arhive de diagnostic private. Dacă este necesar un driver nou, contribuie separat la ha-paneld. Profilul îl poate declara ca necesar după ce implementarea este disponibilă într-o versiune publicată a nucleului.

<a id="safe-exchange"></a>

## Distribuire în siguranță

Verifică profilul ca pe o configurație care poate avea efecte asupra hardware-ului:

- citește regulile de identificare și asigură-te că disting produsul tău, nu doar SoC-ul;
- verifică fiecare driver și privilegiile pe care le cere;
- verifică căile din sistemul de fișiere și căile către dispozitive, recomandările pentru pachete și ID-urile pachetelor de actualizare gestionate de nucleu;
- verifică autorul, sursa, licența și amprenta hash a fișierului obținută de la cel care îl publică;
- previzualizează, validează și compară profilul cu revizia activă pe panoul țintă înainte de a-l salva sau atribui;
- în pagina <span lang="en">**Profile**</span> (Profil) din versiunea publicată 1.0, salvează local și activează numai revizia exactă pe care ai verificat-o;
- cu versiunile de dezvoltare Panel Assistant 1.1 compatibile, folosește **Toate panourile** → **Profiluri**, alege panoul țintă la **Verifică pe**, apoi selectează **Verifică**. **Salvează profilul** stochează conținutul în bibliotecă. Salvarea unei actualizări a unui profil partajat poate actualiza automat panourile cărora le este atribuit, inclusiv pe cele deconectate, după reconectare. Pentru primul test, cu cineva lângă panou, folosește un profil independent și o atribuire explicită către un singur panou;
- păstrează o revizie de revenire cunoscută ca funcțională și asigură-te că atribuirea gestionată sau valoarea implicită permite recuperarea dorită.

O semnătură publicată separat de autor poate ajuta la stabilirea originii. ha-paneld nu o folosește pentru a acorda privilegii și semnătura nu ocolește validarea, verificarea privilegiilor disponibile sau confirmarea activării. Un fișier nesemnat poate fi legitim, iar unul semnat poate fi nepotrivit pentru hardware-ul tău.

<a id="privacy-and-redaction"></a>

## Confidențialitate și eliminarea datelor sensibile

Înainte de a atașa public un profil sau un raport de diagnostic, elimină:

- numele și ID-urile panourilor și numele camerelor;
- adresele IP, MAC și IPv6 rutabile global;
- SSID-urile Wi-Fi și datele de autentificare;
- numele gazdelor MQTT, numele de utilizator și parolele;
- adresele URL, jetoanele, stările entităților și conținutul tablourilor de bord Home Assistant;
- datele private ale pachetelor sau aplicațiilor;
- numerele de serie și identificatorii producătorului unici pentru un dispozitiv, cu excepția cazului în care sunt strict necesari și îi comunici în cunoștință de cauză.

Modelul și dispozitivul din datele de compilare, versiunea Android, ABI-ul, versiunea de produs a producătorului și căile hardware strict relevante sunt, de obicei, datele utile pentru identificare. Verifică raportul generat înainte de publicare chiar dacă datele sensibile au fost eliminate automat.

<a id="requirements-for-a-bundled-contribution"></a>

## Cerințe pentru includerea în aplicație

O propunere de includere ar trebui să conțină toate materialele ce însoțesc un profil al comunității, plus:

- un set de teste pentru prioritatea potrivirilor exacte față de cele generale, cu exemple care trebuie să se potrivească și cazuri asemănătoare care trebuie respinse;
- teste pentru schemă și condițiile care trebuie să rămână valabile pentru funcții în toate profilurile;
- dovezi pentru fiecare cale privilegiată, pachet de actualizare ales dintre cele gestionate de nucleu și fapt hardware care nu poate fi verificat direct;
- validare pentru fiecare familie de firmware declarată ori variante și limitări explicite unde acoperirea este incompletă;
- teste supravegheate ale hardware-ului vizibil utilizatorului, verificarea revenirii și confirmarea că panoul nu rămâne cu ecranul stins și fără răspuns;
- o pagină publică despre hardware care acoperă SoC-ul, ABI-ul, ecranul, senzorii, LED-urile, releele, butoanele, radiourile, privilegiile și metoda de instalare;
- actualizarea catalogului de hardware acceptat și a ambelor liste din șabloanele de tichete pentru hardware;
- informații publice despre obținerea sau arhivarea firmware-ului când redistribuirea acestuia este legală, fără fișiere binare de firmware adăugate în depozit;
- note de versiune care arată efectul asupra configurării și dacă instalările existente necesită vreo acțiune.

Proiectul poate păstra un profil util la nivel de comunitate sau experimental până apar dovezi pe hardware fizic. Comportamentul conservator al profilului Generic este preferabil includerii unor presupuneri prezentate ca certitudini.

<a id="maintaining-a-shared-profile"></a>

## Întreținerea unui profil distribuit

Păstrează versiunile publicate imuabile. Publică o versiune nouă a conținutului profilului pentru fiecare modificare și păstrează fișierele și amprentele hash vechi, astfel încât utilizatorii să poată reproduce o instalare funcțională. Evidențiază schimbările de identificare, driver, privilegii și valori implicite. Corecțiile numai de metadate trebuie să poată fi deosebite de reviziile care schimbă comportamentul.

Testează pe cea mai veche versiune ha-paneld declarată compatibilă și validează din nou după modificări ale schemei sau driverelor nucleului. Dacă întreținerea se oprește, indică acest lucru în metadatele sursei și restrânge intervalul de firmware testat, ca să nu lași impresia că compatibilitatea este întreținută în continuare.
