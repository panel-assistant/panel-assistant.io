---
title: Installeren via USB
description: Een gloednieuw paneel vanuit je browser met een USB-kabel aan de praat krijgen, voordat het aan de muur gaat.
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

De USB-route is voor een paneel dat nog in de doos zit, of een paneel waarvan de software van de fabrikant netwerktoegang lastig maakt. Sluit het paneel aan op de computer waar je achter zit, en je browser installeert de paneel-app rechtstreeks via de kabel. Het paneel heeft geen netwerk-ADB nodig. Je browser moet verbonden blijven met Home Assistant, dat de geverifieerde release levert. De meeste mensen gebruiken dit precies één keer, voordat het paneel wordt opgehangen.

## Het begint in Home Assistant

Een beheerder start het USB-installatieprogramma vanuit Home Assistant: ga naar **Instellingen**, **Apparaten en diensten**, **Integratie toevoegen**, kies **Panel Assistant** en vervolgens **Installeer via USB op deze computer**. De link **Paneel toevoegen** op de Panel Assistant-pagina in de zijbalk opent dezelfde keuze. Home Assistant controleert de release en geeft die aan het installatieprogramma, dat in een eigen beveiligd venster opent. Daarom staat er op deze site geen installatieknop: de pagina die het werk doet, accepteert alleen een release van je eigen Home Assistant, zodat er niets op je paneel komt dat Home Assistant niet heeft geverifieerd.

## Wat je nodig hebt

- De [integratie](/nl/home-assistant/custom-integration/) geïnstalleerd, en een beheerdersaccount.
- Een op Chromium gebaseerde browser zoals Chrome of Edge. Firefox en Safari kunnen niet met USB-apparaten praten.
- Een USB-datakabel van het paneel naar de computer waarop die browser draait. Sluit de kabel niet aan op de Home Assistant-server.
- Toegang tot de USB-poort van het paneel. Bij een wandpaneel kan de poort aan de achterkant of in de behuizing zitten. Kijk eerst op de [hardwarepagina](/nl/hardware/) van je model. Vraag de verkoper waar de poort zit als dat niet op de pagina staat. Is het paneel vast op het lichtnet aangesloten, schakel dan de bijbehorende groep in de meterkast uit voordat je het paneel van de muur haalt. Laat de groep uitgeschakeld zolang het paneel op een computer is aangesloten.
- USB-foutopsporing ingeschakeld in de ontwikkelaarsopties van het paneel. Als het paneel bij het verbinden een autorisatievraag toont, moet iemand bij het paneel die goedkeuren; sommige panelen vragen er nooit om. De [hardwarepagina's](/nl/hardware/) beschrijven de bekende foutopsporingsprocedures en geven aan bij welke modellen de eerste USB-toegang nog niet is geverifieerd.

## Wat er gebeurt

1. Kies **Open het USB-installatieprogramma**. Houd op de geopende pagina de aanbevolen versie aan en druk op **Doorgaan**. Home Assistant biedt de nieuwste compatibele versies aan die het kan verifiëren. Testversies zijn gemarkeerd en worden aangeboden als de draaiende integratie ze toestaat.
2. Het installatieprogramma opent in een nieuw venster en verifieert de release. Druk op **Mijn paneel zoeken** en kies het paneel in de lijst van je browser.
3. Als het paneel vraagt USB-foutopsporing toe te staan, vink dan **Altijd toestaan vanaf deze computer** aan en keur dit goed op het scherm van het paneel. Sommige panelen vragen er niet om en het installatieprogramma gaat meteen verder.
4. Bevestig bij een nieuwe installatie voordat de app wordt gekopieerd of geïnstalleerd. Als exact de geselecteerde build al is geïnstalleerd, rondt Doorgaan het instellen ervan af. Als al een andere build van de app is geïnstalleerd, verbindt het installatieprogramma die opnieuw met Panel Assistant door waar nodig ADB via het netwerk in te schakelen; het installeert geen update.
5. Houd de kabel aangesloten en laat het installatievenster open totdat het meldt dat de installatie is voltooid. Als het paneel nog niet met wifi is verbonden, opent het installatieprogramma via USB de wifi-instellingen op het paneel en wacht het terwijl je daar verbinding maakt; zodra het paneel een adres op je netwerk krijgt, gaat de configuratie automatisch verder in hetzelfde tabblad. Je kunt die stap ook overslaan en later vanaf het scherm van het paneel verbinding maken met wifi. Wanneer de computer op hetzelfde netwerk zit, opent het installatieprogramma de configuratiewizard van het paneel automatisch; als het vraagt om op het scherm van het paneel verder te gaan of meldt dat het paneel bij een andere Home Assistant is aangemeld, volg dan de aanwijzingen in het venster.

Als het paneel niet in de lijst van je browser staat, controleer dan of USB-foutopsporing is ingeschakeld en probeer daarna een andere kabel. Sommige kabels voorzien het paneel van stroom, maar dragen geen gegevens over. Onder Windows kan het paneel ook in de lijst ontbreken als er een USB-stuurprogramma ontbreekt. Mac- en Linux-computers hebben meestal geen extra stuurprogramma nodig.

Raakt de kabel tijdens de installatie los, sluit hem dan opnieuw aan en wacht totdat het paneel is opgestart. Als de foutmelding vraagt om het opnieuw te proberen, kies dan **Opnieuw proberen** en daarna **Mijn paneel zoeken**. Was het installatievenster gesloten, open het dan opnieuw vanuit Home Assistant in dezelfde browser en kies dezelfde versie. Het USB-installatieprogramma kan de opgeslagen voortgang voor hetzelfde paneel en dezelfde release hervatten als de controles slagen. Volg de aanwijzingen op het scherm als het installatieprogramma stopt.

## Daarna

Het paneel draait nu de app. Als je tijdens de installatie het verbinden met wifi hebt overgeslagen, gebruik dan **Netwerkinstellingen** op het scherm van het paneel (of de eigen app Instellingen van het paneel) om verbinding te maken met je netwerk: zowel de installatiewizard als de verbinding met Home Assistant hebben dat nodig. Als het paneel na het afronden van de configuratie niet in Home Assistant verschijnt, ga dan naar **Instellingen**, **Apparaten en diensten**, **Integratie toevoegen**, kies **Panel Assistant** en daarna **Voeg een paneel op je netwerk toe**, en voer het adres van het paneel in. Het USB-installatieprogramma werkt geen paneel bij waarop de app al staat; zie daarvoor [Updates en herstel](/nl/manage/updates-and-recovery/).
