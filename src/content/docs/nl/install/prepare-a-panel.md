---
title: Het paneel voorbereiden
description: Schakel foutopsporing in voordat je een paneel toevoegt en controleer of de WebView je dashboard kan weergeven.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Bekijk eerst de [hardwarepagina](/nl/hardware/) van je paneel. De stappen hangen af van je model en firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Ontwikkelaarsopties en foutopsporing staan aan

1. Open op de meeste panelen **Instellingen** en dan **Over**. Tik zeven keer op **Buildnummer** totdat het paneel zegt dat je ontwikkelaar bent.
2. Open in Instellingen de **Ontwikkelaarsopties**.
3. Schakel **USB-foutopsporing** in om met een kabel te installeren (de [USB-route](/nl/install/install-over-usb/)). Schakel **netwerk-ADB op TCP-poort 5555** in om via je netwerk te installeren.
4. Als je op het scherm van het paneel zelf wordt gevraagd de verbinding te autoriseren, vink dan **Altijd toestaan vanaf deze computer** aan en tik daarna op **Toestaan**. Zo kan Home Assistant de app op het paneel installeren en bijwerken.

Sommige fabrikanten verbergen deze instellingen of geven ze een andere naam. Bij sommige firmwareversies van de Sonoff NSPanel Pro heb je eerst [de eWeLink-app op je telefoon of een computer met adb](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access) nodig.

Op de hardwarepagina van je model staat of het paneel een schakelaar voor netwerk-ADB heeft. Als netwerktoegang niet beschikbaar is, gebruik dan de USB-route. Staat er op de pagina dat ook USB-toegang niet is geverifieerd, vraag dan de leverancier om instructies voordat je installeert.

Op een Sonoff NSPanel Pro 120P kan installatie via USB de apps en instellingen van het paneel wissen. [Probeer daarom eerst de netwerkroute](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access).

De functie Draadloze foutopsporing van Android werkt via koppeling. Dit is een andere verbindingsmethode die dit installatieprogramma niet ondersteunt.

Je hebt geen roottoegang of vast adres nodig om te installeren. Panel Assistant volgt een paneel waarvan het adres verandert.

<a id="withdraw-the-approval"></a>

### De toestemming intrekken

Het paneel onthoudt de toestemming, ook als je de app verwijdert. Nieuwere Android-versies kunnen de toestemming intrekken als die zeven dagen niet is gebruikt. Als Home Assistant opnieuw toestemming nodig heeft, vraagt het je daar weer om.

Op de meeste panelen trek je de toestemming in door **Ontwikkelaarsopties** te openen en **Autorisaties voor USB-foutopsporing intrekken** te kiezen. Hiermee trek je de toestemming in voor alle computers.

<a id="2-the-system-webview-is-current"></a>

## 2. De systeem-WebView is actueel

De systeem-WebView geeft je dashboard weer. Met een oude WebView kan het dashboard leeg blijven of slechts gedeeltelijk worden weergegeven. De installatiewizard waarschuwt je als de WebView te oud is.

Zowel het netwerk- als het USB-installatieprogramma kunnen op ondersteunde panelen een geverifieerde, compatibele update aanvragen. Als de update niet wordt voltooid, kun je de wizard van het paneel afronden. Home Assistant wacht dan tot het paneel je dashboard kan weergeven. Om het opnieuw te proberen, open je in Home Assistant onder **Instellingen**, **Systeem**, **Reparaties** de reparatie voor de update van het paneel en kies je **Opnieuw proberen**.

Als de update niet kan worden geïnstalleerd, volg dan [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Voordat je een paneel root of opnieuw flasht

Panel Assistant root geen panelen en flasht ze ook niet opnieuw. Als je dit zelf doet, kun je sommige wijzigingen niet ongedaan maken. Lees eerst [Firmwareback-up en -herstel](/nl/hardware/guides/firmware-backup-and-restore/) en [waarvan je een back-up kunt maken](/nl/manage/updates-and-recovery/).
