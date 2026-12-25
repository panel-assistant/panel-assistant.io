---
title: Leverandørpakker
description: Hindre utvalgte leverandørapper i å starte ved oppstart og vise vinduer over dashbordet. Endringen kan angres.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Hvis en leverandørapp starter når panelet slås på, eller viser en flytende widget over dashbordet, kan du begrense den. Et eksempel er `com.eWeLinkControlPanel` på Sonoff NSPanel Pro 120 etter en fastvareoppdatering.

Panelet trenger **root eller [root-hjelperen](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Uten denne tilgangen er kortet **Leverandørpakker** låst og forklarer hvilken tilgang som mangler.

<a id="tame-a-package"></a>

## Begrens en pakke

:::caution
Begrens bare leverandørprogramvare du kjenner igjen. La den være hvis du er i tvil. Hvis du deaktiverer en leverandørapp du bruker som startskjerm, kan panelet bli vanskelig å betjene.

Hvis det skjer og du fortsatt kan åpne kortet **Leverandørpakker**, velger du **Aktiver på nytt** der.
:::

På en Tuya TPA10 må du [først få adb til å fungere og erstatte de fysiske knappene](/nb/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), ellers kan du miste tilgangen til panelet.

1. Åpne **Panel Assistant** i sidemenyen i Home Assistant, og velg panelet.
2. Åpne **Installer**, og finn kortet **Leverandørpakker**.
3. Trykk på **Finn en pakke…**, og se først under **Anbefalt for dette panelet**. Et kort notat ved hver app forklarer hvorfor den står i listen.
4. Hvis appen ikke er der, ser du under **Andre apper** eller **Bruker mest CPU**, eller skriver inn pakkenavnet.
5. Trykk på **Begrens** ved siden av appen. Hvis **Begrens alle anbefalte apper** vises, begrenser knappen bare apper som kan begrenses og har merket **anbefalt**.

Valgene dine trer i kraft når førstegangsoppsettet er fullført. Hver gang panelappen starter, gjentar den begrensningene for appene som kan begrenses.

Når du begrenser en app, stoppes den og kan ikke lenger starte ved oppstart eller vise vinduer over dashbordet. Appen og dataene blir værende på panelet.

Du kan ikke begrense systemgrensesnittet, Innstillinger, telefoni, Android-rammeverket eller selve Panel Assistant.

<a id="undo-it"></a>

## Angre endringen

Trykk på **Aktiver på nytt** ved siden av appen på kortet **Leverandørpakker**. Da prøver panelappen også å gjenopprette en eventuell tillatelse appen hadde til å vise vinduer over dashbordet før du begrenset den.

<a id="open-the-panels-address-directly"></a>

## Åpne adressen til panelet direkte

Med panelapp 1.0 kan du også bruke `http://<panel-ip>:8888/install` (standardporten). Hvis forsterket sikkerhetsmodus er slått på og du bruker en annen enhet, må du godkjenne hver endring på panelet.

Når Panel Assistant 1.1 administrerer et panel som kjører versjon 1.1 av panelappen, bruker du sidemenyen i stedet. Fra en annen enhet kan du ikke bruke adressen til å vise pakkelisten, begrense pakker eller aktivere dem på nytt med mindre panelets **REST API**-innstilling er aktivert.
