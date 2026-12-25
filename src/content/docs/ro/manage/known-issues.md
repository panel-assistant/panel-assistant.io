---
title: Probleme cunoscute
description: Limitările cunoscute ale Panel Assistant și ale aplicației de pe panou și ce poți face în fiecare caz.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Raportează orice altă problemă în [sistemul de urmărire a problemelor](https://github.com/panel-assistant/ha-integration/issues), menționând modelul panoului și ce ai observat.

<a id="voice-can-start-switched-on"></a>

## Funcția vocală poate fi activată implicit

Dacă nu vrei ca panoul să asculte cuvântul de activare, deschide [pagina **Configurare**](/ro/manage/voice-assistant/#turn-it-on) a panoului și dezactivează **Asistent vocal** din secțiunea **Voce**. Funcția vocală este activată implicit dacă Panel Assistant știe deja că panoul are un microfon, cu excepția cazului în care ai dezactivat-o deja.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Panoul poate cere PIN-ul la reaprinderea ecranului

Elimină PIN-ul de deblocare a ecranului dacă vrei ca panoul să afișeze direct tabloul de bord la reaprinderea ecranului. Unele panouri se pot bloca la stingerea ecranului.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Un panou fără root poate omite setări la restaurare

Verifică rezultatul restaurării pentru a vedea ce setări au fost omise sau ce operațiuni au eșuat. O copie de rezervă creată pe un panou cu acces root poate conține setări pe care un [panou fără root](/ro/hardware/guides/root-access/#routes-by-panel) nu le poate aplica. La restaurare, setările omise sunt enumerate, iar cele acceptate sunt aplicate.
