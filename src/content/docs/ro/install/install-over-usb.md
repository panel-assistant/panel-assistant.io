---
title: Instalează prin USB
description: Instalează aplicația panoului din browser, cu un cablu USB, înainte de a monta panoul pe perete.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Instalează aplicația panoului din browser, cu un cablu USB. Nu trebuie să activezi depanarea prin rețea (ADB) pe panou.

Dacă panoul este legat direct la rețeaua electrică, oprește siguranța automată a circuitului înainte de a desprinde panoul de pe perete. Lasă siguranța oprită cât timp panoul este conectat la un computer.

Pe un Sonoff NSPanel Pro 120P, instalarea prin USB poate șterge aplicațiile și setările panoului, așa că [încearcă mai întâi prin rețea](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## De ce ai nevoie

- [Integrarea Panel Assistant](/ro/home-assistant/custom-integration/) și un cont de administrator Home Assistant.
- Chrome, Edge sau alt browser bazat pe Chromium. Firefox și Safari nu funcționează.
- Un cablu USB care transmite date. Unele cabluri asigură doar alimentarea.
- [**Depanarea USB** activată](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) în opțiunile pentru dezvoltatori ale panoului.
- Acces la portul USB, care poate fi în interiorul carcasei. Consultă [pagina de hardware](/ro/hardware/) a modelului tău sau întreabă vânzătorul. Dacă pagina indică faptul că accesul prin USB nu a fost verificat, cere instrucțiuni furnizorului înainte de instalare.

<a id="it-starts-inside-home-assistant"></a>

## Pornești din Home Assistant

1. Dacă panoul este legat direct la rețeaua electrică, verifică dacă siguranța automată este oprită. Conectează panoul la computerul pe care rulează browserul, nu la serverul Home Assistant.
2. În Home Assistant, accesează **Setări**, **Dispozitive și servicii**, **Adaugă integrare** și alege **Panel Assistant**.
3. Alege **Instalează prin USB folosind acest computer**, apoi **Deschide programul de instalare prin USB**.
4. Păstrează versiunea recomandată și apasă pe **Continuă**.
5. Se deschide o fereastră nouă. Lasă fereastra deschisă și cablul conectat și asigură-te că Home Assistant rămâne accesibil până când programul de instalare confirmă că instalarea s-a terminat.
6. Apasă pe **Găsește panoul** și alege panoul din listă.
7. Dacă panoul îți cere să permiți depanarea USB, bifează **Permite întotdeauna de pe acest computer** și aprobă cererea.
8. Confirmă instalarea când ți se cere.
9. Dacă panoul nu este conectat la Wi-Fi, alege rețeaua ta în programul de instalare. Dacă programul de instalare deschide în schimb setările Wi-Fi ale panoului, conectează-te de acolo. Poți sări peste acest pas și să te conectezi mai târziu, dar configurarea necesită o conexiune Wi-Fi.

Când computerul și panoul sunt în aceeași rețea, programul de instalare deschide automat ghidul de configurare al panoului. Dacă programul de instalare se oprește sau îți spune că panoul este autentificat într-o altă instanță Home Assistant, urmează indicațiile afișate. Dacă ți se cere, termină configurarea pe ecranul panoului.

<a id="if-something-goes-wrong"></a>

## Dacă apar probleme

- **Panoul nu apare în listă:** verifică dacă depanarea USB este activată, apoi încearcă alt cablu. Apasă din nou pe **Găsește panoul**.
  - În Windows, lipsa unui driver USB poate, de asemenea, să împiedice apariția panoului în listă. De obicei, computerele Mac și cele cu Linux nu au nevoie de un astfel de driver.
- **Cablul s-a deconectat:** reconectează-l și așteaptă să pornească panoul. Dacă ți se cere să încerci din nou, apasă pe **Încearcă din nou**, apoi pe **Găsește panoul**.
- **Fereastra programului de instalare s-a închis:** redeschide-o din Home Assistant în același browser și alege aceeași versiune. Dacă verificările reușesc, programul de instalare reia instalarea de unde a rămas.

<a id="afterwards"></a>

## După instalare

Dacă ai sărit peste conectarea la Wi-Fi, deschide **Setări de rețea** pe ecranul panoului sau aplicația Setări a panoului. Conectează-te de acolo la rețeaua ta.

Dacă panoul nu apare în Home Assistant după configurare, alege din nou **Adaugă integrare** și **Panel Assistant**. Apoi alege **Adaugă un panou din rețeaua ta** și introdu [adresa panoului](/ro/install/installing-ha-paneld/#over-the-network).

Poți rula din nou programul de instalare prin USB pe un panou pe care aplicația este deja instalată, dar acesta nu actualizează aplicația. Pentru actualizare, consultă [Actualizări și recuperare](/ro/manage/updates-and-recovery/).
