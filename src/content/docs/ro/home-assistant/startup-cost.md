---
title: Timpul adăugat la pornire
description: Cât timp adaugă Panel Assistant la pornirea Home Assistant, cum este limitat acest timp și cum a fost măsurat.
---

Home Assistant așteaptă ca toate integrările să își termine configurarea înainte să anunțe că a pornit. Această pagină arată cât din timpul de așteptare îi revine integrării Panel Assistant, conform măsurătorilor pentru Panel Assistant 1.1, și cum este menținut acest timp la un nivel redus.

<a id="what-it-costs"></a>

## Cât durează

| Panouri | Toate panourile răspund | Panouri oprite | Panouri care acceptă conexiunea și nu răspund niciodată |
| ------- | ----------------------- | -------------- | ------------------------------------------------------- |
| 1       | 0,3 s                   | 0,1 s          | 2,6 s (11,7 s în versiunea 1.0)                         |
| 10      | 0,3 s                   | 0,1 s          | 2,6 s (11,7 s în versiunea 1.0)                         |
| 30      | 0,4 s                   | 0,2 s          | 2,6 s (11,7 s în versiunea 1.0)                         |

Fiecare valoare este mediana timpilor totali de configurare ai integrării Panel Assistant raportați de Home Assistant la trei porniri ale unei instalări noi. Aproximativ 0,14 s sunt alocate operațiunilor comune, efectuate o singură dată, indiferent de numărul de panouri. Restul timpului depinde de panoul cel mai lent, deoarece panourile sunt configurate în paralel. Când panourile răspund, aproape tot acest timp se consumă așteptând răspunsul panoului, așa că panourile suplimentare aproape că nu măresc durata. Configurarea pentru 30 de panouri a durat cu 0,06 s mai mult decât cea pentru un singur panou.

În aceleași măsurători, operațiunile proprii ale integrării Panel Assistant nu au blocat bucla de evenimente Home Assistant mai mult de 0,03 s la un moment dat în timpul configurării. Astfel, celelalte integrări care porneau simultan au putut continua.

Într-o instalare Home Assistant de producție de mari dimensiuni, cu aproximativ 200 de integrări și zece panouri, Home Assistant a raportat 8,3 s pentru o versiune de dezvoltare a integrării Panel Assistant 1.1, anterioară acestor îmbunătățiri. La pornirea respectivă, unul dintre panouri se repornea la rândul său. În 29 de reporniri pe parcursul unei săptămâni, Panel Assistant a depășit o singură dată pragul de 10 secunde la care Home Assistant emite un avertisment.

<a id="how-it-is-kept-down"></a>

## Cum este limitat timpul de așteptare

- **Panourile sunt interogate în paralel.** Pentru fiecare panou, prima verificare a stării de funcționare și prima verificare a stării actualizărilor au loc în același timp cu verificările celorlalte panouri. Cele două verificări ale aceluiași panou se desfășoară și ele în paralel.
- **Un panou care nu răspunde nu poate bloca pornirea peste limita de așteptare.** Configurarea așteaptă cel mult 2,5 s primul răspuns al unui panou, cam de două ori cât cel mai lent prim răspuns măsurat de la gazda Home Assistant către un panou real. În versiunea 1.0, un panou care accepta conexiunea și nu răspundea niciodată întârzia pornirea Home Assistant cu 11,7 s. Interogarea continuă în fundal, iar entitățile panoului se actualizează imediat ce acesta răspunde.
- **Un panou conectat nu apare niciodată ca indisponibil.** Dacă panoul se conectează la Home Assistant cât timp prima interogare încă așteaptă un răspuns, apare imediat ca fiind conectat.
- **Verificarea versiunilor noi rulează în fundal.** Căutarea versiunilor noi are loc în afara configurării.
- **Un test verifică aceste limite.** Suita de teste Panel Assistant configurează 30 de panouri. Testul eșuează dacă un panou care nu răspunde niciodată blochează configurarea sau dacă aceasta atinge pragul de 10 secunde la care Home Assistant avertizează că o configurare durează prea mult. Testul acoperă atât panourile care răspund, cât și pe cele care nu răspund niciodată.

La fiecare pornire Home Assistant, Panel Assistant scrie în jurnal o linie de nivel informativ cu propriul timp de configurare, numărul de panouri, timpul înregistrat pentru panoul cel mai lent și numărul de panouri care nu au răspuns în limita de așteptare. În mod implicit, Home Assistant ascunde mesajele de nivel informativ. Pentru a vedea această linie, adaugă următoarea configurație în `configuration.yaml`.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

<a id="how-it-was-measured"></a>

## Cum a fost măsurat

- **În producție, numai prin citire.** Timpii de configurare raportați de Home Assistant au fost citiți prin API-ul său WebSocket (`integration/setup_info`). Au fost consultate și jurnalul de bază al Home Assistant pentru cele 29 de reporniri dintr-o săptămână și măsurătorile timpului de răspuns al API-ului local al fiecărui panou. Timpii de răspuns au fost măsurați de trei ori pentru fiecare panou, de pe gazda Home Assistant.
- **În dezvoltare.** O instalare nouă Home Assistant, cu aceeași versiune Home Assistant ca în suita de teste, a fost pornită cu 1, 10 și 30 de intrări Panel Assistant, de câte trei ori pentru fiecare configurație, folosind panouri simulate pe aceeași mașină. Panourile simulate fie răspundeau după timpul măsurat de pe gazda de producție, fie refuzau conexiunea pentru a simula un panou oprit, fie o acceptau fără să răspundă pentru a simula un panou blocat. O mică integrare auxiliară a înregistrat etapele de configurare Panel Assistant, întârzierile buclei de evenimente și toate cererile primite de panourile simulate. O rulare în modul de depanare a raportat fiecare funcție de apel invers din bucla de evenimente care a durat mai mult de 0,02 s.
- **Importuri.** Încărcarea codului Panel Assistant durează aproximativ 0,45 s, cea mai mare parte a timpului revenind bibliotecii pentru transmiterea audio în flux folosite de funcțiile vocale. Home Assistant o încarcă pe un fir de execuție separat de bucla de evenimente. Încărcarea are loc tot în timpul configurării. Home Assistant acceptă conexiunile panourilor înainte să termine pornirea, iar un panou care se conectează înainte ca serverul vocal să fie disponibil nu primește fluxul audio vocal pe acea conexiune.
