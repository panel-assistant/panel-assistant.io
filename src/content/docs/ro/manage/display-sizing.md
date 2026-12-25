---
title: Dimensiuni de afișare
description: Potrivește dimensiunea tabloului de bord Home Assistant de pe panou cu cea din browserul de pe computer, reglând densitatea și dimensiunea textului.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Dacă pe panou cardurile sunt prea mari, au marginile tăiate sau sunt prea mici, modifică densitatea și dimensiunea textului.

1. Deschide același tablou de bord într-un browser pe computer.
2. În Home Assistant, alege panoul din bara laterală Panel Assistant. Deschide **Instalare**, apoi **Dimensiuni de afișare**.
3. Modifică valoarea pentru **Densitate logică (dpi)** până când aspectul corespunde celui de pe computer. O densitate mai mare mărește toate elementele, iar una mai mică le micșorează.
4. Reglează **Dimensiunea textului** până când textul are aceeași dimensiune ca pe computer. Această comandă modifică textul din tabloul de bord, iar densitatea modifică întregul aspect.

Modificările se aplică imediat și se păstrează după repornire. **Resetare** readuce densitatea la valoarea de bază din fabrică a sistemului Android și dimensiunea textului la 1.0.

<a id="if-display-sizing-is-locked"></a>

## Dacă opțiunea Dimensiuni de afișare este blocată

Aplicația nu poate modifica momentan aceste setări pe acest panou. Dacă panoul folosește [motorul de redare integrat](/ro/manage/built-in-renderer/), modifică în schimb **Zoom (%)** în fila **Configurare**.

În mod normal, dimensionarea afișajului necesită acces root oferit de producător (`su`) sau [utilitarul de acces root](https://github.com/panel-assistant/android/blob/main/helper/README.md). Chiar și fără niciuna dintre aceste metode, funcția poate fi disponibilă dacă firmware-ul panoului o permite.

<a id="recommended-values"></a>

## Valori recomandate

Unele modele compatibile au o valoare recomandată pentru densitate, iar majoritatea acestora au și o dimensiune recomandată pentru text. Dacă un panou care nu are nici `su`, nici utilitarul de acces root raportează aceste valori, Panel Assistant încearcă să le aplice în timpul configurării prin ADB. Încearcă să restaureze valorile anterioare când [elimină aplicația](/ro/manage/removal-risks/).
