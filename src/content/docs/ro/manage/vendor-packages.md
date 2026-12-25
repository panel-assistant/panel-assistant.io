---
title: Pachetele producătorului
description: Împiedică o aplicație a producătorului să repornească odată cu panoul și să se suprapună peste tabloul de bord. Modificarea este reversibilă și se aplică doar pachetelor alese de tine.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Dacă o aplicație a producătorului pornește odată cu panoul sau afișează un widget plutitor peste tabloul de bord, limiteaz-o. Un exemplu este `com.eWeLinkControlPanel` pe Sonoff NSPanel Pro 120 după o actualizare de firmware.

Panoul are nevoie de **acces root sau de [componenta auxiliară root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Fără acest acces, cardul **Pachetele producătorului** rămâne blocat și arată ce tip de acces lipsește.

<a id="tame-a-package"></a>

## Cum limitezi un pachet

:::caution
Limitează doar aplicațiile producătorului pe care le recunoști. Dacă nu ești sigur, lasă aplicația așa cum este. Dacă dezactivezi un lansator al producătorului (aplicația pentru ecranul de pornire) pe care îl folosești, navigarea pe panou poate deveni dificilă.

Dacă se întâmplă asta și mai poți deschide cardul **Pachetele producătorului**, folosește **Reactivează** din acel card.
:::

Pe un Tuya TPA10, [asigură-te mai întâi că adb funcționează și înlocuiește butoanele fizice ale panoului](/ro/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), altfel riști să pierzi accesul la panou.

1. În Home Assistant, deschide **Panel Assistant** din bara laterală și alege panoul.
2. Deschide **Instalare** și caută cardul **Pachetele producătorului**.
3. Apasă **Caută un pachet…** și caută mai întâi în secțiunea **Recomandate pentru acest panou**. O scurtă notă pentru fiecare aplicație explică de ce apare în listă.
4. Dacă aplicația nu apare acolo, caută în secțiunea **Alte aplicații** sau **Cu cel mai mare consum de CPU** ori tastează numele pachetului.
5. Apasă **Limitează** lângă aplicație. Dacă apare opțiunea **Limitează toate pachetele recomandate**, aceasta limitează doar aplicațiile eligibile cu eticheta **recomandat**.

Opțiunile tale se aplică după finalizarea configurării inițiale. La fiecare pornire, aplicația panoului le reaplică aplicațiilor eligibile.

Limitarea oprește aplicația, o împiedică să pornească odată cu panoul și îi blochează afișarea peste tabloul de bord. Aplicația și datele ei rămân pe panou.

Nu poți limita interfața sistemului, aplicația Setări, telefonia, framework-ul Android sau aplicația Panel Assistant în sine.

<a id="undo-it"></a>

## Cum anulezi limitarea

Apasă **Reactivează** lângă aplicație în cardul **Pachetele producătorului**. Această acțiune încearcă și să restabilească permisiunea de afișare peste tabloul de bord, dacă aplicația o avea înainte de limitare.

<a id="open-the-panels-address-directly"></a>

## Cum deschizi direct adresa panoului

Cu versiunea 1.0 a aplicației panoului, poți folosi și `http://<panel-ip>:8888/install` (portul implicit). Dacă modul de securitate sporită este activ și folosești alt dispozitiv, aprobă fiecare modificare pe panou.

După ce Panel Assistant 1.1 preia gestionarea unui panou pe care rulează versiunea 1.1 a aplicației, folosește bara laterală în locul adresei directe. De pe alt dispozitiv, poți folosi această adresă pentru a lista, limita sau reactiva pachete numai dacă setarea **API REST** a panoului este activată.
