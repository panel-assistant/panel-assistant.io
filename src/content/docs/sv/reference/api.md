---
title: Referens för styrning och Home Assistant
description: Home Assistant-entiteter och tjänster för att automatisera en panel, panelens egna sidor och utfasningen av REST API.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatisera och övervaka en panel med dess entiteter och tjänster i Home Assistant. [REST API fasas ut](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatisera en panel från Home Assistant

- **Spela upp ljud eller läs upp ett meddelande.** Anropa `media_player.play_media` för entiteten Mediespelare med en URL eller en mediekälla. Ange `announce: true` för att läsa upp ett meddelande över pågående ljud.
- **Styr uppspelningen.** Använd `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` och `media_player.volume_mute`.
- **Ställ in volymen.** Använd `media_player.volume_set` om panelen har högtalare. Om panelen saknar högtalare använder du `number.set_value` för talentiteten Volym.
- **Styr skärmen och kontrollpanelen.** Använd belysningsentiteten Skärm, textentiteterna Navigera och Startkontrollpanel samt knappen Läs in kontrollpanelen på nytt. Öppna en kontrollpanel genom att anropa `text.set_value` för Navigera med kontrollpanelens sökväg, till exempel `/lovelace/cameras`.
- **Övervaka en panel.** Följ sensorn Status och [diagnostiksensorerna](#diagnostic-sensors) i stället för att regelbundet fråga panelen från ett skript.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Om du vill spela upp ljud på flera paneler anger du varje mediespelarentitet under `entity_id`.

En HTTPS-adress för ljud kräver ett certifikat som matchar adressen och som Android på panelen litar på. Självsignerade certifikat avvisas om deras certifikatutfärdare (CA) inte är installerad på panelen. Okrypterad HTTP fungerar för betrodda källor i ditt eget nätverk.

Med Panel Assistant 1.1 och panelappen 1.1 litar panelen även på certifikatet för din egen Home Assistant-instans.

<a id="home-assistant-entities"></a>

## Home Assistant-entiteter

Panelen har inga entiteter för maskinvara som enligt enhetsprofilen saknas.

De flesta inställningsentiteter skapas inaktiverade. Aktivera de du vill använda på panelens enhetssida i Home Assistant. På panelens sida Konfigurera kan du dela eller dölja många sensorvärden.

ID:na nedan gäller Home Assistant på engelska, och `<panel>` är panelens namn där. Om panelen tillhör ett område står områdets namn först. Entiteter som lagts till tidigare behåller sina ID:n, så kontrollera ett ID innan du använder det.

| Entitet                                                            | Funktion                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Slår på och av skärmen och ändrar ljusstyrkan (`0` till `255`) enligt Home Assistants JSON-schema för belysning. När du stänger av skärmen släcks bakgrundsbelysningen, försätts Android i viloläge (som på Meta Portal) eller tonas skärmen ned, beroende på profilen. En panel i viloläge som skyddas av PIN-kod, mönster eller lösenord kan behöva låsas upp när den vaknar. En profil som använder `keyevent` tonar i stället ned skärmen på en sådan panel. |
| `light.<panel>_led`                                                | Panelens RGB-lysdiod eller en lysdiod där enbart ljusstyrkan kan styras. Vissa paneler har även stöd för effekter.                                                                                                                                                                                                                                                                                                                                               |
| `light.<panel>_button_backlight`                                   | Knappbelysning med reglerbar ljusstyrka om profilen anger det.                                                                                                                                                                                                                                                                                                                                                                                                   |
| `light.<panel>_button_led_1` till `button_led_4`                   | Lysdioder för knappar om profilen anger det.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `switch.<panel>_relay_1` till `relay_4`                            | Reläer om profilen anger det.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `text.<panel>_navigate`                                            | Skickar sökvägen till en kontrollpanel till den aktiva renderaren, antingen den inbyggda eller en separat kontrollpanelsapp som tar emot sökvägen som en djuplänk.                                                                                                                                                                                                                                                                                               |
| `text.<panel>_home_dashboard`                                      | Sökvägen som används av åtgärder som återgår till startkontrollpanelen.                                                                                                                                                                                                                                                                                                                                                                                          |
| `number.<panel>_volume`                                            | Volym för meddelanden, från `0` till `100` procent på Androids musikström, endast för paneler utan högtalare.                                                                                                                                                                                                                                                                                                                                                    |
| `event.<panel>_button`                                             | Händelser från fysiska knappar om insamling via Androids tillgänglighetstjänst är aktiverad eller profilen anger en verifierad metod för att registrera knapptryckningar.                                                                                                                                                                                                                                                                                        |
| `sensor.<panel>_illuminance`                                       | Omgivningsljus i lux från en vanlig Android-ljussensor.                                                                                                                                                                                                                                                                                                                                                                                                          |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Klimatvärden från en sensor som Android tillhandahåller.                                                                                                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Ersätter de två ovan om profilen anger att det finns en inbyggd klimatsensor.                                                                                                                                                                                                                                                                                                                                                                                    |
| `binary_sensor.<panel>_proximity`                                  | Kalibrerat närvarotillstånd (nära eller långt bort). Tillståndet är okänt tills panelens kalibrering är tillförlitlig.                                                                                                                                                                                                                                                                                                                                           |
| `sensor.<panel>_proximity_level`                                   | Närhetsnivå från `0` (kalibrerat fjärrvärde) till `100` (kalibrerat närvärde).                                                                                                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_zigbee_gateway_health`                             | Gatewayens status och diagnostikattribut med känsliga uppgifter borttagna på paneler med stöd för Zigbee.                                                                                                                                                                                                                                                                                                                                                        |
| `sensor.<panel>_storage_health`                                    | Status för lagring och SQLite med attribut för ledigt utrymme, databastillväxt och dataintegritet.                                                                                                                                                                                                                                                                                                                                                               |
| `camera.<panel>_camera`                                            | Livebild och stillbilder via RTSP. Av som standard. Aktivering från Home Assistant måste godkännas på panelen, medan avstängning inte kräver godkännande. Kamerabehörighet i Android och en fungerande indikator för pågående kameraanvändning krävs.                                                                                                                                                                                                            |
| `button.<panel>_reload_dashboard`                                  | Läser in den inbyggda renderaren på nytt eller startar om den valda kontrollpanelsappen.                                                                                                                                                                                                                                                                                                                                                                         |
| `button.<panel>_reboot`                                            | Startar om panelen om appen har tillgång till en privilegierad metod för omstart. Appen vägrar starta om en panel som skyddas av PIN-kod, mönster eller lösenord eftersom appen då inte skulle kunna starta igen förrän någon låst upp panelen.                                                                                                                                                                                                                  |
| `media_player.<panel>_media_player`                                | Panelens högtalare. Spela upp ljud, läs upp meddelanden, pausa, återuppta och stoppa uppspelningen samt ställ in volymen eller stäng av ljudet.                                                                                                                                                                                                                                                                                                                  |
| `sensor.<panel>_status`                                            | Tillståndet enligt listan nedan. Attributen är `reachable`, `connected`, `build`, `config_hash` och `home_assistant_state`.                                                                                                                                                                                                                                                                                                                                      |
| `assist_satellite.<panel>`                                         | [Röstassistenten](/sv/manage/voice-assistant/) på en panel med mikrofon. Entiteten är inaktiverad medan röstassistenten är avstängd. Om du aktiverar entiteten medan panelen är ansluten slås röstassistenten på. Om du själv inaktiverar entiteten förblir den inaktiverad tills du aktiverar den igen.                                                                                                                                                         |

<a id="status-values"></a>

### Statusvärden

- `online`
- `connected`: sessionen är aktiv, men panelens sparade adress svarar inte.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: inloggad på en annan Home Assistant-instans.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: från och med Panel Assistant 1.1 anger detta att panelen inte litar på Home Assistants certifikat.

<a id="diagnostic-sensors"></a>

### Diagnostiksensorer

Dessa skapas inaktiverade. Aktivera en sensor på panelens enhetssida i Home Assistant. Välj sedan ikonen bredvid sensorn på panelens sida Konfigurera för att dela dess mätvärden.

Bland sensorerna finns följande:

- Senaste starttid
- Processoranvändning, minnesanvändning och SoC-temperatur
- IP-adress, Wi-Fi-nätverk, Wi-Fi-signalstyrka och Wi-Fi-avbrott (24 h)

Panel Assistant 1.1 med panelappen 1.1 lägger till ytterligare två. Deras ikoner finns under **Diagnostik** på sidan Konfigurera när avancerade inställningar visas.

- **Appens starttid** ändras varje gång panelappen startar. Om **Senaste starttid** är oförändrad har Android fortsatt att köras.
- **Orsak till att appen senast avslutades** kräver Android 11 eller senare. Den kan visa **Krasch**, **För lite minne** eller **Svarar inte** och på Android 14 eller senare även **Appuppdatering**. **Okänd** betyder att uppgiften saknas, är tvetydig eller inte matchar någon känd orsak.

<a id="added-in-panel-assistant-11"></a>

### Nytt i Panel Assistant 1.1

Dessa entiteter kräver även panelappen 1.1.

| Entitet                                                                     | Funktion                                                                                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tysta mikrofonen**                                                        | Ett reglage som publiceras som standard på paneler med mikrofon. Se [Röstassistent](/sv/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                            |
| **Ljudnivå i rummet**                                                       | En sensor som publiceras som standard. Rapporterar endast när **Sensor för ljudnivå i rummet** är på.                                                                                                                                                                                                                                                                                                                 |
| **Sensor för ljudnivå i rummet**, **Adaptiv röstvolym**                     | Reglage som skapas inaktiverade.                                                                                                                                                                                                                                                                                                                                                                                      |
| **Adaptiv volym i ett tyst rum**                                            | En talentitet som skapas inaktiverad.                                                                                                                                                                                                                                                                                                                                                                                 |
| **Batterinivå**, **Batteristatus**, **Batteritemperatur**, **Batterihälsa** | Sensorer som endast finns på paneler med ett riktigt batteri.                                                                                                                                                                                                                                                                                                                                                         |
| **Extern ström ansluten**                                                   | En binär sensor som endast finns på paneler med ett riktigt batteri.                                                                                                                                                                                                                                                                                                                                                  |
| **Ledigt lagringsutrymme på panelen**                                       | En diagnostiksensor för ledigt utrymme på panelens datalagring. Attributen visar vad som tar upp utrymmet.                                                                                                                                                                                                                                                                                                            |
| **Skrivet till lagringen per dag**                                          | En diagnostiksensor som visar hur mycket data panelen har skrivit till sitt lagringsminne under det senaste dygnet, i MiB. Visas efter ett dygn och bara på paneler som kan rapportera värdet. Se [Skrivningar till panelens lagringsminne](/sv/home-assistant/repairs/#panel-storage-writes).                                                                                                                        |
| **Identifiera**                                                             | En knapp som kort visar panelens namn i helskärm och får lysdioden att blinka. Vidrör panelen för att avbryta.                                                                                                                                                                                                                                                                                                        |
| **Gest**                                                                    | En händelseentitet för gester vars åtgärd körs i Home Assistant. Se [den inbyggda renderaren](/sv/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                         |
| **Bluetooth-proxy**                                                         | Ett reglage som skapas inaktiverat och är av som standard. Det finns även på sidan Konfigurera. Vidarebefordrar de Bluetooth-annonser som panelen tar emot till Bluetooth-integreringen i Home Assistant. Från och med 1.1.0-rc2 kan Home Assistant även ansluta till enheter i närheten av panelen, förutom sådana som först måste parkopplas. Skannern tas bort om du stänger av funktionen eller tar bort panelen. |
| **Dölj Androids systemfält**                                                | Ett konfigurationsreglage som skapas inaktiverat.                                                                                                                                                                                                                                                                                                                                                                     |
| **Fördröjning utan beröring**                                               | En talentitet för konfiguration som anges i sekunder och skapas inaktiverad.                                                                                                                                                                                                                                                                                                                                          |
| **Skärmbild**, **Aktuell sida**                                             | Från och med 1.1.0-rc2 finns en kamera som visar en bild av panelens skärm och en sensor som visar vilken sida som är öppen på kontrollpanelen. Båda skapas inaktiverade. Alla som kan se Skärmbild kan se panelens skärm.                                                                                                                                                                                            |
| **Kontrollpanelens zoomnivå**, **Maximal automatisk ljusstyrka**            | Från och med 1.1.0-rc2 finns två numeriska inställningar i procent som skapas inaktiverade. För ljusstyrkan krävs en ljussensor som den automatiska ljusstyrkan kan styras av.                                                                                                                                                                                                                                        |
| **Starta om kontrollpanelsappen**                                           | Från och med 1.1.0-rc2 finns en knapp som skapas inaktiverad. Se [vad som krävs](/sv/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                     |

<a id="the-panels-own-pages-and-endpoints"></a>

## Panelens egna sidor och ändpunkter

Välj **Besök** på panelens enhetssida i Home Assistant för att öppna panelen i sidofältet. Om Home Assistant inte kan nå panelen länkar **Besök** till panelens egen adress.

Du kan också ange panelens adress i en webbläsare, till exempel `http://<panel>:8888/`. Standardporten är `8888`.

| Sökväg                         | Syfte                                                                                                                                                                                                                           |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                            | Status, funktioner, diagnostik och en förhandsvisning av kontrollpanelen. Enhetens `configuration_url` pekar bara hit när Home Assistant inte kan nå panelen.                                                                   |
| `/setup`                       | Steg vid första start och återställning för identitet, anslutning, renderare, startkontrollpanel och entitetsfilter.                                                                                                            |
| `/configure`                   | Inställningar för renderaren och panelens beteende.                                                                                                                                                                             |
| `/profiles`                    | I panelappen 1.0 kan du välja, granska och skriva enhetsprofiler i YAML. I panelappen 1.1 får en direkt begäran som når sidan svaret `404`. I Panel Assistant 1.1 använder du **Alla paneler** → **Profiler** i Home Assistant. |
| `/entities`                    | Den inbyggda renderarens inlärning, regler och åsidosättningar för entiteter. Ger svaret `410` när Panel Assistant 1.1 hanterar filtret. Använd **Alla paneler** → **Entitetsfilter** i Home Assistant.                         |
| `/install`                     | Åtgärder för programvara, säkerhetskopiering, återställning och underhåll.                                                                                                                                                      |
| `/logs`                        | I panelappen 1.0 visas appens liveloggar med känsliga uppgifter borttagna. I Panel Assistant 1.1 använder du **Alla paneler** → **Loggar** i Home Assistant.                                                                    |
| `/health` och `/api/v1/health` | [Statusrapporten](#the-health-line) på en rad.                                                                                                                                                                                  |
| `/diag` och `/api/v1/diag`     | Diagnostikrapporten i ren text. Granska den innan du delar den.                                                                                                                                                                 |
| `/ui`                          | Socketanslutningen som panelens egna sidor använder. Den är inte ett skriptgränssnitt och kan ändras mellan versioner.                                                                                                          |

Håll panelens HTTP-tjänst på ett betrott nätverk och exponera den inte direkt mot internet. Se [säkerhetsreferensen](/sv/reference/security/).

Öppna inloggningslänken på sidan Konfigurera i ett privat webbläsarfönster så slipper du ange inloggningsuppgifterna för Home Assistant på panelen. Inloggningen måste leda tillbaka till samma paneladress inom tio minuter.

<a id="the-health-line"></a>

### Statusraden

| Fält                                 | Betydelse                                                                                                                                                                                                             |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` eller `connection_lost`. `connection_lost` innebär att anslutningen bröts utan meddelande om avstängning.                                                        |
| `ha_reason=<reason>`                 | Skickas alltid tillsammans med `ha` och har värdet `restart`, `host_reboot`, `core_update` eller `unknown`.                                                                                                           |
| `ha_net=<verdict>`                   | Uppmätt status för anslutningen till Home Assistant, antingen normal, varning eller allvarlig. Under de första tre minuterna efter att appen startat rapporteras endast `ha_net=settling`.                            |
| `ha_resp=<healthy\|warning\|severe>` | Hur snabbt Home Assistant svarar. Varning innebär att mer än 5 % av svaren, och minst två svar, tog över 250 ms. För allvarlig status gäller samma regel med gränsen 1 000 ms. Detta utlöser aldrig panelens varning. |
| `ha_net_p95=<ms>`                    | Den 95:e percentilen för svarstiden på WebSocket-kontroller, eller `-1` om ingen kontroll fått svar.                                                                                                                  |
| `ha_net_n=<count>`                   | Antal kontroller under mätperioden.                                                                                                                                                                                   |
| `ha_net_miss=<count>`                | Antal kontroller som inte fått svar.                                                                                                                                                                                  |
| `ha_net_age=<ms>`                    | Tid sedan den senaste kontrollen fick svar, eller `-1` om ingen fått svar.                                                                                                                                            |

Fälten `ha_net` och `ha_resp` visas när panelen har loggat in på Home Assistant och finns kvar medan den återansluter. De visas inte när inget på panelen behöver anslutningen eller när panelen har slutat försöka ansluta.

`ha_net` använder de sex senaste omgångarna med ICMP-ekoförfrågningar (ping), inklusive fördröjning och paketförlust. Om ping inte stöds eller aldrig har fått svar används i stället fem minuters WebSocket-kontroller:

- **Varning:** mer än 5 % uteblivna svar, med minst två missar.
- **Allvarligt:** två missar i följd.

Fel som Home Assistant själv orsakar, till exempel en omstart eller en upptagen server, räknas inte som förlust.

<a id="network-lines-in-the-diagnostics-report"></a>

### Nätverksrader i diagnostikrapporten

| Rad                                              | Betydelse                                                                                                                                                                                   |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                   | Bedömningarna för `ha_net` och `ha_resp`, utan Home Assistant-adress, nätverksnamn eller enskilda mätvärden.                                                                                |
| `[ha-path-probe]`                                | Pingresultatet. `state=unsupported` innebär att Android inte tillåter appen att pinga. `state=unproven` innebär att ingen pingförfrågan ännu har fått svar, vilket inte räknas som förlust. |
| `family=ipv4`, `family=ipv6` eller `family=none` | Ingår i `[ha-path-probe]` och anger adressfamiljen för anslutningen till Home Assistant. `none` betyder att adressfamiljen är okänd.                                                        |

<a id="the-rest-api-is-deprecated"></a>

## REST API fasas ut

REST API under `/api/v1` fasas ut. Om ett skript anropar panelen på dessa adresser använder du i stället panelens [entiteter och tjänster i Home Assistant](#automating-a-panel-from-home-assistant).

| Svar  | JSON `error`   | När                               |
| ----- | -------------- | --------------------------------- |
| `410` | `gone`         | Sökvägen har tagits ur bruk.      |
| `403` | `rest_api_off` | Inställningen **REST API** är av. |

Med panelappen 1.1 är **REST API** avstängt som standard när Panel Assistant 1.1 hanterar panelen. Status och diagnostik är fortfarande tillgängliga om respektive kontroll tillåter det. Detsamma gäller begäranden från själva panelen och de läsningar som Panel Assistant får göra.

När **REST API** är avstängt är de inbyggda sidorna skrivskyddade från andra enheter. Gör ändringar på själva panelen eller i sidofältet för Panel Assistant.

Om en återställning från en säkerhetskopia inte slutförs aktiveras **REST API**. Om återställningen slutförs behålls den aktuella inställningen. Se [Om en återställning inte slutförs](/sv/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Parkoppling och identifiering

Panelen annonserar `_ha-paneld._tcp.local.` i ditt nätverk med uppgifter om version, funktioner, rutt och visningsnamn. Diagnostiken varnar om annonsen försvinner och nya försök misslyckas.
