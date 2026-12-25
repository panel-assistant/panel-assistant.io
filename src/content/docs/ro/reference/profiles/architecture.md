---
title: Arhitectura profilurilor de dispozitiv
description: Cum alege aplicația de panou un profil, ce poate și ce nu poate face un profil și ce se întâmplă dacă acesta nu funcționează.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Pentru a scrie, testa sau modifica un profil, urmează instrucțiunile din [Profiluri de panou în timpul funcționării](/ro/reference/profiles/).

Un profil este un fișier YAML cu informații despre un tip de panou. Un panou folosește un singur profil la un moment dat. Aplicația îl alege în această ordine:

1. Revizia exactă a profilului aleasă pentru panou. Acesta este un profil fixat.
2. Profilul inclus care se potrivește cel mai bine panoului.
3. Profilul inclus `generic.yaml`, dacă nu se potrivește nimic sau dacă cele mai bune potriviri sunt la egalitate.
4. Un mod de urgență fără funcții hardware, dacă `generic.yaml` lipsește sau este nevalid. Poți în continuare să administrezi panoul local.

Dacă panoul folosește un profil greșit sau un profil nou nu funcționează bine, alege altul:

- **Panel Assistant 1.1 cu aplicația de panou 1.1:** în Home Assistant, deschide **Toate panourile** → **Profiluri**. Găsește panoul în **Panourile tale**, apoi alege **Automat** sau [alt profil](/ro/reference/profiles/#panel-assistant-11).
- **Aplicația de panou 1.0:** deschide [pagina **Profil**](/ro/reference/profiles/#panel-app-10) a panoului, alege alt profil și selectează **Activează**. **Revenire** restabilește profilul funcțional anterior.

<a id="before-you-save-or-activate"></a>

## Înainte de a salva sau activa

În Panel Assistant 1.1, **Verifică** afișează problemele de validare și diferențele față de profilul activ al panoului selectat. Nu te avertizează în privința setărilor riscante de mai jos. Caută-le în fișierul YAML înainte de a salva, deoarece salvarea poate actualiza panourile care urmăresc profilul:

- căi controlate prin root;
- scrieri către relee sau GPIO;
- citirea și preluarea exclusivă a intrărilor evdev;
- intenții Android recomandate pentru dezactivarea pachetelor;
- metadate pentru artefactele WebView vechi;
- un profil local care reutilizează ID-ul unui profil inclus.

Previzualizarea din pagina **Profil** a versiunii 1.0 evidențiază aceste riscuri.

<a id="profile-versus-driver"></a>

## Profiluri și drivere

- **Profil**: conține identitatea panoului, regulile de potrivire, strategiile denumite, funcțiile posibile, setările driverelor și [alte câmpuri](/ro/reference/profiles/format/).
- **Driver**: cod încorporat în aplicație care verifică sau controlează un mecanism hardware.

Un profil poate selecta numai driverele pe care aplicația în execuție le are deja. Nu poate conține cod, scripturi, expresii, modificări condiționate, comenzi shell, operațiuni ale serviciului auxiliar, biblioteci native, date pentru apeluri ioctl sau un protocol nou. Un mecanism nou trebuie mai întâi adăugat într-o versiune publicată a aplicației.

În pagina **Profil** din versiunea 1.0, **Validează YAML** semnalează dacă aplicației îi lipsește un driver. În editorul din versiunea 1.1, panoul selectat validează conținutul YAML.

Linkurile către produse și referințe folosesc HTTPS și sunt doar pentru afișare. Aplicația nu accesează niciodată aceste linkuri.

<a id="activation"></a>

## Activare

Schimbarea profilului repornește serviciul aplicației. În pagina **Profil** din versiunea 1.0:

1. Aplicația validează conținutul YAML fără a modifica starea panoului în funcțiune.
2. Afișează amprenta hash a reviziei propuse, compatibilitatea, rezultatul potrivirii, riscurile și diferențele față de revizia activă.
3. Salvarea sau importul stochează o revizie inactivă care nu poate fi editată.
4. Când activezi revizia exactă, aplicația înregistrează alegerea și repornește serviciul.
5. Aplicația marchează activarea ca reușită abia când pornirea ajunge la punctul de verificare necesar.
6. Dacă profilul nu poate fi încărcat sau pornirea eșuează, aplicația selectează ultima revizie cunoscută ca funcțională și repornește.

### Panel Assistant 1.1

Cu aplicația de panou 1.1, Home Assistant găzduiește biblioteca de profiluri:

- **Salvează profilul** stochează o revizie în bibliotecă și poate actualiza panourile cărora le este atribuit profilul.
- Profilul stabilit pentru un anumit panou are prioritate față de profilul implicit pentru tipul său.
- Panoul validează în continuare profilul și repornește pentru a-l activa.
- **Recuperare** este separată de bibliotecă. O atribuire centrală sau un profil implicit stabilit central poate avea prioritate față de o acțiune de recuperare ori o poate împiedica.

<a id="sources"></a>

## Surse

[Profilurile incluse](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) se află în APK și nu pot fi editate sau șterse. Editarea unui astfel de profil creează o copie locală.

Panoul stochează fiecare revizie importată după ID-ul profilului și amprenta SHA-256 cu litere mici a conținutului YAML exact. Importul pe panou salvează doar conținutul YAML exact pe care l-ai previzualizat.

<a id="matching"></a>

## Potrivirea profilului

Pentru potrivire, aplicația citește modelul și dispozitivul din datele versiunii compilate Android, versiunea produsului indicată de producător și ID-ul de afișare al versiunii compilate. În YAML, `ro.build.display.id` apare ca `build_display`. Aplicația de panou 1.1 adaugă și alte date, precum placa, hardware-ul și marca OEM. Consultă [lista completă](/ro/reference/profiles/format/#match).

Mai multe plăci raportează `px30_evb`, așa că versiunea 1.1 verifică și pachetele instalate, anumite fișiere de sistem, dimensiunea și densitatea ecranului. În timpul potrivirii, aplicația nu scrie în hardware și nu rulează comenzi privilegiate.

Potrivirile exacte ale produsului au prioritate față de profilurile de rezervă incluse pentru platforme precum `px30`, `rk3326`, `rk3566` și `rk3576`. Aplicația compară mai întâi cea mai mare prioritate a grupurilor potrivite, apoi prioritatea profilului.

Trebuie să activezi sau să atribui profilurile locale și pe cele ale comunității. Panoul refuză un profil dacă regulile acestuia nu i se potrivesc. În versiunea 1.1, panoul poate accepta un profil inclus pentru alt model, așa că verifică mai întâi modelul. Dacă ai fixat un profil pe panou, acesta păstrează revizia exactă chiar și când imporți una mai nouă.

Strategiile denumite încorporate în aplicație pot stabili câteva valori pe baza acestor date, cum ar fi eticheta modelului sau densitatea.

<a id="live-checks"></a>

## Verificări în timpul funcționării

Când Android oferă o metodă de verificare fiabilă, driverul confirmă că hardware-ul este prezent și accesibil.

- **Generic este prudent.** De exemplu, poate folosi senzorii Android standard și regulatorii de frecvență CPU disponibili. Exclude releele, butoanele evdev, modulele radio ale producătorului, cipurile de climatizare și artefactele de actualizare.
- **Generic poate folosi root.** Dacă panoul oferă comanda Android obișnuită `su`, Generic încearcă să o folosească pentru acțiuni precum capturile de ecran și reglarea vitezei CPU.
- **Un profil nu acordă acces root.** Un driver care necesită root este indisponibil dacă verificările pentru `su` sau serviciul auxiliar eșuează în timpul funcționării.
- **Funcțiile lipsă sunt semnalate.** Interfața și diagnosticul arată ce funcționează și când lipsește accesul.

Unele date nu pot fi detectate, așa că trebuie furnizate de profil:

- modelul SoC și clasa nucleelor CPU;
- un nod separat pentru iluminarea butoanelor;
- asocierea butoanelor evdev;
- comportamentul senzorilor specific firmware-ului;
- densitatea fizică a ecranului în PPI;
- ID-ul unui artefact de actualizare despre care se știe că funcționează. Adresa URL, versiunea și amprenta hash a semnatarului sunt încorporate în aplicație.

Un profil poate conține și date de calibrare a proximității obținute prin măsurători. Aplicația verifică senzorul în timpul funcționării înainte de a folosi aceste date.

<a id="generic-passive-draft"></a>

## Schița pasivă din Generic

În pagina **Profil** din versiunea 1.0 a unui panou care folosește Generic, **Generează schița dispozitivului** creează un profil de pornire. Nu scrie în hardware și nu îl testează activ. De asemenea, nu modifică setări, nu execută `su` și nu apelează serviciul auxiliar.

Valorile necunoscute sunt marcate. Consultă [Pornirea de la Generic](/ro/reference/profiles/#starting-from-generic).

Editorul Panel Assistant 1.1 nu are un astfel de buton. Începe cu [exemplul minimal al comunității](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Schemă și compatibilitate

- Schema 2 este singurul format acceptat. Reviziile stocate cu schema 1 pot fi identificate, exportate și șterse, dar nu pot fi activate sau folosite pentru revenire.
- Câmpurile necunoscute duc la eșecul validării. ID-urile obligatorii de driver și de rețetă trebuie să existe în aplicația în execuție.
- După o actualizare, aplicația validează din nou profilurile instalate. O revizie locală incompatibilă nu poate înlocui un profil activ funcțional.

Pentru informații despre root, serviciul auxiliar și accesul la rețea, consultă [Modelul de securitate](/ro/reference/security/).
