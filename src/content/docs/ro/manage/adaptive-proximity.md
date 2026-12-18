---
title: Proximitate adaptivă și trezire prin gest
description: Cum învață panoul să interpreteze senzorul de proximitate, ce raportează către Home Assistant și cum trezești ecranul cu un gest.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Senzorii de proximitate ai panourilor de perete cu Android nu folosesc o scară comună. Unii raportează o distanță, alții au doar două valori, polaritatea poate fi inversată, iar citirile în repaus pot varia între exemplare și versiuni de firmware. Aplicația panoului folosește modelul calibrat din profilul activ al senzorului sau un model salvat prin configurarea ghidată pentru a interpreta valoarea de repaus, valoarea de referință la apropiere și polaritatea.

![Configurarea ghidată a proximității, la pasul 3 din 7. Panoul îți cere să te apropii așa cum o faci de obicei și afișează timpul rămas](/screenshots/proximity-setup-screen-480.gif)

<a id="guided-setup"></a>

## Configurare ghidată

Deschide **Configurare**, apoi **Prezență și activarea ecranului** pentru a vedea dacă profilul activ al senzorului are un model utilizabil. Dacă opțiunea este disponibilă, pornește configurarea ghidată a proximității și urmează instrucțiunile de pe ecranul panoului. Panoul măsoară semnalul când nu se află nimic în fața lui și când faci intenționat mișcările cu mâna. Verifică rezultatul și salvează-l pe panou.

**Restabilește valorile implicite ale profilului** înlocuiește calibrarea salvată cu valorile implicite ale profilului senzorului, dacă există. Un senzor fără model utilizabil trebuie configurat prin procedura ghidată înainte să poată trezi ecranul prin proximitate. Trezirea prin atingere rămâne disponibilă pe panourile pe care a fost verificată.

<a id="home-assistant-entities"></a>

## Entități în Home Assistant

Dacă modelul învățat este fiabil și profilul hardware activ oferă o sursă de proximitate utilizabilă, dispozitivul panoului din Home Assistant primește:

- `binary_sensor.<panel>_proximity`, care indică prezența în apropiere sau la distanță conform modelului învățat
- `sensor.<panel>_proximity_level`, o valoare normalizată de la 0 (departe) la 100 (aproape), pe aceeași scară pentru toate panourile

Ambele entități rămân indisponibile cât timp datele sunt insuficiente sau senzorul nu funcționează corect. Panoul evită să raporteze valori aparent certe dintr-un model în care nu are încredere. Un senzor cu numai două valori poate totuși detecta prezența și gesturile de trezire. Nivelul se raportează doar dacă semnalul permite calcularea lui.

<a id="wake-on-wave"></a>

## Trezire prin gest

**Activare prin gest** folosește apropierea mâinii sau mișcarea validată de profilul senzorului ori prin configurarea ghidată. Gestul simplu declanșează trezirea la apropierea mâinii. Pentru gestul dublu, panoul verifică ambele mișcări înainte de a trezi ecranul. Configurarea și fluctuațiile scurte ale semnalului în repaus nu generează cereri de trezire.

Funcția are nevoie de o sursă de proximitate activă și de un model învățat gata de utilizare. Sursa poate fi un senzor Android obișnuit sau o metodă de acces aleasă de profilul hardware. Interfața web și datele de diagnostic ale panoului arată metoda folosită efectiv și dacă este gata. Simpla declarare a senzorului în profil nu îl face disponibil.

## Oprirea ecranului în repaus

Cu **Repaus automat** pornit, panoul oprește ecranul când nu este nimeni în apropiere. Setarea **Prezență** alege metoda de detectare. **Automată** învață din citirile senzorului de proximitate când atingi ecranul, **Dispozitiv Home Assistant** folosește dispozitivele de prezență din zona panoului, **Manuală** folosește citirile din configurarea ghidată, iar **Hibridă** pornește de la acele citiri și continuă să învețe. Orice atingere a ecranului este considerată prezență. Dacă setarea **Prezență** este **Dezactivată** sau modul **Dispozitiv Home Assistant** nu are niciun dispozitiv utilizabil, ecranul se oprește după intervalul **Timp de inactivitate la atingere** (implicit 30 de secunde) de la ultima atingere.

În Panel Assistant 1.1, cu aplicația de panou 1.1, opțiunea **Luminile din cameră indică prezența** (oprită implicit) consideră o lumină luată în calcul care este aprinsă drept semn de prezență, în orice mod de detectare. Sunt luate în calcul luminile din zona panoului sau luminile pe care le alegi. Aprinderea oricăreia trezește ecranul. Când toate aceste lumini sunt stinse și niciun alt semnal nu indică prezență, ecranul se oprește după ce a trecut intervalul de inactivitate de la ultima atingere. Opțiunea are efect doar cu repausul automat pornit. În Panel Assistant 1.1, **Timp de inactivitate la atingere** apare și ca entitate numerică a dispozitivului panoului în Home Assistant, dezactivată la creare.
