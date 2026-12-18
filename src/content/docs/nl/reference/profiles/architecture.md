---
title: Architectuur van apparaatprofielen
description: Hoe de paneelapp één onveranderlijk profiel per levensduur van de service bepaalt, panelen herkent en hardwarekennis scheidt van gecompileerde drivers.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Elk ondersteund paneel heeft één canoniek profiel waarin staat wat ha-paneld specifiek voor die hardware doet. Algemene functiemodules gebruiken het bepaalde profiel, zodat paden en bijzonderheden van de hardware op één plek staan. Zo is er één antwoord op de vraag wat ha-paneld voor dit paneel doet.

Profielen zijn YAML-documenten met een versie die tijdens het draaien worden geladen. ha-paneld levert onveranderlijke profielen mee voor hardware die het project onderhoudt. Beheerders kunnen lokale revisies bekijken, afsplitsen, importeren en activeren zonder de Android-app opnieuw te bouwen. Beide bronnen gebruiken dezelfde parser, validatie, matchlogica en catalogus van gecompileerde drivers. Het YAML-bestand bundelt alle hardwarekennis over een paneel, los van de releasecyclus van de app. De gecompileerde drivers implementeren de afzonderlijke functies.

Zie [Runtimepaneelprofielen](/nl/reference/profiles/) voor het schrijven van een profiel en [Profielformaat en compatibiliteit](/nl/reference/profiles/format/) voor het documentmodel.

<a id="profile-versus-driver"></a>

## De rol van profielen en drivers

Een profiel beschrijft hardwaregegevens en kiest mechanismen. Een driver implementeert zo’n mechanisme.

- **Profiel**. Paneelidentiteit, vingerafdrukregels, benoemde strategieën voor firmware en model, mogelijke functies, getypeerde driverparameters, metadata over scherm, sensoren en SoC, passieve referentielinks, updateaanbevelingen en aanwijzingen voor toegang.
- **Driver**. Gecompileerde code die een Android-API, apparaatnode, sysfs-klasse, helperopdracht of ander begrensd mechanisme controleert of bedient.

Deze scheiding is een grens voor beveiliging en onderhoud. Een geïmporteerd profiel kan alleen drivers kiezen die de draaiende kern kent. Het kan geen uitvoerbare code, shellopdrachten, helperwerkwoorden, native bibliotheken, ioctl-payloads of een nieuw protocol bevatten. HTTPS-links naar producten en referenties worden uitsluitend weergegeven. ha-paneld haalt ze nooit op en interpreteert ze nooit als invoer voor provisioning. Een nieuw mechanisme moet eerst in ha-paneld worden geïmplementeerd en uitgebracht. Zodra het in de catalogus staat, kunnen andere panelen het selecteren in YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Eén bepaald profiel per levensduur van de service

De voorgrondservice bepaalt het profiel eenmaal bij het opstarten en geeft hetzelfde onveranderlijke resultaat door aan sensoren, hardwarecontrollers, de HTTP-interface en de entiteiten van Panel Assistant. Een profiel activeren vereist daarom een herstart van de service. Als afzonderlijke velden tijdens het draaien zouden veranderen, kunnen controllers, evdev-listeners en Home Assistant-entiteiten die actief blijven een verschillend beeld van het paneel krijgen.

Dit is de volgorde van de lokale activering op het paneel, zoals beschikbaar via de zelfstandige pagina **Profiel** in de uitgebrachte paneel-app 1.0.

1. Verwerk en valideer niet-vertrouwde YAML zonder de runtime-status te wijzigen.
2. Toon de exacte hash van de kandidaat, de resultaten van de compatibiliteitscontrole en matching, de risico’s en het verschil met de actieve revisie.
3. Sla een onveranderlijke, inactieve revisie op. Alleen opslaan of importeren verandert de selectie nooit.
4. Leg bij expliciete activering de gewenste exacte revisie en generatie vast, stuur het HTTP-antwoord terug en herstart daarna de service.
5. Bepaal en maak elke controller aan op basis van die revisie.
6. Markeer de activering pas als geslaagd wanneer het opstarten het vereiste controlepunt bereikt.
7. Kies de laatst bekende werkende revisie en herstart voorzichtig als het bepalen van het profiel of het opstarten mislukt, of als de service niet opkomt.

In stap 4 wordt het HTTP-antwoord _vóór_ de herstart teruggegeven. Zo krijgt de aanroeper de uitkomst voordat de verbinding wegvalt.

De paneel-app houdt lokaal beheer beschikbaar bij een profielfout. Als geen geïnstalleerd paneelspecifiek profiel kan draaien, valt ha-paneld normaal terug op het meegeleverde `generic.yaml`. Ontbreekt dat bestand of is het beschadigd, dan houdt een noodconfiguratie zonder hardwarefuncties het lokale beheer beschikbaar zonder hardwareondersteuning te veronderstellen.

In Panel Assistant 1.1 met versie 1.1 van de paneel-app staat de beheerde profielbibliotheek in Home Assistant. **Controleren** toont een voorbeeld van de niet-opgeslagen YAML op het gekozen paneel. **Profiel opslaan** bewaart een revisie in de bibliotheek en kan de revisie bijwerken die toegewezen panelen volgen. Een toewijzing specifiek voor een paneel krijgt voorrang op de gedeelde standaard voor het type. De paneel-app valideert het aangeleverde profiel en activeert het bij de herstart. **Herstel** staat los van de bibliotheek. Een centrale toewijzing of standaardinstelling kan een herstelactie overschrijven of verhinderen.

<a id="sources-and-immutability"></a>

## Bronnen en onveranderlijke revisies

Meegeleverde revisies staan in de APK en kunnen niet worden bewerkt of verwijderd. Bewerken maakt een volledige lokale afsplitsing, zodat een lokaal bestand nooit afhangt van verborgen, veranderlijke gegevens in de meegeleverde kopie. De meegeleverde bestanden staan in de ha-paneld-repository onder [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

Op het paneel worden geïmporteerde revisies opgeslagen op basis van een stabiele profiel-ID en de SHA-256-hash in kleine letters van de exacte YAML. Previewtokens koppelen de lokale import aan de gecontroleerde bytes. De generatie van de lokale catalogus voorkomt dat een verouderde handeling een andere revisie kiest nadat een andere beheerder de catalogus heeft gewijzigd.

Het paneel kiest een expliciet vastgezette revisie of een automatische match. Een inactieve revisie op het paneel opslaan verandert de selectie niet.

<a id="matching"></a>

## Profielen matchen

Automatische matching heeft geen bijwerkingen en gebruikt alleen onveranderlijke buildgegevens: Android-buildmodel, buildapparaat, de productversie-eigenschap van de fabrikant en de Android-buildweergave-ID (`ro.build.display.id`, in de YAML van een profiel gematcht als `build_display`). Er worden geen sysfs-controles of bevoorrechte opdrachten uitgevoerd.

Exacte productidentiteiten uit meegeleverde profielen worden beoordeeld vóór meegeleverde terugvalregels voor referentieplatforms zoals `px30`, `rk3326`, `rk3566` en `rk3576`. Verschillende fabrikanten kunnen immers dezelfde SoC gebruiken. De selectie vergelijkt eerst de hoogste prioriteit van een gematchte groep en daarna de profielprioriteit. Bij een exacte gelijke stand valt de selectie veilig terug op het meegeleverde Generic-profiel. Als dat bestand niet beschikbaar is, geldt de noodconfiguratie zonder hardwarefuncties. Dankzij deze twee niveaus kan een profiel zowel een exacte identiteit als een compatibiliteitsregel met lagere prioriteit bevatten, zonder dat de ruimere regel een exacte regel voor een ander product verdringt. Lokale matchregels en die uit de community dienen alleen als informatie in het voorbeeld en doen nooit mee aan automatische selectie. Een lokale revisie kan de meegeleverde herkenning alleen via expliciete activering vervangen. Na het vastzetten behoudt het paneel die exacte revisie, ook als er later profielen worden geïmporteerd.

De profielselectie verloopt als volgt.

1. Gebruik een expliciet vastgezette revisie als die bestaat.
2. Lees anders de onveranderlijke buildgegevens en verzamel meegeleverde profielen met een overeenkomstige exacte productidentiteit of terugvalregel voor een referentieplatform.
3. Rangschik de kandidaten op de hoogste prioriteit van een gematchte groep en daarna op profielprioriteit.
4. Val terug op het meegeleverde `generic.yaml` als niets overeenkomt of de beste kandidaten exact gelijk eindigen.
5. Gebruik de noodconfiguratie zonder hardwarefuncties als het meegeleverde Generic-profiel ontbreekt of ongeldig is.

Bij twijfel gebruikt het paneel eerst Generic en zo nodig de noodconfiguratie. Zo hoeft ha-paneld eigenschappen van de hardware niet te raden.

Benoemde strategieën in de kern kunnen uit dezelfde gegevens een beperkt aantal waarden afleiden. Een productvariant kan bijvoorbeeld de lokale modelnaam of de aanbevolen schermdichtheid veranderen. Het schema ondersteunt geen algemene scripts, willekeurige expressies of voorwaardelijke profielwijzigingen. Profielen kunnen gemeten nabijheidskalibratie bevatten, waaronder waarnemingen bij een vrije sensor en bij nabijheid, plus een gevalideerd zwaaipatroon. De runtime controleert de actuele bron nog steeds vóór gebruik.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Runtime-controles houden profielen robuust

Een profiel declareert **mogelijke functies en bijzonderheden**. De driver blijft tijdens het draaien controleren wat de hardware kan, zolang het platform daarvoor een betrouwbare controle biedt. Het profiel zegt waar of hoe de driver moet zoeken. De controle bepaalt of de interface daadwerkelijk aanwezig en bereikbaar is.

Sommige gegevens zijn niet algemeen vast te stellen en blijven daarom expliciet in het profiel staan. Voorbeelden zijn het SoC-model en de CPU-kernklasse, een aparte node voor de knopverlichting, de evdev-knoptoewijzing, firmwareafhankelijk sensorgedrag, de fysieke pixeldichtheid van een scherm en een ID van een bekend werkend updateartefact dat in de kern is vastgelegd. De URL, versie en hash van de ondertekenaar van dat artefact blijven in de kern gecompileerd. Wie het profiel deelt, moet deze gegevens onderbouwen en de compatibiliteit ervan bewaken.

Dat heeft de volgende gevolgen.

- **Generic is terughoudend.** Standaard Android-sensoren, beschikbare CPU-governors en andere veilige routes kunnen worden waargenomen. Relais, evdev-knoppen, radio’s van fabrikanten, klimaatchips, updateartefacten en bevoorrechte paden blijven afwezig totdat een beoordeeld profiel ze declareert.
- **Een declaratie verleent geen bevoegdheid.** Een rootdriver blijft onbeschikbaar als actuele controles van `su` of de helper mislukken.
- **Functies volgen wat werkelijk beschikbaar is.** De interface en diagnostiek onderscheiden een declaratie van daadwerkelijke beschikbaarheid en van een ontbrekende toegangsroute met de vereiste bevoegdheden.
- **Een profiel breidt het helperprotocol nooit uit.** Root- en helperopdrachten blijven onafhankelijk van de YAML gecompileerd, geauthenticeerd, beperkt tot een lijst met toegestane opdrachten en begrensd.

<a id="generic-passive-draft"></a>

## Passief concept voor Generic

Een niet-herkend paneel kan een concept exporteren dat alleen op passief verzamelde gegevens berust. De conceptgenerator leest de onveranderlijke vingerafdruk en begrensde Android-waarnemingen. Hij mag niets naar hardware schrijven, geen instellingen wijzigen, geen `su` uitvoeren, geen helper aanroepen en geen verkennende actieve controles uitvoeren.

Het concept bevat bewust onbekende waarden en TODO’s. Het biedt de community een veilig, reproduceerbaar beginpunt voor het schrijven van een profiel. Bestandsnamen en commerciële claims gelden op zichzelf niet als bewijs voor functies. Zie [Beginnen vanuit Generic](/nl/reference/profiles/#beginnen-vanuit-generic).

<a id="schema-and-compatibility"></a>

## Schema en compatibiliteit

De beschrijving van het profielschema en de drivercatalogus zijn getypeerde contracten die de runtime beheert en voor validatie gebruikt. Je vindt deze informatie op de zelfstandige pagina **Profiel** in 1.0. In de editor van Panel Assistant 1.1 levert het geselecteerde paneel het schema aan en valideert het de YAML. Gewone onbekende velden leiden tot een validatiefout. Vereiste driver- en recept-ID’s moeten in de draaiende kern bestaan, en alleen schema 2 wordt geaccepteerd. Opgeslagen paneelrevisies met schema 1 kun je nog herkennen, exporteren en verwijderen, maar niet activeren of gebruiken als doel voor terugdraaien.

De inhoudsversie van het profiel staat los van het documentschema. Geïnstalleerde profielen worden na een app-update opnieuw gevalideerd. Een incompatibele lokale revisie kan een goed werkend actief profiel niet vervangen.

<a id="risks-highlighted-before-import"></a>

## Risico’s die vóór import worden gemeld

Validatie maakt onderscheid tussen gedrag met ongewoon grote gevolgen en gewone metadata. Het voorbeeld wijst op paden onder rootbeheer, schrijfbewerkingen voor relais of GPIO, evdev-leesacties en exclusieve toegang tot evdev, aanbevelingen om pakketten uit te schakelen, verouderde metadata voor WebView-artefacten en lokale profielen die een meegeleverde match vervangen. Deze meldingen dienen als aandachtspunten bij beoordeling en verlenen geen rechten. Activering vereist nog steeds bevestiging van de exacte revisie. Elke driver dwingt zijn eigen parametervalidatie en runtime-controles af.

:::note
Zie het [beveiligingsmodel](/nl/reference/security/) voor de vertrouwensgrenzen tijdens het draaien rond profielimport, de roothelper, `su` en de HTTP-interface op het lokale netwerk.
:::
