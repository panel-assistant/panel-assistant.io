---
title: Een paneel toevoegen
description: Een paneel toevoegen vanuit Home Assistant, via het netwerk of via een USB-kabel.
sourceCommit: 47e7db24fbacaf766f2c303f2d5152f90ee6afff
---

Je voegt een paneel toe vanuit Home Assistant, zonder opdrachtregel. Er zijn twee routes, en bij allebei verschijnt het paneel uiteindelijk als apparaat.

Welke je ook kiest, werk eerst [Het paneel voorbereiden](/nl/install/prepare-a-panel/) door.

Open op een nieuwe Sonoff NSPanel Pro minstens één keer de ingebouwde eWeLink-app op het paneel voordat je een van beide installatieprogramma’s start.

## Via het netwerk

Voor een paneel dat al op je netwerk zit. Ga naar **Instellingen**, **Apparaten en diensten**, voeg **Panel Assistant** toe en geef het adres van het paneel op. De integratie controleert wat er op het paneel staat, vraagt je zo nodig een foutopsporingsvraag op het scherm van het paneel zelf goed te keuren, vraagt je de installatie te bevestigen, installeert de paneel-app, start die en maakt pas daarna het apparaat aan. Als de app al op het paneel draait, neemt de integratie die over, wat sneller gaat.

## Via USB

Voor een paneel dat nog in de doos zit, of waarvan de software van de fabrikant netwerktoegang lastig maakt. Sluit het aan op je laptop en installeer vanuit je browser via de USB-kabel. Je browser blijft verbonden met Home Assistant, dat de geverifieerde release levert; het paneel heeft geen netwerk-ADB nodig. Start dit via **Instellingen**, **Apparaten en diensten**, **Integratie toevoegen**, **Panel Assistant**, **Installeer via USB op deze computer**; je hebt een op Chromium gebaseerde browser nodig. Zie [Installeren via USB](/nl/install/install-over-usb/).

Beide installatieprogramma’s kunnen ook een geverifieerde, compatibele update van de browser-engine aanvragen op ondersteunde panelen. Een update die niet kan worden afgerond, houdt het instellen of koppelen niet tegen; zie [Het paneel voorbereiden](/nl/install/prepare-a-panel/) voor herstel.

## Wat het installatieprogramma beschermt

Beide routes controleren het paneel voordat ze iets veranderen. De netwerkroute neemt een bestaande app over in plaats van die opnieuw te installeren. USB overschrijft geen andere bestaande installatie; als exact de geselecteerde build al is geïnstalleerd, rondt het de configuratie van die build af. Het USB-installatieprogramma kan de opgeslagen voortgang voor hetzelfde paneel en dezelfde release hervatten als de controles slagen. Zie [Updates en herstel](/nl/manage/updates-and-recovery/) voor back-ups vóór een app-update.

## Wat er verandert bij het instellen

### Op het paneel

Panel Assistant brengt deze wijzigingen alleen aan tijdens een installatie of update die je start, of wanneer je de melding in Reparaties bevestigt waarmee een installatie of update wordt afgerond. De regelmatige controle van het paneel door Home Assistant, opnieuw verbinden of herstarten past deze wijzigingen nooit opnieuw toe, behalve om een installatie af te ronden die je zelf hebt gestart. Als je een instelling op het paneel terugzet, blijft die dus staan zoals je die hebt ingesteld, tot de volgende update. De toegankelijkheidsservice en foutopsporing via het netwerk op panelen met roottoegang zijn uitzonderingen. Die staan hieronder beschreven.

- **Startscherm.** De app wordt ingesteld als startscherm van het paneel. Bij elke installatie of update wordt de app opnieuw als startscherm ingesteld.
- **Machtigingen.** Toegang tot de camera en microfoon als het paneel die heeft, meldingen op Android 13 of hoger, en rechten om systeeminstellingen te wijzigen, over andere apps heen weer te geven, eigen updates te installeren en beveiligde instellingen te wijzigen. Een machtiging die je hebt uitgezet, blijft uit.
- **Foutopsporing via het netwerk.** Panel Assistant gebruikt foutopsporing via het netwerk (ADB op poort 5555) om de app bij te werken. Bij een nieuwe USB-installatie probeert het installatieprogramma foutopsporing via het netwerk in te schakelen. Of die na een herstart ingeschakeld blijft, hangt af van de firmware van het paneel en hoe die is ingeschakeld. Vanaf versie 1.0.5 van de paneel-app laat een paneel met roottoegang de instelling voor foutopsporing via het netwerk staan zoals de firmware die heeft ingesteld. Zet je op het paneel zelf **ADB uitgeschakeld houden** aan (staat standaard uit), dan gaat de poort dicht zodra het paneel verbinding maakt met Home Assistant. Die blijft dicht, omdat Panel Assistant de eigen verbinding van de app gebruikt.
- **Apparaatbeheerder.** Na de configuratie kan Panel Assistant de paneel-app toestemming geven om het scherm te vergrendelen. De app heeft deze toestemming alleen nodig als het paneel de schermvergrendeling van Android kan gebruiken om het scherm uit te schakelen, al is het maar als terugvaloptie.
- **Toegankelijkheidsservice.** De service wordt ingeschakeld en bij elke start van de app opnieuw ingeschakeld. De app gebruikt de service voor de volgende acties.
  - het indrukken van fysieke knoppen doorgeven aan Home Assistant
  - Terug en Recente apps tonen op panelen zonder navigatieknoppen
  - vanaf de paneelpagina schermafbeeldingen maken (op Android 11 of hoger) en tikken uitvoeren op panelen zonder roottoegang
  - zichzelf kiezen wanneer Android vraagt welke app het startscherm moet zijn
  - op Installeren drukken wanneer Android om bevestiging van een update van de app zelf vraagt
  - op een Meta Portal bij het opstarten van de app het verzoek van Meta om over andere apps heen te worden weergegeven sluiten en de apparaatnaam instellen
- **Browser-engine.** Op panelen die het nodig hebben, kan een installatie of update ook Androids WebView bijwerken, zoals hierboven beschreven. WebView is de browser-engine die je dashboard weergeeft.
- **Weergave- en tekstgrootte.** Worden eenmalig ingesteld op modellen die dit nodig hebben.
- **Meta Portal.** De schermbeveiliging van Meta wordt uitgezet. Het bedieningscentrum van Meta geeft de balk voor omhoog vegen niet meer over andere apps heen weer. Ook wordt Androids pakketverificatie uitgezet, zodat de app zichzelf kan bijwerken. Die laatste wijziging heeft gevolgen voor de beveiliging. De Portal controleert vóór het installeren van nieuwe apps niet meer of ze door Meta zijn ondertekend.
- **Shelly Wall Display.** De launcher van Shelly toont de overlay in de hoek niet meer over andere apps heen.

Twee acties worden automatisch uitgevoerd. Nadat een paneel met roottoegang opnieuw is gestart, start Home Assistant het root-hulpprogramma van de app opnieuw als het is gestopt. Dat hulpprogramma beheert foutopsporing via het netwerk. Telkens als een Shelly Wall Display opnieuw verbinding maakt, controleert Home Assistant het paneel via foutopsporing via het netwerk. Als de firmware van Shelly de app heeft gestopt, drukt Home Assistant één keer op de startknop om de app terug te brengen.

Bij de eerste start dempt de app ook het bel- en meldingsvolume, zodat het opstartgeluid niet klinkt, en zet de app de schermtime-out van Android op de langste stand, zodat de firmware het scherm niet dimt. Je kunt beide wijzigingen uitzetten in de instellingen van de app.

Om de configuratie ongedaan te maken, kies je **Van dit paneel verwijderen** in de opties van Panel Assistant voor dat paneel. Daarmee worden het startscherm, de weergave- en tekstgrootte en de gewijzigde instellingen van de fabrikant hersteld. Foutopsporing via het netwerk en de bijgewerkte browser-engine blijven zoals ze zijn.

### Op je netwerk en online

- **Apparaten die foutopsporing via het netwerk aankondigen.** Elk Android-apparaat dat dit aankondigt, wordt aangeboden als paneel waarop je de app kunt installeren.
- **Panelen die andere apps kennen.** Alleen als je de procedure voor het toevoegen van een paneel opent, zoekt Panel Assistant naar panelen die Fully Kiosk, Shelly, ESPHome of de Companion-app al kennen. Daarbij controleert de integratie kort hun poorten voor foutopsporing via het netwerk en voor de app.
  - In **Panel Assistant 1.1** kun je ook _Zoek ze nadat Home Assistant is gestart_ aanzetten (in de zijbalk onder **Alle panelen**, **Instellingen**, _Panelen die andere apps kennen_). De instelling staat standaard uit. Panel Assistant voert dezelfde controle dan eenmalig op de achtergrond uit.
    - Minstens 15 minuten nadat Home Assistant is gestart en pas als Home Assistant niet meer bezig is. Blijft Home Assistant na die 15 minuten nog een uur bezig, dan wordt de controle overgeslagen tot de volgende keer dat Home Assistant start.
    - Vier apparaten tegelijk, maximaal zeven seconden per apparaat.
    - Al toegevoegde adressen worden nooit benaderd.
    - Elk gevonden paneel verschijnt bij **Ontdekt**. De controle stopt als Home Assistant stopt of als je de instelling uitzet.
- **Online.** De pagina van het USB-installatieprogramma wordt geladen vanaf install.panel-assistant.io. Home Assistant controleert elke zes uur op panel-assistant.io of er nieuwe releases van de paneel-app zijn. Als de lijst daar niet beschikbaar is, controleert Home Assistant op GitHub. WebView-updates worden gedownload van panel-assistant.io.

## Na de installatie

Het paneel verschijnt als apparaat met een statussensor en diagnostiek, en op de pagina Panel Assistant in de zijbalk. Daarna rond je de installatie af in de eigen installatiewizard van het paneel, waarin je het paneel een naam geeft en het dashboard kiest. Tot de configuratie klaar is, toont het scherm van het paneel zelf een QR-code en een knop **Instellen**, zodat je ook via een telefoon of op het paneel zelf kunt afronden. Wil je het dashboard later veranderen, open dan de apparaatpagina van het paneel in Home Assistant en kies **Bezoeken**. Open je het adres van het paneel rechtstreeks, gebruik dan de gerapporteerde HTTP-poort; de standaard is 8888.

Ga verder met [Een paneel verbinden](/nl/home-assistant/connect-a-panel/).
