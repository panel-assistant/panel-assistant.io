---
title: Dimensionarea afișajului
description: Potrivește dimensiunea tabloului de bord Home Assistant de pe panou cu cea din browserul de pe computer, reglând densitatea și dimensiunea textului.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Un tablou de bord Home Assistant proiectat într-un browser pe computer se afișează adesea la altă scară pe un panou de perete cu Android. Cardurile pot fi prea mari, cu margini tăiate, sau prea mici. Pe telefon, aspectul este de obicei apropiat de cel de pe computer. Pe panouri apar mai des diferențe, deoarece densitatea și scara textului stabilite de producător nu se potrivesc mereu cu ecranul fizic. În aplicația panoului, deschide **Instalare**, apoi **Dimensiuni de afișare**, unde poți regla **Densitate logică (dpi)** și **Dimensiunea textului**. De obicei trebuie să le reglezi pe amândouă.

:::caution[Funcție experimentală]
Comenzile funcționează, dar valorile potrivite pentru fiecare panou nu au fost încă stabilite. Încearcă diferite valori pentru densitate și dimensiunea textului. Ne poți spune ce valori funcționează bine pe modelul tău.
:::

<a id="using-it"></a>

## Cum folosești comenzile

Cardul **Dimensiuni de afișare** din fila **Instalare** îți permite să setezi și să aplici imediat o densitate logică și o dimensiune a textului personalizate sau să revii la densitatea de bază Android din fabrică. Ambele valori se păstrează după repornire, deoarece sunt setări de sistem Android.

:::note
Ai nevoie de o metodă aprobată de acces privilegiat, de obicei comanda `su` a producătorului sau [utilitarul de acces root](https://github.com/panel-assistant/android/blob/main/helper/README.md). Un panou compatibil fără root poate aplica aceste modificări dacă accesul extins opțional a fost deja aprobat pe panou. Dacă nicio metodă compatibilă nu este disponibilă, cardul rămâne vizibil, dar blocat.
:::

Pentru reglaj, deschide același tablou de bord într-un browser pe computer, ca reper. Redu densitatea până când aspectul se potrivește și încap mai multe carduri, apoi ajustează dimensiunea textului. Valorile potrivite depind de model și de locul în care este montat panoul, inclusiv de rezoluție, de distanța de la care este privit și de aspectul tabloului de bord.

Unele modele compatibile au o valoare recomandată pentru densitate, iar majoritatea acestora au și o dimensiune recomandată pentru text. Dacă un panou fără o metodă de acces privilegiat raportează valori recomandate în timpul configurării prin ADB, Panel Assistant încearcă să le aplice prin ADB. Salvează valorile anterioare înainte de a le modifica și încearcă să le restaureze când elimini aplicația. Dacă restaurarea eșuează, eroarea este înregistrată în jurnal, iar eliminarea se poate totuși încheia.

<a id="the-two-controls"></a>

## Cele două comenzi

| Comandă                    | Ce modifică                                                                                                                                                                                                                                       | Mecanism                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Densitate logică (dpi)** | Întregul aspect. Suprafața de afișare efectivă în dp se calculează ca `physical px ÷ (density / 160)`. La densitate mai mică încap mai multe elemente, ca în fereastra mai largă de pe computer. La densitate mai mare, elementele apar mai mari. | `wm density <n>`                     |
| **Dimensiunea textului**   | Textul din tabloul de bord. Scara textului din setările de sistem Android devine `textZoom` în WebView (`textZoom = scale × 100`).                                                                                                                | `settings put system font_scale <f>` |

Comanda Android `wm density` afișează valoarea de bază din fabrică drept `Physical density`. În acest context, este densitatea pe care Android o folosește pentru aspect după ce elimini valoarea personalizată. Nu reprezintă o măsurare a pixelilor pe inch ai ecranului. Aplicația panoului o afișează ca **valoare din fabrică** și afișează densitatea fizică în PPI numai pentru profiluri hardware ale căror dimensiuni de ecran au fost verificate independent.

Schimbarea densității redimensionează aspectul, dar textul poate rămâne la altă dimensiune față de cea de pe computer. Poți corecta textul din setarea pentru dimensiunea lui. Reglând ambele valori, poți obține pe panou aspectul din browserul în care ai proiectat tabloul de bord.
