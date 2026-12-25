---
title: Instalarea în siguranță
description: Cum faci o copie de rezervă a panoului, ce se salvează înainte de actualizare și ce faci dacă instalarea se întrerupe.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Copii de rezervă înainte de actualizarea aplicației

Fă întotdeauna o copie de rezervă completă înainte de a elimina aplicația sau a-i șterge datele. Fă una și înainte de a actualiza aplicația, deoarece crearea automată a copiei de rezervă poate eșua.

1. În Home Assistant, alege panoul din bara laterală Panel Assistant.
2. Deschide **Instalare**. În secțiunea **Copii de rezervă și restaurare**, alege **Descarcă copia de rezervă**.
3. Setează o frază de acces pentru a obține un fișier `.hpb` criptat. Dacă pierzi fraza de acces, nu o poți recupera. O copie de rezervă necriptată este un fișier `.zip`.
4. Verifică dacă fișierul descărcat are conținut și păstrează-l într-un loc sigur. Ambele formate pot conține date de autentificare.

Pentru a restaura copia, deschide **Instalare**, apoi **Restaurare**. Rezultatul apare în același card.

În Panel Assistant 1.1, poți restaura o copie de rezervă automată și din **Toate panourile → Copii de rezervă** din bara laterală.

Copia de rezervă conține setările, starea salvată a panoului și catalogul de profiluri. Include și datele de autentificare în Home Assistant Companion dacă opțiunea **Include datele de autentificare în Home Assistant Companion** este disponibilă și bifată. După restaurare, panoul își reface catalogul de entități și începe din nou să înregistreze istoricul datelor de proximitate și al datelor ambientale.

Panel Assistant încearcă să facă o copie de rezervă a setărilor înainte de fiecare actualizare a aplicației din Home Assistant. Dacă nu reușește:

- **Panel Assistant 1.0** oprește actualizarea. Păstrează până la cinci copii de rezervă pe panou.
- **Panel Assistant 1.1** se oprește dacă panoul rămâne ocupat. În majoritatea celorlalte cazuri, actualizează aplicația fără o copie de rezervă nouă și afișează notificarea **Crearea copiei de rezervă înainte de actualizare a eșuat**. Păstrează copiile de rezervă în funcție de vechime și, pentru fiecare panou, până la cinci dintre cele mai recente instantanee făcute înainte de actualizare.

<a id="if-an-install-stops-part-way"></a>

## Dacă instalarea se întrerupe

Poți porni din nou instalarea, dar verifică mai întâi dacă a apărut vreun mesaj.

- **Prin rețea:** dacă Home Assistant afișează un mesaj, [caută-l în Depanare](/ro/manage/troubleshooting/#a-network-install-stopped-partway) și urmează pașii indicați. În caz contrar, adaugă din nou panoul cu aceeași adresă. Home Assistant verifică panoul înainte să facă vreo modificare.
- **Prin USB:** urmează instrucțiunile afișate de programul de instalare. Dacă l-ai închis, redeschide-l din Home Assistant în același browser. Programul verifică pasul la care s-a întrerupt instalarea, apoi continuă.

<a id="if-the-panel-app-is-already-installed"></a>

## Dacă aplicația panoului este deja instalată

- **Prin rețea:** Home Assistant conectează panoul fără să instaleze nimic.
- **Prin USB:** dacă pe panou este instalată exact versiunea selectată, programul de instalare finalizează configurarea. Dacă este instalată orice altă versiune, o reconectează fără [să o actualizeze](/ro/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Ce lasă Panel Assistant nemodificat

La instalare, aplicația devine ecranul de pornire al panoului și se modifică unele setări Android. Înainte de a începe, citește [ce se modifică la configurare](/ro/install/installing-ha-paneld/#on-the-panel).

Panel Assistant nu face niciodată root pe panou și nu îi modifică niciodată firmware-ul. Pe unele panouri cu acces root, poți [face singur o copie de rezervă a firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/).
