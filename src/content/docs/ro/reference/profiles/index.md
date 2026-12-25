---
title: Profiluri de panou la rulare
description: Scrie, testează și activează un profil pentru un model de panou Android de perete.
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Un profil este un fișier text YAML. Îi spune aplicației panoului, ha-paneld, cum să recunoască un model de panou și ce drivere integrate să permită.

- **Panel Assistant 1.1 cu aplicația de panou 1.1:** [folosește editorul Profiluri din Home Assistant](#panel-assistant-11).
- **Aplicația de panou 1.0:** [folosește pagina Profil a panoului](#panel-app-10).

Pentru a afla versiunea aplicației panoului, deschide `http://<panel-ip>:8888/diag` și citește linia `ha-paneld`.

Citește mai întâi [lista de verificări pentru testare](/ro/reference/profiles/testing/). Cineva trebuie să fie lângă panou la fiecare test hardware sau de pachete.

## Panel Assistant 1.1

1. În Home Assistant, deschide **Toate panourile** → **Profiluri**.
2. Începe să creezi profilul. Nu lipi conținut peste profilul afișat la deschiderea paginii. Este posibil ca acesta să fie în uz.
   - **Profil nou:** selectează **Profil nou**, apoi înlocuiește textul inițial cu propriul conținut YAML sau cu un [exemplu](#examples).
   - **Modificarea unui profil existent:** deschide-l, selectează **Editează o copie**, apoi modifică acea copie. Găsește setarea de modificat în [documentația formatului](/ro/reference/profiles/format/#fields).
3. La **Verifică pe**, alege panoul, apoi selectează **Verifică**. Consultă rezultatul validării și comparația. Deocamdată nu se schimbă nimic.
4. Salvarea unei modificări a unui profil partajat poate actualiza toate panourile cărora le este atribuit profilul, inclusiv pe cele deconectate, după reconectare.

   Selectează **Salvează profilul** pentru a-l stoca în Home Assistant. Un profil nou sau copiat trebuie atribuit înainte ca un panou să-l folosească.

5. Cu cineva lângă panou, folosește butonul **Încearcă pe** urmat de numele panoului pentru a testa profilul nou sau copiat.
6. După revenirea aplicației, verifică revizia în execuție și funcțiile disponibile.

Pentru a reveni la configurația anterioară, găsește panoul la **Panourile tale** și alege **Automat** sau profilul folosit anterior. Opțiunea **Revino la ultimul profil funcțional** din **Recuperare** rămâne dezactivată cât timp panoul are un profil ales de tine.

<a id="panel-app-10"></a>

## Aplicația de panou 1.0

1. În Home Assistant, deschide pagina dispozitivului corespunzător panoului, selectează **Vizitează**, apoi deschide **Profil**. Sau folosește portul HTTP raportat de panou, implicit `http://<panel-ip>:8888/profiles`.
2. Dacă ha-paneld recunoaște panoul, selectează **Exportă** pentru a păstra profilul activ, apoi **Creează o copie** pentru a obține o copie editabilă. Dacă panoul folosește **Generic**, urmează pașii din [Pornirea de la Generic](#starting-from-generic).
3. Folosește [documentația formatului](/ro/reference/profiles/format/) pentru a adăuga un ID stabil cu litere mici, o versiune și detalii despre proveniență și compatibilitate. Începe cu reguli de [identificare](#matching) exacte.
4. Folosește **Importă** și **Validează YAML** pentru a previzualiza profilul. Verifică problemele semnalate la validare, etichetele de risc și diferențele față de profilul activ, inclusiv regulile de identificare, driverele și căile hardware.
5. Selectează **Salvează revizia**. Revizia salvată rămâne inactivă și nu poate fi editată.
6. Cu cineva lângă panou, selectează **Activează** și confirmă revizia exactă. Aplicația panoului repornește.
7. Verifică revizia activă, funcțiile disponibile și entitățile Home Assistant, apoi testează **Revino la revizia anterioară**. Dacă activarea eșuează, panoul poate reveni la ultima revizie cunoscută ca funcțională.

<a id="starting-from-generic"></a>

## Pornirea de la Generic

`Generic` este profilul de rezervă pentru un panou pe care ha-paneld nu îl recunoaște. Folosește verificările obișnuite din Android și teste de detectare sigure. Nu presupune existența unor componente hardware specifice producătorului, cum ar fi relee, butoane sau module radio.

1. În pagina **Profil** din versiunea 1.0, selectează **Generează o schiță pentru dispozitiv**. Schița înregistrează amprenta panoului și marchează valorile necunoscute.
2. Schița se deschide doar pentru citire. Selectează **Copiază schița pentru editare**.
3. Adaugă un ID cu un prefix de autor sau organizație, cum ar fi `org.example.wallpanel-x1`. Adaugă versiunea, autorul, sursa, licența, nivelul de maturitate, intervalul versiunilor de firmware testate și limitările cunoscute.
4. [Definește reguli de identificare](/ro/reference/profiles/format/#match-rules) pentru modelul exact al producătorului sau versiunea exactă a produsului. Evită numele de cipuri precum `px30`, `rk3326`, `rk3566` sau `rk3576`, pe care le pot folosi și alte panouri fără legătură.
5. Omite componentele hardware necunoscute sau marchează-le ca necunoscute. Numele unui fișier, o ofertă dintr-un magazin sau un driver de nucleu nu dovedește existența componentei hardware.
6. Adaugă câte o funcție, cu dovezi din [etapele de testare](/ro/reference/profiles/testing/#staged-test-sequence). Pentru fiecare funcție, parcurge pașii 4–7 din [Aplicația de panou 1.0](#panel-app-10) înainte de a o adăuga pe următoarea.

Înainte de a distribui o schiță sau un raport, elimină numele panourilor, adresele, detaliile despre Home Assistant, datele de autentificare și conținutul tablourilor de bord. Consultă [confidențialitatea și eliminarea datelor sensibile](/ro/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Exemple

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) este un punct de plecare pentru un panou fictiv. Schimbă ID-ul, proveniența, amprenta, firmware-ul testat și limitările înainte de a verifica profilul.
- [Profilurile incluse în aplicație](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sunt exemple complete. Nu copia driverele privilegiate sau artefactele de actualizare din aceste profiluri fără dovezi obținute de pe hardware.
- [Profilurile comunității](/ro/reference/profiles/community/) sunt fișiere pe care le imporți personal. Pagina respectivă explică ce să verifici înainte de a folosi un astfel de profil.

<a id="what-a-profile-can-do"></a>

## Ce poate face un profil

Un profil poate defini reguli de identificare, caracteristici hardware, variante de firmware, recomandări pentru ecran și parametri pentru driverele deja incluse în ha-paneld.

Un profil nu poate adăuga cod executabil, comenzi shell, operațiuni ale serviciului auxiliar, apeluri ioctl ale nucleului, biblioteci native sau un protocol hardware nou.

Un profil nu acordă acces root și nu instalează serviciul auxiliar cu acces root. Un driver privilegiat rămâne indisponibil dacă accesul necesar nu funcționează pe panoul aflat în uz.

Nu obține acces root pe un panou doar pentru a satisface cerințele unui profil. Tablourile de bord, asocierea și comenzile Android obișnuite funcționează fără [acces root](/ro/hardware/guides/root-access/).

<a id="matching"></a>

## Identificare

O identificare greșită poate duce la selectarea unui driver nepotrivit. Folosește cea mai precisă regulă posibilă:

1. un model al producătorului sau un nume de cod care identifică în mod unic produsul;
2. un format exact al versiunii produsului sau un prefix strict ancorat;
3. o combinație de câmpuri independente din datele de compilare;
4. un nume general de cip sau de platformă de referință, doar ca soluție de rezervă aleasă în mod deliberat.

Acordă fiecărui grup de reguli exacte o prioritate mai mare decât cea a grupului de rezervă cu reguli generale. Se compară mai întâi prioritatea grupului, apoi cea a profilului. Dacă profilurile incluse rămân la egalitate, se folosește Generic.

Panoul nu alege niciodată automat un profil importat sau al comunității. Pe un panou independent, activează-l manual. Un panou gestionat folosește profilul care i-a fost atribuit sau profilul implicit partajat care i se aplică.

<a id="profile-states-on-the-panel"></a>

## Stările profilului pe panou

| Stare                                       | Semnificație                                                                                           |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Inclus în aplicație**                     | Este furnizat cu ha-paneld și disponibil doar pentru citire. Îl poți exporta sau copia pentru editare. |
| **Revizie locală inactivă**                 | Este salvată pe acest panou, dar nu este în uz.                                                        |
| **În așteptare**                            | Revizia a fost acceptată pentru activare, iar serviciul repornește.                                    |
| **Activă**                                  | Panoul folosește această revizie.                                                                      |
| **Ultima revizie cunoscută ca funcțională** | Selecția anterioară verificată, păstrată pentru recuperare și revenire manuală.                        |
| **Revenire automată**                       | Activarea a eșuat, iar revizia a fost înlocuită cu ultima revizie cunoscută ca funcțională.            |

**Folosește selecția automată** readuce un panou cu profil fixat la selecția automată dintre profilurile incluse, la următoarea repornire controlată.

Nu șterge o revizie activă sau ultima revizie cunoscută ca funcțională până când nu există o altă cale validă de recuperare.

<a id="updating-an-installed-profile"></a>

## Actualizarea unui profil instalat

1. Mărește numărul versiunii profilului când se schimbă informațiile despre hardware sau comportamentul acestuia.
2. Înainte de a salva o actualizare, compar-o cu revizia activă și citește raportul de compatibilitate. În Panel Assistant 1.1, salvarea unui profil partajat poate actualiza automat panourile cărora le este atribuit.
3. Repetă [etapele de testare](/ro/reference/profiles/testing/#staged-test-sequence) relevante chiar și după o modificare minoră a oricăruia dintre următoarele elemente:
   - reguli de identificare, drivere privilegiate sau căi;
   - variante de firmware, pachete, rețete sau artefacte de actualizare.

După o actualizare a aplicației, ha-paneld verifică din nou profilurile instalate. Un profil nu poate deveni activ dacă necesită o versiune mai nouă a aplicației, un driver indisponibil sau o schemă neacceptată.
