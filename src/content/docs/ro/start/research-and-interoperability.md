---
title: Cercetare și interoperabilitate
description: Panel Assistant ajută la păstrarea în uz, în siguranță, a dispozitivelor încă utile și le oferă producătorilor o alternativă la dezvoltarea propriei integrări cu Home Assistant.
---

Panel Assistant ajută la păstrarea în uz, în siguranță, a dispozitivelor încă utile și le oferă producătorilor o alternativă la dezvoltarea propriei integrări cu Home Assistant.

Multe panouri de perete se vând pentru serviciul unui singur producător și rămân fără întrebuințare când serviciul se închide sau produsul este abandonat. Componentele încă funcționează, dar ajung la groapa de gunoi dacă nu pot fi refolosite. Cu Panel Assistant, proprietarul poate afișa propriul tablou de bord Home Assistant pe un astfel de dispozitiv.

Pe termen lung, obiectivul este o soluție universală, cu o singură integrare deschisă pe care o poate adopta orice producător. Panoul său poate astfel funcționa cu Home Assistant fără ca producătorul să scrie sau să întrețină cod propriu. Proiectul folosește profiluri simple, în format text, care descriu dispozitivul și îi oferă proprietarului acces rezonabil la componentele pe care le-a plătit. Codul este deschis, profilurile pot fi citite, iar proprietarul poate vedea ce poate face panoul.

**Principiile după care lucrăm**

- **Dispozitivele proprii ale utilizatorului.** Lucrăm cu dispozitive pe care utilizatorul le deține sau pe care are permisiunea explicită să le modifice. Proiectul nu servește la accesarea dispozitivelor sau conturilor altcuiva.
- **Respectăm alegerile producătorului și așteptările cumpărătorului.** Respectăm deciziile de securitate ale producătorului, cu o limită. Când o politică elimină o funcție pe care utilizatorul final a plătit-o cu bună-credință și se putea aștepta în mod rezonabil să o folosească, proprietarul ar trebui să poată recupera acea funcție pe dispozitivul său. Cel mai clar exemplu este un produs abandonat de producător.
- **Securitatea are prioritate.** Securitatea dictează evoluția proiectului și are întâietate față de adăugarea de funcții. Un dispozitiv refolosit ar trebui să fie mai sigur decât înainte. Ne propunem să depășim nivelul de protecție al firmware-ului vechi, păstrând codul deschis și actualizat acolo unde firmware-ul a rămas neschimbat. Întreținem aplicația și integrarea, publicăm remedieri și controlăm accesul la fiecare senzor care ar putea transmite date personale sau sensibile în afara dispozitivului, astfel încât un profil să acorde doar accesul necesar tabloului de bord. Acordăm prioritate microfoanelor, cea mai directă sursă de expunere la un dispozitiv montat pe perete, apoi camerelor. Aplicăm aceeași prudență oricărui senzor care ar putea divulga date identificabile sau private. La fiecare versiune ne propunem să îmbunătățim protecția existentă.
- **Documentăm public.** Publicăm metodele, profilurile, constatările și limitele. Nu păstrăm tehnici secrete. Transparența îi ajută pe proprietari să decidă în cunoștință de cauză și le permite producătorilor și comunității să analizeze ce facem.
- **Doar utilizări constructive.** Proiectul servește interoperabilității, reparării, conservării și educației în limitele legii. Nu servește la obținerea accesului neautorizat, la înlăturarea protecțiilor de pe dispozitive pe care nu le deții sau la distribuirea cheilor ori a datelor de autentificare ale producătorului.

Panel Assistant are codul sursă deschis, sub licența Apache 2.0. Contribuțiile sunt binevenite.
