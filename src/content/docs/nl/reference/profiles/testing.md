---
title: Profielen testen en problemen oplossen
description: Hoe je een paneelprofiel op echte hardware test, wat je vastlegt en hoe je het paneel herstelt als het profiel problemen veroorzaakt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Test een profiel stapsgewijs op een paneel dat je kunt zien en aanraken. Validatie controleert alleen of het bestand veilig kan worden gelezen, niet of het je paneel correct beschrijft.

<a id="before-activation"></a>

## Vóór activering

Als je een paneel op afstand test, start het dan niet opnieuw op, verwijder geen software en flash geen firmware. Als het paneel met een pincode is vergrendeld, start ha-paneld na een herstart mogelijk pas als iemand het paneel ontgrendelt.

1. Open de profielinstellingen voor je versie:
   - **Paneel-app 1.0:** de pagina **Profiel** van het paneel.
   - **Panel Assistant 1.1 met versie 1.1 van de paneel-app:** **Alle panelen** → **Profielen**. Kies het paneel onder **Paneelhulpmiddelen** en open **Herstel**.
2. Controleer of het huidige profiel werkt en naar welk profiel je kunt terugkeren.
3. Bewaar exacte YAML-kopieën van de actieve en de nieuwe revisie.
4. Controleer of je de [lokale pagina van het paneel](/nl/home-assistant/connect-a-panel/#open-the-status-page) kunt openen en of er een normaal dashboard is ingesteld.

<a id="staged-test-sequence"></a>

## Stapsgewijs testen

<a id="stage-1-identity-and-matching-only"></a>

### Fase 1: alleen identiteit en matching

1. Begin met metadata, vereisten en exacte [matchregels](/nl/reference/profiles/format/#match-rules). Laat optionele hardware weg.
2. Controleer de YAML zonder het profiel te activeren.
   - **1.0:** importeer en valideer de YAML.
   - **1.1:** kies het paneel onder **Controleren op** en selecteer **Controleren**.
3. Controleer of je paneel overeenkomt en vergelijkbare panelen niet, vooral als ze hetzelfde Rockchip-referentiemodel hebben. Geef de tak van elke brede groep terugvalregels een lagere prioriteit en test of de exacte regel van een ander product voorrang krijgt.
4. Sla het profiel op en neem het daarna in gebruik.
   - **1.0:** sla een inactieve lokale revisie op en activeer die daarna.
   - **1.1:** sla een onafhankelijk profiel op en wijs het daarna toe aan het testpaneel. Als je wijzigingen in een gedeeld profiel opslaat, kunnen alle panelen die dat profiel volgen worden bijgewerkt.
5. Controleer of de gewenste revisie draait en de basisfuncties nog werken.
6. Test of je naar het vorige profiel kunt terugkeren.
   - **1.0:** gebruik **Terugdraaien**.
   - **1.1:** zoek het paneel onder **Je panelen** en kies het vorige profiel of **Automatisch**.

In 1.1 is **Terugkeren naar het laatste werkende profiel** niet beschikbaar zolang er een profiel aan het paneel of het paneeltype is toegewezen. Gebruik in dat geval stap 6.

<a id="stage-2-standard-android-capabilities"></a>

### Fase 2: standaardmogelijkheden van Android

Voeg gegevens over het scherm en de sensoren toe, samen met standaardfuncties van Android. Controleer de helderheid, audio, navigatie, het dashboard, de licht- en nabijheidssensoren en het overzicht van mogelijkheden.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Fase 3: passieve kandidaten en bewijs uit controles die alleen gegevens uitlezen

Voeg kandidaatpaden of firmwarevarianten toe waarvoor passieve diagnostiek aanwijzingen geeft. Vergelijk wat het profiel opgeeft met de actuele resultaten. Een naam in de firmware is geen bewijs. Het paneel moet de bijbehorende functie beschikbaar stellen en het gebruik ervan toestaan.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Fase 4: één zichtbare hardwarebediening per keer

Test per revisie één led, knop, relais of schermbediening. Zorg dat je het paneel ook zonder de nieuwe bediening kunt herstellen.

- **Scherm uit:** test eerst of je het paneel met een aanraking of een fysieke knop kunt wekken. Alleen wekken via Home Assistant of nabijheidsdetectie is niet genoeg.
- **Knoppen en andere invoer:** controleer de eventnode, het type, de code en het gedrag bij indrukken en loslaten. Controleer of het exclusief claimen van de invoer een essentiële Android-actie blokkeert. Claim invoer voor de aan-uitknop of navigatie nooit alleen op basis van het eventnummer.
- **Relais en apparatuur op netspanning:** blijf bij het paneel en gebruik een elektrisch veilige testbelasting. Controleer of zowel uitschakelen als inschakelen werkt. Ga er nooit alleen op basis van sysfs-nodes van uit dat er een relais aanwezig is.

<a id="stage-5-authority-dependent-behaviour"></a>

### Fase 5: gedrag dat afhangt van bevoegdheden

Test een route via root of een helper pas als alles hierboven werkt. Controleer of de route beschikbaar is. Test daarna een ontbrekende helper, een geweigerde `su`-aanroep, een ontoegankelijke node en een ongeldige uitleeswaarde. In elk van deze gevallen moet de bewerking veilig mislukken.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Fase 6: herstart, upgrade en herstel

1. Herstart ha-paneld door naar het vorige profiel en weer terug te schakelen. Herstart het paneel alleen als je ernaast staat en het verder veilig is.
2. Controleer of de geselecteerde revisie na de herstart terugkomt, verlies van bevoegdheden wordt gemeld en de lokale pagina van het paneel blijft werken als een drivercontrole mislukt.
3. Controleer of gewijzigde mogelijkheden nieuwe Home Assistant-entiteiten toevoegen en oude verwijderen.

<a id="what-to-record"></a>

## Wat je vastlegt

De diagnostiek op `http://<panel-ip>:8888/diag` toont de identiteit, versies en mogelijkheden van het paneel.

- de fabrikant en het model van het paneel en de exacte tekenreeks voor de productversie van Android;
- profiel-ID, versie, revisie en inhoudshash;
- versie van ha-paneld;
- Android-versie en ABI;
- de manier waarop het paneel daadwerkelijk toegang krijgt: standaard-Android, een helper, `su` van de leverancier of het opgegeven alternatief;
- diagnostische gegevens die de keuze van de driver onderbouwen;
- het fysieke resultaat en het resultaat van het herstel;
- geteste firmwareversies en belangrijke versies die niet zijn getest;
- elke mogelijkheid die ontbreekt, waarvoor toegang wordt geweigerd of die beperkt werkt.

Publiceer geen paneeladressen, paneel-ID’s, Wi-Fi-gegevens of MQTT-aanmeldgegevens. Laat ook Home Assistant-URL’s, tokens, dashboardinhoud en privégegevens van apps weg.

<a id="troubleshooting"></a>

## Problemen oplossen

<a id="the-panel-is-dark-or-unresponsive"></a>

### Het paneel is donker of reageert niet

Stop met testen. Keer vanaf een ander apparaat terug naar het laatst bekende werkende profiel via stap 6 van [Fase 1](#stage-1-identity-and-matching-only). Lukt dat niet of blijft het scherm donker, volg dan de stappen in [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/) om de helderheid of achtergrondverlichting te herstellen.

Behoud geen profiel dat het scherm donker kan laten zonder dat je het paneel ter plaatse kunt wekken.

<a id="the-yaml-will-not-import"></a>

### De YAML kan niet worden geïmporteerd

Ga naar het veldpad en de regel en kolom uit de foutmelding. Controleer op dubbele sleutels, verkeerde inspringing, onbekende velden, verkeerde waardetypen, niet-ondersteunde drivers of opties, of een nieuwer schema. Controleer de velden aan de hand van de [formaatbeschrijving](/nl/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Volgens de validatie is een nieuwere kern nodig of ontbreekt er een driver

Werk ha-paneld bij naar een compatibele versie of verwijder wat het profiel niet nodig heeft. Een helper installeren of roottoegang verlenen kan geen ontbrekende driver toevoegen.

<a id="the-profile-does-not-match"></a>

### Het profiel komt niet overeen met het paneel

Vergelijk de [vingerafdruk van het concept](/nl/reference/profiles/#starting-from-generic) nauwkeurig met de regel, inclusief de interpunctie van de leverancier en het formaat van de productversie. Corrigeer de specifieke regel in plaats van een brede chipalias toe te voegen. Bij een gelijke stand tussen twee gebundelde profielen gebruikt het paneel Generic. Pas de volgorde aan zodat exacte regels vóór terugvalregels komen.

Het paneel kiest nooit een lokaal profiel of een profiel van de gemeenschap op basis van matchprioriteit. Op een zelfstandig paneel activeer je het profiel zelf. Een beheerd paneel volgt het toegewezen profiel of de gedeelde standaardinstelling die erop van toepassing is.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Het profiel is geldig, maar een mogelijkheid is niet beschikbaar

Controleer de kaart **Mogelijkheden** op de [statuspagina](/nl/home-assistant/connect-a-panel/#open-the-status-page). De node kan in de firmware ontbreken, de Android-beveiliging (SELinux) kan de app toegang weigeren of een route met verhoogde bevoegdheden kan onbeschikbaar zijn. Mogelijk heeft je model de hardware niet.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### De activering geeft de status ‘In afwachting’ terug en de pagina verliest de verbinding

Een korte onderbreking van de verbinding is normaal terwijl de app herstart. Maak opnieuw verbinding en controleer of het nieuwe profiel actief is, nog in afwachting is of automatisch is teruggedraaid. Controleer in 1.1 welke versie volgens het paneel draait. Alleen een opgeslagen toewijzing bevestigt de activering niet.

<a id="the-candidate-auto-rolled-back"></a>

### De activering van de kandidaat is automatisch teruggedraaid

1. Laat de laatst bekende werkende revisie actief. Controleer in 1.1 of een toewijzing of gedeelde standaardinstelling het herstel kan overschrijven of blokkeren.
2. Exporteer of bewaar het profiel waarvan de activering is mislukt en bekijk de activeringsdiagnostiek. Activeer niet steeds hetzelfde bestand opnieuw.
3. Beperk de wijziging tot één mogelijkheid, controleer de vereisten en bevoegdheden en test de wijziging daarna als nieuwe revisie.

<a id="a-save-preview-or-activation-is-stale"></a>

### Het voorbeeld vóór het opslaan of de activering is verouderd

- **1.0, opslaan:** valideer de ongewijzigde YAML opnieuw en kies daarna opnieuw **Revisie opslaan**.
- **1.0, activeren:** vernieuw de catalogus, vergelijk opnieuw en activeer daarna precies de revisie die je hebt gecontroleerd.
- **1.1:** als iemand anders het gedeelde profiel heeft gewijzigd, laad het dan opnieuw en vergelijk opnieuw. Kies **Een kopie bewerken** als je je eigen concept wilt behouden.

<a id="the-local-profile-catalogue-is-full"></a>

### De lokale profielcatalogus is vol

Exporteer in 1.0 elke revisie die je nog nodig hebt en verwijder daarna oude, inactieve lokale revisies op de pagina **Profiel**. Actieve revisies, revisies in afwachting en laatst bekende werkende revisies kunnen niet worden verwijderd.

Versie 1.1 van de paneel-app verwijdert oudere geïmporteerde revisies van een profiel zodra er een nieuwere revisie van Panel Assistant draait. De app bewaart alle revisies die nodig zijn voor herstel. **Deze versie verwijderen…** verwijdert alleen de kopie van Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant toont nog een verwijderde entiteit

Wacht tot het paneel opnieuw verbinding heeft gemaakt voordat je entiteiten handmatig verwijdert.
