---
title: Runtimepaneelprofielen
description: Hoe paneelprofielen een model Android-wandpaneel beschrijven en hoe je een profiel schrijft, test en activeert.
sidebar:
  label: Overzicht
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Paneelprofielen beschrijven wat bijzonder is aan een model Android-wandpaneel: hoe ha-paneld het herkent, welke gecompileerde hardwaredrivers het mag gebruiken, bekende scherm- en sensoreigenschappen en eventuele firmwareafhankelijke varianten. Profielen zijn menselijk leesbare YAML-bestanden. Je kunt ze bekijken, exporteren, bewerken, importeren en activeren vanuit een draaiende ha-paneld-installatie zonder de Android-app opnieuw te bouwen.

Deze pagina is de praktische schrijfgids. Zie de [formaat- en compatibiliteitsreferentie](/nl/reference/profiles/format/) voor het documentmodel, [testen en probleemoplossing](/nl/reference/profiles/testing/) voordat je hardwarebediening activeert en de [gids voor delen en bijdragen](/nl/reference/profiles/sharing/) voordat je een profiel publiceert. Er is ook een duidelijk afzonderlijke catalogus van [profielen van de gemeenschap](/nl/reference/profiles/community/); die bestanden worden handmatig geïmporteerd en zijn geen meegeleverde ondersteuning.

De met de app meegeleverde profielen staan in de ha-paneld-repository onder [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![De pagina Profiel in 1.0 toont de YAML van een meegeleverde revisie in de editor, met beoordelingsbadges voor aanbevelingen om pakketten uit te schakelen, rootpaden en WebView-artefactgegevens, en daaronder de waargenomen apparaatgegevens](/screenshots/ui-profile-dark.png)

## Wat een profiel kan doen

Een profiel kan kiezen uit drivers en transformaties die ha-paneld al levert en de getypeerde parameters daarvan opgeven. Het kan hardwaregegevens, matchregels, firmwarevarianten, schermaanbevelingen, kandidaatmogelijkheden en het Android-bevoegdheidsniveau beschrijven dat op het paneel nuttig kan zijn.

Een profiel kan geen uitvoerbare code, shellopdrachten, helperdaemonwerkwoorden, kernel-ioctls, native bibliotheken of nieuw hardwareprotocol toevoegen. Als een paneel een mechanisme nodig heeft dat niet in de profieleditor of formaatreferentie staat, moet dat mechanisme eerst in ha-paneld zelf worden geïmplementeerd en beoordeeld. Deze grens houdt een uitgewisseld YAML-bestand controleerbaar en voorkomt dat een profiel een willekeurig rootscript wordt.

Profielen verlenen ook geen bevoegdheden. Een bevoorrechte driver blijft niet beschikbaar tenzij de vereiste actuele route slaagt. Zie [Bevoegdheden: standaard-Android en bevoorrechte routes](#bevoegdheden-standaard-android-en-bevoorrechte-routes).

## Snel beginnen zonder ontwikkelomgeving

Je hebt een ha-paneld-installatie met profielondersteuning en een webbrowser nodig. Android Studio, Gradle, de Android SDK en een lokale kopie van de repository zijn niet nodig.

**Uitgebrachte paneel-app 1.0:** gebruik de zelfstandige pagina **Profiel** van het paneel.

1. Open de apparaatpagina van het paneel in Home Assistant, selecteer **Bezoeken** en open **Profiel**. Gebruik bij een rechtstreekse verbinding de gemelde HTTP-poort van het paneel (`http://<panel-ip>:8888/profiles` bij de standaardpoort).
2. Als ha-paneld het paneel al herkent, gebruik dan **Exporteren** om de exacte actieve profielrevisie te bewaren. Meegeleverde profielen zijn onveranderlijk. **Fork** maakt een zelfstandige lokale kopie om te bewerken.
3. Als het paneel **Generic** gebruikt, selecteer dan **Apparaatconcept genereren**. Het concept bevat de paneelvingerafdruk en markeert onbekende waarden en openstaande punten. Het raadt geen bevoorrechte hardware en voert geen actieve test uit.
4. Geef het profiel een stabiele ID in kleine letters en een versie, vul herkomst- en compatibiliteitsmetadata in en begin met exacte matchregels. Gebruik het [voorbeeld hieronder](#voorbeelden) en de [formaatreferentie](/nl/reference/profiles/format/).
5. Gebruik **Importeren** en **YAML valideren** om de kandidaat te bekijken. Controleer de vingerafdruk, drivers en hardwarepaden, wijzigingen aan Home Assistant-entiteiten en vereiste bevoegdheden.
6. Kies **Revisie opslaan** om een onveranderlijke, inactieve lokale revisie op te slaan.
7. Volg de [testcontrolelijst](/nl/reference/profiles/testing/). Zorg dat iemand bij het paneel is bij wijzigingen aan scherm, invoer, leds, relais, pakketten of ander gedrag waarvoor bevoegdheden nodig zijn. **Activeren** vereist bevestiging van de exacte revisie en herstart de paneel-app.
8. Controleer na de herstart de verwachte actieve revisie, functies en Home Assistant-entiteiten en test **Terugdraaien**. Bij een mislukte activering kan het paneel terugkeren naar de laatst bekende werkende revisie.

**Panel Assistant 1.1-ontwikkelversies met een compatibele paneel-app:** open **Alle panelen** → **Profielen** in Home Assistant. De compatibele 1.1-paneel-app toont uitleg in de ingesloten pagina als je een oudere integratie gebruikt.

1. Plak de YAML in de editor. Kies het doelpaneel onder **Controleren op** en selecteer **Controleren**. Bekijk de validatie en de vergelijking van het paneel voordat je opslaat. De controle wijzigt de bibliotheek en het draaiende profiel op het paneel niet.
2. Kies **Profiel opslaan** om de revisie in Home Assistant te bewaren. Een paneel gebruikt een nieuw onafhankelijk profiel pas na toewijzing. Als je een nieuwere versie van een gedeeld profiel opslaat, kunnen toegewezen panelen automatisch worden bijgewerkt, ook offline panelen zodra ze opnieuw verbinden.
3. Zorg dat iemand bij het paneel is. Kies **Uitproberen op …**, met de naam van het gekozen paneel op de knop, om een onafhankelijk profiel te testen. Controleer de draaiende revisie en de functies als de app weer bereikbaar is. Kies het paneel onder **Paneelhulpmiddelen** en open **Herstel** om de beschikbare acties te bekijken. Een centrale toewijzing of standaardinstelling kan een herstelactie overschrijven of verhinderen.

Bewaar de geëxporteerde YAML als uitwisselbare bron, samen met de herkomstgegevens en de resultaten van de gefaseerde hardwaretests.

## Voorbeelden

Het voorbeeld [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) gebruikt het openbare profielschema. Het is lesmateriaal met fictieve hardware. Het gebruikt alleen veilige standaardmogelijkheden van Android en schakelt geen leveranciersprotocol, root- of helperroute, relais, evdev-invoer, updateartefact, gewenste pakkettoestand of inrichtingsrecept in.

Wijzig de ID, herkomst, exacte vingerafdruk, geteste firmware en beperkingen voordat je het op een echt paneel controleert. Sla het voor tests op als inactieve revisie op de pagina **Profiel** in 1.0 of als onafhankelijk profiel in de editor **Profielen** van de 1.1-ontwikkelversie. Een match alleen wijst een communityprofiel niet toe.

Exporteer voor volledige productievoorbeelden een van de onveranderlijke meegeleverde profielen vanaf een draaiend paneel of lees de [meegeleverde YAML-bestanden](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Die gebruiken hetzelfde schema, maar kunnen bevoorrechte gecompileerde drivers en door de kern beheerde artefacten selecteren die je zonder hardwarebewijs niet moet kopiëren.

## De levenscyclus van een profiel

ha-paneld behandelt profielinhoud als onveranderlijke revisies in plaats van een bewerkbaar actief instellingenobject. De onderstaande levenscyclus beschrijft de lokale catalogus en de opstartstatus van het paneel, waaronder de zelfstandige werkwijze in de uitgebrachte paneel-app 1.0.

- **Gebundeld**: geleverd met ha-paneld en onveranderlijk. Een meegeleverd profiel kan worden geëxporteerd of afgesplitst.
- **Lokale inactieve revisie**: geïmporteerd of gemaakt op dit paneel, gevalideerd en opgeslagen, maar niet gebruikt door draaiende controllers.
- **In afwachting**: de exacte revisie is voor activering geaccepteerd en de service herstart.
- **Actief**: de revisie waarmee de huidige sensoren, hardwarecontrollers, het mogelijkhedenmodel van de interface en de Home Assistant-ontdekking zijn opgebouwd.
- **Laatst bekende goede**: de vorige bewezen selectie, behouden als doel voor herstel en handmatig terugdraaien nadat een nieuwe revisie is opgestart.
- **Automatisch teruggedraaid**: een kandidaat waarvan activering mislukte en die automatisch door de laatst bekende goede revisie is vervangen.

Opslaan koppelt een onveranderlijke revisie aan exact de YAML uit het validatievoorbeeld. Bij activeren en verwijderen wordt ook de catalogusgeneratie gecontroleerd; als een andere browser of beheerder de catalogus heeft gewijzigd, worden die verouderde bewerkingen geweigerd. Vernieuw de pagina en vergelijk opnieuw voordat je op basis van de nieuwe toestand handelt.

Een inactieve lokale revisie verwijderen verandert het actieve paneel niet. Een actieve of laatst bekende goede revisie mag niet worden verwijderd totdat een ander geldig herstelpad bestaat.

**Automatisch gebruiken** laat een vastgezet paneel bij de volgende gecontroleerde herstart terugkeren naar vingerafdrukmatching van meegeleverde profielen. Geïmporteerde revisies en revisies van de gemeenschap doen nooit mee aan die automatische keuze; ze blijven alleen beschikbaar voor expliciete vastgezette activering.

## Beginnen vanuit Generic

`Generic` is de behoudende terugvaloptie voor een niet-herkend paneel. Het gebruikt gewone Android-mogelijkheidscontroles en veilige runtimecontroles, maar verzint bewust geen leveranciershardware, evdev-knoppen, relais, radio's, klimaatchips, updateartefacten of pakketacties.

Daarom is Generic het juiste beginpunt voor profilering door de gemeenschap:

1. Gebruik in de uitgebrachte paneel-app 1.0 **Apparaatconcept genereren** op de pagina **Profiel**. Daarmee leg je het exacte buildmodel, het buildapparaat, de beschikbare gegevens over de productversie en een selectie van passieve waarnemingen vast. Controleer het aparte, begrensde en opgeschoonde passieve rapport vóór je het bewijsmateriaal deelt.
2. Maak gegevens onleesbaar en controleer vóór delen. Het gegenereerde rapport is bedoeld voor ondersteuning, maar de auteur blijft verantwoordelijk voor het verwijderen van paneelnamen, adressen, Home Assistant-details, aanmeldgegevens en dashboardinhoud.
3. Voeg eerst identiteit en herkomst toe. Gebruik een stabiele ID in kleine letters met een auteurs-/organisatievoorvoegsel, zoals `org.example.wallpanel-x1`, plus een eerste profielversie, informatie over auteur/bron/licentie, een volwassenheidsniveau, het geteste firmwarebereik en bekende beperkingen.
4. Voeg smalle, exacte vingerafdrukregels toe. Een leveranciersmodel of productversievoorvoegsel is meestal veiliger dan een brede SoC-alias zoals `px30`, `rk3326`, `rk3566` of `rk3576`, die niet-gerelateerde panelen kunnen delen.
5. Laat onbekende mogelijkheidsecties weg of expliciet onbekend. Een bestandsnaam, winkelvermelding of in firmware gecompileerde kerneldriver bewijst niet dat actieve hardware bestaat of dat een Android-app die kan bereiken.
6. Voeg één met bewijs onderbouwde mogelijkheid tegelijk toe, valideer, vergelijk en test voordat je verdergaat.

Het concept is bewust alleen-lezen en passief. Zet verkennende shellopdrachten of eenmalige rootexperimenten niet om in profielvelden. Als werkelijk een nieuwe actieve controle of driver nodig is, stel die dan voor als een begrensde ha-paneld-implementatie met eigen validatie en tests.

## Een paneel veilig matchen

Matching is een veiligheidsbesluit, niet alleen gemak. Een verkeerde match kan een ongeschikte driver selecteren of mogelijkheden claimen die bij een ander product met hetzelfde referentiebord horen.

Geef de voorkeur aan exacte productidentiteit in deze volgorde:

1. een leveranciersmodel of apparaatcodenaam die uniek is voor het product;
2. een exact productversieformaat of strak verankerd voorvoegsel;
3. een combinatie van onafhankelijke buildvelden;
4. een brede SoC-/referentieplatformalias alleen als bewuste compatibiliteitsterugvaloptie.

Geef elke exacte groep een hogere takprioriteit dan de brede terugvaloptie. ha-paneld vergelijkt eerst de prioriteit van de gematchte groep en daarna de profielprioriteit; een exacte gelijke stand tussen meegeleverde profielen valt veilig terug op Generic. Prioriteiten reproduceren een bewuste takvolgorde, maar vervangen geen smalle vingerafdruk.

Revisies uit de community en geïmporteerde revisies doen nooit mee aan de automatische matching van het paneel, ook niet bij een exacte match. Een match helpt de beheerder het bestand te beoordelen. In de zelfstandige procedure zet alleen expliciete activering de exacte lokale revisie en inhoudshash vast. Een beheerd paneel volgt het toegewezen bibliotheekprofiel of de toepasselijke gedeelde standaardinstelling.

Gebruik voor een ondersteund verschil binnen één hardwarefamilie een benoemd strategieveld dat de kern beheert, bijvoorbeeld een productlabel of dichtheidsregel. Het formaat kent geen algemene expressietaal of willekeurige aanpassingen voor varianten. Schaal, polariteit en binair of gradueel gedrag van nabijheidsdetectie zijn bewust geen profielstrategieën. Een profiel kan gemeten kalibratiewaarden bevatten in `sensors.proximity_calibration`. De runtime controleert daarbij de actieve bron. Gebruik aparte profielen als geen benoemde strategie een werkelijk verschil in meetmethode, driver, bevoegdheidsgrens of herstel kan beschrijven.

## Bevoegdheden: standaard-Android en bevoorrechte routes

Profielen beschrijven kandidaatmechanismen; actuele controles bepalen of het draaiende paneel die kan gebruiken.

### Standaard-Android

Begin hier. Dashboardweergave, Panel Assistant-koppeling en gewone Android-sensoren, helderheid, audio, navigatie en de lokale webinterface vereisen geen root. Een nieuw profiel hoort identiteit en standaard-Android-gedrag te bewijzen voordat een bevoorrechte driver wordt toegevoegd.

### Leveranciersroot of de ha-paneld-helper

Een gecompileerde driver kan een werkende leveranciersroute via `su` of de afzonderlijk geïnstalleerde roothelper van ha-paneld vereisen. Die vereiste vermelden laat de route niet bestaan, installeert de helper niet en verruimt zijn toegestane lijst niet. De helper accepteert alleen gecompileerde, begrensde opdrachten en authenticeert de wederpartij; een profiel levert gevalideerde parameters aan die opdrachten, nooit opdrachttekst.

Adviseer niet om een apparaat dat zonder root is geleverd te rooten alleen om aan een profiel te voldoen. Documenteer de beperktere functies eerlijk. Zie [Roottoegang](/nl/hardware/guides/root-access/) voor de hardwarekant.

## Een geïnstalleerd profiel bijwerken

Profielinhoudsversies en documentschemaversies lossen verschillende problemen op. Verhoog de profielversie wanneer hardwarekennis of gedrag verandert. De schemaversie verandert alleen wanneer ha-paneld de documenttaal verandert.

Vergelijk een update vóór het opslaan met de actieve revisie en lees het compatibiliteitsrapport. Controleer in de 1.1-ontwikkelversie wijzigingen aan een gedeeld profiel vóór je ze opslaat, omdat toegewezen panelen automatisch de nieuwe revisie kunnen volgen. Na een ha-paneld-update worden geïnstalleerde profielen opnieuw gevalideerd vóór gebruik. Een bestand dat een nieuwere kern, een niet-beschikbare driver of een niet-ondersteund toekomstig schema vereist, kan niet actief worden.

Behandel een wijziging in matching, een bevoorrechte driver, pad, firmwarevariant, gewenste pakkettoestand, receptselectie of door de kern beheerd updateartefact als gedragsmatig betekenisvol, ook als het YAML-verschil klein is. Herhaal de relevante testfasen en verhoog de profielversie.

## Volgende stappen

- [Profielformaat en compatibiliteit](/nl/reference/profiles/format/)
- [Testen en probleemoplossing](/nl/reference/profiles/testing/)
- [Profielen delen en bijdragen](/nl/reference/profiles/sharing/)
- [Apparaatprofielarchitectuur](/nl/reference/profiles/architecture/)
- [Beveiligingsmodel](/nl/reference/security/)
- [Paneelhardware](/nl/hardware/)
