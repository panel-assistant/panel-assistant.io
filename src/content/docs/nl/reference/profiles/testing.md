---
title: Profielen testen en problemen oplossen
description: Test een paneelprofiel stapsgewijs op echte hardware, leg het bewijs vast en herstel het paneel als een kandidaatprofiel problemen veroorzaakt.
---

Een geldig YAML-bestand is nog geen geverifieerd hardwareprofiel. Validatie toont aan dat ha-paneld de structuur van het document veilig kan interpreteren. Door stapsgewijs te testen stel je vast of de gegevens en gekozen drivers bij het fysieke paneel passen.

## Vóór activering

Zorg dat iemand ter plaatse het paneel kan zien en aanraken zodra een kandidaatprofiel invloed heeft op het in- en uitschakelen van het scherm, het onderscheppen van invoer, LEDs, relais, launchers, pakketten of hardware waarvoor verhoogde bevoegdheden nodig zijn. Herstart een paneel op afstand niet voor een profieltest. Verwijder ook geen software en flash geen firmware op dat paneel tijdens de test. Herstart een paneel op afstand nooit als het met een PIN is vergrendeld. De bestandsversleuteling van Android kan verhinderen dat ha-paneld opstart voordat het paneel is ontgrendeld.

Controleer vóór je een wijziging klaarmaakt voor activering of de actieve revisie goed werkt en de pagina ‘Profiel’ de verwachte herstelrevisie toont. Exporteer zowel de actieve revisie als de nieuwe kandidaat. Controleer vóór je het schermgedrag test of het paneel bereikbaar blijft via de lokale beheerinterface en of er een normaal dashboard is geconfigureerd.

## Stapsgewijs testen

### Fase 1 · Alleen identiteit en matching

Begin met metadata, vereisten en exacte matchregels. Laat optionele hardware weg. Importeer, valideer en vergelijk het profiel zonder het te activeren. Controleer of de beoogde vingerafdruk overeenkomt en sterk gelijkende vingerafdrukken buiten de match vallen, vooral bij panelen met hetzelfde Rockchip-referentiemodel. Heeft een profiel ook een brede terugvaloptie, geef die groep dan een lagere takprioriteit. Test ook een conflict tussen twee profielen waarbij de exacte regel van een ander product voorrang moet krijgen.

Activeer eerst deze minimale revisie. Controleer of de service weer opstart, of de pagina ‘Profiel’ de revisie als actief toont, of de veilige mogelijkheden van Generic blijven werken en of terugdraaien de vorige revisie herstelt.

### Fase 2 · Standaardmogelijkheden van Android

Voeg beschrijvende gegevens over het scherm en de sensoren toe, samen met standaardmechanismen van Android. Controleer de helderheid, audio, navigatie, dashboardweergave, de licht- en nabijheidssensoren die Android beschikbaar stelt en het overzicht van mogelijkheden. Ook als Android een optionele sensor niet beschikbaar stelt, moet het profiel normaal blijven werken zonder die sensor.

### Fase 3 · Passieve kandidaten en alleen-lezen bewijs

Voeg kandidaatpaden of firmwarevarianten toe waarvoor passieve diagnostiek aanwijzingen geeft. Controleer in de diagnostiek hoe de declaratie zich verhoudt tot wat er werkelijk beschikbaar is. Een gecompileerde driver of de naam van een node in de firmware is onvoldoende. Het doelpaneel moet de interface tijdens gebruik beschikbaar stellen én toegang ertoe toestaan.

### Fase 4 · Eén zichtbare hardwarebediening tegelijk

Test per revisie één LED, knop, relais of schermmechanisme. Zorg dat je het fysieke resultaat kunt waarnemen en dat de herstelroute onafhankelijk is van de nieuwe bediening. Test je een kandidaat die het scherm uitschakelt, toon dan eerst aan dat je het paneel ter plaatse met een aanraking kunt wekken voordat je vertrouwt op Home Assistant of nabijheidsdetectie. ha-paneld mag het paneel nooit met een zwart scherm achterlaten zonder dat het nog reageert.

Controleer bij invoerapparaten de eventnode, het type, de code en het gedrag bij indrukken en loslaten. Controleer ook of exclusief claimen van het invoerapparaat een essentiële Android-actie onderdrukt. Claim invoer voor de aan-uitknop of navigatie niet alleen omdat het eventnummer aannemelijk lijkt.

Gebruik bij relais en apparatuur op netspanning een elektrisch veilige testbelasting en blijf erbij. Controleer of zowel uitschakelen als inschakelen werkt. Baseer een conclusie over de aanwezigheid van een fysiek relais nooit alleen op schijnbare sysfs-nodes.

### Fase 5 · Gedrag dat afhangt van bevoegdheden

Test een gedeclareerde bevoorrechte route pas als het standaardpad goed werkt. Controleer los van de profieldeclaratie welke bevoegdheden het draaiende paneel werkelijk heeft.

Een driver die via root of een helper werkt, moet beperkt blijven tot de gecompileerde bewerking en de gevalideerde parameters. Test een ontbrekende helper, een geweigerde `su`-aanroep, een ontoegankelijke node en een ongeldige uitleeswaarde als normale foutgevallen.

### Fase 6 · Herstart, upgrade en herstel

Herstart ha-paneld via de profielactivering. Test daarna alleen een gewone herstart van het apparaat als er iemand bij de hardware is en herstarten verder veilig is. Controleer of de geselecteerde revisie na de herstart terugkomt, of verlies van bevoegdheden daadwerkelijk wordt gemeld en of de beheerinterface blijft werken als een drivercontrole mislukt.

Bekijk de preview van een opzettelijk ongeldig of incompatibel kandidaatprofiel. Toon aan dat je het via de gewone interface niet kunt opslaan of activeren. Test tijdens de ontwikkeling via een daarvoor bestemde testvoorziening ook wat er gebeurt als een geïnstalleerde revisie na een upgrade van de kern incompatibel wordt. Controleer of de laatst bekende goede revisie dan automatisch wordt hersteld. Controleer bij gewijzigde mogelijkheden of Home Assistant-entiteiten die via automatische ontdekking zijn toegevoegd en niet langer worden ondersteund, verdwijnen en of nieuwe entiteiten verschijnen.

## Wat je vastlegt

De volgende gegevens helpen je om elke geteste mogelijkheid te onderbouwen.

- de fabrikant en het model van het paneel en de exacte tekenreeks voor de productversie van Android
- profiel-ID, versie, revisie en inhoudshash
- versie van ha-paneld
- Android-versie en ABI
- de daadwerkelijk beschikbare bevoegdheidsroute, via standaard-Android, de helper, de `su`-route van de leverancier of de expliciet opgegeven alternatieve route
- passieve diagnostische gegevens die de keuze van de driver onderbouwen
- het waargenomen fysieke resultaat en het resultaat van het herstel
- geteste firmwareversies en belangrijke versies die niet zijn getest
- elke mogelijkheid die ontbreekt, waarvoor toegang wordt geweigerd of die beperkt werkt

Publiceer geen paneeladressen, paneel-ID’s, Wi-Fi-gegevens, MQTT-aanmeldgegevens, URLs of tokens van Home Assistant, dashboardinhoud of privégegevens van pakketten of apps.

## Problemen oplossen

### De YAML kan niet worden geïmporteerd

Gebruik het veldpad en de regel en kolom uit de foutmelding. Mogelijke oorzaken zijn dubbele sleutels, verkeerde inspringing, een onbekend veld, een scalaire waarde van het verkeerde type, een niet-ondersteunde enum-waarde of driver-ID, of een document voor een nieuwer schema. Verplaats een onbekend veld niet naar een andere sectie om de fout te omzeilen. Valideer tegen het schema en de drivercatalogus van het doelpaneel.

### Volgens de validatie is een nieuwere kern nodig of ontbreekt er een driver

De huidige build van ha-paneld kan het gevraagde gedrag niet veilig interpreteren. Werk ha-paneld bij naar een compatibele versie of pas het profiel aan zodat het alleen mechanismen gebruikt die het echt nodig heeft. Een helper installeren of roottoegang verlenen voegt geen driver toe die niet in de app is meegecompileerd.

### Het profiel komt niet overeen met het paneel

Vergelijk de vingerafdruk van het concept nauwkeurig met de regel, inclusief de interpunctie van de leverancier en het formaat van de productversie. Corrigeer liever een specifieke regel dan een brede SoC-alias toe te voegen. Bij een gelijke stand tussen gebundelde profielen wordt uit veiligheid teruggevallen op Generic. Corrigeer de onderbouwing en zorg doelbewust dat exacte regels vóór terugvalregels komen, zonder blind de prioriteiten te verhogen. Een lokale revisie of een revisie van de gemeenschap moet je altijd expliciet selecteren, ongeacht de matchprioriteit.

### Het profiel is geldig, maar een mogelijkheid is niet beschikbaar

Validatie controleert de declaratie en de parameters. Controleer voor de fysieke hardware de uitkomst van de actuele controle en de beschikbare bevoegdheden. De node kan in deze firmware ontbreken, SELinux kan de app de toegang weigeren, een gedeclareerde bevoorrechte route kan onbeschikbaar zijn of het verkoopmodel mist mogelijk hardware die een verwante SKU wel heeft.

### De activering staat in afwachting en de verbinding valt weg

Dit is normaal tijdens de herstart van de service. De pagina ‘Profiel’ controleert periodiek of de service goed werkt en haalt de catalogus op. Maak opnieuw verbinding met hetzelfde paneel en controleer of de kandidaat actief is geworden, kort in afwachting is gebleven of automatisch is teruggedraaid.

### De activering van de kandidaat is automatisch teruggedraaid

Laat de laatst bekende goede revisie actief. Exporteer de mislukte kandidaat en bekijk de diagnostiek van de activering voordat je de kandidaat bewerkt tot een nieuwe revisie. Probeer dezelfde bytes niet telkens opnieuw te activeren. Beperk de wijziging tot één mogelijkheid, controleer de vereisten en bevoegdheden en test opnieuw.

### De preview voor opslaan of de activering is verouderd

Meldt het opslaan dat de preview verouderd is, valideer dan de ongewijzigde YAML opnieuw en kies nogmaals ‘Revisie opslaan’. Opslaan gebruikt een token dat snel verloopt, maar één keer bruikbaar is en aan de exacte YAML-bytes is gekoppeld. Meldt de activering dat de catalogusrevisie verouderd is, vernieuw dan de catalogus, vergelijk opnieuw en probeer precies de revisie die je hebt bekeken opnieuw te activeren.

### De lokale profielcatalogus is vol

Exporteer elke revisie die je nog nodig hebt en verwijder daarna verouderde, inactieve lokale revisies. De catalogus stelt bewust grenzen aan het totale aantal revisies, het aantal revisies per profiel-ID en het totale aantal YAML-bytes. Actieve revisies, revisies in afwachting en laatst bekende goede revisies kunnen niet worden verwijderd. Activeer een vervangende revisie en toon aan dat die goed werkt voordat je een beschermd terugvaldoel buiten gebruik stelt.

### Home Assistant toont nog een verwijderde entiteit

Laat de herstarte paneel-app opnieuw verbinding maken, zodat de opschoning Home Assistant bereikt. Zolang het paneel offline is, kan de opschoning Home Assistant niet bereiken. Controleer of het paneel verbonden is voordat je entiteiten handmatig verwijdert.

### Het paneel is donker of reageert niet

Staak de profielexperimenten en gebruik onmiddellijk de bestaande lokale herstelroute. Herstel de helderheid/achtergrondverlichting en zet het laatst bekende goede profiel terug. Een kandidaatprofiel dat het paneel donker kan maken zonder dat je het nog kunt wekken, is onaanvaardbaar, ook als wekken op afstand via Home Assistant normaal gesproken wel werkt.
