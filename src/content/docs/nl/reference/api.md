---
title: Referentie voor bediening en Home Assistant
description: De Home Assistant-entiteiten en -diensten die een paneel automatiseren, de eigen pagina's van het paneel en het afgeraden gebruik van de REST API.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatiseer en bewaak een paneel met de bijbehorende Home Assistant-entiteiten en -diensten. [Het gebruik van de REST API wordt afgeraden](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Een paneel automatiseren vanuit Home Assistant

- **Audio afspelen of aankondigen.** Roep `media_player.play_media` aan voor de entiteit Mediaspeler met een URL of mediabron. Stel `announce: true` in om over de huidige audio heen te spreken.
- **Het afspelen bedienen.** Gebruik `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` en `media_player.volume_mute`.
- **Het volume instellen.** Gebruik op een paneel met een luidspreker `media_player.volume_set`. Gebruik op een paneel zonder luidspreker `number.set_value` voor de getalentiteit Volume.
- **Het scherm en dashboard bedienen.** Gebruik de lichtentiteit Scherm, de tekstentiteiten Navigeren en Startdashboard en de knop Dashboard opnieuw laden. Roep `text.set_value` aan voor Navigeren met het pad van het dashboard om het te openen, bijvoorbeeld `/lovelace/cameras`.
- **Een paneel bewaken.** Volg de sensor Status en de [diagnostische sensoren](#diagnostic-sensors) in plaats van het paneel regelmatig vanuit een script op te vragen.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Om audio op meerdere panelen af te spelen, vermeld je elke entiteit Mediaspeler onder `entity_id`.

Een HTTPS-adres voor audio vereist een certificaat dat bij het adres past en dat Android op het paneel vertrouwt. Een zelfondertekend certificaat wordt geweigerd tenzij de bijbehorende certificeringsinstantie (CA) op het paneel is geïnstalleerd. Gewoon HTTP werkt voor vertrouwde bronnen op je eigen netwerk.

Met Panel Assistant 1.1 en versie 1.1 van de paneel-app vertrouwt het paneel ook het certificaat van je eigen Home Assistant.

<a id="home-assistant-entities"></a>

## Home Assistant-entiteiten

Een paneel heeft geen entiteiten voor hardware die volgens het apparaatprofiel ontbreekt.

De meeste instellingsentiteiten worden uitgeschakeld aangemaakt. Schakel de gewenste entiteiten in op de apparaatpagina van het paneel in Home Assistant. Op de pagina Configureren van het paneel kun je veel sensorwaarden delen of verbergen.

De onderstaande ID's gelden voor Home Assistant in het Engels. `<panel>` is de naam van het paneel in Home Assistant. Als het paneel aan een ruimte is toegewezen, komt de naam van de ruimte eerst. Eerder toegevoegde entiteiten behouden hun ID, dus controleer een ID voordat je het gebruikt.

| Entiteit                                                           | Werking                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Scherm aan/uit en helderheid (`0` tot `255`) volgens het JSON-lichtschema van Home Assistant. Afhankelijk van het profiel gaat bij uitschakeling de achtergrondverlichting uit, gaat Android in de slaapstand (zoals op de Meta Portal) of wordt het scherm gedimd. Een paneel met een pincode, patroon of wachtwoord moet je na de slaapstand mogelijk ontgrendelen. Een profiel dat de `keyevent`-route gebruikt, dimt zo'n paneel in plaats daarvan. |
| `light.<panel>_led`                                                | Paneelled met RGB-regeling of alleen helderheidsregeling, op sommige panelen ook met effecten.                                                                                                                                                                                                                                                                                                                                                          |
| `light.<panel>_button_backlight`                                   | Knopverlichting met helderheidsregeling als het profiel die aangeeft.                                                                                                                                                                                                                                                                                                                                                                                   |
| `light.<panel>_button_led_1` tot `button_led_4`                    | Leds van de knoppen als het profiel die aangeeft.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `switch.<panel>_relay_1` tot `relay_4`                             | Relais als het profiel die aangeeft.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `text.<panel>_navigate`                                            | Stuurt een dashboardpad naar de actieve renderer. Dit is de ingebouwde renderer of een aparte dashboard-app die het pad als deeplink ontvangt.                                                                                                                                                                                                                                                                                                          |
| `text.<panel>_home_dashboard`                                      | Het pad dat wordt gebruikt bij acties om terug te keren naar het dashboard.                                                                                                                                                                                                                                                                                                                                                                             |
| `number.<panel>_volume`                                            | Aankondigingsvolume van `0` tot `100` procent op de muziekstream van Android, alleen op een paneel zonder luidspreker.                                                                                                                                                                                                                                                                                                                                  |
| `event.<panel>_button`                                             | Gebeurtenissen van fysieke knoppen als registratie via Android Toegankelijkheid aanstaat of het profiel een geverifieerde knoproute aangeeft.                                                                                                                                                                                                                                                                                                           |
| `sensor.<panel>_illuminance`                                       | Omgevingslichtsterkte in lux van een standaard Android-lichtsensor.                                                                                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Klimaatmetingen van een sensor die Android beschikbaar stelt.                                                                                                                                                                                                                                                                                                                                                                                           |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Vervangen de twee bovenstaande entiteiten als het profiel een ingebouwde klimaatsensor aangeeft.                                                                                                                                                                                                                                                                                                                                                        |
| `binary_sensor.<panel>_proximity`                                  | Aanwezigheid op basis van de gekalibreerde afstanden dichtbij en veraf. De status blijft onbekend totdat de kalibratie van het paneel betrouwbaar is.                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_proximity_level`                                   | Nabijheid van `0` (gekalibreerd als veraf) tot `100` (gekalibreerd als dichtbij).                                                                                                                                                                                                                                                                                                                                                                       |
| `sensor.<panel>_zigbee_gateway_health`                             | Gatewaystatus en diagnostische attributen waaruit gevoelige gegevens zijn verwijderd, op panelen met Zigbee.                                                                                                                                                                                                                                                                                                                                            |
| `sensor.<panel>_storage_health`                                    | Status van de opslag en SQLite, met attributen voor vrije ruimte, databasegroei en integriteit.                                                                                                                                                                                                                                                                                                                                                         |
| `camera.<panel>_camera`                                            | Livebeeld en foto's via RTSP. Standaard uit. Inschakelen vanuit Home Assistant vereist goedkeuring op het paneel, uitschakelen niet. Vereist Android-cameratoestemming en een werkende indicator voor cameragebruik.                                                                                                                                                                                                                                    |
| `button.<panel>_reload_dashboard`                                  | Laadt de ingebouwde renderer opnieuw of herstart de geselecteerde dashboard-app.                                                                                                                                                                                                                                                                                                                                                                        |
| `button.<panel>_reboot`                                            | Herstart het paneel als de app over een route met verhoogde rechten beschikt. De app weigert een paneel met een pincode, patroon of wachtwoord te herstarten omdat de app pas weer zou kunnen starten nadat iemand het paneel heeft ontgrendeld.                                                                                                                                                                                                        |
| `media_player.<panel>_media_player`                                | De luidspreker van het paneel voor afspelen, aankondigen, pauzeren, hervatten, stoppen en het volume instellen of dempen.                                                                                                                                                                                                                                                                                                                               |
| `sensor.<panel>_status`                                            | De hieronder beschreven status. De attributen zijn `reachable`, `connected`, `build`, `config_hash` en `home_assistant_state`.                                                                                                                                                                                                                                                                                                                          |
| `assist_satellite.<panel>`                                         | De [spraakassistent](/nl/manage/voice-assistant/) op een paneel met een microfoon. De entiteit is uitgeschakeld zolang de spraakassistent uitstaat. Als je de entiteit inschakelt terwijl het paneel verbonden is, gaat de spraakassistent aan. Als je de entiteit zelf uitschakelt, blijft die uitgeschakeld totdat je die weer inschakelt.                                                                                                            |

<a id="status-values"></a>

### Statuswaarden

- `online`
- `connected`: de sessie is actief, maar het opgeslagen adres van het paneel antwoordt niet.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: aangemeld bij een andere Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: vanaf Panel Assistant 1.1 geeft dit aan dat het paneel het certificaat van Home Assistant niet vertrouwt.

<a id="diagnostic-sensors"></a>

### Diagnostische sensoren

Deze sensoren worden uitgeschakeld aangemaakt. Schakel een sensor in op de apparaatpagina van het paneel in Home Assistant. Selecteer vervolgens het pictogram ernaast op de pagina Configureren van het paneel om de meetwaarden te delen.

Dit zijn onder meer:

- Laatste opstarttijd
- CPU-gebruik, geheugengebruik en SoC-temperatuur
- IP-adres, Wi-Fi-netwerk, Wi-Fi-signaalsterkte en Wi-Fi-uitval (24 u)

Panel Assistant 1.1 voegt er met paneelapp 1.1 nog twee toe. Hun pictogrammen staan onder **Diagnostiek** op de pagina Configureren als je de geavanceerde instellingen weergeeft.

- **Starttijd van de app** verandert telkens wanneer de paneelapp start. Als **Laatste opstarttijd** gelijk blijft, is Android blijven draaien.
- **Reden voor laatste appstop** vereist Android 11 of nieuwer. Mogelijke waarden zijn **Crash**, **Weinig geheugen** of **Reageert niet** en vanaf Android 14 ook **App-update**. **Onbekend** betekent dat de registratie ontbreekt, onduidelijk is of niet aan een reden kan worden gekoppeld.

<a id="added-in-panel-assistant-11"></a>

### Toegevoegd in Panel Assistant 1.1

Voor deze entiteiten is ook versie 1.1 van de paneel-app vereist.

| Entiteit                                                                              | Werking                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Microfoon dempen**                                                                  | Een standaard gepubliceerde schakelaar op een paneel met een microfoon. Zie [Spraakassistent](/nl/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                                                                         |
| **Omgevingsgeluidsniveau**                                                            | Een standaard gepubliceerde sensor. Meldt alleen waarden zolang de **Sensor voor omgevingsgeluid** aanstaat.                                                                                                                                                                                                                                                                                                                                                                 |
| **Sensor voor omgevingsgeluid**, **Adaptief spraakvolume**                            | Schakelaars die uitgeschakeld worden aangemaakt.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Adaptief volume in een stille ruimte**                                              | Een getalentiteit die uitgeschakeld wordt aangemaakt.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Batterijniveau**, **Batterijstatus**, **Batterijtemperatuur**, **Batterijconditie** | Sensoren, alleen bij een echte batterij.                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Externe voeding aangesloten**                                                       | Een binaire sensor, alleen bij een echte batterij.                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Vrije opslagruimte op het paneel**                                                  | Een diagnostische sensor voor de vrije ruimte op de gegevensopslag. De attributen tonen waar de opslagruimte voor wordt gebruikt.                                                                                                                                                                                                                                                                                                                                            |
| **Per dag naar opslag geschreven**                                                    | Een diagnostische sensor die aangeeft hoeveel MiB het paneel de afgelopen dag naar de opslag heeft geschreven. Verschijnt na een dag en alleen op panelen die dit kunnen rapporteren. Zie [Schrijfacties naar de opslag van het paneel](/nl/home-assistant/repairs/#panel-storage-writes).                                                                                                                                                                                   |
| **Identificeren**                                                                     | Een knop die kort de paneelnaam schermvullend toont en de led laat knipperen. Een aanraking stopt dit.                                                                                                                                                                                                                                                                                                                                                                       |
| **Gebaar**                                                                            | Een gebeurtenisentiteit voor gebaren waarvan de actie in Home Assistant wordt uitgevoerd. Zie [de ingebouwde renderer](/nl/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                                                       |
| **Bluetooth-proxy**                                                                   | Een schakelaar die uitgeschakeld wordt aangemaakt en standaard uitstaat. Ook beschikbaar op de pagina Configureren. Geeft Bluetooth-advertentiepakketten die het paneel ontvangt door aan de Bluetooth-integratie van Home Assistant. Vanaf 1.1.0-rc2 kan Home Assistant ook verbinding maken met apparaten in de buurt van het paneel, behalve met apparaten die eerst gekoppeld moeten worden. Als je de schakelaar uitzet of het paneel verwijdert, verdwijnt de scanner. |
| **Android-systeembalken verbergen**                                                   | Een configuratieschakelaar die uitgeschakeld wordt aangemaakt.                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Wachttijd zonder aanraking**                                                        | Een numerieke instelling in seconden die uitgeschakeld wordt aangemaakt.                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Screenshot**, **Huidige pagina**                                                    | Vanaf 1.1.0-rc2 een camera met een afbeelding van het scherm van het paneel en een sensor die de geopende dashboardpagina aangeeft. Beide worden uitgeschakeld aangemaakt. Iedereen die Screenshot kan bekijken, kan het scherm van het paneel zien.                                                                                                                                                                                                                         |
| **Zoomniveau van het dashboard**, **Maximale automatische helderheid**                | Vanaf 1.1.0-rc2 numerieke instellingen in procenten die uitgeschakeld worden aangemaakt. Voor de helderheidsinstelling is een lichtsensor nodig waarop de automatische helderheid zich kan afstemmen.                                                                                                                                                                                                                                                                        |
| **Dashboard-app opnieuw starten**                                                     | Vanaf 1.1.0-rc2 een knop die uitgeschakeld wordt aangemaakt. Zie [wat hiervoor nodig is](/nl/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                                                                    |

<a id="the-panels-own-pages-and-endpoints"></a>

## De eigen pagina's en eindpunten van het paneel

Selecteer **Bezoeken** op de apparaatpagina van het paneel in Home Assistant om het paneel in de zijbalk te openen. Als Home Assistant het paneel niet kan bereiken, verwijst **Bezoeken** naar het eigen adres van het paneel.

Je kunt het adres van het paneel ook in een browser invoeren, bijvoorbeeld `http://<panel>:8888/`. De standaardpoort is `8888`.

| Pad                           | Doel                                                                                                                                                                                                                                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Status, mogelijkheden, diagnostiek en een voorbeeld van het dashboard. De `configuration_url` van het apparaat verwijst hier alleen naar zolang Home Assistant het paneel niet kan bereiken.                                                                                             |
| `/setup`                      | Bij de eerste start en na een reset stel je de identiteit, verbinding, renderer, het startdashboard en het entiteitsfilter in.                                                                                                                                                           |
| `/configure`                  | Instellingen voor de renderer en het gedrag van het paneel.                                                                                                                                                                                                                              |
| `/profiles`                   | In versie 1.0 van de paneel-app kun je apparaatprofielen selecteren, bekijken en in YAML schrijven. In versie 1.1 van de paneel-app geeft een rechtstreeks verzoek dat de pagina bereikt `404` terug. Gebruik in Panel Assistant 1.1 **Alle panelen** → **Profielen** in Home Assistant. |
| `/entities`                   | Entiteiten leren, beleid en uitzonderingen voor de ingebouwde renderer. Geeft `410` terug als Panel Assistant 1.1 het filter beheert. Gebruik dan **Alle panelen** → **Entiteitsfilter** in Home Assistant.                                                                              |
| `/install`                    | Software, back-up, herstel en onderhoud.                                                                                                                                                                                                                                                 |
| `/logs`                       | In versie 1.0 van de paneel-app zie je live app-logboeken waaruit gevoelige gegevens zijn verwijderd. Gebruik in Panel Assistant 1.1 **Alle panelen** → **Logboeken** in Home Assistant.                                                                                                 |
| `/health` en `/api/v1/health` | Het [statusrapport](#the-health-line) van één regel.                                                                                                                                                                                                                                     |
| `/diag` en `/api/v1/diag`     | Het diagnostische rapport als platte tekst. Controleer het voordat je het deelt.                                                                                                                                                                                                         |
| `/ui`                         | De socket die de eigen pagina's van het paneel gebruiken. Dit is geen scriptinterface. De socket kan per versie veranderen.                                                                                                                                                              |

Houd de HTTP-dienst van het paneel op een vertrouwd netwerk en stel hem niet rechtstreeks bloot aan internet. Zie de [beveiligingsreferentie](/nl/reference/security/).

Open de aanmeldlink op de pagina Configureren in een privévenster van je browser om te voorkomen dat je je Home Assistant-aanmeldgegevens op het paneel moet typen. De aanmelding moet binnen tien minuten terugkeren naar hetzelfde paneeladres.

<a id="the-health-line"></a>

### De statusregel

| Veld                                 | Betekenis                                                                                                                                                                                                                                                                               |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` of `connection_lost`. `connection_lost` betekent dat de verbinding wegviel zonder afsluitmelding.                                                                                                                                  |
| `ha_reason=<reason>`                 | Wordt altijd samen met `ha` verzonden en heeft de waarde `restart`, `host_reboot`, `core_update` of `unknown`.                                                                                                                                                                          |
| `ha_net=<verdict>`                   | De gemeten kwaliteit van de verbinding met Home Assistant krijgt de beoordeling healthy, warning of severe. De eerste drie minuten na de start van de app wordt alleen `ha_net=settling` gemeld.                                                                                        |
| `ha_resp=<healthy\|warning\|severe>` | Hoe snel Home Assistant antwoordt. De waarde warning betekent dat meer dan 5% van de antwoorden langer dan 250 ms op zich liet wachten en dat dit voor minstens twee antwoorden gold. Voor severe geldt dezelfde regel bij 1.000 ms. Dit veld veroorzaakt nooit een paneelwaarschuwing. |
| `ha_net_p95=<ms>`                    | Het 95e percentiel van de retourtijd van WebSocket-probes, of `-1` als er geen is beantwoord.                                                                                                                                                                                           |
| `ha_net_n=<count>`                   | Aantal probes in het meetvenster.                                                                                                                                                                                                                                                       |
| `ha_net_miss=<count>`                | Aantal onbeantwoorde probes.                                                                                                                                                                                                                                                            |
| `ha_net_age=<ms>`                    | Tijd sinds de laatste beantwoorde probe, of `-1` als er geen is beantwoord.                                                                                                                                                                                                             |

De velden `ha_net` en `ha_resp` verschijnen zodra het paneel bij Home Assistant is aangemeld en blijven zichtbaar terwijl het opnieuw verbinding maakt. Ze ontbreken als niets op het paneel de verbinding nodig heeft of als het paneel de verbindingspogingen heeft opgegeven.

`ha_net` gebruikt de zes recentste reeksen ICMP-echoverzoeken (ping), inclusief vertraging en pakketverlies. Als ping niet wordt ondersteund of nog nooit is beantwoord, gebruikt het veld in plaats daarvan de WebSocket-probes van de afgelopen vijf minuten:

- **Waarschuwing:** meer dan 5% onbeantwoord, met minstens twee onbeantwoorde probes.
- **Ernstig:** twee opeenvolgende onbeantwoorde probes.

Fouten die Home Assistant veroorzaakt, bijvoorbeeld door een herstart of een drukke server, tellen niet mee als verlies.

<a id="network-lines-in-the-diagnostics-report"></a>

### Netwerkregels in het diagnostische rapport

| Regel                                         | Betekenis                                                                                                                                                                                |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                | De beoordelingen van `ha_net` en `ha_resp`, zonder het Home Assistant-adres, de netwerknaam of afzonderlijke metingen.                                                                   |
| `[ha-path-probe]`                             | Het pingresultaat. `state=unsupported` betekent dat Android de app niet toestaat te pingen. `state=unproven` betekent dat er nog geen ping is beantwoord. Dit telt niet mee als verlies. |
| `family=ipv4`, `family=ipv6` of `family=none` | Onderdeel van `[ha-path-probe]` dat de adresfamilie van de verbinding met Home Assistant aangeeft. `none` betekent onbekend.                                                             |

<a id="the-rest-api-is-deprecated"></a>

## Het gebruik van de REST API wordt afgeraden

Het gebruik van de REST API onder `/api/v1` wordt afgeraden. Als een script het paneel op deze adressen aanroept, gebruik dan de [Home Assistant-entiteiten en -diensten](#automating-a-panel-from-home-assistant) van het paneel.

| Antwoord | JSON `error`   | Wanneer                               |
| -------- | -------------- | ------------------------------------- |
| `410`    | `gone`         | Het pad is buiten gebruik gesteld.    |
| `403`    | `rest_api_off` | De instelling **REST API** staat uit. |

Met versie 1.1 van de paneel-app staat **REST API** standaard uit zodra Panel Assistant 1.1 het paneel beheert. Status en diagnostiek blijven beschikbaar, met elk hun eigen controles. Dat geldt ook voor verzoeken van het paneel zelf en de leesverzoeken die Panel Assistant mag doen.

Zolang **REST API** uitstaat, kun je de ingebouwde pagina's vanaf een ander apparaat alleen lezen. Breng wijzigingen aan op het paneel zelf of in de zijbalk van Panel Assistant.

Als het terugzetten van een back-up niet wordt voltooid, wordt **REST API** ingeschakeld. Na een geslaagd herstel blijft de instelling ongewijzigd. Zie [Als een herstel niet wordt voltooid](/nl/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Koppelen en ontdekken

Het paneel kondigt `_ha-paneld._tcp.local.` aan op je netwerk met zijn versie, mogelijkheden, route en gebruiksvriendelijke naam. De diagnostiek waarschuwt als de aankondiging verdwijnt en nieuwe pogingen mislukken.
