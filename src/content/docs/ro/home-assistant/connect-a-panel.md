---
title: 'Conectează un panou'
description: 'Cum afișezi tabloul tău de bord pe panou și cum apar componentele panoului în Home Assistant.'
---

După ce adaugi un panou în Home Assistant, acesta se conectează în două moduri. Prin primul afișează un tablou de bord pe ecran. Prin al doilea își pune la dispoziție componentele ca entități.

## Tabloul de bord de pe ecran

Alegi tabloul de bord din asistentul panoului când îl adaugi. Ca să schimbi alegerea mai târziu, selectează **Vizitează** pe pagina dispozitivului din Home Assistant. Acolo se deschide pagina de stare a panoului, unde poți alege alt tablou. Panoul încarcă singur tabloul ales. Dacă [filtrarea entităților este activată](/ro/manage/performance/), panoul află ce entități folosește tabloul și îi cere instanței Home Assistant doar pe acelea. Pagina despre [rendererul integrat](/ro/manage/built-in-renderer/) explică modul de încărcare și ce face panoul dacă tabloul de bord nu se încarcă.

## Componentele panoului în Home Assistant

Ecranul, LED-urile, butoanele, senzorii și releele modelului tău apar ca entități pe dispozitivul panoului din Home Assistant. Astfel, un buton fizic poate declanșa o automatizare, iar un LED poate indica orice stare. Entitățile disponibile depind de profilul hardware al modelului. [Paginile hardware](/ro/hardware/) descriu ce pune la dispoziție fiecare panou.

## Pagina de stare a panoului

Alege **Vizitează** pe pagina dispozitivului din Home Assistant ca să deschizi pagina de stare a panoului. Fiecare panou oferă această pagină în rețeaua locală, implicit pe portul **8888** (de exemplu `http://<panel>:8888/`). Aici alegi tabloul de bord, vezi ce face panoul și citești raportul de diagnosticare. Pagina este concepută pentru o rețea de acasă de încredere. Tratează accesul la pagină la fel ca accesul la panou. [Referința API](/ro/reference/api/) și [referința de securitate](/ro/reference/security/) descriu funcțiile disponibile și modelul de încredere.
