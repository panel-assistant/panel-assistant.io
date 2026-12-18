---
title: De ingebouwde renderer
description: Hoe de paneel-app zelf je Home Assistant-dashboard tekent, van fouten herstelt en ontvangen entiteiten filtert.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

De paneel-app tekent je Home Assistant-dashboard in zijn eigen WebView in plaats van het aan een afzonderlijke dashboardapp over te laten. Daardoor kan hij na een appherstart snel terugkeren: hij opent het laatste dashboard dat Home Assistant voor dezelfde server, account en startdashboardinstelling heeft geverifieerd, terwijl hij op de achtergrond de huidige dashboardlijst controleert. Meldt Home Assistant dat het dashboard is verwijderd of de accountstandaard is gewijzigd, dan gaat het paneel naar de huidige keuze.

Zodra het dashboard draait, kan de paneel-app een vastgelopen verbinding detecteren, opgehoopt WebView-geheugen vrijgeven en renderercrashes opvangen. De ingebouwde verbinding maakt ook entiteitsfiltering mogelijk. Het paneel blijft een apparaat met één app om te installeren en bij te werken.

De ingebouwde renderer is verreweg de voorkeursroute om je dashboard te tonen en wordt door begeleid instellen gekozen. Een afzonderlijke dashboardapp blijft als optie ondersteund, bijvoorbeeld wanneer een paneel meer dan één Home Assistant-server of Android-pushmeldingen van de Companion-app nodig heeft (zie [Beperkingen](#beperkingen)). Assist-spraakbediening hangt niet van een dashboardapp af: op een paneel met microfoon biedt de eigen [spraakassistent](/nl/manage/voice-assistant/) die, ongeacht welke app draait.

## Opstarten en herstel

De renderer gebruikt de gedocumenteerde Home Assistant-interface `?external_auth=1`, zodat de paneel-app kan zien wanneer het dashboard is verbonden in plaats van de pagina als een zwarte doos te behandelen. Hij:

- Opent na een appherstart het laatste geverifieerde dashboard terwijl op de achtergrond de Home Assistant-dashboardlijst wordt vernieuwd. Eerst draait nog een korte compatibiliteitscontrole. Het onthouden dashboard is gekoppeld aan de Home Assistant-server, het account en het ingestelde dashboard. Het paneel gebruikt een expliciet gekozen dashboard of tabblad als het beschikbaar is.
- Pauzeert het dashboard terwijl het scherm uit staat en hervat het zodra het scherm weer aan gaat. Als de pagina nog wordt geladen wanneer het scherm uit gaat, draait ze even door voordat ze pauzeert.
- Herlaadt een dashboard dat opende maar nooit verbond. Nieuwe pogingen worden na herhaalde fouten minder frequent en het paneel toont duidelijk **Opnieuw verbinding maken met Home Assistant…** in plaats van een browserfoutpagina.
- Herhaalt herstelbare controles met oplopende vertraging. Een blijvend geweigerde aanmelding stopt de pogingen en toont instructies voor Browseraanmelding. Een niet-ondersteunde Home Assistant-versie of ongeschikte WebView vermeldt de benodigde update en wacht daarop.
- Geeft opgehoopt geheugen vrij door onzichtbaar te herladen terwijl het scherm uit staat.
- Vangt renderercrashes op en begrenst hun frequentie. Een pagina die blijft crashen, valt terug op de beheerlauncher in plaats van de hele nacht opnieuw te starten.
- Toont een native melding wanneer Home Assistant aankondigt te stoppen of offline gaat, en wist die pas zodra Home Assistant aantoonbaar terug is.

Trek met het standaardgebaar vanaf de uiterste bovenrand omlaag om te verversen, of tweemaal kort achter elkaar om volledig te herladen. De renderer ondersteunt ook optioneel terugkeren naar het startdashboard bij inactiviteit, automatisch afspelen van camerastreams en HTTPS met een door de gebruiker geïnstalleerde private certificaatautoriteit. **Android-systeembalken verbergen** geeft een dashboard van rand tot rand; veeg vanaf een schermrand om de balken weer te tonen. Op panelen met de softwarematige navigatiebalk van de app brengt **Dashboard** de renderer naar voren zonder herladen en is **Dashboard opnieuw laden** een afzonderlijke herstelactie.

In Panel Assistant 1.1 met versie 1.1 van de paneel-app bepaal je op de kaart **Gebaren** onder **Alle panelen → Instellingen** wat elk gebaar op alle panelen doet. Je kunt vanaf de bovenrand omlaag of vanaf de linker- of rechterrand naar binnen vegen, met twee vingers in elke richting vegen of dubbel tikken, een willekeurige hoek ingedrukt houden of zwaaien. Je kunt onder meer teruggaan, naar de volgende of vorige dashboardweergave gaan, een dashboard openen, opnieuw laden, het scherm activeren of uitschakelen, de helderheid aanpassen of Assist starten. Andere acties worden in Home Assistant uitgevoerd. Ze schakelen de verlichting in de ruimte van het paneel in of uit, voeren een script of automatisering uit of versturen een gebaargebeurtenis. Panel Assistant voert deze acties uit met de naam en de ruimte van het betreffende paneel, zodat dezelfde keuze in elke ruimte werkt. Een gebaar met zo’n actie verschijnt ook op de gebeurtenisentiteit voor gebaren van het paneel, zodat een automatisering erop kan reageren. Standaard voert alleen vegen vanaf de bovenrand een actie uit. Onder **Gebaren op dit paneel** op de pagina **Configureren** kun je per gebaar een eigen actie kiezen. De overige gebaren volgen de instellingen van **Alle panelen**. Omhoog vegen vanaf de onderrand, zeven keer linksboven tikken en het scherm activeren door aanraking werken op elk paneel hetzelfde.

**Zoom (%)** past de weergavegrootte van het dashboard aan, standaard 100%. De renderer voegt **App-instellingen** toe aan de Home Assistant-zijbalk om de paneelconfiguratie te openen. Bij de eerste start verbergt hij de vastgezette zijbalk en houdt de verbinding bij inactiviteit levend; je kunt de zijbalk later openen of deze standaarden wijzigen. De afzonderlijke optie **Navigatie van Home Assistant verbergen (native)** vraagt de frontend om zijn navigatie te verwijderen terwijl native kioskmodus actief is. Heeft het dashboard simpelweg de verkeerde grootte, zie dan [Beeldschermgrootte](/nl/manage/display-sizing/).

## Vereisten en compatibiliteit

De ingebouwde renderer vereist beide:

- **Home Assistant 2026.4.2 of nieuwer**; en
- een Android System WebView met ondersteuning voor een WebMessage-listener en scripts die starten wanneer het document wordt geladen, voor de native hostinterface van Home Assistant.

De meeste mensen hebben alleen een actuele Android System WebView nodig. De paneel-app controleert die WebView-mogelijkheden en gaat na welke versie van Home Assistant draait voordat het dashboard wordt geladen. Is Home Assistant tijdelijk onbereikbaar, dan kan de app een compatibele versie hergebruiken die eerder op hetzelfde Home Assistant-adres is geverifieerd.

Toont het paneel **Upgrade van Home Assistant vereist**, werk Home Assistant dan bij en kies **Opnieuw proberen**. Niets op het paneel kan dit vervangen.

Toont het **De webviewer van dit paneel is te oud**, volg dan [De WebView bijwerken](/nl/hardware/guides/update-the-webview/). Een vanuit Home Assistant gestarte paneel-app-update kan ook een geverifieerde, compatibele WebView installeren wanneer het paneel dat toestaat. Andere panelen vereisen de methode in de handleiding. Kies na de WebView-update **Opnieuw proberen**.

De ingebouwde renderer blijft dezelfde geïsoleerde brug gebruiken als een compatibiliteitscontrole mislukt. Een andere dashboardapp kan helpen als Home Assistant zelf niet kan worden bijgewerkt. Apps die dezelfde systeem-WebView gebruiken, blijven afhankelijk van de mogelijkheden daarvan.

## Instellen

Kies op een nieuw of gereset paneel **Instellen** op het paneel zelf, of open de instelpagina vanaf een laptop of telefoon (bijvoorbeeld `http://<panel>:8888/setup` met de standaardpoort). De begeleide installatie kiest de renderer, meldt zich aan bij Home Assistant en kiest de accountstandaard, een dashboard of een specifiek dashboardtabblad. Op panelen met lokale bediening voor entiteitsfiltering vraagt de installatie vóór het eerste dashboard wordt geladen ook naar het filter. De beheerder geeft toestemming in de eigen browser. Op het paneel voer je geen inloggegevens in.

Is het paneel al ingesteld, kies dan **Bezoeken** op zijn apparaatpagina in Home Assistant en open **Configureren**. Voer onder **Home Assistant-verbinding** de Home Assistant-URL in en kies **Inloggen via de browser**. Selecteer vervolgens **Ingebouwde renderer (Panel Assistant)** onder **Dashboard-app**.

## Dashboarduiterlijk en Android-vergrendeling

Geavanceerde instellingen op Configureren hebben drie onafhankelijke opties, elk voor een andere laag:

| Optie in Configureren                                               | Wat verandert                                                                                                                                                                                                                                                                                                      | Wat **niet** verandert                                                                                                                                                                                            |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navigatie van Home Assistant verbergen (native)** (standaard uit) | Vraagt de frontend na verbinding de navigatie te verbergen. Alleen ingebouwde renderer.                                                                                                                                                                                                                            | Vergrendelt Android niet, verbergt geen Android-systeembalken en injecteert of wijzigt geen dashboard-CSS. Wijst Home Assistant het verzoek af of ondersteunt het dit niet, dan blijft het dashboard ongewijzigd. |
| **Android-systeembalken verbergen** (standaard aan)                 | Verbergt de Android-status- en navigatiebalk voor een dashboard van rand tot rand. Veeg vanaf een rand om ze te tonen. Alleen ingebouwde renderer.                                                                                                                                                                 | Voorkomt niet dat iemand de app verlaat en verbergt geen eigen Home Assistant-menu’s en navigatie.                                                                                                                |
| **Android vergrendelen op het dashboard** (standaard uit)           | Verbergt de Android-systeembalken als roottoegang en netwerkdebugging beschikbaar zijn en keert binnen ongeveer drie seconden terug naar het gekozen dashboard wanneer een andere app of Recente apps opent. Ontmoedigt om het dashboard zomaar te verlaten; geen beveiligingsgrens tegen een vastberaden persoon. | Verandert het dashboarduiterlijk niet. Werkt niet zonder root. Na herstart is er een ontgrendeld herstelvenster van 60 seconden, waarna de opgeslagen vergrendeling weer geldt.                                   |

Zet voor een rustiger dashboard **Navigatie van Home Assistant verbergen (native)** aan zodra niemand die navigatie op het paneel nodig heeft; **Android-systeembalken verbergen** staat al aan. Zet **Android vergrendelen op het dashboard** alleen aan om gemakkelijk ontsnappen uit de app te ontmoedigen en test eerst de uitwegen: Configureren, de Home Assistant-schakelaar, `adb`, zeven snelle tikken linksboven of het ontgrendelde venster na herstart.

Met versie 1.1 van de paneel-app en integratie stel je in Panel Assistant via **Alle panelen → Instellingen → Ingebouwde renderer** gedeelde waarden in voor het dashboardthema, terugkeer bij inactiviteit, de Android-systeembalken en Home Assistant-navigatie. Elk paneel kan voor elke instelling een eigen waarde behouden en die weer terugzetten naar de gedeelde waarde. In Panel Assistant 1.1 is **Android-systeembalken verbergen** ook een configuratie-entiteit bij het paneelapparaat in Home Assistant. Deze is standaard uitgeschakeld.

## Entiteitsfilter

:::caution
Automatisch leren kan niet elke afhankelijkheid van een aangepaste kaart of dynamische template bewijzen. Een onvolledige entiteitenset kan ontbrekende of verouderde kaarten geven. Controleer de geleerde set na dashboardwijzigingen en houd de uitschakelroute bij de hand.
:::

Het filter geldt alleen voor de ingebouwde renderer. Het wijzigt het frontendabonnement op Home Assistant, zodat Home Assistant toestanden filtert vóór serialisatie en verzending. Andere dashboardapps worden niet beïnvloed. [Prestaties](/nl/manage/performance/) legt uit waarom dit meestal de grootste verbetering op een traag paneel is.

Volg deze stappen op panelen die entiteitsfiltering lokaal beheren.

### Automatische werkwijze

1. Kies **Bezoeken** op de apparaatpagina in Home Assistant, open **Configureren**, dan **Dashboard**, selecteer **Ingebouwde renderer (Panel Assistant)** en schakel **Entiteitsfiltering** in.
2. Open het tabblad **Entiteiten** en kies **Dashboard nu scannen**.
3. Bezoek elk dashboardtabblad en gebruik bediening, pop-ups en voorwaardelijke inhoud, zodat het paneel tijdens uitvoering de afhankelijkheden kan waarnemen.
4. Controleer de lijsten met huidige, voorgestelde en uitgesloten entiteiten. Zet entiteiten vast die aangepaste kaarten of templates indirect gebruiken en los de entiteitsfiltercontroles boven de tabellen op.
5. Kies **Beleidsset toepassen** zodra de kandidaat klaar is. Het paneel toont het oude en nieuwe aantal entiteiten, vraagt bevestiging en herlaadt daarna met het gefilterde abonnement.

![Het tabblad Entiteiten van de webinterface, met het abonnementsfilter, de huidige geabonneerde entiteiten en voorgestelde entiteiten](/screenshots/ui-entities-dark.png)

De pagina Entiteiten legt uit waarom elke entiteit is gevonden, bewaart handmatige vastzettingen en uitsluitingen en houdt herkende brede of dynamische regels zichtbaar totdat je ze oplost of expliciet beslist hoe verder te gaan. Niet-herkend gedrag kan nog bestaan, dus test elk tabblad na inschakeling. Ontbreekt iets, zet **Entiteitsfiltering** dan uit op Configureren en herlaad voordat je de kandidaat herziet.

### Wanneer het paneel het dashboard tegenhoudt

Als automatisch filteren aan staat en het filter nog niet klaar is, kan de ingebouwde renderer vóór het openen van het dashboard een eigen wachtscherm tonen. Is het wachtscherm na ongeveer 90 seconden nog actief, dan kan de renderer het dashboard ongefilterd openen terwijl het filter op de achtergrond wordt gecontroleerd. De vereisten voor aanmelding en compatibiliteit met Home Assistant blijven gelden. Op panelen met lokale entiteitsfiltering wordt een eerste scan die nog niet klaar is of mislukt is met oplopende tussenpozen herhaald. Wijst Home Assistant de inloggegevens van het paneel af, dan toont het paneel aanmeldinstructies. Vindt een scan een regel die niet kan worden begrensd, bijvoorbeeld een door een strategie gegenereerd dashboard of een onbegrensde selector, dan kan het paneel je vragen om regels die mogen worden genegeerd over te slaan en verder te gaan, het filter uit te schakelen of de regels op de pagina Entiteiten te bekijken. Je kunt dat beslissen op het paneel of vanaf elk apparaat in het netwerk. Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant en open **Entiteiten** (bijvoorbeeld `http://<panel>:8888/entities` met de standaardpoort). Het wachtscherm toont ook het adres.

Zolang de entiteitenscan op een besluit wacht, vermijdt het paneel herhaalde catalogusscans. Het controleert na vijf minuten voor het eerst of het dashboard is veranderd en verlengt de tussenpoos daarna tot maximaal één uur. Het kan opnieuw scannen als de dashboardconfiguratie of de accountstandaard verandert, als je het besluit neemt of als de Home Assistant-instellingen van het paneel wijzigen.

Een update van de paneel-app kan een nieuwe scan vereisen van een dashboard dat al een filter gebruikt. Vindt die scan regels die mogen worden genegeerd, dan kan het paneel ze als genegeerd registreren en het dashboard weer gefilterd weergeven als het alle entiteiten uit de eerder geaccepteerde set kan behouden en er geen blokkerende regels overblijven. Genegeerde regels blijven zichtbaar op de pagina Entiteiten en kunnen daar weer worden ingeschakeld. Dit herstel geldt alleen voor een scan die door de update nodig is. Regels die niet mogen worden genegeerd, zoals een dashboard dat te groot is om te analyseren, kunnen nog steeds het hierboven beschreven wachtscherm activeren.

### Templates en handmatig vastzetten

De paneel-app voert dashboardtemplates die Home Assistant op de server rendert niet uit en weet dus niet welke entiteiten ze teruggeven. Hij gokt niet. Hij behandelt de twee soorten entiteiten waarmee een template werkt anders.

Entiteiten die een template alleen **leest**, zoals een toestand in een voorwaarde, vereisen niets. Home Assistant rendert de template zelf en stuurt het resultaat via een afzonderlijk abonnement waarop het filter geen invloed heeft. Die entiteiten horen niet in de lijsten op Entiteiten te staan; toevoegen zou het abonnement zonder voordeel vergroten.

Entiteiten die een template **teruggeeft**, zijn anders. Die worden dashboardkaarten die hun toestand via het gefilterde abonnement lezen, dus moeten ze daarin zitten. Het paneel kan ze niet ontdekken zonder de template uit te voeren. Doorgaan na een entiteitsontdekkingscontrole voegt ze ook niet toe; die keuze laat alleen automatische updates zonder hen doorgaan.

Typ om er één toe te voegen een deel van de naam of ID in het zoekvak bovenaan Entiteiten. Het doorzoekt de met het paneel gesynchroniseerde Home Assistant-catalogus, niet alleen gevonden entiteiten, en toont het aantal overeenkomsten per tabel. Zet elke benodigde entiteit op **Vastgezet**. Handmatig vastzetten blijft gelden totdat je het verwijdert, ook over dashboardwijzigingen en nieuwe scans heen.

### Geleerde gegevens resetten

Gebruik **Geleerde gegevens resetten** op Entiteiten als oude dashboardgegevens of eerdere handmatige besluiten de kandidaat misleidend maken. Na bevestiging wist dit geleerde dashboardlidmaatschappen en bewijs, handmatige vastzettingen en uitsluitingen en genegeerde veiligheidsbesluiten. Het behoudt het bekende goede actieve filter en de Home Assistant-catalogus voor kandidaatnamen, en start een nieuwe scan als leren aan staat. Resetten bouwt dus de kandidaat opnieuw op in plaats van het abonnement direct naar alle Home Assistant-toestanden te verbreden.

## Thema’s

**Dashboard-thema** (Configureren, dan Ingebouwde renderer) bepaalt wie licht of donker kiest:

- **Home Assistant volgen** (standaard) laat Home Assistant kiezen. Het paneel levert alleen een beginpunt: op Android 13 en nieuwer volgt het de systeeminstelling live, op Android 10 tot 12 bij het laden van het dashboard en op Android 9 en ouder via **Donkere modus** (Configureren, dan Weergave). Een in Home Assistant gekozen thema heeft voorrang.
- **Omgevingslicht** kiest licht of donker met het kamermodel van Automatische helderheid. Automatische helderheid moet aan staan; tot bruikbare metingen binnenkomen, volgt het Home Assistant. Een verandering vereist een volle minuut aanhoudend licht of donker.
- **Donker** en **Licht** laten het paneel kiezen. Dat is handig als je voor een wandpaneel een vast uiterlijk wilt.

Een thema afdwingen wijzigt de lichte of donkere modus en behoudt de naam van het gekozen thema en de aangepaste kleurinstellingen. Terugschakelen naar **Home Assistant volgen** herstelt de vorige modus, of Auto als er geen modus was ingesteld. De afgedwongen modus wordt nooit opgeslagen in het Home Assistant-account.

Een benoemd Home Assistant-thema dat maar één modus definieert, kan het uiterlijk nog steeds bepalen. Als Home Assistant de door het paneel gevraagde modus overschrijft, meldt de kaart **Runtime-diagnostiek** in de webinterface van het paneel dit. De regel `[renderer]` in het rapport `/diag` bevat dan `theme_overridden=true`.

De webinterface van het paneel staat hier los van en volgt altijd de browser waarin je haar bekijkt.

## Een afzonderlijke dashboardapp gebruiken

Heeft een paneel een van de mogelijkheden onder [Beperkingen](#beperkingen) nodig, open dan Configureren en kies de andere geïnstalleerde dashboardapp onder **Dashboard-app**. Sla de wijziging op om van dashboardapp te wisselen. Kies hiervoor geen **auto**, want ‘auto’ gebruikt de ingebouwde renderer zodra die klaar is.

## Beperkingen

- **Eén Home Assistant-server per dashboard.** De ingebouwde renderer ontvangt geen Android-pushmeldingen van de Companion-app. Met versie 1.1 van de paneel-app en integratie ondersteunt de renderer [meldingskaarten op het paneel](/nl/manage/notifications/), met een lokaal meldingsgeluid op geschikte panelen. Gebruik voor meerdere servers of pushmeldingen van de Companion-app een afzonderlijke dashboardapp die dit ondersteunt. Op een paneel met microfoon verzorgt de eigen [spraakassistent](/nl/manage/voice-assistant/) de Assist-spraakbediening, ongeacht de actieve dashboardapp.
- **Geen bestandskiezer of castachtig afspelen.** De ingebouwde renderer ondersteunt dashboardvideo op volledig scherm.
- Een **compatibele systeem-WebView** blijft nodig voor de Home Assistant-frontend. Een verouderde WebView geeft een gezondheidswaarschuwing in de webinterface; werk die bij met de [methode voor je paneel](/nl/hardware/guides/update-the-webview/).
- Browseraanmelding en de geavanceerde niet-interactieve installatie werken beide zonder root.
