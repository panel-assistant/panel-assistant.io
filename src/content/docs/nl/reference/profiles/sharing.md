---
title: Profielen delen en bijdragen
description: Hoe je een paneelprofiel uit de community veilig verpakt, beoordeelt en uitwisselt, en waaraan een profiel moet voldoen voordat het met de paneelapp kan worden meegeleverd.
sourceCommit: e132b3f499b292a1757d97d76675e840a7a25067
---

Runtimeprofielen maken het mogelijk om paneelondersteuning uit te wisselen zonder elke gebruiker te vragen ha-paneld te bouwen. Dat maakt niet elk uitgewisseld bestand tot een officieel ondersteund profiel. Houd experimenteren binnen de community eenvoudig en maak tegelijk de herkomst, het bewijsmateriaal en het volwassenheidsniveau zichtbaar.

## Communityprofielen en geselecteerde profielen

Een **communityprofiel** wordt onafhankelijk geschreven en uitgewisseld en vervolgens bewust door een paneelbeheerder geïnstalleerd. Het kan het volledige openbare profielschema en de gecompileerde drivercatalogus gebruiken, maar de aanwezigheid ervan in een issue, forumbericht of repository van derden betekent niet dat het project ondersteuning biedt of de veiligheid onderschrijft.

Een **meegeleverd/geselecteerd profiel** wordt met ha-paneld geleverd. Het is onveranderlijk in de geïnstalleerde app en voldoet aan de normen van het project voor releases, beoordeling, tests en documentatie. Gebruikers kunnen het exporteren of een lokale fork maken, maar lokale wijzigingen veranderen de meegeleverde bron niet.

De overgang van communityprofiel naar meegeleverd profiel vereist een afzonderlijke beslissing over de bijdrage. Populariteit of een geldig schema is niet genoeg; de matching, hardwarefeiten die niet via runtimecontroles kunnen worden vastgesteld, paden waarvoor verhoogde bevoegdheden nodig zijn, firmwaredekking en het veilig terugvallen op beperktere functionaliteit vereisen allemaal beoordeelbaar bewijsmateriaal.

## Metadata en herkomst

Vul de metadata van het profiel volledig in voordat je het deelt:

- een stabiele profiel-ID en een versie voor de profielinhoud;
- een voor mensen leesbare paneelfamilie/modelaanduiding;
- de auteur of de organisatie die het profiel onderhoudt;
- de bron/homepage waar updates en bewijsmateriaal te vinden zijn;
- optionele links naar producten, leveranciers, community's of referenties, weergegeven met de hostnaam van hun bestemming;
- een licentie die herdistributie toestaat;
- een volwassenheidsniveau zoals draft, experimental of verified;
- de exacte geteste modellen, Android-builds en firmwareversies;
- belangrijke ongeteste varianten;
- beperkingen, verminderde mogelijkheden en opmerkingen over herstel;
- bronvermeldingen voor hardwarefeiten die niet via runtimecontroles kunnen worden vastgesteld.

Gebruik `draft` wanneer het bestand voornamelijk is gegenereerd op basis van Generic of bewijsmateriaal uit firmware of verkoopinformatie, `experimental` wanneer het op hardware is geactiveerd maar belangrijke bedieningsfuncties of firmwarevarianten nog niet zijn geverifieerd, en `verified` alleen wanneer het geclaimde gedrag op de genoemde hardware is getest met bewijsmateriaal voor terugzetten/herstel. Deze labels beschrijven het bewijsmateriaal, niet het vertrouwen in codeondertekening.

Leg speculatie vast als beperking, niet als aanwezige functionaliteit. Een kernelconfiguratie met een sensordriver bewijst bijvoorbeeld niet dat de sensor is ingebouwd, aangesloten, via Android beschikbaar is of toegankelijk is voor ha-paneld.

Profiellinks zijn navigatiehulpmiddelen, geen uitvoerbare configuratie of blijk van goedkeuring. Ze moeten HTTPS gebruiken en worden alleen geopend wanneer de beheerder ze selecteert; ha-paneld haalt geen externe afbeeldingen, metadata, scripts of profielupdates op via die URL's. Gebruik `metadata.source` voor de canonieke homepage van het profiel en `metadata.links` voor aanvullende pagina's over producten, leveranciers, Wikipedia, repository's of technische referenties.

## Wat je deelt

Een bruikbaar communityprofielpakket bestaat normaal gesproken alleen uit:

1. de geëxporteerde YAML-revisie;
2. een korte README of een bericht waarin de geteste hardware en firmware worden genoemd;
3. passieve diagnostische gegevens waaruit gevoelige informatie is verwijderd;
4. gefaseerde testresultaten uit [Testen en problemen oplossen](/nl/reference/profiles/testing/);
5. bronlinks voor niet voor de hand liggende feiten;
6. bekende herstelstappen en beperkingen.

Neem geen APK's, native bibliotheken, shellscripts, firmwareblobs, inloggegevens of privéarchieven met diagnostische gegevens op in een profiel. Als een nieuwe driver nodig is, draag die dan afzonderlijk bij aan ha-paneld; het profiel kan die driver vereisen zodra de implementatie beschikbaar is in een uitgebrachte core.

## Veilig uitwisselen

Beoordeel een profiel als configuratie met gevolgen voor de hardware:

- lees de matchregels en zorg dat ze je product identificeren en niet alleen de SoC ervan;
- inspecteer elke driver en elke vereiste bevoegdheid;
- beoordeel bestandssysteem-/apparaatpaden, pakketaanbevelingen en ID's van updateartefacten die door de core worden beheerd;
- controleer de auteur/bron/licentie en de bestandshash die je van de uitgever hebt verkregen;
- bekijk en valideer het profiel op het doelpaneel en vergelijk het met de actieve revisie voordat je opslaat of toewijst;
- sla in de uitgebrachte 1.0-versie op de pagina **Profiel** lokaal op en activeer alleen de exacte gecontroleerde revisie;
- open in Panel Assistant 1.1 met versie 1.1 van de paneel-app **Alle panelen** → **Profielen**, kies het doelpaneel onder **Controleren op** en selecteer **Controleren**. Met **Profiel opslaan** sla je profielinhoud op in de bibliotheek. Bij het opslaan van een update van een gedeeld profiel kunnen toegewezen panelen automatisch worden bijgewerkt, ook offline panelen zodra ze opnieuw verbinden. Gebruik voor een eerste test onder toezicht een onafhankelijk profiel dat je expliciet aan één paneel toewijst;
- houd een bekende werkende revisie beschikbaar om naar terug te keren en controleer of een beheerde toewijzing of standaardinstelling het gewenste herstel toelaat.

Een handtekening die afzonderlijk door de auteur wordt gepubliceerd, kan helpen de herkomst vast te stellen, maar ha-paneld vat die niet op als bevoegdheid en de handtekening omzeilt geen validatie, livecontroles van bevoegdheden of activeringsbevestiging. Niet ondertekend betekent niet noodzakelijk kwaadaardig, en een handtekening betekent niet dat het profiel geschikt is voor jouw specifieke hardware.

## Privacy en het verwijderen van gevoelige informatie

Verwijder het volgende voordat je een profiel of diagnostisch rapport als openbare bijlage toevoegt:

- paneelnamen, paneel-ID's en ruimtenamen;
- IP-, MAC- en wereldwijd routeerbare IPv6-adressen;
- Wi-Fi-SSID's of toegangsgegevens;
- MQTT-hostnamen, gebruikersnamen en wachtwoorden;
- Home Assistant-URL's, tokens, entiteitsstatus en dashboardinhoud;
- privégegevens van pakketten/applicaties;
- serienummers of leveranciersidentificatoren die uniek zijn voor één apparaat, tenzij ze strikt noodzakelijk zijn en bewust openbaar worden gemaakt.

Het buildmodel, het buildapparaat, de Android-versie, de ABI, de productversie van de leverancier en afgebakende hardwarepaden zijn doorgaans bruikbaar bewijsmateriaal voor matching. Controleer ook een opgeschoond gegenereerd rapport voordat je het plaatst.

## Vereisten voor een bijdrage die wordt meegeleverd

Een voorstel om een profiel mee te leveren moet al het materiaal voor een communityprofiel bevatten, plus:

- een matchingcorpus waarin exacte overeenkomsten vóór brede overeenkomsten komen, met positieve testgevallen en testgevallen die net niet overeenkomen;
- dekking van het schema en van profieloverstijgende invarianten voor mogelijkheden;
- bewijsmateriaal voor elk pad dat verhoogde rechten vereist, elk geselecteerd updateartefact dat door de core wordt beheerd en elk hardwarefeit dat niet via runtimeprobes kan worden vastgesteld;
- validatie op elke firmwarefamilie waarvoor ondersteuning wordt geclaimd, of expliciete varianten/beperkingen waar de dekking onvolledig is;
- testen van voor gebruikers zichtbare hardware in aanwezigheid van een tester, plus terugrollen en herstel nadat het scherm is uitgeschakeld;
- een openbare hardwarepagina over SoC/ABI, scherm, sensoren, leds/relais/knoppen/radio's, bevoegdheden en uitrolmethode;
- updates van de index van ondersteunde hardware en van beide lijsten voor paneelhardware in de issuesjablonen;
- openbare informatie over het verkrijgen/archiveren van firmware voor zover die wettelijk mag worden herverdeeld, zonder firmwareblobs aan de repository toe te voegen;
- releaseopmerkingen die de gevolgen voor de installatie beschrijven en aangeven of bestaande installaties actie vereisen.

Het project kan een nuttig profiel op het volwassenheidsniveau community of experimenteel houden totdat fysiek bewijs beschikbaar is. Voorzichtig gedrag van Generic heeft de voorkeur boven het meeleveren van gissingen die zeker lijken.

## Een gedeeld profiel onderhouden

Houd releases onveranderlijk. Publiceer bij wijzigingen een nieuwe versie van de profielinhoud en bewaar oude bestanden/hashes, zodat gebruikers een werkende installatie kunnen reproduceren. Beschrijf wijzigingen in matching, drivers, bevoegdheden en standaardinstellingen duidelijk en opvallend; correcties die alleen metadata betreffen, moeten te onderscheiden blijven van revisies die het gedrag veranderen.

Test met de oudste ha-paneld-versie die als compatibel wordt opgegeven en valideer opnieuw na wijzigingen in het coreschema of de drivers. Als het onderhoud stopt, vermeld dat dan in de bronmetadata en beperk het geteste firmwarebereik in plaats van blijvende compatibiliteit te suggereren.
