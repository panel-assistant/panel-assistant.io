---
title: Een paneel toevoegen
description: Een paneel toevoegen vanuit Home Assistant, via het netwerk of via een USB-kabel.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Je voegt een paneel toe vanuit Home Assistant, zonder opdrachtregel. Er zijn twee routes, en bij allebei verschijnt het paneel uiteindelijk als apparaat.

Welke je ook kiest, werk eerst [Het paneel voorbereiden](/nl/install/prepare-a-panel/) door.

## Via het netwerk

Voor een paneel dat al op je netwerk zit. Ga naar **Instellingen**, **Apparaten en diensten**, voeg **Panel Assistant** toe en geef het adres van het paneel op. De integratie controleert wat er op het paneel staat, vraagt je zo nodig een foutopsporingsvraag op het scherm van het paneel zelf goed te keuren, vraagt je de installatie te bevestigen, installeert de paneel-app, start die en maakt pas daarna het apparaat aan. Als de app al op het paneel draait, neemt de integratie die over, wat sneller gaat.

## Via USB

Voor een paneel dat nog in de doos zit, of waarvan de software van de fabrikant netwerktoegang lastig maakt. Sluit het aan op je laptop en installeer vanuit je browser via de USB-kabel. Je browser blijft verbonden met Home Assistant, dat de geverifieerde release levert; het paneel heeft geen netwerk-ADB nodig. Start dit via **Instellingen**, **Apparaten en diensten**, **Integratie toevoegen**, **Panel Assistant**, **Installeer via USB op deze computer**; je hebt een op Chromium gebaseerde browser nodig. Zie [Installeren via USB](/nl/install/install-over-usb/).

Beide installatieprogramma’s kunnen ook een geverifieerde, compatibele update van de browser-engine aanvragen op ondersteunde panelen. Een update die niet kan worden afgerond, houdt het instellen of koppelen niet tegen; zie [Het paneel voorbereiden](/nl/install/prepare-a-panel/) voor herstel.

## Wat het installatieprogramma beschermt

Beide routes controleren het paneel voordat ze iets veranderen. De netwerkroute neemt een bestaande app over in plaats van die opnieuw te installeren. USB overschrijft geen andere bestaande installatie; als exact de geselecteerde build al is geïnstalleerd, rondt het de configuratie van die build af. Een onderbroken USB-installatie kun je met dezelfde release opnieuw proberen; het installatieprogramma controleert wat al is afgerond voordat het verdergaat. Zie [Updates en herstel](/nl/manage/updates-and-recovery/) voor back-ups vóór een app-update.

## Wat er verandert bij het instellen

### Op het paneel

- **Foutopsporing via het netwerk.** Panel Assistant gebruikt foutopsporing via het netwerk (ADB op poort 5555) om de app bij te werken. Een USB-installatie zet deze functie aan. Op panelen met roottoegang zorgt de installatie ervoor dat de functie ook na herstarten aan blijft. Vanaf versie 1.0.5 van de paneel-app laat een paneel met roottoegang de instelling voor foutopsporing via het netwerk staan zoals de firmware die heeft ingesteld. Zet je op het paneel zelf **ADB uitgeschakeld houden** aan (staat standaard uit), dan gaat de poort dicht zodra het paneel verbinding maakt met Home Assistant. Die blijft dicht, omdat Panel Assistant de eigen verbinding van de app gebruikt.
- **Apparaatbeheerder.** Zodra je de eigen installatiewizard van het paneel hebt afgerond, wordt de app apparaatbeheerder. Die rechten gebruikt de app alleen om het scherm te vergrendelen als Android het na de schermtime-out niet uitschakelt.
- **Browser-engine.** Op panelen die het nodig hebben, kan een installatie of update ook Androids WebView bijwerken, zoals hierboven beschreven. WebView is de browser-engine die je dashboard weergeeft.

### Op je netwerk en online

- **Panelen die andere apps kennen.** Alleen als je de procedure voor het toevoegen van een paneel opent, zoekt Panel Assistant naar panelen die Fully Kiosk, Shelly, ESPHome of de Companion-app al kennen. Daarbij controleert de integratie kort hun poorten voor foutopsporing via het netwerk en voor de app.
  - In **Panel Assistant 1.1** kun je ook _Zoek ze nadat Home Assistant is gestart_ aanzetten (in de zijbalk onder **Alle panelen**, **Instellingen**, _Panelen die andere apps kennen_). De instelling staat standaard uit. Panel Assistant voert dezelfde controle dan eenmalig op de achtergrond uit.
    - Minstens 15 minuten nadat Home Assistant is gestart en pas als Home Assistant niet meer bezig is. Blijft Home Assistant na die 15 minuten nog een uur bezig, dan wordt de controle overgeslagen tot de volgende keer dat Home Assistant start.
    - Vier apparaten tegelijk, maximaal zeven seconden per apparaat.
    - Al toegevoegde adressen worden nooit benaderd.
    - Elk gevonden paneel verschijnt bij **Ontdekt**. De controle stopt als Home Assistant stopt of als je de instelling uitzet.

## Na de installatie

Het paneel verschijnt als apparaat met een statussensor en diagnostiek, en op de pagina Panel Assistant in de zijbalk. Daarna rond je de installatie af in de eigen installatiewizard van het paneel, waarin je het paneel een naam geeft en het dashboard kiest. Tot de configuratie klaar is, toont het scherm van het paneel zelf een QR-code en een knop **Instellen**, zodat je ook via een telefoon of op het paneel zelf kunt afronden. Wil je het dashboard later veranderen, open dan de apparaatpagina van het paneel in Home Assistant en kies **Bezoeken**. Open je het adres van het paneel rechtstreeks, gebruik dan de gerapporteerde HTTP-poort; de standaard is 8888.

Ga verder met [Een paneel verbinden](/nl/home-assistant/connect-a-panel/).
