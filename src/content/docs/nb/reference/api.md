---
title: Referanse for betjening og Home Assistant
description: Home Assistant-entitetene og tjenestene som automatiserer panelet, panelets egne sider og utfasing av REST-API-et.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatiser og overvåk panelet med entitetene og tjenestene i Home Assistant. [REST-API-et fases ut](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatiser panelet fra Home Assistant

- **Spill av lyd eller les opp en melding.** Kall `media_player.play_media` på entiteten Mediespiller med en URL eller mediekilde. Sett `announce: true` for å lese opp en melding over lyden som allerede spilles.
- **Styr avspillingen.** Bruk `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` og `media_player.volume_mute`.
- **Juster volumet.** På et panel med høyttaler bruker du `media_player.volume_set`. På et panel uten høyttaler bruker du `number.set_value` på tallentiteten Volum.
- **Styr skjerm og dashbord.** Bruk lysentiteten Skjerm, tekstentitetene Naviger og Startdashbord og knappen Last dashbordet på nytt. For å åpne et dashbord kaller du `text.set_value` på Naviger med stien til dashbordet, for eksempel `/lovelace/cameras`.
- **Overvåk panelet.** Følg med på sensoren Status og [diagnostikksensorene](#diagnostic-sensors) i stedet for å hente status fra panelet regelmessig med et skript.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

For å spille av på flere paneler fører du opp hver Mediespiller-entitet under `entity_id`.

En HTTPS-adresse for lyd krever et sertifikat som samsvarer med adressen, og som Android på panelet stoler på. Et selvsignert sertifikat avvises med mindre den tilhørende sertifikatutstederen (CA) er installert på panelet. Ukryptert HTTP fungerer for klarerte kilder på ditt eget nettverk.

Med Panel Assistant 1.1 og panelapp 1.1 stoler panelet også på sertifikatet til din egen Home Assistant-instans.

<a id="home-assistant-entities"></a>

## Home Assistant-entiteter

Panelet har ingen entiteter for maskinvare som enhetsprofilen angir at det mangler.

De fleste innstillingsentitetene opprettes deaktivert. Aktiver dem du vil bruke, på enhetssiden for panelet i Home Assistant. Du kan dele eller skjule mange sensormålinger på siden Konfigurer på panelet.

ID-ene nedenfor gjelder Home Assistant på engelsk, og `<panel>` er panelets navn der. Hvis panelet er i et område, står områdenavnet først. Entiteter som er lagt til tidligere, beholder ID-ene sine, så sjekk ID-en før du bruker den.

| Entitet                                                            | Virkemåte                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `light.<panel>_screen`                                             | Slår skjermen av og på og styrer lysstyrken med Home Assistants JSON-lysskjema og en verdi fra `0` til `255`. Avhengig av profilen vil av-funksjonen slå av baklyset, sette Android i hvilemodus (som på Meta Portal) eller dempe skjermen. Et panel med PIN-kode, mønster eller passord må kanskje låses opp når det våkner fra hvilemodus. En profil som bruker `keyevent`, demper i stedet skjermen på slike paneler. |
| `light.<panel>_led`                                                | Panelets RGB-LED eller LED med bare justerbar lysstyrke. Noen paneler støtter også effekter.                                                                                                                                                                                                                                                                                                                             |
| `light.<panel>_button_backlight`                                   | Knappenes baklys med justerbar lysstyrke når profilen angir det.                                                                                                                                                                                                                                                                                                                                                         |
| `light.<panel>_button_led_1` til `button_led_4`                    | LED-lys på knappene når profilen angir dem.                                                                                                                                                                                                                                                                                                                                                                              |
| `switch.<panel>_relay_1` til `relay_4`                             | Releer når profilen angir dem.                                                                                                                                                                                                                                                                                                                                                                                           |
| `text.<panel>_navigate`                                            | Sender en dashbordsti til den aktive visningen, enten den innebygde visningen eller en separat dashbordapp som mottar stien som en dyplenke.                                                                                                                                                                                                                                                                             |
| `text.<panel>_home_dashboard`                                      | Stien som brukes av handlinger som går tilbake til startdashbordet.                                                                                                                                                                                                                                                                                                                                                      |
| `number.<panel>_volume`                                            | Volum for talemeldinger fra `0` til `100` prosent på Androids musikkstrøm, bare på paneler uten høyttaler.                                                                                                                                                                                                                                                                                                               |
| `event.<panel>_button`                                             | Hendelser fra fysiske knapper når registrering via Androids tilgjengelighetstjeneste er slått på eller profilen angir en verifisert knappeinngang.                                                                                                                                                                                                                                                                       |
| `sensor.<panel>_illuminance`                                       | Omgivelseslys i lux fra en standard Android-lyssensor.                                                                                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Klimamålinger fra en sensor som Android gjør tilgjengelig.                                                                                                                                                                                                                                                                                                                                                               |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Erstatter de to ovenfor hvis profilen angir en innebygd klimasensor.                                                                                                                                                                                                                                                                                                                                                     |
| `binary_sensor.<panel>_proximity`                                  | Kalibrert tilstedeværelse med tilstandene nær og fjern. Tilstanden er ukjent til panelets kalibrering er pålitelig.                                                                                                                                                                                                                                                                                                      |
| `sensor.<panel>_proximity_level`                                   | Nærhet fra `0` (kalibrert som fjern) til `100` (kalibrert som nær).                                                                                                                                                                                                                                                                                                                                                      |
| `sensor.<panel>_zigbee_gateway_health`                             | Gatewayens tilstand og sladdede diagnostikkattributter på paneler med Zigbee-støtte.                                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_storage_health`                                    | Tilstand for lagring og SQLite med attributter for ledig plass, databasevekst og integritet.                                                                                                                                                                                                                                                                                                                             |
| `camera.<panel>_camera`                                            | Direktesendt bilde og stillbilder via RTSP. Av som standard. Aktivering fra Home Assistant må godkjennes på panelet. Deaktivering trenger ingen godkjenning. Krever kameratillatelse i Android og en fungerende indikator for kamerabruk.                                                                                                                                                                                |
| `button.<panel>_reload_dashboard`                                  | Laster den innebygde visningen på nytt eller starter den valgte dashbordappen på nytt.                                                                                                                                                                                                                                                                                                                                   |
| `button.<panel>_reboot`                                            | Starter panelet på nytt der appen har privilegert tilgang til omstart. Appen avviser omstart på paneler med PIN-kode, mønster eller passord fordi den ikke kunne ha startet igjen før noen låste opp panelet.                                                                                                                                                                                                            |
| `media_player.<panel>_media_player`                                | Panelets høyttaler. Spill av, les opp meldinger, sett på pause, fortsett, stopp og juster eller demp volumet.                                                                                                                                                                                                                                                                                                            |
| `sensor.<panel>_status`                                            | Tilstanden, som beskrevet nedenfor. Attributtene er `reachable`, `connected`, `build`, `config_hash` og `home_assistant_state`.                                                                                                                                                                                                                                                                                          |
| `assist_satellite.<panel>`                                         | [Stemmeassistenten](/nb/manage/voice-assistant/) på paneler med mikrofon. Entiteten er deaktivert mens stemmeassistenten er av. Aktiverer du entiteten mens panelet er tilkoblet, slås stemmeassistenten på. Hvis du selv deaktiverer entiteten, forblir den deaktivert til du aktiverer den igjen.                                                                                                                      |

<a id="status-values"></a>

### Statusverdier

- `online`
- `connected`: Økten er aktiv, men panelets lagrede adresse svarer ikke.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: Logget på en annen Home Assistant-instans.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: Fra og med Panel Assistant 1.1 betyr dette at panelet ikke stoler på sertifikatet til Home Assistant.

<a id="diagnostic-sensors"></a>

### Diagnostikksensorer

Disse opprettes deaktivert. Aktiver en sensor på enhetssiden for panelet i Home Assistant. Velg deretter ikonet ved siden av sensoren på siden Konfigurer på panelet for å dele målingene.

Sensorene omfatter blant annet:

- Tidspunkt for siste oppstart
- CPU-bruk, minnebruk og SoC-temperatur
- IP-adresse, Wi-Fi-nettverk, Wi-Fi-signalstyrke og Wi-Fi-utfall (24 t)

Panel Assistant 1.1 med panelappen 1.1 legger til to til. Ikonene finner du under **Diagnostikk** på siden Konfigurer når avanserte innstillinger vises.

- **Appens starttidspunkt** endres hver gang panelappen starter. Hvis **Tidspunkt for siste oppstart** er uendret, har Android kjørt hele tiden.
- **Årsak til at appen sist ble avsluttet** krever Android 11 eller nyere. Den kan vise **Krasj**, **Lite minne** eller **Svarer ikke**, og på Android 14 eller nyere også **Appoppdatering**. **Ukjent** betyr at oppføringen mangler, er tvetydig eller ikke samsvarer med noen av årsakene.

<a id="added-in-panel-assistant-11"></a>

### Nytt i Panel Assistant 1.1

Disse entitetene krever også panelapp 1.1.

| Entitet                                                                        | Virkemåte                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Demp mikrofonen**                                                            | En bryter som publiseres som standard på paneler med mikrofon. Se [Stemmeassistent](/nb/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                  |
| **Støynivå i rommet**                                                          | En sensor som publiseres som standard. Rapporterer bare når **Støysensor for rommet** er på.                                                                                                                                                                                                                                                                                                |
| **Støysensor for rommet**, **Adaptivt talevolum**                              | Brytere som opprettes deaktivert.                                                                                                                                                                                                                                                                                                                                                           |
| **Adaptivt volum i et stille rom**                                             | En tallentitet som opprettes deaktivert.                                                                                                                                                                                                                                                                                                                                                    |
| **Batterinivå**, **Batteristatus**, **Batteritemperatur**, **Batteritilstand** | Sensorer som bare finnes på paneler med et ekte batteri.                                                                                                                                                                                                                                                                                                                                    |
| **Ekstern strøm tilkoblet**                                                    | En binær sensor som bare finnes på paneler med et ekte batteri.                                                                                                                                                                                                                                                                                                                             |
| **Ledig lagringsplass på panelet**                                             | En diagnostikksensor for ledig plass på panelets datalager. Attributtene viser hva som opptar plassen.                                                                                                                                                                                                                                                                                      |
| **Skrevet til lagringen per dag**                                              | En diagnosesensor som viser hvor mye panelet har skrevet til lagringsmediet det siste døgnet, i MiB. Vises etter ett døgn, bare på paneler som kan rapportere dette. Se [Skriving til panelets lagringsmedium](/nb/home-assistant/repairs/#panel-storage-writes).                                                                                                                           |
| **Identifiser**                                                                | En knapp som kort viser panelets navn i fullskjerm og får LED-en til å blinke. Berør panelet for å stoppe visningen.                                                                                                                                                                                                                                                                        |
| **Gest**                                                                       | En hendelsesentitet for gester som utløser handlinger i Home Assistant. Se [den innebygde visningen](/nb/manage/built-in-renderer/).                                                                                                                                                                                                                                                        |
| **Bluetooth-proxy**                                                            | En bryter som opprettes deaktivert og er av som standard. Den finnes også på siden Konfigurer. Videresender Bluetooth-annonsene panelet mottar, til Bluetooth-integrasjonen i Home Assistant. Fra og med 1.1.0-rc2 kan Home Assistant også koble til enheter i nærheten av panelet, unntatt enheter som må pares først. Skanneren fjernes hvis du slår av funksjonen eller fjerner panelet. |
| **Skjul systemlinjer i Android**                                               | En konfigurasjonsbryter som opprettes deaktivert.                                                                                                                                                                                                                                                                                                                                           |
| **Forsinkelse ved inaktivitet etter berøring**                                 | En tallentitet for konfigurasjon som angir forsinkelsen i sekunder. Opprettes deaktivert.                                                                                                                                                                                                                                                                                                   |
| **Skjermbilde**, **Gjeldende side**                                            | Fra og med 1.1.0-rc2 får du et kamera som viser et bilde av panelets skjerm, og en sensor som viser hvilken dashbordside som er åpen. Begge opprettes deaktivert. Alle som kan se Skjermbilde, kan se panelets skjerm.                                                                                                                                                                      |
| **Zoom på dashbordet**, **Maksimal automatisk lysstyrke**                      | Fra og med 1.1.0-rc2 får du to tallinnstillinger i prosent. Begge opprettes deaktivert. Lysstyrkeinnstillingen krever en lyssensor som Automatisk lysstyrke kan følge.                                                                                                                                                                                                                      |
| **Start dashbordappen på nytt**                                                | Fra og med 1.1.0-rc2 får du en knapp som opprettes deaktivert. Se [hva som kreves](/nb/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                         |

<a id="the-panels-own-pages-and-endpoints"></a>

## Panelets egne sider og endepunkter

Velg **Besøk** på enhetssiden for panelet i Home Assistant for å åpne panelet i sidefeltet. Hvis Home Assistant ikke får kontakt med panelet, peker **Besøk** til panelets egen adresse.

Du kan også skrive inn panelets adresse i en nettleser, for eksempel `http://<panel>:8888/`. Standardporten er `8888`.

| Sti                           | Formål                                                                                                                                                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Status, funksjoner, diagnostikk og forhåndsvisning av dashbordet. Enhetens `configuration_url` peker bare hit når Home Assistant ikke får kontakt med panelet.                                                                   |
| `/setup`                      | Trinn for førstegangsoppsett og tilbakestilling med valg for identitet, tilkobling, visning, startdashbord og entitetsfilter.                                                                                                    |
| `/configure`                  | Innstillinger for visning og panelatferd.                                                                                                                                                                                        |
| `/profiles`                   | I panelapp 1.0 kan du velge og undersøke enhetsprofiler og skrive YAML. I panelapp 1.1 får en direkte forespørsel som når siden, svaret `404`. I Panel Assistant 1.1 bruker du **Alle paneler** → **Profiler** i Home Assistant. |
| `/entities`                   | Entitetslæring, regler og overstyringer for den innebygde visningen. Returnerer `410` når Panel Assistant 1.1 administrerer filteret. Bruk **Alle paneler** → **Entitetsfilter** i Home Assistant.                               |
| `/install`                    | Programvare, sikkerhetskopiering, gjenoppretting og vedlikehold.                                                                                                                                                                 |
| `/logs`                       | Sladdede applogger i sanntid i panelapp 1.0. I Panel Assistant 1.1 bruker du **Alle paneler** → **Logger** i Home Assistant.                                                                                                     |
| `/health` og `/api/v1/health` | [Statusrapporten](#the-health-line) på én linje.                                                                                                                                                                                 |
| `/diag` og `/api/v1/diag`     | Diagnostikkrapporten i ren tekst. Se gjennom den før du deler den.                                                                                                                                                               |
| `/ui`                         | Socketen som panelets egne sider bruker. Den er ikke et skriptgrensesnitt og kan endres mellom utgivelser.                                                                                                                       |

Hold panelets HTTP-tjeneste på et nettverk du stoler på, og ikke eksponer den direkte mot internett. Se [sikkerhetsreferansen](/nb/reference/security/).

Åpne påloggingslenken på siden Konfigurer i et privat nettleservindu for å slippe å skrive inn påloggingsinformasjonen for Home Assistant på panelet. Påloggingen må føre tilbake til samme paneladresse innen ti minutter.

<a id="the-health-line"></a>

### Statuslinjen

| Felt                                 | Betydning                                                                                                                                                                                          |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` eller `connection_lost`. `connection_lost` betyr at forbindelsen ble brutt uten varsel om avslutning.                                         |
| `ha_reason=<reason>`                 | Sendes alltid sammen med `ha` og har verdien `restart`, `host_reboot`, `core_update` eller `unknown`.                                                                                              |
| `ha_net=<verdict>`                   | Målt tilstand for forbindelsen til Home Assistant, enten normal, advarsel eller alvorlig. De første tre minuttene etter at appen starter, rapporteres bare `ha_net=settling`.                      |
| `ha_resp=<healthy\|warning\|severe>` | Hvor raskt Home Assistant svarer. Advarsel betyr at mer enn 5 % av svarene, og minst to svar, tok over 250 ms. Alvorlig status følger samme regel med 1 000 ms. Dette utløser aldri panelvarselet. |
| `ha_net_p95=<ms>`                    | 95. persentil for tur-retur-tiden til WebSocket-testene, eller `-1` hvis ingen har fått svar.                                                                                                      |
| `ha_net_n=<count>`                   | Antall tester i tidsvinduet.                                                                                                                                                                       |
| `ha_net_miss=<count>`                | Antall ubesvarte tester.                                                                                                                                                                           |
| `ha_net_age=<ms>`                    | Tid siden siste test som fikk svar, eller `-1` hvis ingen har fått svar.                                                                                                                           |

Feltene `ha_net` og `ha_resp` vises når panelet har logget på Home Assistant, og forblir synlige mens panelet prøver å koble til igjen. De vises ikke når ingen funksjoner på panelet trenger forbindelsen, eller når panelet har gitt opp å koble til.

`ha_net` bruker de seks siste seriene med ICMP-ekkotester (ping), inkludert forsinkelse og pakketap. Hvis ping ikke støttes eller aldri har fått svar, brukes i stedet WebSocket-tester over fem minutter:

- **Advarsel:** Mer enn 5 % ubesvarte tester, med minst to uteblitte svar.
- **Alvorlig:** To uteblitte svar på rad.

Feil som skyldes Home Assistant, for eksempel en omstart eller en opptatt server, regnes ikke som pakketap.

<a id="network-lines-in-the-diagnostics-report"></a>

### Nettverkslinjer i diagnostikkrapporten

| Linje                                            | Betydning                                                                                                                                                                       |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                   | Vurderingene fra `ha_net` og `ha_resp`, uten Home Assistant-adressen, nettverksnavnet eller enkeltmålinger.                                                                     |
| `[ha-path-probe]`                                | Pingresultatet. `state=unsupported` betyr at Android ikke tillater appen å sende ping. `state=unproven` betyr at ingen ping har fått svar ennå. Dette regnes ikke som pakketap. |
| `family=ipv4`, `family=ipv6` eller `family=none` | Del av `[ha-path-probe]` som viser adressefamilien for forbindelsen til Home Assistant. `none` betyr ukjent.                                                                    |

<a id="the-rest-api-is-deprecated"></a>

## REST-API-et fases ut

REST-API-et under `/api/v1` fases ut. Hvis et skript sender forespørsler til panelet på disse adressene, bruker du i stedet panelets [Home Assistant-entiteter og -tjenester](#automating-a-panel-from-home-assistant).

| Svar  | JSON-feltet `error` | Når                               |
| ----- | ------------------- | --------------------------------- |
| `410` | `gone`              | Stien er tatt ut av bruk.         |
| `403` | `rest_api_off`      | Innstillingen **REST API** er av. |

Med panelapp 1.1 er **REST API** slått av som standard når Panel Assistant 1.1 administrerer panelet. Status og diagnostikk er fortsatt tilgjengelige med egne kontroller. Det samme gjelder forespørsler fra selve panelet og lesinger som Panel Assistant har tillatelse til å utføre.

Når **REST API** er av, har du bare lesetilgang til de innebygde sidene fra andre enheter. Gjør endringer på selve panelet eller i sidefeltet i Panel Assistant.

Hvis gjenoppretting fra en sikkerhetskopi ikke fullføres, slås **REST API** på. En fullført gjenoppretting beholder den gjeldende innstillingen. Se [Hvis en gjenoppretting ikke fullføres](/nb/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Paring og oppdagelse

Panelet annonserer `_ha-paneld._tcp.local.` på nettverket ditt med versjon, funksjoner, rute og visningsnavn. Diagnostikken varsler hvis annonseringen forsvinner og nye forsøk mislykkes.
