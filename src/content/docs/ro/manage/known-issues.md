---
title: Probleme cunoscute
description: Limitările cunoscute ale integrării Panel Assistant și ale aplicației corespunzătoare de pe panou, cu soluții pentru fiecare.
---

Aici găsești limitările cunoscute și ce poți face în fiecare caz. Raportează orice altă problemă în [sistemul de urmărire a problemelor](https://github.com/panel-assistant/ha-integration/issues), menționând modelul panoului și ce ai observat.

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## Funcția vocală este activă de la început dacă profilul dispozitivului declară un microfon

Funcția vocală este activată implicit când profilul dispozitivului declară un microfon, cu excepția cazului în care ai dezactivat-o deja. Dacă nu vrei ca panoul să asculte cuvântul de activare, dezactivează **Asistent vocal** din secțiunea **Voce** a paginii **Configurare** a panoului.

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## Panoul poate cere PIN-ul de deblocare după stingerea completă a ecranului

Pe panourile care sting ecranul prin temporizatorul de ecran Android sau prin administrarea dispozitivului, PIN-ul de deblocare configurat poate fi necesar la reaprinderea ecranului. Elimină PIN-ul dacă vrei ca panoul să afișeze direct tabloul de bord la reaprinderea ecranului.

<a id="two-entities-are-gone"></a>

## Două entități au fost eliminate

Entitatea separată de imagine pentru instantanee a fost eliminată. Folosește entitatea camerei de pe panou. Pe panourile cu difuzor, entitatea numerică separată pentru volum a fost eliminată. Folosește volumul playerului media prin `media_player.volume_set`. Dacă automatizările sau scripturile mai folosesc entitatea numerică pentru volum, o remediere îți arată care sunt acestea. Pentru entitatea de instantanee eliminată nu există o remediere echivalentă, așa că verifică tu ce o folosește.

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## Restaurarea unei copii de rezervă pe un panou fără root poate omite setări

O copie de rezervă a setărilor creată pe un panou cu acces root poate conține setări pe care un panou fără root nu le poate aplica. La restaurare, setările indisponibile sunt enumerate și omise, iar cele acceptate sunt aplicate. Verifică rezultatul restaurării pentru a vedea ce setări au fost omise sau ce operațiuni au eșuat.
