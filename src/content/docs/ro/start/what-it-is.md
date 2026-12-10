---
title: Cum funcționează
description: Ce instalează Panel Assistant pe panou, ce rămâne în Home Assistant și de ce întregul proiect poate avea codul sursă deschis.
---

Panel Assistant are două componente. Una funcționează în Home Assistant și este cea pe care o vezi și o folosești. Cealaltă funcționează pe fiecare panou și îl face să răspundă rapid.

<a id="in-home-assistant-the-integration"></a>

## Integrarea în Home Assistant

Integrarea este componenta pe care o instalezi din Marketplace. Prin ea adaugi panouri, iar fiecare panou apare ca dispozitiv, cu starea și datele sale de diagnosticare. Administratorii pot alege un panou din bara laterală Panel Assistant și îi pot folosi interfața web chiar în Home Assistant.

Integrarea se ocupă și de instalare. Indică adresa unui panou nou sau conectează panoul nou la laptop. Integrarea verifică ce se află deja pe panou, instalează și pornește aplicația, apoi creează dispozitivul abia după acești pași. <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## Aplicația de pe panou

Un panou de perete este un mic computer cu Android. Cele mai multe panouri răspund lent din cauza software-ului cu care sunt livrate. Panel Assistant înlocuiește partea care contează din acel software cu propria aplicație, care îndeplinește trei funcții.

- **Afișează tabloul de bord.** Aplicația încarcă direct tabloul de bord Home Assistant pe care îl folosești deja. Când filtrarea entităților este activată, aplicația identifică entitățile pe care le folosește tabloul de bord și le cere de la Home Assistant doar pe acelea. Pe un panou ieftin, filtrarea face cea mai mare parte din diferența dintre o interfață lentă și una care răspunde fără întârzieri.
- **Controlează componentele panoului.** Aplicația controlează direct ecranul, luminozitatea și repausul acestuia, LED-urile, butoanele, releele, senzorii de proximitate și de lumină și celelalte componente ale modelului. Acestea apar în Home Assistant ca entități ale dispozitivului care reprezintă panoul. Fiecare model este descris într-un profil hardware, în format text simplu, pe care îl poți citi, edita și valida în interfața panoului din browser, fără instrumente de dezvoltare. Un panou Android compatibil, cu procesor ARM, pe care proiectul nu l-a mai întâlnit, pornește cu profilul de bază Generic. Acesta oferă funcțiile pe care le poate furniza orice dispozitiv Android, printre care tabloul de bord, senzorii, reglarea luminozității, sunetul și navigarea. Restul funcțiilor devin disponibile pe măsură ce profilul este completat. În timpul funcționării, panoul verifică fiecare funcție declarată înainte de a o folosi. Dacă o funcție lipsește, panoul o afișează ca indisponibilă și explică de ce. Dacă un profil eșuează la pornire, panoul revine la ultimul profil care a funcționat.
- **Funcționează ca un dispozitiv dedicat.** Aplicația ia locul lansatorului producătorului, permite navigarea pe ecran dacă panoul nu are butoane, își pune propria pagină de stare la dispoziție în rețeaua ta și <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

Aplicația se numește ha-paneld. Numele vine din perioada în care era un serviciu de fundal pe care se bazau alte aplicații pentru tablouri de bord. De atunci, a devenit întreaga componentă a produsului care rulează pe panou. Vei întâlni numele în documentația de referință și pe pagina de stare a panoului. E bine să-l recunoști, dar poți folosi Panel Assistant fără să-l tastezi sau să te gândești la el.

<a id="why-it-can-be-open-source"></a>

## De ce poate avea codul sursă deschis

Cei mai mulți producători de panouri oferă acces la hardware prin biblioteci cu cod închis pe care au voie să le folosească doar propriile lor aplicații. ha-paneld nu folosește aceste biblioteci. Controlează direct componentele fiecărui panou, prin propriile profiluri pentru fiecare model. Crearea acestor profiluri a cerut multă muncă și este motivul pentru care proiectul poate folosi componentele panourilor. Tot de aceea proiectul poate fi distribuit gratuit. Cum nu include cod de la producători, poate avea codul sursă deschis, sub licențe permisive, indiferent de marca panoului.

Din același motiv, compatibilitatea hardware este domeniul în care proiectul are cea mai mare nevoie de ajutor. Fiecare raport despre un panou, fie că funcționează sau nu, ajută la îmbunătățirea următorului profil. Vezi [Alege un panou](/ro/install/supported-panels/) pentru situația actuală.

<a id="where-the-pieces-live"></a>

## Unde găsești componentele

| Componentă                | Ce este                                                                                                           | Unde o găsești                                                                      |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant           | Integrarea Home Assistant: programul de instalare, dispozitivele, <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld                 | Aplicația de pe panou: tabloul de bord, controlul componentelor, lansatorul, pagina de stare.                     | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| Profiluri hardware        | Descrieri pentru fiecare model, care indică aplicației ce componente are panoul și cum să le controleze.          | [Referință hardware](/ro/hardware/)                                                 |
| Documentație de referință | Detalii despre API, profilurile hardware și modelul de securitate.                                                | [Referință](/ro/reference/api/)                                                     |

<a id="what-it-is-not"></a>

## Limitele proiectului

Panel Assistant este conceput pentru panouri de perete dedicate. Poate rula și pe tablete și telefoane, dar orice dispozitiv cu baterie are nevoie de un cablu dacă îl folosești astfel. Proiectul este gândit pentru un panou conectat la priză, pe care îl configurezi o singură dată și îl lași să funcționeze. Aplicația folosește tablourile de bord pe care le ai deja și nu oferă un editor pentru crearea lor. Proiectul este încă în dezvoltare. Obiectivul este compatibilitatea cu orice model de panou și administrarea fiecărui panou fără intervenție manuală.
