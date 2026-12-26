---
title: Luminozitate adaptivă
description: Panoul învață cum variază lumina din încăpere și își reglează singur luminozitatea ecranului, fără o automatizare Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Luminozitatea adaptivă învață cum variază de obicei lumina din jurul panoului și reglează ecranul în funcție de aceasta. Este dezactivată implicit.

<a id="turn-it-on"></a>

## Activează funcția

1. Pe pagina dispozitivului corespunzător panoului din Home Assistant, alege **Vizitează**, apoi deschide **Configurare**.
2. Găsește cardul **Afișaj**. Dacă nu apare **Sursă de lumină ambientală**, alege **Avansat** în partea de sus a paginii.
3. Lasă câmpul **Sursă de lumină ambientală** gol pentru a folosi senzorul de lumină al panoului. Dacă acesta lipsește, nu este potrivit sau alt senzor este mai bine amplasat, alege din Home Assistant entitatea de iluminanță a altui senzor.
4. Activează **Luminozitate automată**.

Fără o sursă de lumină funcțională, luminozitatea adaptivă nu este disponibilă. Reglarea luminozității ecranului nu necesită acces root, dar posibilitatea de a citi senzorul de lumină al panoului poate depinde de model.

![Fila Configurare din interfața web a panoului. Cardul Afișaj arată sursa luminii ambiante, luminozitatea automată, nivelul minim, nivelul maxim, sensibilitatea și graficul zilnic al variațiilor luminii ambientale învățate de panou](/screenshots/ui-configure-dark.png)

Panoul învață nivelul obișnuit de lumină pentru fiecare moment al zilei din citirile adunate în cel mult șapte zile. Dacă folosește o entitate din Home Assistant, poate începe cu până la șapte zile din istoricul înregistrat al entității.

<a id="tune-it"></a>

## Reglează funcția

Aceste setări avansate apar după ce activezi **Luminozitate automată**. Dacă lipsesc, alege **Avansat** în partea de sus a paginii.

- **Nivel minim** stabilește cel mai mic nivel pe care îl poate alege reglarea automată, între 4% și 99%. Mărește-l dacă ecranul devine prea întunecat.
- **Nivel maxim** limitează luminozitatea automată la o valoare între 5% și 100%, peste minimul ales. Micșorează-l dacă ecranul devine prea luminos.
- **Sensibilitate**, setată implicit la 50%, stabilește cât de mult se adaptează ecranul la o schimbare de durată sau bruscă față de lumina obișnuită. Redu sensibilitatea dacă luminozitatea ecranului se schimbă brusc când aprinzi o lampă. La 0%, ecranul urmează doar tiparul învățat.

Niciunul dintre cele două niveluri nu limitează luminozitatea reglată manual. În perioada inițială de stabilizare, ecranul se adaptează la lumina măsurată indiferent de valoarea setării **Sensibilitate**.

Graficul pe șapte zile arată intervalul măsurat, nivelul de referință învățat și luminozitatea propusă.

<a id="change-brightness-by-hand"></a>

## Reglează manual luminozitatea

După o modificare manuală, reglarea automată are o influență redusă la început, apoi revine treptat la control complet în patru ore. Alege **Revino la modul complet automat** în **Configurare** pentru a reveni imediat.

<a id="start-learning-again"></a>

## Reia învățarea

După ce muți panoul, alege **Resetează istoricul învățat**, lângă **Revino la modul complet automat**. Fă același lucru când ultima săptămână nu mai este reprezentativă pentru încăpere.

După ce confirmi, panoul șterge istoricul de șapte zile al luminii pentru sursa de lumină, locația și fusul orar curente. Sursa de lumină și setarea **Luminozitate automată** rămân neschimbate.

Schimbarea sursei de lumină pornește un istoric separat. La fel se întâmplă dacă modifici semnificativ locația sau fusul orar în Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Folosește funcția din Home Assistant

Dacă panoul oferă entitatea `switch.<panel>_auto_brightness`, o poți folosi pentru a activa și dezactiva luminozitatea adaptivă. O modificare a entității `light.<panel>_screen` este considerată o modificare manuală.
