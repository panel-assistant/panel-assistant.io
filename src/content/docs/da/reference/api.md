---
title: Reference til styring og Home Assistant
description: Home Assistant-entiteter og -tjenester til automatisering af panelet, panelets egne sider og udfasningen af REST API'et.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatisér og overvåg et panel med dets entiteter og tjenester i Home Assistant. [REST API'et er under udfasning](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatisering af et panel fra Home Assistant

- **Afspil lyd eller en meddelelse.** Kald `media_player.play_media` på entiteten Medieafspiller med en URL eller mediekilde. Sæt `announce: true` for at afspille en meddelelse oven i det, der allerede afspilles.
- **Styr afspilningen.** Brug `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` og `media_player.volume_mute`.
- **Indstil lydstyrken.** Brug `media_player.volume_set` på et panel med højttaler. På et panel uden højttaler skal du bruge `number.set_value` på entiteten Lydstyrke af typen tal.
- **Styr skærmen og betjeningspanelet.** Brug lysentiteten Skærm, tekstentiteterne Navigér og Startbetjeningspanel og knappen Genindlæs betjeningspanelet. Åbn et betjeningspanel ved at kalde `text.set_value` på Navigér med stien til betjeningspanelet, f.eks. `/lovelace/cameras`.
- **Overvåg panelet.** Følg Status-sensoren og [diagnostiksensorerne](#diagnostic-sensors) i stedet for løbende at forespørge panelet fra et script.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Hvis du vil afspille på flere paneler, skal du angive hver Medieafspiller-entitet under `entity_id`.

En HTTPS-adresse til lyd kræver et certifikat, der matcher adressen, og som Android på panelet har tillid til. Et selvsigneret certifikat afvises, medmindre dets nøglecenter (CA) er installeret på panelet. Ukrypteret HTTP fungerer med betroede kilder på dit eget netværk.

Med Panel Assistant 1.1 og panelapp 1.1 har panelet også tillid til certifikatet fra din egen Home Assistant.

<a id="home-assistant-entities"></a>

## Home Assistant-entiteter

Et panel har ingen entiteter for hardware, som det ifølge enhedsprofilen mangler.

De fleste indstillingsentiteter er deaktiveret, når de oprettes. Aktivér dem, du vil bruge, på panelets enhedsside i Home Assistant. På panelets side Konfigurér kan du dele eller skjule mange sensormålinger.

Id'erne nedenfor gælder for Home Assistant på engelsk, og `<panel>` er panelets navn i Home Assistant. Hvis panelet er i et område, står områdets navn først. Tidligere tilføjede entiteter beholder deres id'er, så kontrollér et id, før du bruger det.

| Entitet                                                            | Funktion                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Tænder og slukker skærmen og indstiller lysstyrken (`0` til `255`) efter Home Assistants JSON-skema for lys. Afhængigt af profilen slukkes bagbelysningen, Android sættes i dvale (som på Meta Portal), eller skærmen dæmpes, når du slukker. Et panel i dvale med PIN-kode, mønster eller adgangskode skal muligvis låses op, når det vågner. En profil, der bruger adgangsvejen `keyevent`, dæmper i stedet skærmen på sådan et panel. |
| `light.<panel>_led`                                                | Panelets RGB-LED eller en LED, hvor kun lysstyrken kan justeres. Nogle paneler understøtter effekter.                                                                                                                                                                                                                                                                                                                                    |
| `light.<panel>_button_backlight`                                   | Bagbelysning af knapper med justerbar lysstyrke, hvis profilen angiver det.                                                                                                                                                                                                                                                                                                                                                              |
| `light.<panel>_button_led_1` til `button_led_4`                    | LED'er i knapperne, hvis profilen angiver dem.                                                                                                                                                                                                                                                                                                                                                                                           |
| `switch.<panel>_relay_1` til `relay_4`                             | Relæer, hvis profilen angiver dem.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `text.<panel>_navigate`                                            | Sender stien til et betjeningspanel til den aktive visningsmotor. Det kan være den indbyggede visningsmotor eller en separat betjeningspanelapp, som modtager stien som et dybt link.                                                                                                                                                                                                                                                    |
| `text.<panel>_home_dashboard`                                      | Stien, som handlinger bruger til at vende tilbage til startbetjeningspanelet.                                                                                                                                                                                                                                                                                                                                                            |
| `number.<panel>_volume`                                            | Lydstyrke for meddelelser fra `0` til `100` procent på Androids musikkanal. Bruges kun på paneler uden højttaler.                                                                                                                                                                                                                                                                                                                        |
| `event.<panel>_button`                                             | Hændelser fra fysiske knapper, hvis Androids tilgængelighedstjeneste er sat til at registrere tastetryk, eller profilen angiver en verificeret adgangsvej til knapperne.                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_illuminance`                                       | Omgivelseslys i lux fra en almindelig Android-lyssensor.                                                                                                                                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Målinger af indeklima fra en sensor, som Android stiller til rådighed.                                                                                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Erstatter de to ovenstående, hvis profilen angiver en indbygget klimasensor.                                                                                                                                                                                                                                                                                                                                                             |
| `binary_sensor.<panel>_proximity`                                  | Registrerer tilstedeværelse ud fra kalibrerede værdier for nær og fjern. Tilstanden er ukendt, indtil panelets kalibrering er pålidelig.                                                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_proximity_level`                                   | Nærhed fra `0` (kalibreret fjernværdi) til `100` (kalibreret nærværdi).                                                                                                                                                                                                                                                                                                                                                                  |
| `sensor.<panel>_zigbee_gateway_health`                             | Gatewayens tilstand og diagnostikattributter med følsomme oplysninger fjernet på paneler med Zigbee.                                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_storage_health`                                    | Lagerets og SQLites tilstand med attributter for ledig plads, databasevækst og integritet.                                                                                                                                                                                                                                                                                                                                               |
| `camera.<panel>_camera`                                            | Direkte visning og stillbilleder via RTSP. Slået fra som standard. Aktivering fra Home Assistant kræver godkendelse på panelet. Deaktivering gør ikke. Kræver kameratilladelse i Android og en fungerende indikator for, at kameraet er i brug.                                                                                                                                                                                          |
| `button.<panel>_reload_dashboard`                                  | Genindlæser den indbyggede visningsmotor eller genstarter den valgte betjeningspanelapp.                                                                                                                                                                                                                                                                                                                                                 |
| `button.<panel>_reboot`                                            | Genstarter panelet, hvis appen har en adgangsvej med særlige rettigheder. Appen afviser genstart på et panel med PIN-kode, mønster eller adgangskode, da den først ville kunne starte igen, når nogen havde låst panelet op.                                                                                                                                                                                                             |
| `media_player.<panel>_media_player`                                | Panelets højttaler. Kan afspille lyd og meddelelser, sætte afspilningen på pause, genoptage eller stoppe den, indstille lydstyrken og slå lyden fra.                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_status`                                            | Tilstanden, som er beskrevet nedenfor. Attributter: `reachable`, `connected`, `build`, `config_hash` og `home_assistant_state`.                                                                                                                                                                                                                                                                                                          |
| `assist_satellite.<panel>`                                         | [Stemmeassistenten](/da/manage/voice-assistant/) på et panel med mikrofon. Entiteten er deaktiveret, mens stemmeassistenten er slået fra. Hvis du aktiverer entiteten, mens panelet er tilsluttet, slås stemmeassistenten til. Hvis du selv deaktiverer entiteten, forbliver den deaktiveret, indtil du aktiverer den igen.                                                                                                              |

<a id="status-values"></a>

### Statusværdier

- `online`
- `connected`: Sessionen er aktiv, men panelets gemte adresse svarer ikke.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: Logget ind på en anden Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: Fra Panel Assistant 1.1 angiver dette, at panelet ikke har tillid til Home Assistants certifikat.

<a id="diagnostic-sensors"></a>

### Diagnostiksensorer

Disse sensorer er deaktiveret, når de oprettes. Aktivér en sensor på panelets enhedsside i Home Assistant. Vælg derefter ikonet ud for den på panelets side Konfigurér for at dele dens målinger.

De omfatter:

- Tidspunkt for seneste opstart
- CPU-forbrug, hukommelsesforbrug og SoC-temperatur
- IP-adresse, Wi-Fi-netværk, Wi-Fi-signalstyrke og Wi-Fi-udfald (24 t.)

Panel Assistant 1.1 tilføjer sammen med panelappen 1.1 yderligere to. Deres ikoner findes under **Diagnostik** på siden Konfigurér, når de avancerede indstillinger vises.

- **Appens starttidspunkt** ændres, hver gang panelappen starter. Hvis **Tidspunkt for seneste opstart** er uændret, har Android kørt uafbrudt.
- **Årsag til seneste appstop** kræver Android 11 eller nyere. Den kan vise **Nedbrud**, **For lidt hukommelse** eller **Svarer ikke** og på Android 14 eller nyere også **Appopdatering**. **Ukendt** betyder, at registreringen mangler, er tvetydig eller ikke svarer til en kendt årsag.

<a id="added-in-panel-assistant-11"></a>

### Tilføjet i Panel Assistant 1.1

Disse entiteter kræver også panelapp 1.1.

| Entitet                                                                              | Funktion                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Slå mikrofonen fra**                                                               | En kontakt på paneler med mikrofon. Publiceres som standard. Se [Stemmeassistent](/da/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                         |
| **Støjniveau i rummet**                                                              | En sensor, der publiceres som standard. Rapporterer kun, når **Sensor til støjniveau i rummet** er slået til.                                                                                                                                                                                                                                                                                                    |
| **Sensor til støjniveau i rummet**, **Adaptiv lydstyrke for stemmesvar**             | Kontakter, der er deaktiveret, når de oprettes.                                                                                                                                                                                                                                                                                                                                                                  |
| **Adaptiv lydstyrke i et stille rum**                                                | En entitet af typen tal, der er deaktiveret, når den oprettes.                                                                                                                                                                                                                                                                                                                                                   |
| **Batteriniveau**, **Batteristatus**, **Batteritemperatur**, **Batteriets tilstand** | Sensorer, der kun findes på paneler med et rigtigt batteri.                                                                                                                                                                                                                                                                                                                                                      |
| **Ekstern strøm tilsluttet**                                                         | En binær sensor, der kun findes på paneler med et rigtigt batteri.                                                                                                                                                                                                                                                                                                                                               |
| **Ledig lagerplads på panelet**                                                      | En diagnostiksensor for ledig plads på panelets datalager. Attributterne viser, hvad der bruger pladsen.                                                                                                                                                                                                                                                                                                         |
| **Skrevet til lageret pr. dag**                                                      | En diagnosesensor, der viser, hvor mange MiB panelet har skrevet til sit lager i det seneste døgn. Vises efter et døgn og kun på paneler, der kan rapportere dette. Se [Skrivninger til panelets lager](/da/home-assistant/repairs/#panel-storage-writes).                                                                                                                                                       |
| **Identificér**                                                                      | En knap, der kortvarigt viser panelets navn på fuld skærm og får LED'en til at blinke. Berør skærmen for at stoppe identifikationen.                                                                                                                                                                                                                                                                             |
| **Gestus**                                                                           | En hændelsesentitet for gestus, der udløser handlinger i Home Assistant. Se [den indbyggede visningsmotor](/da/manage/built-in-renderer/).                                                                                                                                                                                                                                                                       |
| **Bluetooth-proxy**                                                                  | En kontakt, der oprettes deaktiveret og som standard er slået fra. Den findes også på siden Konfigurér. Videresender de Bluetooth-annoncer, panelet modtager, til Home Assistants Bluetooth-integration. Fra 1.1.0-rc2 kan Home Assistant også oprette forbindelse til enheder i nærheden af panelet, undtagen dem, der først skal parres. Scanneren fjernes, hvis du slår funktionen fra eller fjerner panelet. |
| **Skjul Android-systemlinjer**                                                       | En konfigurationskontakt, der er deaktiveret, når den oprettes.                                                                                                                                                                                                                                                                                                                                                  |
| **Forsinkelse efter sidste berøring**                                                | En konfigurationsentitet af typen tal med en værdi i sekunder. Den er deaktiveret, når den oprettes.                                                                                                                                                                                                                                                                                                             |
| **Skærmbillede**, **Aktuel side**                                                    | Fra 1.1.0-rc2 et kamera med et billede af panelets skærm og en sensor, der viser den åbne side i betjeningspanelet. Begge oprettes deaktiverede. Alle, der kan se Skærmbillede, kan se panelets skærm.                                                                                                                                                                                                           |
| **Zoom på betjeningspanelet**, **Maksimal automatisk lysstyrke**                     | Fra 1.1.0-rc2 talværdier i procent til konfiguration. Begge oprettes deaktiverede. Indstillingen for lysstyrke kræver en lyssensor, som Automatisk lysstyrke kan regulere efter.                                                                                                                                                                                                                                 |
| **Genstart betjeningspanelappen**                                                    | Fra 1.1.0-rc2 en knap, der oprettes deaktiveret. Se [hvad den kræver](/da/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                           |

<a id="the-panels-own-pages-and-endpoints"></a>

## Panelets egne sider og slutpunkter

Vælg **Besøg** på panelets enhedsside i Home Assistant for at åbne panelet i sidepanelet. Hvis Home Assistant ikke kan nå panelet, fører **Besøg** til panelets egen adresse.

Du kan også indtaste panelets adresse i en browser, f.eks. `http://<panel>:8888/`. Standardporten er `8888`.

| Sti                           | Formål                                                                                                                                                                                                                             |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Status, funktioner, diagnostik og forhåndsvisning af betjeningspanelet. Enhedens `configuration_url` peger kun hertil, når Home Assistant ikke kan nå panelet.                                                                     |
| `/setup`                      | Trin ved første opsætning og nulstilling: identitet, forbindelse, visningsmotor, startbetjeningspanel og entitetsfilter.                                                                                                           |
| `/configure`                  | Indstillinger for visningsmotor og paneladfærd.                                                                                                                                                                                    |
| `/profiles`                   | I panelapp 1.0 kan du vælge, gennemgå og skrive enhedsprofiler i YAML. I panelapp 1.1 får en direkte anmodning, der når siden, svaret `404`. I Panel Assistant 1.1 skal du bruge **Alle paneler** → **Profiler** i Home Assistant. |
| `/entities`                   | Indlæring af entiteter, regler og tilsidesættelser i den indbyggede visningsmotor. Returnerer `410`, når Panel Assistant 1.1 administrerer filteret. Brug **Alle paneler** → **Entitetsfilter** i Home Assistant.                  |
| `/install`                    | Software, sikkerhedskopiering, gendannelse og vedligeholdelse.                                                                                                                                                                     |
| `/logs`                       | I panelapp 1.0 vises appens logfiler i realtid med følsomme oplysninger fjernet. I Panel Assistant 1.1 skal du bruge **Alle paneler** → **Logfiler** i Home Assistant.                                                             |
| `/health` og `/api/v1/health` | [Statusrapporten](#the-health-line) på én linje.                                                                                                                                                                                   |
| `/diag` og `/api/v1/diag`     | Diagnostikrapporten som almindelig tekst. Gennemgå den, før du deler den.                                                                                                                                                          |
| `/ui`                         | Den socket, som panelets egne sider bruger. Den er ikke en grænseflade til scripts og kan ændre sig mellem versioner.                                                                                                              |

Hold panelets HTTP-tjeneste på et betroet netværk, og eksponér den ikke direkte på internettet. Se [sikkerhedsreferencen](/da/reference/security/).

Åbn loginlinket fra siden Konfigurér i et privat browservindue for at undgå at indtaste dine loginoplysninger til Home Assistant på panelet. Login skal føre tilbage til den samme paneladresse inden for ti minutter.

<a id="the-health-line"></a>

### Statuslinjen

| Felt                                 | Betydning                                                                                                                                                                                                            |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` eller `connection_lost`. `connection_lost` betyder, at forbindelsen blev afbrudt uden en besked om nedlukning.                                                  |
| `ha_reason=<reason>`                 | Sendes altid sammen med `ha`: `restart`, `host_reboot`, `core_update` eller `unknown`.                                                                                                                               |
| `ha_net=<verdict>`                   | Den målte forbindelse til Home Assistant: normal, advarsel eller alvorlig. I de første tre minutter efter appens opstart rapporteres kun `ha_net=settling`.                                                          |
| `ha_resp=<healthy\|warning\|severe>` | Hvor hurtigt Home Assistant svarer. Advarsel betyder, at mere end 5 % af svarene og mindst to svar tog over 250 ms. For alvorlig status gælder samme regel ved 1.000 ms. Feltet udløser aldrig advarslen på panelet. |
| `ha_net_p95=<ms>`                    | 95-percentilen for svartiden på WebSocket-forespørgsler eller `-1`, hvis ingen har fået svar.                                                                                                                        |
| `ha_net_n=<count>`                   | Antal forespørgsler i måleperioden.                                                                                                                                                                                  |
| `ha_net_miss=<count>`                | Antal ubesvarede forespørgsler.                                                                                                                                                                                      |
| `ha_net_age=<ms>`                    | Tid siden seneste besvarede forespørgsel eller `-1`, hvis ingen har fået svar.                                                                                                                                       |

Felterne `ha_net` og `ha_resp` vises, når panelet er logget ind på Home Assistant, og bliver stående, mens panelet forsøger at genetablere forbindelsen. De vises ikke, når intet på panelet har brug for forbindelsen, eller panelet har opgivet at oprette den.

`ha_net` bruger de seks seneste serier af ICMP-ekkoforespørgsler (ping), herunder forsinkelse og pakketab. Hvis ping ikke understøttes eller aldrig har fået svar, bruges i stedet WebSocket-forespørgsler over fem minutter:

- **Advarsel:** Mere end 5 % af forespørgslerne er ubesvarede, og mindst to svar mangler.
- **Alvorlig:** To ubesvarede forespørgsler i træk.

Fejl, som Home Assistant selv forårsager, f.eks. ved genstart eller en optaget server, tæller ikke som pakketab.

<a id="network-lines-in-the-diagnostics-report"></a>

### Netværkslinjer i diagnostikrapporten

| Linje                                            | Betydning                                                                                                                                                                                          |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                   | Vurderingerne `ha_net` og `ha_resp` uden Home Assistants adresse, netværkets navn eller enkeltmålinger.                                                                                            |
| `[ha-path-probe]`                                | Pingresultatet. `state=unsupported` betyder, at Android ikke tillader appen at sende ping. `state=unproven` betyder, at ingen pingforespørgsler endnu har fået svar. Det tæller ikke som pakketab. |
| `family=ipv4`, `family=ipv6` eller `family=none` | En del af `[ha-path-probe]`, der angiver adressefamilien for forbindelsen til Home Assistant. `none` betyder ukendt.                                                                               |

<a id="the-rest-api-is-deprecated"></a>

## REST API'et er under udfasning

REST API'et under `/api/v1` er under udfasning. Hvis et script kalder panelet på disse adresser, skal du i stedet bruge panelets [entiteter og tjenester i Home Assistant](#automating-a-panel-from-home-assistant).

| Svar  | JSON `error`   | Hvornår                                  |
| ----- | -------------- | ---------------------------------------- |
| `410` | `gone`         | Stien er taget ud af brug.               |
| `403` | `rest_api_off` | Indstillingen **REST API** er slået fra. |

Med panelapp 1.1 slås **REST API** fra som standard, når Panel Assistant 1.1 administrerer panelet. Status og diagnostik er fortsat tilgængelige med deres egne kontroller. Det samme gælder anmodninger fra selve panelet og de læsninger, som Panel Assistant har tilladelse til at udføre.

Når **REST API** er slået fra, har du kun læseadgang til de indbyggede sider fra andre enheder. Foretag ændringer på selve panelet eller i Panel Assistant-sidepanelet.

Hvis en gendannelse fra en sikkerhedskopi ikke gennemføres, slås **REST API** til. En gennemført gendannelse bevarer den aktuelle indstilling. Se [Hvis en gendannelse ikke gennemføres](/da/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Parring og opdagelse

Panelet annoncerer `_ha-paneld._tcp.local.` på dit netværk med sin version, sine funktioner, sin rute og sit visningsnavn. Diagnostikken advarer, hvis annonceringen forsvinder, og nye forsøg mislykkes.
