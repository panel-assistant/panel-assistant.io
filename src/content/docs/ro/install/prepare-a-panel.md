---
title: 'Pregătește panoul'
description: 'De ce are nevoie un panou înainte de instalarea Panel Assistant și ce actualizare WebView stabilește dacă primul tablou de bord se afișează corect.'
---

Înainte de a adăuga un panou, trebuie să pregătești depanarea. Afișarea corectă a primului tablou de bord depinde și de WebView. Pașii diferă în funcție de model și de firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Activează opțiunile pentru dezvoltatori și depanarea

Programul de instalare comunică cu panoul prin interfața de depanare Android. Producătorii o pot dezactiva sau restricționa. O activezi de pe panou, din setările lui, fără să instalezi nimic pe computer. Pe majoritatea panourilor deschizi **Setări (Settings)**, apoi **Despre (About)** și apeși de șapte ori pe **Număr versiune (Build number)** până când panoul îți confirmă că ești dezvoltator. În Setări apare apoi **Opțiuni pentru dezvoltatori (Developer options)**. Unii producători ascund sau redenumesc opțiunea. [Paginile hardware](/ro/hardware/) descriu pașii cunoscuți și marchează procedurile neverificate. În opțiunile pentru dezvoltatori, activează **Depanare prin USB (USB debugging)** pentru [instalarea prin USB](/ro/install/install-over-usb/) sau **ADB prin rețea pe portul TCP 5555** pentru instalarea prin rețea. Nu toate panourile au o opțiune pentru ADB prin rețea. Verifică pagina hardware pentru modelul tău. Dacă opțiunea lipsește, folosește USB după ce depanarea prin USB devine disponibilă. Dacă nici accesul prin USB nu a fost verificat, cere furnizorului instrucțiuni pentru model și firmware înainte să alegi o metodă de instalare. Accesul root este separat și nu e necesar pentru instalarea Panel Assistant. Funcția Android **Depanare wireless (Wireless debugging)**, care cere asociere, folosește altă metodă de conectare, pe care acest program de instalare nu o acceptă.

Dacă panoul cere autorizarea conexiunii, cineva trebuie să accepte cererea pe ecranul panoului. Aceasta nu poate fi acceptată de la distanță. Bifează **Permite întotdeauna de pe acest computer (Always allow from this computer)**, apoi atinge **Permite (Allow)**. Astfel, Home Assistant poate instala și actualiza aplicația de pe panou.

Panoul reține autorizarea până când o revoci, chiar dacă elimini aplicația. Versiunile mai noi de Android pot și ele să șteargă autorizarea după șapte zile în care nu a fost folosită. Pentru a o revoca pe majoritatea panourilor, deschide **Opțiuni pentru dezvoltatori (Developer options)** și selectează **Revocă autorizările pentru depanare prin USB (Revoke USB debugging authorizations)**. Astfel revoci autorizarea tuturor computerelor pe care le-a autorizat panoul. Dacă Home Assistant are din nou nevoie de autorizare, ți-o va cere.

Panoul nu are nevoie de o adresă fixă. Panel Assistant îl poate regăsi dacă adresa lui se schimbă.

## 2. WebView de sistem este la zi

WebView de sistem, numit și motorul browserului de pe panou, afișează tabloul de bord. Dacă WebView este vechi, tabloul de bord poate rămâne gol sau se poate afișa doar parțial.

Pe panourile compatibile, atât programul de instalare prin rețea, cât și cel prin USB pot cere o actualizare verificată și compatibilă a motorului de browser. Dacă actualizarea nu se poate termina, poți în continuare configura și asocia panoul. Pentru a continua o încercare neterminată, deschide remedierea pentru actualizarea panoului în Home Assistant și alege **Încearcă din nou (Try again)**. Se verifică mai întâi ce s-a făcut deja și abia apoi se solicită o nouă încercare. Actualizările eșuate nu sunt reîncercate după un program.

Asistentul de configurare te avertizează dacă motorul de browser integrat este prea vechi. Poți termina configurarea și asocierea, dar e posibil ca tabloul de bord să nu se afișeze. Dacă panoul nu poate instala actualizarea, urmează [Actualizarea WebView de sistem](/ro/hardware/guides/update-the-webview/).

## Înainte de modificări ireversibile

Panel Assistant nu rescrie firmware-ul și nu acordă acces root. Pe unele panouri poți face manual aceste modificări. Recuperarea este posibilă doar în anumite cazuri. Dacă alegi această cale, citește mai întâi [Copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/), apoi consultă [Actualizări și recuperare](/ro/manage/updates-and-recovery/) pentru a afla ce poți salva înainte și pentru ce nu există copie de rezervă.
