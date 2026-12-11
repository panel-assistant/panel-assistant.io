---
title: Prestaties
description: Waarom een wandpaneel traag kan aanvoelen met een dashboard dat prima op een telefoon werkt, hoe je het meet en de oplossingen op volgorde van effect.
sourceCommit: 396e908e6370b88a9fd555abcb67b0816c4cd6f4
---

Een goedkoop Android-wandpaneel kan traag aanvoelen, haperen bij scrollen, leeg worden of niet meer bijwerken, terwijl hetzelfde dashboard goed op een telefoon of computer werkt. Begin bij het werk dat Home Assistant naar het paneel stuurt en meet daarna de resterende dashboard- en hardwarebeperkingen, voordat je aanneemt dat het paneel vervangen moet worden.

:::tip
Een veelvoorkomende oorzaak is het aantal Home Assistant-entiteitstoestanden en -updates dat het dashboard bereikt. [De snelheidsrace](/nl/manage/drag-race/) vergelijkt twee identieke panelen die naast elkaar zijn gefilmd, met verschillende renderers, WebView-engines en entiteitsabonnementen. Een grote installatie kan een zwak paneel duizenden entiteiten laten verwerken die het nooit toont. Met de [ingebouwde renderer](/nl/manage/built-in-renderer/) is entiteitsfiltering de eerste oplossing om te proberen.
:::

## Meten voordat je iets verandert

Met **Bezoeken** op de apparaatpagina in Home Assistant open je het paneel doorgaans in de Panel Assistant-zijbalk. Kun je het paneel rechtstreeks bereiken, dan kun je de eigen webinterface ook openen op het ingestelde adres (bijvoorbeeld `http://<panel-ip>:8888/` met de standaardpoort). Open het tabblad **Dashboard** van de paneel-app en meet vóór en na elke wijziging gedurende een vergelijkbare periode dezelfde dashboardweergave.

- **Reactiesnelheid dashboard**: tijd tot het dashboard bedienbaar is en onverwachte rendererherladingen. Als er WebView-metingen zijn, toont de kaart ook de gemeten tikvertraging, de traagste gemeten interactie opgesplitst in invoer-, afhandelings- en weergavetijd, en blokkering van de hoofdthread.
- **Home Assistant-statusstream**: toestandsupdates per seconde, de ongecomprimeerde JSON-gegevenssnelheid, het aantal aanvankelijk geladen toestanden en een schatting van de vertraging op de hoofdthread op basis van steekproeven. Heeft automatisch leren het verkeer per entiteit verzameld, dan toont de kaart ook maximaal drie entiteiten met het grootste waargenomen totale volume aan toestandsgegevens over ongeveer het afgelopen uur, met hun aantal updates in dezelfde periode.
- **Prestaties** en **Topprocessen**: CPU, RAM, GPU, kloksnelheid, temperatuur en de drukste processen, voor zover beschikbaar op het paneel.
- **Camerastream**, op een paneel waar een camera wordt aangeboden: abonnees die de sessie openhouden, de gebruikte encoder, de gevraagde naast de geleverde beeldsnelheid en de geleverde bitrate naast de encoderlimiet. Een duidelijk lagere snelheid dan gevraagd wordt als zodanig gemeld, zonder oorzaak: opnametempo in een donkere kamer, het encoderpad en concurrentie om videohardware zijn allemaal kandidaten en de kaart gokt niet. De aanvraag wordt nooit stilzwijgend verlaagd; kan een sessie de gevraagde snelheid niet leveren, dan toont de kaart de aanvraag naast de aan de encoder gegeven snelheid. De kaart noemt bewust geen CPU-cijfer, omdat hardwarecodering in de codec-hardware en compositor én de app draait, en geen enkel proces de camerakosten weergeeft. Lees de totale paneelbelasting bij Prestaties en Topprocessen.
- Pagina **Entiteiten**, op panelen met lokale bediening voor het entiteitsfilter: waarop de ingebouwde renderer nu is geabonneerd, wat automatisch leren vond en welke dashboardregels nog een besluit vereisen.
- **Diagnoserapport** (`/diag`): een rapport om in een foutmelding te kopiëren als de oorzaak onduidelijk blijft.

De ingebouwde renderer verzamelt deze browsermetingen rechtstreeks en vereist geen root of WebView-foutopsporing. Bij een afzonderlijke dashboardapp kan de paneel-app met root of helper renderer-CPU en Android-rendercijfers tonen, maar niet de werkelijke interactievertraging van die app meten.

De meting van de hoofdthread bij toestandsgebeurtenissen schat de tijd tussen een listener voor een relevant Home Assistant-bericht en een callback die voor een latere taak is ingepland. Die tijd kan bestaan uit werk van de observer van de paneel-app, andere handlers en microtaken, en wachten op de callback. De gegevenssnelheid meet ongecomprimeerde JSON in de waargenomen WebSocket-berichten.

Gebruik de uitgelijnde grafiek om verbanden te zoeken. Interactiepieken tegelijk met zwaar toestandsverkeer en hoge bezetting door toestandsgebeurtenissen wijzen op de omvang van de toestandsstroom. Trage afhandeling bij een rustige stroom wijst op dashboard-JavaScript. Presentatievertraging en lange renderframes wijzen op lay-out, animatie, camera- of mediawerk. Herhaald herladen wijst op geheugen- of rendererinstabiliteit. Lees metingen samen; één CPU-momentopname kan de oorzaak niet alleen vaststellen.

De rij **Waarschijnlijke oorzaak** past deze regels voorzichtig toe en vermeldt de zekerheid. Ondersteunt het bewijs niet één overheersende oorzaak, dan zegt de rij dat.

### Gefilterd en ongefilterd van buiten het paneel vergelijken

Als het ongefilterde dashboard zijn eigen WebView overbelast, kunnen de cijfers op de pagina stoppen met veranderen. Bijdragers die een vastgelegde vergelijking van beide toestanden naast elkaar willen, gemeten van buiten het paneel, kunnen het verzamelscript gebruiken dat wordt beschreven onder [Ontwikkelomgeving](/nl/reference/development-environment/#dashboardprestaties-meten-vanaf-een-computer).

### Optionele externe WebView-foutopsporing

De ingebouwde prestatiekaarten vereisen geen DevTools. Gebruik **WebView-foutopsporing op afstand** alleen voor diepgaand onderzoek van de paginabron.

Zet bij een afzonderlijke dashboardapp eerst de eigen instelling voor externe WebView-foutopsporing aan en herstart het dashboard; anders kan de relay de WebView niet vinden. De netwerkrelay zelf vereist root.

### Het Zigbee-watchdogdefect in originele NSPanel Pro-firmware uitsluiten

Oudere originele Sonoff NSPanel Pro-firmware met een recursieve toewijzing `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` kan het fabrieksscript `guard_process.sh` zelf tot het prestatieprobleem maken. Een [onderzoek uit de gemeenschap](https://github.com/panel-assistant/android/issues/34) bevestigde het defect op een NSPanel Pro 120 met originele firmware 3.8.0 en meldde het op alle 16 panelen van die melder. Het script zet zijn map elke vijf seconden vooraan. Na ongeveer tien uur overschrijdt de omgevingsstring de Linux-limiet per string voor het starten van programma’s. Externe opdrachten mislukken met `E2BIG`, `sleep` vertraagt de lus niet meer en de watchdog kan één CPU-kern volledig bezetten. Ook kan hij een gestopte `zgateway` dan niet herstarten, waardoor Zigbee niet beschikbaar is. Firmware 1.x tot 3.x kan getroffen zijn waar dezelfde regel voorkomt, maar dat is niet onafhankelijk geverifieerd.

Zoek dit patroon bij periodieke systeembelasting op een verder rustige NSPanel Pro met originele firmware:

- `guard_process.sh` blijft rond 100% van één kern en groeit ver boven de gezonde procesgrootte van ongeveer 9 MB;
- `zgateway` ontbreekt of herstelt niet meer; en
- herstarten helpt, maar de belasting komt ongeveer tien uur later terug.

Herstarten reset alleen tijdelijk de groeiende omgeving. Het gekoppelde issue bevat een door de melder aangeleverde root- en ADB-oplossing, die het project niet onafhankelijk heeft gevalideerd. Pas die niet toe tenzij de exacte recursieve toewijzing één keer in het fabrieksscript voorkomt. Elke reparatie moet eerst een niet-lege back-up verifiëren en eigenaar, modus en SELinux-metadata behouden. Stop vóór wijzigingen bij een onverwachte overeenkomst; draai terug als herstart of verificatie na de wijziging mislukt, zet `/vendor` weer alleen-lezen en controleer `zgateway` en beschikbaarheid in Home Assistant. Een firmware-update die `/vendor` herschrijft, verwijdert de lokale patch. Het defect keert alleen terug als de nieuwe firmware de toewijzing nog bevat. Gemeenschapsinspectie vond die niet in firmware 4.0.12 en 4.6.0.

Dit defect verschilt van een stabiele `zgateway` die in een lus blijft draaien terwijl de radio niet reageert. De Zigbee-statussensor van het paneel onderscheidt de CPU-belasting van bewaker en gateway, aanwijzingen dat de gateway lid is van het netwerk en de herstartgeschiedenis. De sensor waarschuwt voor de specifieke recursieve toewijzing zonder scripts van de fabrikant te wijzigen. Na de respijtperiode van 15 minuten kan de app ingrijpen als ze is ingesteld om de gateway te draaien, de indeling ervan herkent en weet of de gateway lid is van het netwerk. Bij een gateway die niet is toegetreden starten vijf opeenvolgende metingen boven 50% van één kern bij de bewaker of gateway een poging. De metingen liggen normaal één minuut uit elkaar. Bij een toegetreden router geeft langdurig hoog CPU-gebruik op zichzelf alleen een waarschuwing. Herhaalde herstarts kunnen ook bij een toegetreden gateway tot een poging leiden. De sensor meldt of die is geslaagd.

## Oplossingen op volgorde van effect

### 1. Het entiteitsabonnement van de ingebouwde renderer filteren

De Home Assistant-frontend abonneert zich normaal op elke entiteit die de aangemelde gebruiker kan zien. Het paneel ontvangt en verwerkt al die toestanden, ook als het dashboard er maar enkele gebruikt. De ingebouwde renderer kan de geleerde dashboardset aan dat abonnement toevoegen, zodat Home Assistant vóór serialisatie en verzending filtert. Het paneel behoudt zijn gewone geauthenticeerde verbinding; er is geen proxy of extra server.

Het entiteitsfilter geldt alleen voor de ingebouwde renderer. Op panelen met lokale bediening voor het filter vraagt de begeleide installatie vóór het eerste laden van het dashboard of je het wilt inschakelen. Op een al ingesteld paneel dat die bediening nog heeft:

1. Open de pagina **Configureren** van het paneel en zoek de sectie **Dashboard**. Selecteer onder **Dashboard-app** de optie **Ingebouwde renderer (Panel Assistant)** en schakel **Entiteitsfiltering** in.
2. Open **Entiteiten** en kies **Dashboard nu scannen**.
3. Bezoek elk dashboardtabblad en gebruik bediening, pop-ups en voorwaardelijke inhoud, zodat runtime-afhankelijkheden kunnen worden waargenomen.
4. Controleer huidige, voorgestelde en uitgesloten entiteiten. Zet alles vast wat een aangepaste kaart of template indirect nodig heeft.
5. Los entiteitsfiltercontroles op. Maak brede of dynamische dashboardregels waar mogelijk smaller, of kies expliciet en accepteer de getoonde waarschuwing.
6. Pas de set toe, laat het dashboard herladen en vergelijk dezelfde weergaven met de prestatiekaarten op Dashboard.

Automatisch leren bewijst niet elke afhankelijkheid van een aangepaste kaart of dynamische template. Een ontbrekende entiteit kan een kaart verouderd of niet beschikbaar maken. Controleer het resultaat daarom eerst op een paneel waarvan je niet afhankelijk bent en houd filtering uit totdat de kandidaat geloofwaardig is. Het ongefilterde abonnement blijft de terugweg: zet **Entiteitsfiltering** uit en herlaad.

Beschrijven oude geleerde gegevens of handmatige keuzes het dashboard niet meer, gebruik dan **Geleerde gegevens resetten** op Entiteiten. Na bevestiging wist dit geleerde lidmaatschappen, vastzettingen, uitsluitingen en genegeerde veiligheidsbesluiten, behoudt het bekende goede actieve filter en start een nieuwe scan. Het filter blijft als terugvaloptie actief terwijl de kandidaat opnieuw wordt opgebouwd.

Gebruik in ontwikkelversies van de Panel Assistant-integratie 1.1 die **Alle panelen → Entiteitsfilter** aanbieden die optie om dashboardbevindingen te bekijken en keuzes op de server op te slaan. Een daar opgeslagen keuze wordt niet toegepast op het actieve filter van een paneel.

### 2. Het dashboard zelf lichter maken

- Splits een vol dashboard in gerichte weergaven en laad geen kaarten die het paneel nooit nodig heeft.
- Geef ingebouwde kaarten de voorkeur wanneer een aangepaste kaart voortdurend animeert, een grote documentboom bouwt of vaak JavaScript uitvoert.
- Houd de verwerking van interacties, lange animatieframes en rendererherladingen in de gaten. Veroorzaakt één weergave de meeste vertraging, vereenvoudig die dan of gebruik tijdelijk de herlaadknop van het paneel terwijl je de zware kaart opspoort. Is de ingebouwde entiteit voor herladen beschikbaar in Home Assistant, dan kan de ID eruitzien als `button.<panel>_reload`.
- Test camera- en grafiekkaarten afzonderlijk. Decodering, geschiedenisvragen en tekenen kunnen overheersen, ook als filtering goed werkt.

### 3. Onnodige updates bij de bron verminderen

Entiteitsfiltering beschermt tegen niet-getoonde entiteiten, maar maakt een benodigde entiteit niet goedkoper. Toont het dashboard echt een vermogensmeter, Bluetooth-afstandssensor, snel veranderende template of drukke diagnostische entiteit, verlaag dan waar de integratie dat toelaat de updatefrequentie bij de bron. Dit kan ook recorder- en databasewerk voor de hele Home Assistant-installatie verminderen.

Bruikbare middelen zijn ESPHome-throttle- en deltafilters, Zigbee-rapportage-intervallen, `scan_interval`-instellingen en minder frequente template-updates. Controleer vóór brede toepassing of een automatisering of geschiedenisweergave daardoor minder bruikbaar wordt.

### 4. Het resterende dashboard op de hardware afstemmen

PX30- en RK3566-panelen kunnen een gericht dashboard goed draaien, maar hebben beperkte prestaties per thread en meestal maar 2 GB RAM. Filtering verwijdert onnodig toestandswerk; het maakt een te grote camerastream, complexe animatie of zeer grote geschiedenisgrafiek niet gratis. Ontwerp voor de logische schermgrootte en test de zwaarste weergave in plaats van alleen de starttab. De [hardwarepagina’s](/nl/hardware/) vergelijken ondersteunde panelen.

## Controlelijst

- [ ] De renderer past bij wat het dashboard nodig heeft, inclusief Android-pushmeldingen van de Companion-app indien nodig
- [ ] Op panelen met lokale filtering is automatische entiteitsfiltering ingeschakeld, is het dashboard gescand en is het filter gecontroleerd en uitdrukkelijk toegepast
- [ ] Elk dashboardtabblad, elke pop-up en elk voorwaardelijk pad is tijdens leren gebruikt
- [ ] Afhankelijkheden van aangepaste kaarten en templates zijn vastgezet of anders afgedekt
- [ ] Entiteitsfiltercontroles zijn bewust opgelost, niet per ongeluk genegeerd
- [ ] Dezelfde weergaven zijn vóór en na filtering met de prestatiekaarten op Dashboard vergeleken
- [ ] Loopt de ongefilterde pagina vast, dan zijn beide runs met het meetscript verzameld en gevalideerd
- [ ] Zware kaarten, camerastreams en grafieken zijn afzonderlijk getest
- [ ] Benodigde hoogfrequente entiteiten zijn waar passend bij de bron afgesteld
- [ ] Bij de originele NSPanel Pro-Zigbeesoftware is `guard_process.sh` gecontroleerd
- [ ] Herladen is geprobeerd, evenals het uitschakelen van het filter waar lokale bediening beschikbaar is

## Referentie

### Waarom een grote Home Assistant-installatie een paneel kan vertragen

De Home Assistant-frontend houdt een WebSocket-abonnement bij met de huidige toestand en elke volgende update van de voor de gebruiker beschikbare entiteiten. Zonder beperkte set ontvangt de renderer veel meer gegevens dan een gericht wanddashboard gebruikt. Zijn JavaScript-hoofdthread moet berichten ontleden, het frontendtoestandsmodel bijwerken en bepalen of iets zichtbaars verandert.

Goedkope panelen zijn extra gevoelig, omdat JavaScript, lay-out en tekenen sterk van één renderthread afhangen. Extra CPU-kernen helpen ander werk maar verwijderen die vertraging niet. Beperkt RAM maakt geheugenopruiming steeds verstorender naarmate de WebView groeit.

### Gebruikelijke verschijnselen

| Verschijnsel                                                                                                 | Waarschijnlijke oorzaak                                                         |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Vertraagde tikken, trage navigatie of haperend scrollen                                                      | Hoofdthreadwerk door een grote entiteitenstroom, zware kaarten of beide         |
| Eén dashboardweergave is veel slechter dan de rest                                                           | Dure kaarten, cameradecodering, geschiedenisgegevens of een grote documentboom  |
| De hele weergave wordt leeg terwijl de omliggende interface blijft                                           | WebView-geheugendruk of rendererfout                                            |
| Het dashboard wordt over dagen langzaam slechter                                                             | Geheugengroei, fragmentatie of een kaart die werk ophoopt                       |
| Entiteiten stoppen met bijwerken en komen daarna in een uitbarsting                                          | WebSocket-onderbreking, opnieuw verbinden of een renderer die het niet bijhoudt |
| Vergelijkbare panelen gedragen zich anders                                                                   | Andere inhoud, abonnement, WebView-versie, draaitijd of warmte                  |
| Een originele NSPanel Pro wordt ongeveer tien uur na starten haperig en `guard_process.sh` gebruikt één kern | De recursieve toewijzing in de Zigbee-watchdog, met `E2BIG` als gevolg          |

Geheugenopruiming pauzeert JavaScript af en toe om ongebruikt geheugen terug te winnen. Dicht bij de geheugengrens worden die pauzes langer en frequenter, wat tekenen kan blokkeren ook zonder crash van het Android-proces.
