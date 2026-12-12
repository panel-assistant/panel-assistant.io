---
title: Instalarea în siguranță
description: Ce verifică Panel Assistant înainte de a modifica un panou, de ce poți relua o instalare întreruptă în siguranță și ce salvează înainte de actualizare.
---

Panel Assistant instalează și actualizează panouri din Home Assistant. Instalarea este concepută să dea același rezultat dacă o rulezi o singură dată sau dacă o reiei după o întrerupere. Aici găsești ce verifică și ce păstrează.

<a id="checked-before-anything-changes"></a>

## Verificări înainte de orice modificare

Ambele programe de instalare verifică panoul înainte să-l modifice. Programul de instalare prin rețea verifică ce se află deja pe panou și îți cere să confirmi instalarea. Dacă aplicația panoului rulează deja, programul conectează instalarea existentă fără să reinstaleze aplicația. Programul de instalare prin USB nu suprascrie o altă instalare existentă. Dacă pe panou este instalat exact buildul selectat, finalizează configurarea acelui build. Dacă este instalat un alt build, îl reconectează la Panel Assistant fără să instaleze o actualizare.

Versiunea vine de la propria ta instanță Home Assistant. Aceasta o verifică înainte să o trimită programului de instalare, astfel încât pe panou ajunge doar ce a verificat Home Assistant. Cele două metode sunt descrise în [Instalează prin USB](/ro/install/install-over-usb/) și [Adaugă un panou](/ro/install/installing-ha-paneld/).

<a id="safe-to-run-again"></a>

## Poți relua instalarea în siguranță

Dacă instalarea s-a oprit înainte de final, o poți porni din nou. Prin USB, programul de instalare păstrează progresul în browser, verifică mai întâi pasul la care s-a întrerupt și continuă de acolo. Prin rețea, adaugă din nou panoul cu aceeași adresă. Home Assistant îl va verifica din nou înainte să facă vreo modificare. Dacă aplicația este deja instalată pe panou, Home Assistant o conectează fără să instaleze nimic.

Dacă Home Assistant nu poate stabili până unde a ajuns instalarea, oprește procesul și îți spune asta în mesaj. În [Depanare](/ro/manage/troubleshooting/#a-network-install-stopped-partway) găsești semnificația fiecărui mesaj și pașii următori.

<a id="backed-up-before-every-update"></a>

<a id="backed-up-before-app-updates"></a>

## Copii de rezervă înainte de actualizarea aplicației

Înainte de a actualiza aplicația panoului din Home Assistant, Panel Assistant verifică o copie de rezervă a setărilor panoului. În Panel Assistant 1.0.3 se păstrează până la cinci copii de rezervă pe panou. În Panel Assistant 1.1, copiile se păstrează în funcție de vechime, iar pentru fiecare panou se păstrează și până la cinci dintre cele mai recente instantanee făcute înainte de actualizare. După actualizarea aplicației, verifică dacă panoul funcționează din nou normal.

Înaintea unei modificări de care nu ești sigur și întotdeauna înainte de a elimina aplicația sau a-i șterge datele, fă manual o copie de rezervă completă. În interfața web a panoului, deschide fila **Install** (Instalare), alege **Download backup** (Descarcă copia de rezervă) în secțiunea **Backup & restore** (Copii de rezervă și restaurare) și verifică dacă fișierul descărcat are conținut. Dacă folosești o frază de acces, se creează un fișier `.hpb` criptat. Dacă alegi explicit o copie necriptată, primești un fișier `.zip`. Copia conține setările, starea persistentă a panoului și catalogul de profiluri. Dacă opțiunea **Include Home Assistant Companion login** (Acreditări Home Assistant Companion) este disponibilă și bifată, copia include și datele respective de autentificare. Ambele formate pot conține date de autentificare, așa că păstrează copia într-un loc sigur. Catalogul de entități învățat și istoricul de proximitate și de lumină ambientală se reconstruiesc prin învățare și nu sunt restaurate din copie. Pentru a restaura copia, folosește **Restore** (Restaurarea) pe aceeași pagină, în fila **Install** (Instalare).

<a id="what-panel-assistant-leaves-alone"></a>

## Ce lasă Panel Assistant nemodificat

Panel Assistant nu scrie din nou firmware-ul, nu obține acces root pe panou și nu modifică niciodată firmware-ul panoului. Pe unele panouri cu acces root, poți face manual o copie de rezervă la nivel de firmware și o poți restaura separat, după cum arată ghidul de [copiere de rezervă și restaurare a firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/). În [Actualizări și recuperare](/ro/manage/updates-and-recovery/) vezi ce poți recupera când apare o problemă.
