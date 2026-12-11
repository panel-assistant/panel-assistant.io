---
title: Luminozitate adaptivă
description: Panoul învață cum variază lumina din încăpere și își reglează singur luminozitatea ecranului, fără o automatizare Home Assistant.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Luminozitatea adaptivă este o funcție opțională a panoului. Învață cum variază de obicei lumina ambiantă și reglează ecranul fără o automatizare Home Assistant. Este dezactivată implicit. Poți regla luminozitatea manual sau din Home Assistant indiferent dacă funcția este activată.

![Fila Configurare din interfața web a panoului. Cardul Afișaj arată sursa luminii ambiante, luminozitatea automată, nivelul minim, sensibilitatea și graficul zilnic pe baza căruia panoul învață cum variază lumina](/screenshots/ui-configure-dark.png)

<a id="choose-the-light-source"></a>

## Alege sursa de lumină

Deschide **Configurare**, apoi **Afișaj** și alege **Sursă de lumină ambientală**:

- Lasă câmpul gol pentru a folosi senzorul de lumină al panoului dacă profilul hardware activ și verificarea efectuată pe panou indică ambele că este disponibil.
- Alege o entitate de iluminanță din Home Assistant dacă panoul nu are un senzor potrivit sau dacă alt senzor din încăpere măsoară mai bine lumina pe care o văd cei aflați acolo.

Pentru o sursă din Home Assistant, panoul se abonează doar la acea entitate. Dacă nu are nicio sursă disponibilă, aplicația panoului lasă reglarea adaptivă indisponibilă și nu estimează lumina după ora din zi.

Dacă sursa este o entitate de iluminanță din Home Assistant, panoul poate folosi până la șapte zile din istoricul existent al entității pentru a învăța variația obișnuită a luminii înainte să adune citiri noi. Pentru asta, entitatea trebuie să fie înregistrată și serviciul de istoric Home Assistant trebuie să fie disponibil. Dacă panoul nu primește un istoric utilizabil, începe să învețe din citirile noi.

<a id="turn-it-on-and-tune-it"></a>

## Activează și reglează funcția

Activează **Luminozitate automată** în același card Afișaj. Panoul păstrează până la șapte zile de citiri ale luminii ambiante și învață nivelul obișnuit pentru diferitele momente ale zilei. O creștere de scurtă durată peste acel nivel, de exemplu dacă aprinzi lumina în încăpere, poate ridica luminozitatea propusă peste nivelul de referință.

**Nivel minim** stabilește cea mai mică valoare pe care o poate propune reglarea automată și redistribuie intervalul învățat între **Nivel minim** și **Nivel maxim**. Îl poți seta între 4% și 99%. La 4% iluminarea de fundal este deja la minim, fără ca ecranul să se stingă. O valoare mai mică ar muta comanda fără să schimbe luminozitatea ecranului. Poți seta în continuare o luminozitate manuală mai mică.

**Nivel maxim** limitează luminozitatea automată la o valoare între 5% și 100%, peste minimul ales. Reglarea manuală poate depăși această limită.

**Sensibilitate** stabilește cât din abaterea față de nivelul învățat se reflectă în luminozitatea ecranului, după ce panoul confirmă că abaterea este reală. La 0%, panoul ignoră abaterea și folosește doar nivelul învățat. Valorile mai mici dau un răspuns mai stabil, iar valoarea implicită de 50% îți lasă aceeași marjă de reglare în ambele direcții. Panoul reacționează la o creștere scurtă a nivelului de lumină doar dacă aceasta a durat suficient sau a fost suficient de bruscă. La început, în perioada de stabilizare, ecranul urmează valorile măsurate după netezirea variațiilor, indiferent de sensibilitate. Setarea intră în vigoare pe măsură ce modelul continuă să învețe.

Graficul pe șapte zile arată intervalul măsurat, nivelul de referință învățat și luminozitatea propusă, atât înainte de activare, cât și după. Modificările nesalvate ale nivelului minim, nivelului maxim și sensibilității apar în previzualizare fără să modifice istoricul stocat.

Istoricul este separat pentru fiecare sursă și pentru fiecare context aproximativ de loc și oră, derivat din locația și fusul orar din Home Assistant. O schimbare semnificativă a locației, a fusului orar sau a sursei pornește un istoric separat, fără a folosi modelul învățat în alt context.

<a id="manual-changes-and-recovery"></a>

## Modificări manuale și revenire

Când reglezi manual luminozitatea, panoul reține preferința timp de patru ore, ca valoarea automată să nu anuleze imediat reglajul tău. La început, reglarea automată are o influență de 20%, apoi revine treptat la control complet în patru ore. Alege **Revino la modul complet automat** pentru a încheia imediat această perioadă.

Alege **Resetează istoricul învățat** după ce muți panoul sau schimbi sursa de lumină, ori dacă ultima săptămână nu mai este reprezentativă pentru încăpere. După confirmare se șterge istoricul de șapte zile pentru sursa și contextul curente, iar panoul începe să învețe din nou. Sursa selectată și starea luminozității automate se păstrează.

Luminozitatea adaptivă folosește setarea standard Android pentru luminozitatea ecranului și nu necesită acces root. Accesul la senzorul de lumină poate depinde de modul în care este conectat pe modelul respectiv. Profilul activ și verificarea efectuată pe panou decid dacă senzorul poate fi citit.

<a id="home-assistant-control"></a>

## Control din Home Assistant

Dacă panoul oferă entitatea `switch.<panel>_auto_brightness`, o poți folosi pentru a porni sau opri același reglaj automat. Luminozitatea ecranului se reglează în continuare prin `light.<panel>_screen`, iar o modificare din Home Assistant înregistrează aceeași preferință temporară ca o modificare făcută pe panou. Alege **Revino la modul complet automat** pe pagina Configurare pentru a reveni imediat la nivelul învățat.
