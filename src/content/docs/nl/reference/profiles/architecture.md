---
title: Architectuur van apparaatprofielen
description: Hoe de paneelapp een profiel kiest, wat een profiel wel en niet kan en wat er gebeurt als het niet werkt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Volg [Runtimepaneelprofielen](/nl/reference/profiles/) om een profiel te schrijven, te testen of te wijzigen.

Een profiel is een YAML-bestand met gegevens over één type paneel. Een paneel gebruikt één profiel tegelijk. De app kiest het profiel in deze volgorde:

1. De exacte profielrevisie die voor het paneel is gekozen. Dit is een vastgezet profiel.
2. Het meegeleverde profiel dat het best bij het paneel past.
3. Het meegeleverde `generic.yaml` als niets overeenkomt of de beste kandidaten exact gelijk eindigen.
4. Een noodmodus zonder hardwarefuncties als `generic.yaml` ontbreekt of ongeldig is. Je kunt het paneel nog steeds lokaal beheren.

Kies een ander profiel als het paneel het verkeerde profiel gebruikt of een nieuw profiel slecht werkt:

- **Panel Assistant 1.1 met paneelapp 1.1:** open in Home Assistant **Alle panelen** → **Profielen**. Zoek het paneel onder **Je panelen** en kies **Automatisch** of [een ander profiel](/nl/reference/profiles/#panel-assistant-11).
- **Paneelapp 1.0:** open de [pagina **Profiel**](/nl/reference/profiles/#panel-app-10) van het paneel, kies een ander profiel en selecteer **Activeren**. Met **Terugdraaien** keer je terug naar het vorige werkende profiel.

<a id="before-you-save-or-activate"></a>

## Voordat je opslaat of activeert

In Panel Assistant 1.1 toont **Controleren** validatieproblemen en verschillen met het actieve profiel van het geselecteerde paneel. Je krijgt geen waarschuwing voor de onderstaande risicovolle instellingen. Controleer de YAML hierop voordat je opslaat, want bij het opslaan kunnen de panelen die het profiel volgen worden bijgewerkt:

- paden onder rootbeheer;
- schrijfbewerkingen voor relais of GPIO;
- leesacties en exclusieve toegang via evdev;
- aanbevolen intents om pakketten uit te schakelen;
- metadata voor oudere WebView-artefacten;
- een lokaal profiel dat de ID van een meegeleverd profiel hergebruikt.

Het voorbeeld op de pagina **Profiel** in 1.0 wijst je hier wel op.

<a id="profile-versus-driver"></a>

## De rol van profielen en drivers

- **Profiel**: bevat de paneelidentiteit, matchregels, benoemde strategieën, mogelijke functies, driverinstellingen en [andere velden](/nl/reference/profiles/format/).
- **Driver**: code die in de app is ingebouwd en één hardwaremechanisme controleert of bedient.

Een profiel kan alleen drivers kiezen die de draaiende app al bevat. Het kan geen code, scripts, expressies, voorwaardelijke patches, shellopdrachten, opdrachten voor de helper, native bibliotheken, ioctl-payloads of een nieuw protocol bevatten. Een nieuw mechanisme moet eerst in een release aan de app worden toegevoegd.

Op de pagina **Profiel** in 1.0 meldt **YAML valideren** welke driver in de app ontbreekt. In de editor van 1.1 valideert het geselecteerde paneel de YAML.

Product- en referentielinks gebruiken HTTPS en dienen alleen voor weergave. De app haalt ze nooit op.

<a id="activation"></a>

## Activering

Als je het profiel wijzigt, start de service van de app opnieuw. Op de pagina **Profiel** in 1.0 gaat dat als volgt:

1. De app valideert de YAML zonder iets te wijzigen op het actieve paneel.
2. De app toont de hash van de kandidaat, de compatibiliteit, het matchresultaat, de risico’s en de verschillen met de actieve revisie.
3. Bij het opslaan of importeren wordt een inactieve revisie opgeslagen die je niet kunt bewerken.
4. Als je die exacte revisie activeert, legt de app je keuze vast en start de service opnieuw.
5. De app markeert de activering pas als geslaagd wanneer het opstarten het vereiste controlepunt bereikt.
6. Als het profiel niet kan worden geladen of het opstarten mislukt, kiest de app de laatst bekende werkende revisie en start opnieuw.

### Panel Assistant 1.1

Met paneelapp 1.1 staat de profielbibliotheek in Home Assistant:

- **Profiel opslaan** bewaart een revisie in de bibliotheek en kan de panelen bijwerken waaraan dat profiel is toegewezen.
- Een profiel dat voor één paneel is ingesteld, krijgt voorrang op het standaardprofiel voor dat type paneel.
- Het paneel valideert het profiel nog steeds en start opnieuw om het te activeren.
- **Herstel** staat los van de bibliotheek. Een centrale toewijzing of standaardinstelling kan een herstelactie overschrijven of verhinderen.

<a id="sources"></a>

## Bronnen

[Meegeleverde profielen](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) staan in de APK en kunnen niet worden bewerkt of verwijderd. Als je er een bewerkt, ontstaat een lokale kopie.

Het paneel slaat elke geïmporteerde revisie op aan de hand van de profiel-ID en de SHA-256-hash in kleine letters van de exacte YAML. Bij het importeren op het paneel wordt alleen de exacte YAML opgeslagen die je in het voorbeeld hebt bekeken.

<a id="matching"></a>

## Profielen matchen

Voor het matchen leest de app het Android-buildmodel, het buildapparaat, de productversie van de fabrikant en de weergave-ID van de build. `ro.build.display.id` heet in YAML `build_display`. Paneelapp 1.1 gebruikt meer gegevens, zoals het bord, de hardware en het OEM-merk. Zie de [volledige lijst](/nl/reference/profiles/format/#match).

Verschillende borden melden `px30_evb`. Daarom controleert 1.1 ook de geïnstalleerde pakketten, bepaalde systeembestanden, de schermgrootte en de schermdichtheid. Tijdens het matchen schrijft de app niets naar de hardware en voert de app geen opdrachten met verhoogde rechten uit.

Exacte productmatches krijgen voorrang op meegeleverde terugvalregels voor platforms zoals `px30`, `rk3326`, `rk3566` en `rk3576`. De app vergelijkt eerst de hoogste prioriteit van een overeenkomende groep en daarna de profielprioriteit.

Lokale profielen en communityprofielen moet je zelf activeren of toewijzen. Het paneel weigert zo’n profiel als de regels ervan niet bij het paneel passen. In 1.1 kan het paneel een meegeleverd profiel voor een ander model accepteren. Controleer dus eerst het model. Een paneel met een vastgezet profiel behoudt die exacte revisie als je een nieuwere importeert.

Benoemde strategieën die in de app zijn ingebouwd, kunnen op basis van deze gegevens enkele waarden instellen, zoals de modelnaam of de schermdichtheid.

<a id="live-checks"></a>

## Controles tijdens het gebruik

Waar Android een betrouwbare controle biedt, gaat de driver na of de hardware aanwezig en bereikbaar is.

- **Generic is terughoudend.** Het kan bijvoorbeeld de standaardsensoren van Android en beschikbare CPU-governors gebruiken. Relais, evdev-knoppen, radio’s van fabrikanten, klimaatchips en updateartefacten blijven buiten beschouwing.
- **Generic kan root gebruiken.** Als het paneel de gewone Android-opdracht `su` biedt, probeert Generic die te gebruiken voor onder meer het maken van schermafbeeldingen en het regelen van de CPU-snelheid.
- **Een profiel verleent geen roottoegang.** Een rootdriver is niet beschikbaar als de controles van `su` of de helper tijdens het gebruik mislukken.
- **Ontbrekende functies worden gemeld.** De interface en diagnostiek tonen wat werkt en wanneer toegang ontbreekt.

Sommige gegevens kunnen niet automatisch worden vastgesteld en moeten daarom uit het profiel komen:

- het SoC-model en de CPU-kernklasse;
- een aparte node voor de knopverlichting;
- de evdev-knoptoewijzing;
- firmwareafhankelijk sensorgedrag;
- de fysieke pixeldichtheid van het scherm in PPI;
- de ID van een updateartefact waarvan bekend is dat het werkt. De URL, de versie en de hash van de ondertekenaar zijn in de app ingebouwd.

Een profiel kan ook gemeten kalibratiewaarden voor de nabijheidssensor bevatten. De app controleert de sensor tijdens het gebruik voordat die waarden worden toegepast.

<a id="generic-passive-draft"></a>

## Passief een conceptprofiel maken vanuit Generic

Als je paneel Generic gebruikt, maak je in 1.0 op de pagina **Profiel** met **Apparaatconcept genereren** een eerste profiel. De app schrijft daarbij niets naar de hardware en onderzoekt die ook niet actief. De app wijzigt evenmin instellingen, voert geen `su` uit en roept de helper niet aan.

Onbekende waarden worden gemarkeerd. Zie [Beginnen vanuit Generic](/nl/reference/profiles/#starting-from-generic).

De editor van Panel Assistant 1.1 heeft zo’n knop niet. Begin met het [minimale communityvoorbeeld](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Schema en compatibiliteit

- Alleen schema 2 wordt geaccepteerd. Opgeslagen revisies met schema 1 kun je herkennen, exporteren en verwijderen, maar niet activeren of gebruiken om terug te draaien.
- Onbekende velden leiden tot een validatiefout. Vereiste driver- en recept-ID’s moeten in de draaiende app bestaan.
- De app valideert geïnstalleerde profielen opnieuw na een update. Een incompatibele lokale revisie kan een goed werkend actief profiel niet vervangen.

Zie het [beveiligingsmodel](/nl/reference/security/) voor informatie over roottoegang, toegang via de helper en netwerktoegang.
