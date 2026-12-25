---
title: Distribuirea și propunerea profilurilor
description: Cum distribui un profil de panou, cum îl verifici înainte de utilizare și cum îl propui pentru includerea în aplicația de panou.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Distribuie profilul tău

1. Obține textul YAML complet al versiunii pe care o distribui:
   - În 1.0, folosește **Exportă** pe pagina **Profil**.
   - În Panel Assistant 1.1, deschide profilul din **Toate panourile** → **Profiluri** și copiază tot textul.
2. [Completează metadatele](#metadata-to-fill-in).
3. Scrie un README scurt sau o postare în care indici hardware-ul și firmware-ul testate.
4. Adaugă [rezultatele testelor în etape](/ro/reference/profiles/testing/) și datele de diagnostic pasiv din care ai eliminat informațiile sensibile. Vezi [ce să consemnezi](/ro/reference/profiles/testing/#what-to-record).
5. [Elimină datele private](#privacy-and-redaction) din fiecare fișier înainte de publicare.

Nu include în profil fișiere APK, biblioteci native, scripturi shell, imagini binare de firmware, date de autentificare sau arhive de diagnostic private. Propune separat un driver nou pentru ha-paneld, aplicația de panou. Profilul îl poate declara ca necesar după ce acesta este inclus într-o versiune publicată.

<a id="privacy-and-redaction"></a>

## Confidențialitate și eliminarea datelor sensibile

Elimină:

- numele și ID-urile panourilor și numele camerelor;
- adresele IP, inclusiv adresele IPv6 publice, și adresele MAC;
- SSID-urile Wi-Fi sau datele de autentificare;
- numele gazdelor MQTT, numele de utilizator și parolele;
- adresele URL, jetoanele, stările entităților și conținutul tablourilor de bord Home Assistant;
- datele private ale pachetelor sau aplicațiilor;
- numerele de serie sau identificatorii atribuiți de producător unui singur dispozitiv, cu excepția cazului în care sunt strict necesari și îi comunici în cunoștință de cauză.

Păstrează modelul și dispozitivul din datele de compilare, versiunea Android, ABI-ul, versiunea produsului indicată de producător și căile hardware. Acestea ajută de obicei la identificare. Verifică raportul înainte de publicare chiar dacă datele sensibile au fost eliminate.

<a id="check-a-profile-before-you-use-it"></a>

## Verifică un profil înainte de a-l folosi

Proiectul nu oferă suport pentru un profil și nu îl recomandă doar pentru că l-a publicat cineva. O semnătură nu arată că profilul se potrivește panoului tău. O etichetă de maturitate precum `verified` descrie dovezile obținute prin testare, nu o semnătură de încredere.

1. Verifică dacă [regulile de identificare](/ro/reference/profiles/format/#match) disting produsul tău, nu doar cipul acestuia (SoC).
2. Verifică [driverele](/ro/reference/profiles/format/#capabilities-and-compiled-drivers), privilegiile necesare, căile din sistemul de fișiere și căile către dispozitive, recomandările pentru pachete și ID-urile artefactelor de actualizare gestionate de nucleu.
3. Verifică autorul, sursa, licența și amprenta hash a fișierului furnizată de cel care îl publică.
4. Păstrează o revizie despre care știi că funcționează și asigură-te că o atribuire gestionată sau o valoare implicită îți va permite să revii la ea.
5. Previzualizează profilul, validează-l și compară-l cu revizia activă pe panoul țintă.
6. Salvează-l și folosește-l conform instrucțiunilor de mai jos, cu cineva lângă panou la primul test.

[Pașii pentru profilurile comunității](/ro/reference/profiles/community/#trying-a-community-profile-safely) arată cum să încarci fișierul și cum să revii la revizia anterioară.

**În 1.0:** pe pagina **Profil**, salvează local și activează numai revizia exactă pe care ai verificat-o.

**În Panel Assistant 1.1, cu aplicația de panou 1.1:**

1. Deschide **Toate panourile** → **Profiluri**, alege panoul țintă la **Verifică pe**, apoi selectează **Verifică**.
2. Pentru primul test, folosește **Profil nou** sau **Editează o copie**. Dacă salvezi modificările unui profil partajat, panourile cărora le este atribuit se pot actualiza automat, inclusiv cele deconectate, când se reconectează.
3. Selectează **Salvează profilul**, apoi atribuie profilul doar acelui panou.

<a id="metadata-to-fill-in"></a>

## Metadate de completat

- ID-ul stabil al profilului și versiunea conținutului profilului;
- familia și modelul panoului, într-o formă ușor de înțeles;
- autorul sau organizația care îl întreține;
- `metadata.source`: pagina principală a profilului;
- `metadata.links`: pagini opționale despre produs, producător sau comunitate ori pagini de referință;
- o licență care permite redistribuirea;
- nivelul de maturitate din tabelul de mai jos;
- modelele exacte, compilările Android și versiunile de firmware testate, precum și variantele importante netestate;
- limitările, funcționalitățile restrânse și instrucțiunile de recuperare;
- sursele datelor hardware care nu sunt evidente sau nu pot fi verificate în timpul funcționării.

Linkurile trebuie să folosească HTTPS. [Documentația formatului](/ro/reference/profiles/format/#metadata-and-requires) enumeră câmpurile exacte.

| Nivel de maturitate | Când să îl folosești                                                                                                                                                        |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`             | Fișierul se bazează în principal pe [Generic](/ro/reference/profiles/#starting-from-generic) sau pe informații din firmware ori din prezentările comerciale ale produsului. |
| `experimental`      | Profilul a rulat pe hardware, dar comenzi importante sau variante de firmware rămân neverificate.                                                                           |
| `verified`          | Comportamentul declarat a fost testat pe hardware-ul indicat și există dovezi despre revenire și recuperare.                                                                |

Notează o presupunere ca limitare, niciodată ca funcție disponibilă.

<a id="propose-a-profile-for-the-panel-app"></a>

## Propune un profil pentru aplicația de panou

Profilurile livrate împreună cu ha-paneld nu pot fi editate în aplicația instalată. Popularitatea sau un fișier valid nu sunt suficiente. Include tot ce ai [distribui](#share-your-profile), plus:

- un set de teste pentru prioritatea potrivirilor exacte față de cele generale, cu exemple care trebuie să se potrivească și cazuri asemănătoare care trebuie respinse;
- teste care acoperă schema și regulile privind funcționalitățile care trebuie respectate în toate profilurile;
- dovezi pentru fiecare cale privilegiată, fiecare artefact de actualizare selectat dintre cele gestionate de nucleu și fiecare caracteristică hardware pe care aplicația nu o poate detecta;
- dovezi că profilul trece în siguranță la o funcționare cu capacități reduse;
- validare pentru fiecare familie de firmware declarată sau indicarea explicită a variantelor ori limitărilor acolo unde acoperirea este incompletă;
- teste supravegheate ale hardware-ului vizibil utilizatorului, ale revenirii și ale comportamentului care împiedică ecranul să rămână gol;
- o pagină publică despre hardware care acoperă SoC-ul, ABI-ul, ecranul, senzorii, LED-urile, releele, butoanele, radiourile, privilegiile și metoda de instalare;
- actualizarea catalogului de hardware acceptat și a ambelor liste din șabloanele de tichete pentru hardware-ul panourilor;
- informații despre sursele publice de descărcare sau arhivele publice de firmware, dacă redistribuirea acestuia este legală, dar fără fișiere binare de firmware;
- note de versiune care arată efectul asupra configurării și ce acțiuni sunt necesare pentru instalările existente.

Un profil poate rămâne la nivelul de maturitate `draft` sau `experimental` până când există dovezi obținute pe hardware fizic.

<a id="maintain-a-shared-profile"></a>

## Întreținerea unui profil distribuit

- Publică fiecare modificare sub o [versiune nouă a conținutului](/ro/reference/profiles/format/#identity-and-versions). Nu modifica niciodată o versiune publicată.
- Păstrează fișierele și amprentele hash vechi.
- Evidențiază schimbările privind identificarea, driverele, privilegiile și valorile implicite. Separă corecțiile care vizează doar metadatele de modificările de comportament.
- Testează pe cea mai veche versiune ha-paneld declarată compatibilă și repetă testele după modificări ale schemei sau driverelor nucleului.
- Dacă nu mai întreții profilul, indică acest lucru în metadatele sursei și restrânge intervalul versiunilor de firmware testate.
