---
title: Leverandørpakker
description: Sådan forhindrer du udvalgte leverandørapps i at starte automatisk ved opstart og vise indhold oven på dit betjeningspanel. Ændringerne kan fortrydes.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Hvis en leverandørapp starter automatisk ved opstart eller lægger en svævende widget oven på dit betjeningspanel, kan du begrænse den. Et eksempel er `com.eWeLinkControlPanel` på Sonoff NSPanel Pro 120 efter en firmwareopdatering.

Panelet skal have **root eller [root-hjælperen](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Ellers forbliver kortet **Leverandørpakker** låst og forklarer, hvilken adgang der mangler.

<a id="tame-a-package"></a>

## Begræns en pakke

:::caution
Begræns kun leverandørsoftware, du genkender. Lad den være, hvis du er i tvivl. Hvis du deaktiverer en leverandørapp, du bruger som startskærm, kan panelet blive svært at betjene.

Hvis det sker, og du stadig kan åbne kortet **Leverandørpakker**, skal du vælge **Genaktivér** på kortet.
:::

På en Tuya TPA10 skal du [først få adb til at virke og erstatte panelets fysiske knapper](/da/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), ellers kan du miste adgangen til panelet.

1. Åbn **Panel Assistant** i sidebjælken i Home Assistant, og vælg panelet.
2. Åbn **Installér**, og find kortet **Leverandørpakker**.
3. Tryk på **Find en pakke …**, og kig først under **Anbefalet til dette panel**. En kort note ved hver app forklarer, hvorfor den er med på listen.
4. Hvis appen ikke er der, kan du kigge under **Andre apps** eller **Bruger mest CPU** eller indtaste appens pakkenavn.
5. Tryk på **Begræns** ud for appen. Hvis knappen **Begræns alle anbefalede apps** vises, begrænser den kun apps, der kan begrænses og har mærket **anbefalet**.

Dine valg træder i kraft, når førstegangsopsætningen er færdig. Hver gang panelappen starter, anvender den dine valg igen på de apps, der kan begrænses.

Når du begrænser en app, stoppes den og kan hverken starte automatisk ved opstart eller vise indhold oven på betjeningspanelet. Appen og dens data bliver på panelet.

Du kan ikke begrænse systemets brugerflade, Indstillinger, telefoni, Android-frameworket eller selve Panel Assistant.

<a id="undo-it"></a>

## Fortryd ændringen

Tryk på **Genaktivér** ud for appen på kortet **Leverandørpakker**. Panelappen forsøger også at gendanne den tilladelse til at vise indhold oven på betjeningspanelet, som appen eventuelt havde, før du begrænsede den.

<a id="open-the-panels-address-directly"></a>

## Åbn panelets adresse direkte

Med panelapp 1.0 kan du også bruge `http://<panel-ip>:8888/install` (standardporten). Hvis tilstanden Hærdet er slået til, og du bruger en anden enhed, skal du godkende hver ændring på panelet.

Når Panel Assistant 1.1 administrerer et panel med panelapp 1.1, skal du i stedet bruge sidebjælken. Fra en anden enhed kan du kun bruge adressen til at få vist, begrænse eller genaktivere pakker, hvis indstillingen **REST API** er slået til på panelet.
