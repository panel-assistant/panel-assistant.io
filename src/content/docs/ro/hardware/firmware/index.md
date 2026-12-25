---
title: Firmware
description: Răsfoiți versiunile de firmware Sonoff, Shelly și Meta Portal indexate după model și versiune, cu disponibilitatea înregistrată și linkuri către arhive.
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Căutați firmware-ul după model și versiune](/ro/hardware/firmware/builds/). Dacă linkul producătorului nu mai funcționează, folosiți copia arhivată, dacă apare în index. Înainte de a schimba firmware-ul oricărui panou, citiți [Copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display: păstrați firmware-ul 2.8.5 sau o versiune anterioară]
**Nu actualizați încă modelele X2i, XL, X1i, U1 sau D1 la firmware-ul 2.8.6 sau 2.8.7.** În ambele versiuni, ecranul de pornire propriu al Shelly îl înlocuiește pe cel ales de dvs. de fiecare dată când pornește sau când se schimbă aplicația pentru ecranul de pornire. Nu puteți anula niciuna dintre cele două actualizări din meniul Setări al Shelly, deoarece versiunea 2.8.6 a eliminat opțiunea **Dezinstalați toate actualizările**.

Modelele originale Wall Display și X2 (Gen 1, `WallDisplay`) nu au această problemă cu ecranul de pornire. Consultați [avertismentul privind firmware-ul Shelly](/ro/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware după producător

- **Sonoff NSPanel Pro:** [adresele de descărcare, calea de actualizare și pașii pentru rescrierea firmware-ului](/ro/hardware/firmware/nspanel-pro/). Indexul versiunilor listează separat modelele 86P și 120P.
- **Shelly Wall Display:** [alegerea și instalarea unei versiuni](/ro/hardware/panels/shelly/#firmware-ota-mechanism). Indexul versiunilor arată ce fișiere de actualizare folosește fiecare model documentat.
- **Meta Portal:** [versiunile pentru fiecare model](/ro/hardware/panels/meta/#firmware), cu copii arhivate ale fișierelor oferite de producător.
- **Smatek S9E:** [cele două versiuni ale producătorului pe care le-am analizat](/ro/hardware/panels/smatek/s9e/#firmware-versions). Linkurile originale de descărcare nu mai funcționează.

Dacă panoul dvs. nu este încă documentat, [trimiteți-ne o copie a firmware-ului său](/ro/hardware/firmware/submit/) pentru a ne ajuta să adăugăm suport pentru el.

Indexul enumeră numai versiunile găsite, așa că o versiune care lipsește din index poate totuși să existe. Includerea unei versiuni în index nu înseamnă că am evaluat-o.

<a id="firmware-updates-and-capabilities"></a>

## Actualizări de firmware și funcționalități

O actualizare poate remedia o vulnerabilitate de securitate și, în același timp, poate bloca accesul necesar unor funcții Panel Assistant. Înainte de actualizare, verificați modelul exact și versiunea exactă de firmware pe [pagina panoului](/ro/hardware/#panels). Dacă amânați actualizarea, nu beneficiați nici de corecțiile de securitate incluse, așa că puneți în balanță aceste corecții și accesul pe care l-ați pierde.

Recomandarea de a amâna o anumită actualizare nu înseamnă că vă recomandăm să reveniți la o versiune anterioară sau să păstrați orice versiune veche de firmware.

Dacă pagina panoului nu acoperă versiunea dvs. de firmware, considerați că nu se știe nici ce acces ați pierde, nici dacă vulnerabilitatea a fost remediată. [Versiunea nucleului](/ro/hardware/guides/root-access/#potential-routes-on-other-firmware) nu indică singură dacă o vulnerabilitate a fost remediată.
