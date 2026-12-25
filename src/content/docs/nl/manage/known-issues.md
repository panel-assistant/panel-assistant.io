---
title: Bekende problemen
description: Bekende beperkingen van Panel Assistant en de bijbehorende paneel-app, en wat je eraan kunt doen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Meld andere problemen in de [issuetracker](https://github.com/panel-assistant/ha-integration/issues), met het paneelmodel en wat je zag.

<a id="voice-can-start-switched-on"></a>

## Spraak kan standaard aanstaan

Wil je niet dat het paneel naar een activeringswoord luistert, open dan de [pagina **Configureren**](/nl/manage/voice-assistant/#turn-it-on) van het paneel en zet **Spraakassistent** uit onder **Spraak**. Spraak staat standaard aan als Panel Assistant al weet dat het paneel een microfoon heeft, tenzij je spraak al had uitgezet.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Het paneel kan bij het ontwaken om de pincode vragen

Verwijder de pincode voor de schermvergrendeling als het paneel bij het ontwaken direct het dashboard moet tonen. Sommige panelen kunnen vergrendelen wanneer het scherm uitgaat.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Een paneel zonder root kan bij het herstellen instellingen overslaan

Controleer het herstelresultaat op overgeslagen instellingen of fouten. Een back-up van een geroot paneel kan instellingen bevatten die een [paneel zonder root](/nl/hardware/guides/root-access/#routes-by-panel) niet kan toepassen. Bij het herstellen zie je welke instellingen worden overgeslagen en worden de ondersteunde instellingen toegepast.
