---
title: Paneelaccount en netwerkbeveiliging
description: Kies het Home Assistant-account van je paneel en plan de netwerktoegang.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

## Welk Home Assistant-account gebruikt het paneel?

Wanneer je vanuit Panel Assistant een nieuw paneel toevoegt, begint de browseraanmelding doorgaans met het Home Assistant-account waarmee je al op je computer bent aangemeld. Dat account kan dashboards laden en met Home Assistant communiceren volgens zijn rechten.

Bij een nieuwe netwerkinstallatie met Panel Assistant 1.1 en een compatibele paneelapp kan het paneel overschakelen naar het gedeelde Panel Assistant-account dat alleen lokaal bruikbaar is. Daarvoor moet je het paneel als Home Assistant-beheerder instellen en moet het paneel via een vertrouwde HTTPS-verbinding met Home Assistant verbinden. Panel Assistant maakt deze gebruiker zonder beheerdersrechten zo nodig aan. USB-installaties en panelen die HTTP gebruiken, houden de aanmelding uit de configuratie. Bestaande panelen houden hun huidige aanmelding totdat je die zelf wijzigt. Je kunt een aparte bestaande gebruiker zonder beheerdersrechten gebruiken als je toegang tot dashboards wilt geven zonder toegang tot de instellingen van Home Assistant.

Home Assistant bewaart ook een standaarddashboard en thema per gebruiker. Een paneelgebruiker kan een wanddashboard en uiterlijk hebben zonder de keuzes op je telefoon of computer te veranderen. De ingebouwde renderer gebruikt dat standaarddashboard wanneer **Startdashboard** op **Auto** staat. Een dashboard dat in de paneelinstellingen is gekozen, heeft voorrang. Kies bij **Dashboard-thema** voor dit paneel **Home Assistant volgen**, **Licht** of **Donker**, zonder de keuze voor een lichte of donkere modus in het Home Assistant-profiel te veranderen. Een Home Assistant-thema met een eigen naam en slechts één modus blijft die modus gebruiken.

Je kunt de paneelgebruiker eigen zijbalkitems en een eigen volgorde, taal, tijdzone en getal-, datum- en tijdnotatie geven onder **Home Assistant → Gebruikersprofiel → Algemeen**. Zijbalkvoorkeuren doen ertoe wanneer de zijbalk zichtbaar is; de ingebouwde renderer verbergt de vastgezette zijbalk bij de eerste start. Een zijbalkitem verbergen beperkt de toegang ertoe niet. Zie de [Home Assistant-handleiding voor gebruikersprofielen](https://www.home-assistant.io/docs/configuration/user-configuration/) voor deze accountinstellingen.

### De aanmelding van het paneel wijzigen

Open **Panel Assistant** in Home Assistant, selecteer het paneel en open het tabblad **Configureren**. Kies onder **Inloggen via de browser** voor **Opnieuw verbinden** en **Link kopiëren**. Open die link in een privévenster, meld je bij Home Assistant aan als de bestaande gebruiker die het paneel moet gebruiken en laat de browser terugkeren naar het paneel. Een privévenster helpt als je gewone browser al als beheerder is aangemeld. Je kunt ook **Configureren** rechtstreeks op het paneel openen en daar browseraanmelding starten. Meldt Home Assistant daarna een afwijkende paneelgebruiker onder **Instellingen → Reparaties**, bevestig dan dat de genoemde nieuwe gebruiker degene is die je hebt gekozen.

De browser moet zowel Home Assistant als het lokale adres van het paneel kunnen bereiken om de aanmelding af te ronden. Ook het paneel moet Home Assistant kunnen bereiken. Heb je Configureren op afstand via Home Assistant geopend maar kan je browser het lokale paneeladres niet bereiken, rond de aanmelding dan af terwijl je op het netwerk van het paneel zit of rechtstreeks op het paneel.

## Zet het paneel op een afzonderlijk netwerk

Een paneel kan een VLAN zonder internettoegang gebruiken als je firewall het paneel en Home Assistant elkaar laat bereiken en een browser op je netwerk het paneel kan bereiken wanneer iemand moet aanmelden. Het paneel gebruikt het lokale adres van Home Assistant voor de aanmelding en het dashboard. Home Assistant moet het paneel ook kunnen bereiken voor beheer en updates.

Panel Assistant kan een geverifieerde update voor de paneelapp ophalen op de machine waarop Home Assistant draait en die via het lokale netwerk naar het paneel sturen. Home Assistant heeft nog steeds toegang tot de updatebron nodig. Op ondersteunde panelen kan Panel Assistant ook een geverifieerde WebView-update ophalen en via de geauthenticeerde verbinding van het paneel sturen, ook tijdens een update van de paneelapp. Die route werkt zonder internettoegang op het paneel zelf. Als Home Assistant het WebView-bestand niet kan leveren, probeert het paneel het rechtstreeks te downloaden. Bij een eerste netwerkinstallatie downloadt het paneel het bestand tijdens de beheerde WebView-stap ook rechtstreeks. Voor zulke rechtstreekse downloads heeft het paneel internettoegang nodig. Houd ook rekening met de [WebView-updateroute](/nl/hardware/guides/update-the-webview/) die je paneel ondersteunt.

Netwerkscheiding beperkt welke apparaten de webinterface en API van het paneel kunnen bereiken. Ze vermindert niet de rechten van een Home Assistant-account dat al op het paneel is aangemeld. Gebruikt het paneel een beheerdersaccount, dan blijft dat een beheerdersaanmelding, ook op een geïsoleerd VLAN. Kies het account en de firewallregels passend bij wat je aan de muur en op het lokale netwerk vertrouwt.

De webinterface en gewone bediening van het paneel gaan uit van een vertrouwd lokaal netwerk. Zie de [beveiligingsreferentie](/nl/reference/security/) voor het vertrouwensmodel.
