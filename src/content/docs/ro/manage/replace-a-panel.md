---
title: Înlocuiește un panou defect
description: Înlocuiește un panou de perete care nu mai funcționează și păstrează ID-urile entităților, istoricul și majoritatea automatizărilor.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Noul panou poate folosi ID-urile entităților de pe cel vechi. Astfel, tablourile de bord și majoritatea automatizărilor funcționează în continuare, iar istoricul se păstrează.

:::caution
Nu șterge încă panoul vechi. În Panel Assistant 1.0, când ștergi panoul, se șterg și copiile lui de rezervă.
:::

Nu ești sigur că panoul e defect? Încearcă mai întâi să [recuperezi un panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Lasă noul panou să preia rolul celui vechi

Începând cu Panel Assistant 1.1.0-rc2, un panou nou poate prelua numele, zona, entitățile, istoricul și automatizările celui vechi.

1. Oprește panoul vechi. Dacă este conectat direct la rețeaua electrică, decuplează siguranța înainte de a înlocui panoul.
2. Așteaptă până când panoul vechi apare ca indisponibil în Home Assistant.
3. [Adaugă panoul nou](/ro/install/installing-ha-paneld/) prin rețea. La întrebarea **Acest panou înlocuiește un alt panou?**, alege panoul vechi și confirmă.
4. În bara laterală Panel Assistant, deschide **Toate panourile**, **Copii de rezervă**. Pe cardul panoului, restaurează o copie de rezervă creată înainte de înlocuire. [Pasul 6](#6-restore-the-settings) explică când poți sări peste această etapă.

Dacă Home Assistant nu îți pune această întrebare sau dacă instalezi prin USB, urmează instrucțiunile din secțiunile numerotate de mai jos.

<a id="1-write-down-its-details"></a>

## 1. Notează detaliile panoului

În Home Assistant, pe pagina dispozitivului corespunzător panoului vechi, notează:

- numele panoului, zona și ID-urile entităților pe care le folosești. Găsești fiecare ID în setările entității respective
- automatizările, scripturile și scenele afișate acolo
- entitățile pe care le-ai redenumit, ascuns sau activat, releele afișate ca lumină, încuietoare sau ventilator și entitățile ajutătoare

Ai șters deja panoul? Deschide pentru editare automatizările, scripturile și cardurile din tablourile de bord ca să găsești ID-urile entităților lui. Notează unde apare un dispozitiv necunoscut.

<a id="2-save-its-last-backup"></a>

## 2. Salvează ultima copie de rezervă

În Panel Assistant 1.1, sari peste acest pas. Copiile de rezervă se păstrează 30 de zile după ce ștergi panoul.

În 1.0, copiază pe computer folderul `panel_assistant/backups` din folderul de configurare Home Assistant. Poți folosi o aplicație de partajare a fișierelor din **Setări**, **Aplicații**. Nu permite altora să acceseze copia, deoarece conține date de autentificare.

Nu ai o copie de rezervă? Poți reface setările manual.

<a id="3-delete-the-old-panel"></a>

## 3. Șterge panoul vechi

Accesează **Setări**, **Dispozitive și servicii**, **Panel Assistant**. Deschide meniul cu trei puncte al panoului vechi și alege **Șterge**.

<a id="4-add-the-new-panel"></a>

## 4. Adaugă panoul nou

Dacă panoul este conectat direct la rețeaua electrică, oprește alimentarea de la siguranță înainte de a înlocui panoul. Apoi [adaugă panoul nou](/ro/install/installing-ha-paneld/). În asistentul de configurare:

- **Nume afișat:** folosește numele din vechile ID-uri ale entităților. În `sensor.hallway_wall_panel_temperature`, zona este Hallway, iar numele este Wall Panel.
- **Zonă:** alege zona veche numai dacă în vechile ID-uri aceasta apare înaintea numelui complet. În `sensor.porch_panel_temperature`, numele este Porch Panel, fără zonă. În celelalte cazuri, lasă câmpul gol atât aici, cât și în ultima fereastră din Home Assistant și setează zona după pasul 6.

<a id="5-check-the-entity-ids"></a>

## 5. Verifică ID-urile entităților

Dacă diferă de cele notate, deschide pagina dispozitivului corespunzător panoului nou:

1. Setează zona dacă lipsește, cu excepția cazului în care la pasul 4 ți s-a indicat să lași câmpul gol.
2. Deschide meniul cu trei puncte și alege **Recreează ID-urile entităților**. Vei vedea noile ID-uri înainte de a se aplica vreo modificare.
3. Dacă astfel recuperezi mai multe dintre vechile ID-uri, alege **Actualizează**. În caz contrar, alege **Anulează**.
4. Dacă un ID încă diferă, modifică-l în setările entității respective.

<a id="6-restore-the-settings"></a>

## 6. Restabilește setările

Sari peste acest pas dacă panoul nou este un model diferit și ai ales manual profilul hardware al celui vechi.

- **1.1:** în bara laterală din Panel Assistant, deschide **Toate panourile**, **Copii de rezervă**. Pe cardul panoului nou, alege **Restabilește de pe alt panou**. Dacă lipsește această opțiune sau panoul vechi, refă setările manual.
- **1.0:** alege panoul nou în bara laterală din Panel Assistant, apoi **Instalează**. În secțiunea **Copiere de rezervă și restabilire**, alege cel mai recent fișier în a cărui previzualizare apare panoul vechi, apoi **Restabilește acum acest pachet**.

<a id="7-redo-the-rest"></a>

## 7. Refă restul configurării

Odată cu panoul vechi, Home Assistant șterge și următoarele:

- numele, pictogramele și etichetele pe care le-ai atribuit entităților, precum și setările care stabilesc ce entități ai ascuns sau activat
- selecția entităților pe care le poate folosi Assist, așa că verifică să nu fie expus din nou nimic privat
- configurarea releelor ca lumină, încuietoare sau ventilator și unele entități ajutătoare

De asemenea, automatizările și scripturile care folosesc panoul ca dispozitiv încetează să funcționeze, unele **fără niciun avertisment**. Deschide fiecare automatizare și fiecare script, alege panoul nou și salvează.
