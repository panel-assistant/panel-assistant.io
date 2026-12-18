---
title: Shelly Wall Display XL
description: Date hardware pentru Shelly Wall Display XL, un panou de 10,1 inchi cu RK3566 și Android 11, cu numele de cod Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 inchi
support: Netestat
root: Acces root neconfirmat pe acest model
webview_ships_with: 'Google WebView 131.0.6778.105 pe firmware-ul din raportul proprietarului'
webview_can_reach: 'Neconfirmat. Semnatarul versiunii instalate și metoda de actualizare nu au fost verificate'
released: '2025-09 (estimativ)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Păstrează firmware-ul 2.8.5 sau o versiune anterioară]
**Nu actualiza panoul Shelly Wall Display XL la firmware-ul 2.8.6 ori 2.8.7 până la confirmarea compatibilității acestor versiuni.** Firmware-ul 2.8.6 elimină excepția în funcție de model de la blocarea impusă prin rolul Device Owner și adaugă un mecanism de supraveghere pentru `ACTION_PREFERRED_ACTIVITY_CHANGED`. Ori de câte ori rulează activitatea principală Stargate sau se schimbă aplicația HOME, mecanismul impune din nou, necondiționat, lansatorul Stargate al Shelly ca aplicație HOME preferată permanent. Firmware-ul 2.8.7 păstrează această blocare. Firmware-ul 2.8.6 elimină și opțiunea **Uninstall all updates**. Vezi [avertismentul privind firmware-ul familiei](/ro/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Proprietarii au trimis date de diagnostic și capturi brute ale evenimentelor de intrare în [raportul de asistență pentru XL](https://github.com/panel-assistant/android/issues/165).** Acestea confirmă identificatorii hardware și codurile de intrare de mai jos. Gestionarea butoanelor, trezirea prin proximitate și comutarea releului în Panel Assistant trebuie încă validate pe un XL. Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru surse, mecanismul de actualizare OTA a firmware-ului, modul de acces și observațiile despre securitate comune întregii game.
:::

Wall Display XL, cu numele de cod de firmware **Blake**, are un ecran de 10,1 inchi, un Rockchip RK3566 (Cortex-A55) și Android 11. Este cel mai mare și mai performant model din [familia Shelly Wall Display](/ro/hardware/panels/shelly/). Folosește ramura OTA modernă **WallDisplayV2** (arm64-v8a), ca și [X1i](/ro/hardware/panels/shelly/wall-display-x1i/), [X2i](/ro/hardware/panels/shelly/wall-display-x2i/), Maverick și Dayna, și are acces la magazinul integrat AppStore.

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

**ADB prin rețea pe portul TCP 5555 fără computer nu a fost verificat pe acest model.** Nici activarea inițială a depanării prin USB și nici deblocarea din meniul producătorului nu au fost verificate pe acest model. [Procedura pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) este confirmată doar pe X2i. Firmware-ul comun nu dovedește că funcționează și aici. Cere de la Shelly procedura pentru modelul și firmware-ul tău. Folosește [programul de instalare prin USB](/ro/install/install-over-usb/) abia după ce ai acces la depanarea prin USB și la o conexiune USB de date. O versiune de firmware care permite acces root nu activează singură depanarea.

<a id="also-sold-as"></a>

## Alte denumiri

Shelly Wall Display XL, nume de cod de firmware Blake.

|         |                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                                                                                    |
| Ecran   | 10,1 inchi                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Android | 11                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ABI     | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Senzori | Datele de diagnostic de la proprietari enumeră senzori Android de lumină și de proximitate cu trezire. Evenimentele de mișcare prin `gpio_keys` necesită verificare fizică în apropiere și la distanță.                                                                                                                                                                                                                            |
| Releu   | 1 ieșire                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Root    | Accesul root nu a fost confirmat pe acest model. OTA din ramura modernă nu indică tipul de compilare. Pe un [Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/) testat cu firmware-ul din fabrică 2.5.4, opțiunile pentru dezvoltatori și depanarea prin USB se deblochează din aplicația Settings. ADB se conectează apoi în continuare fără root. Nu s-a testat dacă procedura este valabilă și pentru acest model. |
| Lansare | Aproximativ în septembrie 2025. Shelly a lansat XL în Europa în jurul datei de 10 septembrie 2025 ([articol despre lansare, Notebookcheck, septembrie 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html)).                                                                                                                                                                     |

:::caution
Browserul integrat Home Assistant de pe XL a avut probleme de afișare și de aranjare a elementelor cu interfața Home Assistant 2025.12 și cu o versiune preliminară 2026.1 (urmărite în [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) și `#28746`, iar compatibilitatea cu Core în [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665)). Pe același dispozitiv, o aplicație care folosea WebView de sistem a afișat corect interfața. Problema ținea de WebView din browserul integrat.
:::

<a id="owner-reported-hardware"></a>

## Date hardware raportate de proprietari

[Datele de diagnostic și capturile de intrare ale proprietarilor](https://github.com/panel-assistant/android/issues/165) identifică XL drept **Shelly Blake**, cu ecran de 1280×800, Android 11 și Google WebView 131.0.6778.105 pe firmware-ul din raport. Dispozitivele de intrare sunt identificate după nume. Numerele `event` pot varia între porniri sau modele.

| Dispozitiv de intrare | Evenimente raportate | Ce s-a stabilit                                                                                                                                                        |
| --------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `adc-keys`            | `KEY_F1`–`KEY_F4`    | Patru butoane în față, în ordine de sus în jos                                                                                                                         |
| `rk805 pwrkey`        | `KEY_F10`            | Butonul de pornire și oprire a ecranului                                                                                                                               |
| `gpio_keys`           | `KEY_F5`, `KEY_F6`   | Evenimente de mișcare. Asocierea F5 cu apropierea și F6 cu depărtarea este dedusă din capturi și trebuie verificată printr-un test fizic în care se notează pozițiile. |

**Suportul pentru butoanele și proximitatea specifice XL este disponibil în aplicația panoului de la versiunea 1.0.1.** Profilul identifică dispozitivele de intrare după numele de mai sus și permite unei aplicații obișnuite să primească evenimente prin serviciul de accesibilitate Android, dacă este activat. F5 și F6 sunt tratate separat, ca evenimente de proximitate, distinct de apăsarea butoanelor din tabloul de bord.

Evenimentele brute de intrare din Linux nu dovedesc că Android transmite aceleași taste serviciului de accesibilitate al Panel Assistant. Această metodă fără root trebuie verificată printr-o captură pe dispozitiv înainte de a confirma acțiunile butoanelor sau trezirea prin proximitate. [X2i](/ro/hardware/panels/shelly/wall-display-x2i/) nu are butoane fizice și nu poate confirma funcționarea comenzilor de pe XL.

Serviciul Android pentru senzori enumeră un senzor obișnuit de lumină și un senzor de proximitate cu trezire, care nu necesită permisiuni. Captura proprietarului arată că senzorul de lumină furnizează valori, dar nu confirmă citiri calibrate de proximitate sau comportamentul la trezire. Fișierul cu valorile brute ale senzorului de pe X2i, `/sys/class/st_psensor/psensor_value`, lipsea de pe acest XL.

Exportul de diagnostic enumeră și `/sys/class/strelay/relay1`. În Panel Assistant 1.1, profilul XL oferă prin acest fișier un singur releu cu polaritate inversată (scrierea valorii `0` îl pornește). Releul apare numai dacă aplicația panoului poate citi și scrie fișierul fără acces root. Bornele releului nu funcționează când panoul este alimentat prin USB. Comutarea releului prin acest fișier rămâne de confirmat pe un XL. Accesul fără privilegii la releu măsurat pe X2i este specific hardware-ului și firmware-ului acelui model.

Proprietarul a lămurit raportul inițial privind consumul ridicat de CPU. Tabloul de bord afișa patru camere. Cu un tablou de bord gol, timpul inactiv a revenit la aproximativ **360% din 400%** pe cele patru nuclee. Raportul nu dovedește o problemă de utilizare a procesorului în Panel Assistant.

Setările implicite pentru panourile Shelly moderne preiau [rezultatele măsurate pe firmware-ul X2i](/ro/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line), inclusiv stingerea completă a ecranului fără root și comenzile Înapoi și Acasă, fără Aplicații recente. Aceste rezultate sunt distincte de verificarea fizică a comenzilor proprii modelului XL. Nu s-a confirmat că Panel Assistant poate reporni acest model fără root sau fără un utilitar privilegiat.

Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru explicația completă a modului de acces, adresele de actualizare OTA (ramura `WallDisplayV2`) și istoricul versiunilor de firmware.

<a id="source"></a>

## Sursă

[Baza de cunoștințe pentru Shelly Wall Display XL](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
