---
title: 'Instalează prin USB'
description: 'Pune în funcțiune un panou nou din browser, cu un cablu USB, înainte de a-l monta pe perete.'
---

Instalarea prin USB este potrivită pentru un panou încă nemontat sau pentru unul al cărui software de la producător îngreunează accesul prin rețea. Conectează panoul la computerul pe care îl folosești. Browserul instalează aplicația pe panou direct prin cablu. Panoul nu are nevoie de ADB prin rețea. Browserul trebuie să rămână conectat la Home Assistant, care îi furnizează versiunea verificată. De obicei, e nevoie de această operațiune o singură dată, înainte de montarea panoului.

<a id="it-starts-inside-home-assistant"></a>

## Pornești din Home Assistant

Un administrator pornește programul de instalare USB din Home Assistant. Accesează **Configurare** → **Dispozitive și servicii** → **Adaugă integrare**, alege **Panel Assistant**, apoi **Instalează prin USB folosind acest computer**. Linkul **Adaugă panou** de pe pagina Panel Assistant din bara laterală deschide aceeași opțiune. Home Assistant verifică versiunea și o transmite programului de instalare, care se deschide într-o fereastră securizată separată. De aceea, acest site nu are un buton de instalare. Pagina care face instalarea acceptă doar o versiune de la propria instanță Home Assistant, astfel încât pe panou ajunge doar ce a fost verificat de aceasta.

## De ce ai nevoie

- [Integrarea](/ro/home-assistant/custom-integration/) instalată și un cont de administrator.
- Un browser bazat pe Chromium, cum ar fi Chrome sau Edge. Firefox și Safari nu pot comunica cu dispozitivele USB.
- Un cablu USB de date care leagă panoul de computerul pe care rulează browserul. Nu conecta cablul la serverul Home Assistant.
- Acces la portul USB al panoului. La un panou de perete, portul poate fi pe spate sau în interiorul carcasei. Verifică mai întâi [pagina de hardware](/ro/hardware/) a modelului tău. Dacă pagina nu indică unde se află portul, întreabă vânzătorul. Dacă panoul este legat direct la rețeaua electrică, oprește siguranța automată a circuitului înainte de a desprinde panoul de pe perete. Lasă siguranța oprită cât timp panoul este conectat la un computer.
- Depanarea USB activată în opțiunile pentru dezvoltatori ale panoului. Dacă la conectare apare o cerere de autorizare pe panou, cineva aflat lângă panou trebuie să o accepte. Unele panouri nu cer autorizare. În [paginile despre hardware](/ro/hardware/) găsești procedurile cunoscute de activare a depanării și modelele pentru care accesul inițial prin USB nu a fost încă verificat.

## Pașii instalării

1. Alege **Deschide programul de instalare prin USB**. În pagina care se deschide, păstrează versiunea recomandată și apasă pe **Continuă**. Home Assistant oferă cele mai noi versiuni compatibile pe care le poate verifica. Versiunile de test sunt marcate și apar dacă integrarea în funcțiune le permite.
2. Programul de instalare se deschide într-o fereastră nouă și verifică versiunea. Apasă pe **Găsește panoul** și alege panoul din lista browserului.
3. Dacă panoul îți cere să permiți depanarea USB, bifează **Permite întotdeauna de pe acest computer** (Always allow from this computer) și aprobă cererea pe ecranul panoului. Unele panouri nu afișează cererea, iar programul de instalare continuă direct.
4. La o instalare nouă, confirmă înainte ca aplicația să fie copiată sau instalată. Dacă versiunea exactă selectată este deja instalată, apasă pe **Continuă** pentru a-i finaliza configurarea. Dacă este deja instalată altă versiune a aplicației, programul de instalare o reconectează la Panel Assistant, activând ADB prin rețea dacă este necesar. Programul de instalare nu aplică o actualizare.
5. Lasă cablul conectat și fereastra programului de instalare deschisă până când acesta confirmă că instalarea s-a terminat. Dacă panoul nu este încă conectat la Wi-Fi, programul de instalare deschide setările Wi-Fi pe panou prin USB și așteaptă cât timp îl conectezi acolo, apoi continuă configurarea în aceeași filă de îndată ce panoul primește o adresă în rețeaua ta. Poți și să sari peste acest pas și să te conectezi la Wi-Fi mai târziu de pe ecranul panoului. Când computerul este în aceeași rețea, programul de instalare deschide automat ghidul de configurare al panoului; dacă îți cere să termini pe ecranul panoului sau îți spune că panoul este autentificat într-o altă instanță Home Assistant, urmează indicațiile afișate.

Dacă panoul nu apare în lista din browser, verifică dacă depanarea prin USB este activată, apoi încearcă alt cablu. Unele cabluri alimentează panoul, dar nu transmit date. În Windows, lipsa unui driver USB poate, de asemenea, să împiedice apariția panoului în listă. De obicei, computerele Mac și cele cu Linux nu au nevoie de un driver suplimentar.

Dacă se deconectează cablul în timpul instalării, reconectează-l și așteaptă să pornească panoul. Dacă mesajul de eroare îți cere să încerci din nou, apasă pe **Încearcă din nou**, apoi pe **Găsește panoul**. Dacă fereastra programului de instalare a fost închisă, redeschide-o din Home Assistant în același browser și alege aceeași versiune. Programul de instalare USB poate relua progresul salvat pentru același panou și aceeași versiune dacă verificările reușesc. Dacă instalarea se oprește, urmează indicațiile de pe ecran.

## După instalare

Aplicația rulează acum pe panou. Dacă ai sărit peste conectarea la Wi-Fi în timpul instalării, folosește **Setări de rețea** de pe ecranul panoului (sau aplicația Setări a panoului) pentru a-l conecta la rețeaua ta: atât ghidul de configurare, cât și conexiunea cu Home Assistant au nevoie de rețea. Dacă panoul nu apare în Home Assistant după ce termini configurarea, accesează **Configurare** → **Dispozitive și servicii** → **Adaugă integrare**, alege **Panel Assistant**, apoi **Adaugă un panou din rețea** și introdu adresa panoului. Programul de instalare USB nu actualizează un panou pe care aplicația este deja instalată. Consultă [Actualizări și recuperare](/ro/manage/updates-and-recovery/).
