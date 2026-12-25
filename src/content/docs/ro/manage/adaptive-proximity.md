---
title: Proximitate adaptivă și activare la mișcarea mâinii
description: Configurează senzorul de proximitate al panoului, activează ecranul cu o mișcare a mâinii și alege când intră în repaus.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Pentru a activa ecranul cu o mișcare a mâinii, deschide **Configurare** în [interfața web a panoului](/ro/home-assistant/custom-integration/). Deschide **Comportament** și activează opțiunea **Activare la mișcarea mâinii**. Este dezactivată implicit.

Funcția are nevoie de un senzor de proximitate funcțional ale cărui citiri panoul a învățat să le interpreteze. Dacă interfața web nu arată că senzorul este gata de utilizare, pornește configurarea ghidată.

Unele panouri se trezesc când apropii mâna. La altele trebuie să miști mâna de două ori. Profilul senzorului sau configurarea ghidată stabilește ce gest este necesar.

<a id="guided-setup"></a>

## Configurare ghidată

1. Deschide **Configurare**, apoi **Prezență și activare**.
2. Dacă opțiunea este disponibilă, alege **Configurează proximitatea pe panou**.
3. Urmează instrucțiunile de pe ecranul panoului.
4. Verifică rezultatul și salvează-l pe panou.

![Configurarea ghidată a proximității, la pasul 3 din 7. Panoul îți cere să te apropii așa cum o faci de obicei și afișează timpul rămas](/screenshots/proximity-setup-screen-480.gif)

Configurarea este opțională când **Prezență** este setată la **Automată** și senzorul raportează distanța. Un senzor care raportează doar aproape sau departe trebuie configurat, cu excepția cazului în care profilul său are valori implicite.

**Restabilește valorile implicite ale profilului** înlocuiește calibrarea salvată cu valorile implicite ale profilului senzorului, dacă există.

<a id="screen-sleep"></a>

## Repausul ecranului

În **Configurare**, caută cardul **Repaus automat**. Când este activată opțiunea **Repaus automat**, panoul oprește ecranul când nu este nimeni în apropiere. Setarea **Prezență** stabilește metoda de detectare:

- **Automată** învață să interpreteze citirile senzorului de distanță pe baza atingerilor tale. Pentru alți senzori, folosește valorile implicite ale profilului sau configurarea ghidată.
- **Dispozitiv Home Assistant** folosește dispozitivele de prezență din zona panoului.
- **Manuală** folosește citirile din configurarea ghidată.
- **Hibridă** pornește de la acele citiri și continuă să învețe.

Când folosește un senzor de prezență, panoul așteaptă cel puțin 10 minute de la ultima detectare a prezenței sau de la ultima atingere. Poate învăța să aștepte mai mult, până la o oră.

Dacă setarea Prezență este **Dezactivată** sau modul **Dispozitiv Home Assistant** nu are niciun dispozitiv utilizabil, ecranul se oprește după intervalul stabilit în **Timp de așteptare după ultima atingere**. Valoarea implicită este de 30 de secunde fără nicio atingere.

<a id="room-lights"></a>

### Luminile din cameră

Opțiunea **Luminile din cameră indică prezența** necesită Panel Assistant 1.1 și versiunea 1.1 a aplicației panoului. Este dezactivată implicit. Funcționează în toate modurile de detectare a prezenței, dar numai când opțiunea Repaus automat este activată.

Sunt luate în calcul luminile din zona panoului sau luminile pe care le alegi. Când se aprinde oricare dintre ele, ecranul se activează. Dacă o lumină rămâne aprinsă, panoul consideră că este cineva în cameră.

Când toate luminile sunt stinse și nu se detectează prezența nimănui, ecranul se oprește la sfârșitul intervalului de așteptare de mai sus.

<a id="home-assistant-entities"></a>

## Entități în Home Assistant

Dacă senzorul de proximitate funcționează și panoul a învățat să îi interpreteze citirile, panoul adaugă:

- `binary_sensor.<panel>_proximity`: aproape sau departe.
- `sensor.<panel>_proximity_level`: de la 0 (departe) la 100 (aproape). Un senzor care raportează doar aproape sau departe dă doar valorile 0 sau 100.

Cât timp panoul este conectat, ambele entități afișează **Necunoscut** dacă datele sunt insuficiente sau senzorul nu funcționează corect.

Panel Assistant 1.1 adaugă și entitatea numerică Timp de așteptare după ultima atingere, dezactivată la creare.
