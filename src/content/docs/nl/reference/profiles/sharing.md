---
title: Profielen delen en indienen
description: Hoe je een paneelprofiel deelt, het vóór gebruik controleert en het voorstelt voor de paneelapp.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Je profiel delen

1. Haal de volledige YAML-tekst op van de versie die je deelt:
   - Gebruik in 1.0 **Exporteren** op de pagina **Profiel**.
   - Open het profiel in Panel Assistant 1.1 onder **Alle panelen** → **Profielen** en kopieer alle tekst.
2. [Vul de metadata in](#metadata-to-fill-in).
3. Schrijf een korte README of een bericht waarin je de geteste hardware en firmware noemt.
4. Voeg je [testresultaten per fase](/nl/reference/profiles/testing/) en de opgeschoonde passieve diagnostische gegevens toe. Zie [wat je moet vastleggen](/nl/reference/profiles/testing/#what-to-record).
5. [Verwijder privégegevens](#privacy-and-redaction) uit elk bestand voordat je het plaatst.

Neem geen APK's, native bibliotheken, shellscripts, firmwareblobs, inloggegevens of privéarchieven met diagnostische gegevens op in een profiel. Dien een nieuwe driver afzonderlijk in voor ha-paneld, de paneelapp. Een profiel kan die driver vereisen zodra een uitgebrachte versie hem bevat.

<a id="privacy-and-redaction"></a>

## Privacy en het verwijderen van gevoelige informatie

Verwijder:

- paneelnamen, paneel-ID's en ruimtenamen;
- IP-adressen, inclusief openbare IPv6-adressen, en MAC-adressen;
- Wi-Fi-SSID's of toegangsgegevens;
- MQTT-hostnamen, gebruikersnamen en wachtwoorden;
- Home Assistant-URL's, tokens, entiteitsstatus en dashboardinhoud;
- privégegevens van pakketten of apps;
- serienummers of leveranciersidentificatoren die uniek zijn voor één apparaat, tenzij ze strikt noodzakelijk zijn en bewust openbaar worden gemaakt.

Behoud het buildmodel, het buildapparaat, de Android-versie, de ABI, de productversie van de leverancier en de hardwarepaden. Die helpen meestal bij het vinden van een passend profiel. Controleer ook een opgeschoond rapport voordat je het plaatst.

<a id="check-a-profile-before-you-use-it"></a>

## Een profiel vóór gebruik controleren

Het project ondersteunt een profiel niet automatisch en beveelt het ook niet automatisch aan als iemand het plaatst. Een handtekening toont niet aan dat het profiel geschikt is voor je paneel. Een volwassenheidslabel zoals `verified` geeft aan welk testbewijs er is, niet of de handtekening betrouwbaar is.

1. Controleer of de [matchregels](/nl/reference/profiles/format/#match) je product identificeren en niet alleen de chip (SoC) ervan.
2. Controleer de [drivers](/nl/reference/profiles/format/#capabilities-and-compiled-drivers), vereiste bevoegdheden, bestandssysteem- en apparaatpaden, pakketaanbevelingen en ID's van updateartefacten die door de core worden beheerd.
3. Controleer de auteur, de bron, de licentie en de bestandshash van de uitgever.
4. Bewaar een revisie waarvan je weet dat die werkt en controleer of je met een beheerde toewijzing of standaardinstelling naar die revisie kunt terugkeren.
5. Bekijk een voorbeeld van het profiel, valideer het en vergelijk het met de actieve revisie op het doelpaneel.
6. Sla het profiel op en gebruik het zoals hieronder beschreven. Zorg dat er bij de eerste test iemand bij het paneel is.

De [stappen voor communityprofielen](/nl/reference/profiles/community/#trying-a-community-profile-safely) laten zien hoe je het bestand laadt en terugkeert naar de vorige versie.

**In 1.0:** sla het profiel lokaal op via de pagina **Profiel** en activeer alleen de exacte revisie die je hebt gecontroleerd.

**In Panel Assistant 1.1 met versie 1.1 van de paneelapp:**

1. Open **Alle panelen** → **Profielen**, kies het doelpaneel onder **Controleren op** en selecteer **Controleren**.
2. Gebruik voor een eerste test **Nieuw profiel** of **Een kopie bewerken**. Als je een update van een gedeeld profiel opslaat, kunnen de toegewezen panelen automatisch worden bijgewerkt, ook offline panelen zodra ze opnieuw verbinding maken.
3. Selecteer **Profiel opslaan** en wijs het profiel vervolgens alleen aan dat ene paneel toe.

<a id="metadata-to-fill-in"></a>

## In te vullen metadata

- een stabiele profiel-ID en een versie voor de profielinhoud;
- de paneelfamilie en het model in gewone taal;
- de auteur of de organisatie die het profiel onderhoudt;
- `metadata.source`: de homepage van het profiel;
- `metadata.links`: optionele product-, leveranciers-, community- of referentiepagina's;
- een licentie die herdistributie toestaat;
- een volwassenheidsniveau uit de onderstaande tabel;
- de exacte geteste modellen, Android-builds en firmwareversies en belangrijke ongeteste varianten;
- beperkingen, verminderde mogelijkheden en opmerkingen over herstel;
- bronnen voor hardwarefeiten die niet voor de hand liggen of die tijdens de uitvoering niet kunnen worden vastgesteld.

Links moeten HTTPS gebruiken. De [formaatbeschrijving](/nl/reference/profiles/format/#metadata-and-requires) vermeldt de exacte velden.

| Volwassenheidsniveau | Wanneer je dit gebruikt                                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`              | Het bestand is voornamelijk gebaseerd op [Generic](/nl/reference/profiles/#starting-from-generic) of op gegevens uit firmware of verkoopinformatie. |
| `experimental`       | Het profiel heeft op hardware gedraaid, maar belangrijke bedieningsfuncties of firmwarevarianten zijn nog niet geverifieerd.                        |
| `verified`           | Het beschreven gedrag is getest op de vermelde hardware en er is bewijs voor terugzetten en herstel.                                                |

Leg een vermoeden vast als beperking, nooit als functionaliteit.

<a id="propose-a-profile-for-the-panel-app"></a>

## Een profiel voorstellen voor de paneelapp

Een meegeleverd profiel maakt deel uit van ha-paneld en kan niet worden bewerkt in de geïnstalleerde app. Populariteit of een geldig bestand is niet genoeg. Voeg alles toe wat je zou [delen](#share-your-profile), plus:

- een verzameling testgevallen waarin exacte matches voorrang krijgen op ruimere matches, met zowel positieve gevallen als gevallen die net niet voldoen;
- tests die het schema dekken en controleren of alle profielen voldoen aan de vaste regels voor functionaliteit;
- bewijsmateriaal voor elk pad dat verhoogde rechten vereist, elk geselecteerd updateartefact dat door de core wordt beheerd en elk hardwarefeit dat de app niet kan vaststellen;
- bewijs dat het profiel veilig terugvalt op beperktere functionaliteit;
- validatie op elke firmwarefamilie waarvoor je ondersteuning claimt, of een expliciete vermelding van varianten of beperkingen waar de dekking onvolledig is;
- tests waarbij iemand aanwezig is om de voor gebruikers zichtbare hardware, het terugzetten naar een eerdere versie en het voorkomen van een leeg scherm te controleren;
- een openbare hardwarepagina over SoC/ABI, scherm, sensoren, leds, relais, knoppen, radio's, bevoegdheden en uitrolmethode;
- updates van de index van ondersteunde hardware en van beide lijsten voor paneelhardware in de issuesjablonen;
- openbare informatie over firmwaredownloads of -archieven voor zover de firmware wettelijk mag worden verspreid, maar geen firmwareblobs;
- releaseopmerkingen die de gevolgen voor de installatie beschrijven en aangeven welke actie eventueel nodig is voor bestaande installaties.

Een profiel kan op het volwassenheidsniveau `draft` of `experimental` blijven totdat er bewijs van tests op fysieke hardware is.

<a id="maintain-a-shared-profile"></a>

## Een gedeeld profiel onderhouden

- Publiceer elke wijziging onder een [nieuwe versie van de profielinhoud](/nl/reference/profiles/format/#identity-and-versions). Wijzig nooit een gepubliceerde release.
- Bewaar oude bestanden en hashes.
- Vermeld wijzigingen in matching, drivers, bevoegdheden en standaardinstellingen duidelijk en opvallend. Houd correcties die alleen de metadata betreffen gescheiden van gedragswijzigingen.
- Test met de oudste ha-paneld-versie die je zegt te ondersteunen en test opnieuw na wijzigingen in het coreschema of de drivers.
- Als je stopt met het onderhoud, vermeld dat dan in de bronmetadata en beperk het bereik van de geteste firmwareversies.
