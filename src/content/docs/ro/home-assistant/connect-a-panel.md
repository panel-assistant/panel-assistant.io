---
title: 'Conectează un panou'
description: 'Cum afișezi tabloul tău de bord pe panou și cum apar componentele panoului în Home Assistant.'
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Alege tabloul de bord

Ca să schimbi tabloul de bord ales în timpul configurării:

1. În Home Assistant, deschide **Setări → Dispozitive și servicii → Panel Assistant** și alege dispozitivul panoului.
2. Selectează **Vizitează**.
3. Deschide fila **Configurează**.
4. Alege alt tablou de bord la **Tablou de bord principal**.

Dacă tabloul de bord nu se încarcă, consultă [Pornire și recuperare](/ro/manage/built-in-renderer/#startup-and-recovery). Dacă funcționează lent, consultă pagina despre [performanță](/ro/manage/performance/). Ca să schimbi contul Home Assistant folosit de panou, consultă [Contul panoului](/ro/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Folosește componentele panoului

Ecranul, LED-urile, butoanele, senzorii și releele modelului tău apar ca entități pe dispozitivul panoului. Le poți folosi în automatizări. [Paginile hardware](/ro/hardware/) descriu ce pune la dispoziție fiecare panou.

<a id="open-the-status-page"></a>

## Deschide pagina de stare

**Vizitează** deschide pagina de stare în bara laterală Panel Assistant. Aici vezi ce face panoul, raportul de diagnosticare și fila **Configurează**.

Fiecare panou oferă această pagină și în rețeaua locală, implicit la `http://<panel>:8888/`. Înlocuiește `<panel>` cu adresa panoului din lista de dispozitive a routerului. Când Home Assistant nu poate comunica cu panoul, **Vizitează** te duce la această pagină locală.

Pagina este concepută pentru o [rețea de acasă de încredere](/ro/reference/security/). Tratează accesul la pagină la fel ca accesul la panou.
