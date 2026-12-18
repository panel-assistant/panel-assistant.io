---
title: Profielen testen en problemen oplossen
description: Test een paneelprofiel stapsgewijs op echte hardware, leg het bewijs vast en herstel het paneel als een kandidaatprofiel problemen veroorzaakt.
---

Een geldig YAML-bestand is nog geen geverifieerd hardwareprofiel. Validatie toont aan dat ha-paneld de structuur van het document veilig kan interpreteren. Door stapsgewijs te testen stel je vast of de gegevens en gekozen drivers bij het fysieke paneel passen.

## Vóór activering

Zorg dat iemand ter plaatse het paneel kan zien en aanraken zodra een kandidaatprofiel invloed heeft op het in- en uitschakelen van het scherm, het onderscheppen van invoer, LEDs, relais, launchers, pakketten of hardware waarvoor verhoogde bevoegdheden nodig zijn. Herstart een paneel op afstand niet voor een profieltest. Verwijder ook geen software en flash geen firmware op dat paneel tijdens de test. Herstart een paneel op afstand nooit als het met een PIN is vergrendeld. De bestandsversleuteling van Android kan verhinderen dat ha-paneld opstart voordat het paneel is ontgrendeld.

Controleer of de huidige actieve revisie goed werkt en verifieer naar welke revisie je kunt terugkeren voordat je een wijziging voorbereidt. Gebruik in de uitgebrachte paneel-app 1.0 de zelfstandige pagina **Profiel**. Open in Panel Assistant 1.1 met versie 1.1 van de paneel-app **Alle panelen** → **Profielen**, kies het paneel onder **Paneelhulpmiddelen** en open **Herstel**. Exporteer of bewaar de exacte YAML van zowel de actieve revisie als de nieuwe kandidaat. Zorg vóór tests met het scherm dat het paneel bereikbaar blijft via de lokale beheerinterface en dat een normaal dashboard is ingesteld.

## Stapsgewijs testen

### Fase 1 · Alleen identiteit en matching

Begin met metadata, vereisten en exacte matchregels. Laat optionele hardware weg. Importeer en valideer in 1.0 op de pagina **Profiel** zonder te activeren. Kies in de editor van Panel Assistant 1.1 het doelpaneel onder **Controleren op** en selecteer **Controleren** om de niet-opgeslagen YAML op dat paneel te valideren en te vergelijken. Controleer dat de beoogde vingerafdruk wel overeenkomt en sterk gelijkende apparaten niet, vooral bij panelen met hetzelfde Rockchip-referentiemodel. Als een profiel ook een brede terugvalregel heeft, geef die groep dan een lagere takprioriteit. Test ook een botsing tussen profielen waarbij de exacte regel van een ander product moet winnen.

Activeer eerst deze minimale revisie. Sla in 1.0 een inactieve lokale revisie op voordat je deze activeert. Sla bij centraal beheer in Panel Assistant 1.1 eerst een onafhankelijk profiel op en wijs het daarna toe aan het testpaneel. Wijzigingen in een gedeeld profiel opslaan kan de panelen bijwerken die dat profiel volgen. Controleer of de service terugkomt, de gewenste revisie draait, functies die ook met Generic veilig zijn blijven werken en terugdraaien de vorige revisie herstelt. Controleer de geldende centrale toewijzing of standaardinstelling vóór je erop vertrouwt dat een beheerd paneel op de herstelde revisie blijft.

### Fase 2 · Standaardmogelijkheden van Android

Voeg beschrijvende gegevens over het scherm en de sensoren toe, samen met standaardmechanismen van Android. Controleer de helderheid, audio, navigatie, dashboardweergave, de licht- en nabijheidssensoren die Android beschikbaar stelt en het overzicht van mogelijkheden. Ook als Android een optionele sensor niet beschikbaar stelt, moet het profiel normaal blijven werken zonder die sensor.

### Fase 3 · Passieve kandidaten en alleen-lezen bewijs

Voeg kandidaatpaden of firmwarevarianten toe waarvoor passieve diagnostiek aanwijzingen geeft. Controleer in de diagnostiek hoe de declaratie zich verhoudt tot wat er werkelijk beschikbaar is. Een gecompileerde driver of de naam van een node in de firmware is onvoldoende. Het doelpaneel moet de interface tijdens gebruik beschikbaar stellen én toegang ertoe toestaan.

### Fase 4 · Eén zichtbare hardwarebediening tegelijk

Test per revisie één led, knop, relais of schermmechanisme. Zorg dat je het fysieke resultaat kunt waarnemen en dat de herstelroute onafhankelijk is van de nieuwe bediening. Toon bij een kandidaat die het scherm uitschakelt eerst aan dat het paneel lokaal weer wakker wordt, bijvoorbeeld door aanraking of met een fysieke knop, voordat je op Home Assistant of nabijheidsdetectie vertrouwt. ha-paneld mag het paneel nooit met een zwart, onbedienbaar scherm achterlaten.

Controleer bij invoerapparaten de eventnode, het type, de code en het gedrag bij indrukken en loslaten. Controleer ook of exclusief claimen van het invoerapparaat een essentiële Android-actie onderdrukt. Claim invoer voor de aan-uitknop of navigatie niet alleen omdat het eventnummer aannemelijk lijkt.

Gebruik bij relais en apparatuur op netspanning een elektrisch veilige testbelasting en blijf erbij. Controleer of zowel uitschakelen als inschakelen werkt. Baseer een conclusie over de aanwezigheid van een fysiek relais nooit alleen op schijnbare sysfs-nodes.

### Fase 5 · Gedrag dat afhangt van bevoegdheden

Test een gedeclareerde bevoorrechte route pas als het standaardpad goed werkt. Controleer los van de profieldeclaratie welke bevoegdheden het draaiende paneel werkelijk heeft.

Een driver die via root of een helper werkt, moet beperkt blijven tot de gecompileerde bewerking en de gevalideerde parameters. Test een ontbrekende helper, een geweigerde `su`-aanroep, een ontoegankelijke node en een ongeldige uitleeswaarde als normale foutgevallen.

### Fase 6 · Herstart, upgrade en herstel

Herstart ha-paneld via de profielactivering. Test daarna alleen een gewone herstart van het apparaat als er iemand bij de hardware is en herstarten verder veilig is. Controleer of de geselecteerde revisie na de herstart terugkomt, of verlies van bevoegdheden daadwerkelijk wordt gemeld en of de beheerinterface blijft werken als een drivercontrole mislukt.

Bekijk de preview van een opzettelijk ongeldige of incompatibele kandidaat en controleer dat deze via de normale werkwijze niet kan worden geactiveerd. In 1.0 moet de lokale validatiepreview slagen voordat je **Revisie opslaan** kiest. Gebruik in de editor van Panel Assistant 1.1 **Controleren** op het doelpaneel vóór je opslaat of toewijst. Test in een ontwikkelomgeving ook of het paneel automatisch terugkeert naar de laatst bekende werkende revisie wanneer een geïnstalleerde revisie na een kernupgrade incompatibel blijkt. Controleer dat een functiewijziging naast het toevoegen van nieuwe Home Assistant-entiteiten ook verouderde automatisch ontdekte entiteiten verwijdert.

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

Een tijdelijke onderbreking van de verbinding is normaal terwijl de service herstart. De pagina **Profiel** in de uitgebrachte 1.0-versie controleert periodiek de servicestatus en de catalogus. Maak opnieuw verbinding met hetzelfde paneel en controleer of de kandidaat actief is geworden, nog kort in afwachting is gebleven of automatisch is teruggedraaid. Controleer in de editor van Panel Assistant 1.1 welke versie daadwerkelijk draait nadat het paneel opnieuw is verbonden. Alleen een opgeslagen toewijzing bevestigt de activering niet.

### De activering van de kandidaat is automatisch teruggedraaid

Laat de laatst bekende werkende revisie actief. Bij een centraal beheerd paneel controleer je of een toewijzing of gedeelde standaardinstelling herstel kan overschrijven of een herstelactie kan verhinderen. Exporteer of bewaar de mislukte kandidaat en bekijk de activeringsdiagnostiek voordat je er een nieuwe revisie van maakt. Activeer niet steeds dezelfde bytes opnieuw. Beperk de wijziging tot één functie, controleer de vereisten en bevoegdheden en test opnieuw.

### De preview voor opslaan of de activering is verouderd

Valideer op de pagina **Profiel** in 1.0 de ongewijzigde YAML opnieuw als de preview is verlopen. Kies daarna opnieuw **Revisie opslaan**. Lokaal opslaan gebruikt een kort geldig token voor eenmalig gebruik dat aan de exacte YAML-bytes is gekoppeld. Meldt activering dat de catalogusrevisie verouderd is, vernieuw dan de catalogus, vergelijk opnieuw en activeer precies de gecontroleerde revisie. Heeft iemand anders in de editor van Panel Assistant 1.1 een nieuwere gedeelde revisie opgeslagen, laad die dan opnieuw en vergelijk opnieuw. Je kunt ook **Een kopie bewerken** kiezen om je concept onafhankelijk te bewaren.

### De lokale profielcatalogus is vol

Exporteer elke revisie die je nog nodig hebt en verwijder daarna verouderde, inactieve lokale revisies. De catalogus stelt bewust grenzen aan het totale aantal revisies, het aantal revisies per profiel-ID en het totale aantal YAML-bytes. Actieve revisies, revisies in afwachting en laatst bekende goede revisies kunnen niet worden verwijderd. Activeer een vervangende revisie en toon aan dat die goed werkt voordat je een beschermd terugvaldoel buiten gebruik stelt.

### Home Assistant toont nog een verwijderde entiteit

Laat de herstarte paneel-app opnieuw verbinding maken, zodat de opschoning Home Assistant bereikt. Zolang het paneel offline is, kan de opschoning Home Assistant niet bereiken. Controleer of het paneel verbonden is voordat je entiteiten handmatig verwijdert.

### Het paneel is donker of reageert niet

Staak de profielexperimenten en gebruik onmiddellijk de bestaande lokale herstelroute. Herstel de helderheid/achtergrondverlichting en zet het laatst bekende goede profiel terug. Een kandidaatprofiel dat het paneel donker kan maken zonder dat je het nog kunt wekken, is onaanvaardbaar, ook als wekken op afstand via Home Assistant normaal gesproken wel werkt.
