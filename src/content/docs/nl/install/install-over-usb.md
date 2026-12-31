---
title: Installeren via USB
description: Installeer de paneel-app vanuit je browser met een USB-kabel voordat je het paneel aan de muur hangt.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Installeer de paneel-app vanuit je browser met een USB-kabel. Je hoeft foutopsporing via het netwerk (ADB) niet in te schakelen op het paneel.

Is het paneel vast op het lichtnet aangesloten, schakel dan de bijbehorende groep in de meterkast uit voordat je het paneel van de muur haalt. Laat de groep uitgeschakeld zolang het paneel op een computer is aangesloten.

Op een Sonoff NSPanel Pro 120P kan installatie via USB de apps en instellingen van het paneel wissen. [Probeer het daarom eerst via het netwerk](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Wat je nodig hebt

- De [Panel Assistant-integratie](/nl/home-assistant/custom-integration/) en een beheerdersaccount voor Home Assistant.
- Chrome, Edge of een andere op Chromium gebaseerde browser. Firefox en Safari werken niet.
- Een USB-datakabel. Sommige kabels leveren alleen stroom.
- [**USB-foutopsporing** ingeschakeld](/nl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) in de ontwikkelaarsopties van het paneel.
- Toegang tot de USB-poort, die in de behuizing kan zitten. Kijk op de [hardwarepagina](/nl/hardware/) van je model of vraag het de verkoper. Staat er op die pagina dat USB-toegang niet is geverifieerd, vraag dan vóór de installatie de leverancier om instructies.

<a id="it-starts-inside-home-assistant"></a>

## Het begint in Home Assistant

1. Is het paneel vast op het lichtnet aangesloten, controleer dan of de bijbehorende groep is uitgeschakeld. Sluit het paneel aan op de computer waarop je browser draait, niet op de Home Assistant-server.
2. Ga in Home Assistant naar **Instellingen**, **Apparaten en diensten**, **Integratie toevoegen** en kies **Panel Assistant**.
3. Kies **Installeer via USB op deze computer** en vervolgens **Open het USB-installatieprogramma**.
4. Houd de aanbevolen versie aan en druk op **Doorgaan**.
5. Er opent een nieuw venster. Laat het open, houd de kabel aangesloten en zorg dat Home Assistant bereikbaar blijft totdat het installatieprogramma meldt dat de installatie is voltooid.
6. Druk op **Mijn paneel zoeken** en kies het paneel uit de lijst.
7. Als het paneel vraagt USB-foutopsporing toe te staan, vink dan **Altijd toestaan vanaf deze computer** aan en geef toestemming.
8. Bevestig de installatie als daarom wordt gevraagd.
9. Als het paneel geen wifi-verbinding heeft, kies je je netwerk in het installatieprogramma. Opent het installatieprogramma de wifi-instellingen van het paneel, maak dan daar verbinding. Je kunt dit overslaan en later verbinding maken, maar voor het instellen is wifi nodig.

Als de computer en het paneel op hetzelfde netwerk zitten, opent het installatieprogramma automatisch de configuratiewizard van het paneel. Als het installatieprogramma stopt of meldt dat het paneel bij een andere Home Assistant is aangemeld, volg dan de aanwijzingen. Rond de configuratie op het scherm van het paneel af als daarom wordt gevraagd.

<a id="if-something-goes-wrong"></a>

## Als er iets misgaat

- **Het paneel staat niet in de lijst:** controleer of USB-foutopsporing is ingeschakeld en probeer daarna een andere kabel. Druk opnieuw op **Mijn paneel zoeken**.
  - Onder Windows kan het paneel ook in de lijst ontbreken als er een USB-stuurprogramma ontbreekt. Mac- en Linux-computers hebben er meestal geen nodig.
- **De kabel is losgeraakt:** sluit hem opnieuw aan en wacht tot het paneel is opgestart. Als je wordt gevraagd het opnieuw te proberen, druk dan op **Opnieuw proberen** en daarna op **Mijn paneel zoeken**.
- **Het installatievenster is gesloten:** open het opnieuw vanuit Home Assistant in dezelfde browser en kies dezelfde versie. Als de controles slagen, gaat het installatieprogramma verder waar het gebleven was.

<a id="afterwards"></a>

## Daarna

Als je wifi hebt overgeslagen, open dan **Netwerkinstellingen** op het scherm van het paneel of de eigen app Instellingen van het paneel. Maak daar verbinding met je netwerk.

Als het paneel na de configuratie niet in Home Assistant verschijnt, kies dan opnieuw **Integratie toevoegen** en **Panel Assistant**. Kies vervolgens **Voeg een paneel op je netwerk toe** en voer het [adres van het paneel](/nl/install/installing-ha-paneld/#over-the-network) in.

Je kunt het USB-installatieprogramma opnieuw uitvoeren op een paneel waarop de app al staat, maar het werkt de app niet bij. Zie [Updates en herstel](/nl/manage/updates-and-recovery/) om de app bij te werken.
