---
title: Firmware
description: Răsfoiți versiunile de firmware Sonoff, Shelly și Meta Portal indexate după model și versiune, cu disponibilitatea înregistrată și linkuri către arhive.
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

Producătorii de panouri de perete publică foarte puține informații despre firmware. Adresele de descărcare nu sunt listate public, se schimbă fără notificare și dispar când apare o versiune nouă, iar notele de lansare lipsesc adesea. Indexul firmware consemnează ce s-a găsit, astfel încât o versiune cunoscută să poată fi în continuare localizată, verificată și, dacă a fost arhivată, recuperată după ce producătorul o elimină.

<span id="what-the-index-records"></span>

## Ce consemnează indexul

Indexul consemnează modelul, versiunea, adresa de descărcare și dimensiunea fiecărui obiect firmware, împreună cu verificările disponibilității și capturile Wayback, acolo unde au fost înregistrate. [Răsfoiți toate versiunile indexate după model și versiune](/ro/hardware/firmware/builds/). [Fișierele cu date sursă](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) combină datele cataloagelor Sonoff și Shelly cu metadate ale pachetelor Meta Portal verificate manual. Monitorul zilnic al adreselor furnizează istoricul disponibilității pentru Sonoff și Shelly.

:::note
Indexul enumeră numai versiunile care au fost găsite. Absența unei intrări nu stabilește dacă producătorul a lansat versiunea respectivă.
:::

<span id="firmware-by-vendor"></span>

## Firmware după producător

:::danger[Shelly Wall Display: păstrează firmware-ul 2.8.5 sau o versiune anterioară]
**Nu actualiza modelele moderne Shelly Wall Display (X2i, XL, X1i, U1 sau D1) la firmware-ul 2.8.6 ori 2.8.7 până la confirmarea compatibilității acestor versiuni.** Pe modelele WallDisplayV2, firmware-ul 2.8.6 elimină excepția în funcție de model de la blocarea impusă prin rolul Device Owner și adaugă un mecanism de supraveghere pentru `ACTION_PREFERRED_ACTIVITY_CHANGED`. Ori de câte ori rulează activitatea principală Stargate sau se schimbă aplicația HOME, mecanismul impune din nou, necondiționat, lansatorul Stargate al Shelly ca aplicație HOME preferată permanent (Gen 1 `WallDisplay` compilează un stub `DeviceAdminBridge` fără efect și omite `ShellyDeviceAdminReceiver` și `PreferredActivityReceiver`, deci nu impune această blocare HOME). Firmware-ul 2.8.6 elimină și opțiunea **Uninstall all updates**. Firmware-ul 2.8.7 păstrează această blocare. Vezi [avertismentul privind firmware-ul Shelly Wall Display](/ro/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/ro/hardware/firmware/nspanel-pro/): structura adreselor CDN CoolKit, verificarea unei adrese, calea de actualizare și procedura de rescriere verificată pe hardware. Versiunile pentru [86P și 120P](/ro/hardware/firmware/builds/) sunt enumerate separat.
- Shelly Wall Display: canalele OTA, punctele de acces pentru actualizări și formatul fișierelor sunt descrise pe [pagina familiei Shelly Wall Display](/ro/hardware/panels/shelly/#firmware-ota-mechanism). [Indexul versiunilor](/ro/hardware/firmware/builds/) asociază canalele OTA comune fiecărui model documentat.
- [Meta Portal](/ro/hardware/panels/meta/): [indexul versiunilor](/ro/hardware/firmware/builds/) enumeră metadate ale pachetelor verificate manual și linkuri către descărcările arhivate ale producătorului.
- Smatek S9E: cele două imagini de firmware din fabrică analizate și diferențele dintre ele sunt descrise pe pagina [Smatek S9E](/ro/hardware/panels/smatek/s9e/#firmware-versions).

Înainte de a schimba firmware-ul oricărui panou, citiți [Copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/).

Pentru a ajuta la adăugarea compatibilității cu un panou care nu este încă acoperit, urmează ghidul [Trimite o copie a firmware-ului](/ro/hardware/firmware/submit/) ca să colectezi prin ADB o copie în mod doar pentru citire, cu identificatorii mascați, și să o trimiți.

<span id="firmware-updates-and-capabilities"></span>

## Actualizări de firmware și funcționalități

Evaluările Panel Assistant pentru noi familii de panouri și versiuni de firmware ale producătorilor iau în considerare atât corecțiile de securitate, cât și accesul util proprietarului, inclusiv posibilele [căi bazate pe CVE-2026-43499](/ro/hardware/guides/root-access/#potential-routes-on-other-firmware). O descărcare indexată nu dovedește că versiunea a fost evaluată.

Când se verifică faptul că o actualizare închide accesul care oferă funcționalități utile Panel Assistant, îndrumările modelului ar trebui să numească versiunile exacte care funcționează și cele afectate, funcționalitatea pierdută, consecințele de securitate ale păstrării versiunii mai vechi și calea de recuperare disponibilă. Amânarea acelei actualizări poate fi apoi recomandată dacă avantajul funcționalității justifică compromisul de securitate pentru configurația respectivă. Aceasta nu este o recomandare de a păstra nediferențiat firmware vulnerabil sau de a reveni la o versiune mai veche pe un panou.

Înainte de a decide, verificați modelul și versiunea exacte în raport cu acele îndrumări. O corecție în Linux upstream nu dovedește că un producător a inclus-o; o versiune de nucleu neschimbată nu dovedește că lipsește. Fără dovezi verificate pentru versiunea exactă, considerați necunoscute atât păstrarea funcționalităților, cât și starea vulnerabilităților.
