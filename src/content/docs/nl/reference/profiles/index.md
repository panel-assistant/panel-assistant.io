---
title: Runtimeprofielen voor panelen
description: Schrijf, test en activeer een profiel voor een model Android-wandpaneel.
sidebar:
  label: Overzicht
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Een profiel is een YAML-tekstbestand. Hierin staat hoe de paneel-app ha-paneld een paneelmodel herkent en welke ingebouwde drivers de app mag gebruiken.

- **Panel Assistant 1.1 met versie 1.1 van de paneel-app:** [gebruik de editor Profielen in Home Assistant](#panel-assistant-11).
- **Paneel-app 1.0:** [gebruik de pagina Profiel van het paneel](#panel-app-10).

Open `http://<panel-ip>:8888/diag` en lees de regel `ha-paneld` om de versie van je paneel-app te zien.

Lees eerst de [checklist voor het testen](/nl/reference/profiles/testing/). Bij elke hardware- of pakkettest moet iemand bij het paneel zijn.

## Panel Assistant 1.1

1. Open in Home Assistant **Alle panelen** → **Profielen**.
2. Begin met je profiel. Plak niets over het profiel dat bij het openen van de pagina verschijnt. Het is mogelijk in gebruik.
   - **Nieuw:** selecteer **Nieuw profiel** en vervang de begintekst door je YAML of een [voorbeeld](#examples).
   - **Een bestaand profiel wijzigen:** open het, selecteer **Een kopie bewerken** en wijzig de kopie. Zoek de instelling die je wilt wijzigen op in de [formaatreferentie](/nl/reference/profiles/format/#fields).
3. Kies onder **Controleren op** het paneel en selecteer **Controleren**. Bekijk de validatie en de vergelijking. Er verandert nog niets.
4. Als je een wijziging in een gedeeld profiel opslaat, kunnen alle panelen waaraan het is toegewezen worden bijgewerkt, ook offline panelen zodra ze opnieuw verbinding maken.

   Selecteer **Profiel opslaan** om het in Home Assistant te bewaren. Een paneel gebruikt een nieuw of gekopieerd profiel pas nadat het is toegewezen.

5. Zorg dat iemand bij het paneel is. Gebruik de knop **Uitproberen op** met de naam van het paneel om je nieuwe of gekopieerde profiel te testen.
6. Controleer de actieve revisie en de functies zodra de app weer bereikbaar is.

Wil je terug naar de vorige situatie, zoek dan het paneel onder **Je panelen** en kies **Automatisch** of het profiel dat het eerder gebruikte. **Terugdraaien naar het laatst werkende profiel** onder **Herstel** blijft uitgeschakeld zolang het paneel een profiel heeft dat je ervoor hebt gekozen.

<a id="panel-app-10"></a>

## Paneel-app 1.0

1. Open de apparaatpagina van het paneel in Home Assistant, selecteer **Bezoeken** en open **Profiel**. Of gebruik de HTTP-poort die het paneel meldt, standaard `http://<panel-ip>:8888/profiles`.
2. Als ha-paneld het paneel herkent, selecteer dan **Exporteren** om het actieve profiel te bewaren en daarna **Afsplitsen** om een bewerkbare kopie te maken. Gebruikt het paneel **Generic**, volg dan [Beginnen vanuit Generic](#starting-from-generic).
3. Gebruik de [formaatreferentie](/nl/reference/profiles/format/) om een stabiele ID in kleine letters, een versie en gegevens over herkomst en compatibiliteit toe te voegen. Begin met exacte [matchregels](#matching).
4. Gebruik **Importeren** en **YAML valideren** om een voorbeeld te bekijken. Controleer de validatieproblemen, de risicolabels en de verschillen met het actieve profiel, waaronder matchregels, drivers en hardwarepaden.
5. Selecteer **Revisie opslaan**. De opgeslagen revisie blijft inactief en kan niet worden bewerkt.
6. Zorg dat iemand bij het paneel is, selecteer **Activeren** en bevestig de exacte revisie. De paneel-app start opnieuw op.
7. Controleer de actieve revisie, de functies en de Home Assistant-entiteiten en test daarna **Terugdraaien**. Bij een mislukte activering kan het paneel terugkeren naar de laatst bekende werkende revisie.

<a id="starting-from-generic"></a>

## Beginnen vanuit Generic

`Generic` is de terugvaloptie voor een paneel dat ha-paneld niet herkent. Het gebruikt gewone Android-controles en veilige tests. Het gaat er niet van uit dat er leveranciersspecifieke hardware aanwezig is, zoals relais, knoppen of radio's.

1. Selecteer in versie 1.0 op de pagina **Profiel** de optie **Apparaatconcept genereren**. Hiermee leg je de vingerafdruk van het paneel vast en markeer je onbekende waarden.
2. Het concept opent in de alleen-lezenmodus. Selecteer **Concept kopiëren om te bewerken**.
3. Voeg een ID toe met een voorvoegsel voor de auteur of organisatie, zoals `org.example.wallpanel-x1`. Voeg de versie, auteur, bron, licentie, het volwassenheidsniveau, het bereik van geteste firmwareversies en bekende beperkingen toe.
4. Laat de [matchregels](/nl/reference/profiles/format/#match-rules) exact overeenkomen met het model van de leverancier of de productversie. Vermijd chipnamen zoals `px30`, `rk3326`, `rk3566` of `rk3576`, die ook bij heel andere panelen kunnen voorkomen.
5. Laat onbekende hardware weg of markeer die als onbekend. Een bestandsnaam, productvermelding in een winkel of kerneldriver bewijst niet dat de hardware aanwezig is.
6. Voeg één functie tegelijk toe, met bewijs uit de [testfasen](/nl/reference/profiles/testing/#staged-test-sequence). Doorloop voor elke functie stap 4 tot en met 7 van [Paneel-app 1.0](#panel-app-10) voordat je de volgende toevoegt.

Verwijder paneelnamen, adressen, Home Assistant-gegevens, aanmeldgegevens en dashboardinhoud voordat je een concept of rapport deelt. Zie [privacy en het anonimiseren van gegevens](/nl/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Voorbeelden

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) is een beginpunt voor een fictief paneel. Wijzig de ID, herkomst, vingerafdruk, geteste firmware en beperkingen voordat je het controleert.
- [Meegeleverde profielen](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) zijn volledige voorbeelden. Kopieer de bevoorrechte drivers of updateartefacten niet zonder bewijs van de hardware.
- [Profielen van de gemeenschap](/nl/reference/profiles/community/) zijn bestanden die je zelf importeert. Op die pagina lees je wat je moet controleren voordat je zo'n profiel gebruikt.

<a id="what-a-profile-can-do"></a>

## Wat een profiel kan doen

Een profiel kan matchregels, hardwaregegevens, firmwarevarianten, schermaanbevelingen en parameters voor bestaande drivers in ha-paneld vastleggen.

Een profiel kan geen uitvoerbare code, shellopdrachten, opdrachten voor de helperdaemon, kernel-ioctls, native bibliotheken of een nieuw hardwareprotocol toevoegen.

Een profiel verleent geen roottoegang en installeert de roothelper niet. Een bevoorrechte driver blijft onbeschikbaar tenzij de vereiste toegang op het draaiende paneel werkt.

Root een paneel niet alleen om aan een profiel te voldoen. Dashboards, koppeling en gewone Android-bediening werken zonder [roottoegang](/nl/hardware/guides/root-access/).

<a id="matching"></a>

## Paneelherkenning

Een verkeerde match kan een ongeschikte driver selecteren. Gebruik de nauwkeurigste regel die mogelijk is:

1. een leveranciersmodel of codenaam die uniek is voor het product;
2. een exact formaat voor de productversie of een strikt verankerd voorvoegsel;
3. een combinatie van onafhankelijke buildvelden;
4. een algemene chipnaam of naam van een referentieplatform, alleen als bewuste terugvaloptie.

Geef elke exacte groep een hogere prioriteit dan de bijbehorende algemene terugvaloptie. Eerst wordt de groepsprioriteit vergeleken, daarna de profielprioriteit. Bij een gelijke stand tussen meegeleverde profielen valt het paneel terug op Generic.

Het paneel kiest nooit automatisch een geïmporteerd profiel of een profiel van de gemeenschap. Op een zelfstandig paneel activeer je het zelf. Een beheerd paneel gebruikt het toegewezen profiel of de gedeelde standaardinstelling die ervoor geldt.

<a id="profile-states-on-the-panel"></a>

## Profielstatussen op het paneel

| Status                              | Betekenis                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Meegeleverd**                     | Meegeleverd met ha-paneld en alleen-lezen. Je kunt het exporteren of afsplitsen.                  |
| **Lokale inactieve revisie**        | Op dit paneel opgeslagen, maar niet in gebruik.                                                   |
| **In afwachting**                   | Geaccepteerd voor activering terwijl de service opnieuw opstart.                                  |
| **Actief**                          | In gebruik door het paneel.                                                                       |
| **Laatst bekende werkende revisie** | De vorige keuze waarvan vaststaat dat die werkte, bewaard voor herstel en handmatig terugdraaien. |
| **Automatisch teruggedraaid**       | De activering is mislukt en de revisie is vervangen door de laatst bekende werkende revisie.      |

**Automatisch gebruiken** laat een paneel met een vastgezet profiel bij de volgende gecontroleerde herstart weer automatisch een passend meegeleverd profiel kiezen.

Verwijder een actieve of laatst bekende werkende revisie pas als er een andere geldige herstelmogelijkheid is.

<a id="updating-an-installed-profile"></a>

## Een geïnstalleerd profiel bijwerken

1. Verhoog de profielversie als je nieuwe informatie over de hardware hebt of als het gedrag verandert.
2. Vergelijk de update vóór het opslaan met de actieve revisie en lees het compatibiliteitsrapport. Als je in Panel Assistant 1.1 een gedeeld profiel opslaat, kunnen de panelen waaraan het is toegewezen automatisch worden bijgewerkt.
3. Herhaal de relevante [testfasen](/nl/reference/profiles/testing/#staged-test-sequence) ook na een kleine wijziging in een van de volgende onderdelen:
   - paneelherkenning, bevoorrechte drivers of paden;
   - firmwarevarianten, pakketten, recepten of updateartefacten.

ha-paneld controleert geïnstalleerde profielen opnieuw na een app-update. Een profiel kan niet actief worden als het een nieuwere app, een niet-beschikbare driver of een niet-ondersteund schema vereist.
