---
title: Referanse for betjening og Home Assistant
description: Home Assistant-entitetene og tjenestene som automatiserer panelet, panelets egne sider og utfasing av REST API-et.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Bruk Home Assistant til å automatisere og overvåke panelet. Panel Assistant publiserer hvert panel som en enhet med entiteter og tjenester som automatiseringer og dashbord kan bruke. Her finner du entitetene, panelets egne sider og endepunkter og status for REST API-et.

<a id="home-assistant-entities"></a>

## Home Assistant-entiteter

Entiteter som støttes, vises i Home Assistant uten YAML. Entitets-ID-ene følger som standard mønstrene nedenfor, der `<panel>` er den konfigurerte panel-ID-en. Entiteter knyttet til maskinvare utelates når den aktive enhetsprofilen angir at funksjonen mangler. Valgfrie innstillings- og diagnostikkentiteter kan vises eller skjules enkeltvis på siden **Konfigurer** (<span lang="en">**Configure**</span> i 1.0).

| Entitet                                                  | Virkemåte                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                   | Slår skjermen av og på og styrer lysstyrken med Home Assistants JSON-lysskjema og en verdi fra `0` til `255`. Av følger den aktive profilen. Baklyset slås fysisk av der panelet støtter det. Android settes i hvilemodus der en `keyevent`-metode er verifisert. Ellers dempes lysstyrken på en trygg måte. Hvilemodus brukes ikke på paneler beskyttet med PIN-kode, mønster eller passord. |
| `light.<panel>_led`                                      | Panelets RGB-LED eller LED med bare lysstyrkestyring, avhengig av tilgjengelig styringsmekanisme. Støttede mekanismer gir også effekter.                                                                                                                                                                                                                                                      |
| `light.<panel>_buttons`                                  | Knappenes baklys med justerbar lysstyrke når den aktive profilen angir det.                                                                                                                                                                                                                                                                                                                   |
| `light.<panel>_button_led1` til `button_led4`            | Individuelt styrte knappelys når den aktive profilen angir dem.                                                                                                                                                                                                                                                                                                                               |
| `switch.<panel>_relay1` til `relay4`                     | Maskinvarereleer når den aktive profilen angir dem.                                                                                                                                                                                                                                                                                                                                           |
| `text.<panel>_navigate`                                  | Sender en dashbordsti til den aktive visningen. Den innebygde visningen navigerer i samme prosess. En ekstern visning får en dyplenke.                                                                                                                                                                                                                                                        |
| `text.<panel>_home_dashboard`                            | Angir stien som brukes når panelet skal gå tilbake til startdashbordet.                                                                                                                                                                                                                                                                                                                       |
| `number.<panel>_volume`                                  | Volum for talemeldinger fra `0` til `100` prosent på Androids musikkstrøm, bare på panel uten høyttaler. På paneler med høyttaler stilles volumet via mediespilleren.                                                                                                                                                                                                                         |
| `event.<panel>_button`                                   | Hendelser fra fysiske knapper. Publiseres når registrering via Androids tilgjengelighetstjeneste er slått på eller den aktive profilen angir en verifisert knappeinngang.                                                                                                                                                                                                                     |
| `sensor.<panel>_illuminance`                             | Omgivelseslys i lux når panelet har en standard Android-lyssensor.                                                                                                                                                                                                                                                                                                                            |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity` | Klimamålinger på panelet når den aktive profilen angir det.                                                                                                                                                                                                                                                                                                                                   |
| `binary_sensor.<panel>_proximity`                        | Kalibrert tilstedeværelse med tilstandene nær og fjern. Entiteten er utilgjengelig til den lokale modellen gir pålitelige resultater.                                                                                                                                                                                                                                                         |
| `sensor.<panel>_proximity_level`                         | Normalisert nærhet fra `0` for den kalibrerte referanseverdien for fjern til `100` for den kalibrerte referanseverdien for nær.                                                                                                                                                                                                                                                               |
| `sensor.<panel>_zigbee_gateway_health`                   | Avgrenset status for gatewayen og sladdede diagnostikkattributter på paneler med Zigbee-støtte.                                                                                                                                                                                                                                                                                               |
| `sensor.<panel>_storage_health`                          | Diagnostikk for lagring og SQLite med attributter for ledig plass, databasevekst og avgrenset integritetskontroll. Kritisk plassmangel eller en databasefeil gjør også at installasjonskontrollen mislykkes. ha-paneld rydder ikke data automatisk.                                                                                                                                           |
| `camera.<panel>_camera`                                  | Direktesendt bilde og stillbilder fra panelkameraets RTSP-strøm. Av som standard. Aktivering gjennom Home Assistant-entiteten må godkjennes på panelet. Deaktivering trenger ingen godkjenning. Kameratillatelse i Android og en fungerende indikator for kamerabruk er også påkrevd.                                                                                                         |
| `button.<panel>_reload`                                  | Laster den innebygde visningen på nytt i samme prosess eller starter den valgte eksterne visningen på nytt.                                                                                                                                                                                                                                                                                   |
| `button.<panel>_reboot`                                  | Starter panelet på nytt via en tilgjengelig privilegert tilgang.                                                                                                                                                                                                                                                                                                                              |
| `media_player.<panel>_media_player`                      | Panelets høyttaler. Spill av fra en URL eller mediekilde, legg en talemelding over det som spilles, sett på pause, fortsett, stopp og juster eller demp volumet.                                                                                                                                                                                                                              |
| `sensor.<panel>_status`                                  | Viser om panelet er `online`, er `connected` (økten holdes åpen, men den lagrede adressen svarer ikke), starter på nytt for `update`, `settings`, `recovery` eller `reboot`, eller er logget på en annen Home Assistant-instans. Attributtene er `reachable`, `connected`, `build`, `config_hash` og `home_assistant_state`.                                                                  |

På et panel med mikrofon får Home Assistant også entiteten `assist_satellite.<panel>`, som er panelets [stemmeassistent](/nb/manage/voice-assistant/). Den er utilgjengelig når stemmeassistenten er slått av.

Entiteter for konfigurasjon, ytelse og diagnostikk som bygger på registeret, publiseres bare når de er gjort tilgjengelige på siden **Konfigurer** (<span lang="en">**Configure**</span> i 1.0). De valgfrie diagnostikksensorene viser blant annet tidspunkt for siste oppstart, CPU-bruk, minnebruk, SoC-temperatur, IP-adresse, Wi-Fi-nettverk, Wi-Fi-signalstyrke og Wi-Fi-utfall (24 t).

I Panel Assistant 1.1 med panelapp 1.1 kan panelet også ha disse entitetene:

- **Demp mikrofonen** er en bryter på paneler med mikrofon og publiseres som standard. Se [Taleassistent](/nb/manage/voice-assistant/#settings).
- **Støynivå i rommet** er en sensor som publiseres som standard. Den rapporterer bare når **Støysensor for rommet** er på. I tillegg finnes bryteren **Adaptivt talevolum** og tallentiteten **Adaptivt volum i et stille rom**.
- Sensorene **Batterinivå**, **Ladestatus for batteriet**, **Batteritemperatur** og **Batteritilstand** og den binære sensoren **Ekstern strøm tilkoblet** finnes bare på paneler med et ekte batteri. Veggpaneler uten batteri får dem ikke selv om Android rapporterer et fiktivt batteri.
- **Ledig lagringsplass på panelet** er en diagnostikksensor for ledig plass på panelets datalager. Attributtene viser hva som opptar plassen.
- Knappen **Identifiser** viser panelets navn i fullskjerm med en pulserende kant og får LED-en til å blinke. Visningen stopper etter kort tid eller når noen berører panelet.
- **Bevegelse** er en hendelsesentitet som rapporterer bevegelser med handlinger som kjøres i Home Assistant. Se [innebygd visning](/nb/manage/built-in-renderer/).
- **Bluetooth-proxy** er en bryter som beskrevet nedenfor.
- Bryteren **Skjul systemlinjer i Android** og tallentiteten **Forsinkelse uten berøring**, målt i sekunder, er konfigurasjonsentiteter som opprettes deaktivert.

### Bluetooth-proxy

I Panel Assistant 1.1 med panelapp 1.1 videresender **Bluetooth-proxy** Bluetooth-annonsene panelet mottar, til Bluetooth-integrasjonen i Home Assistant. Bryteren finnes på panelets konfigurasjonsside og er av som standard. Home Assistant bruker panelet som en ekstra Bluetooth-skanner. Panelet lytter bare passivt, og Home Assistant kan ikke koble til en Bluetooth-enhet via det. Skanneren fjernes fra Home Assistant hvis du slår av funksjonen eller fjerner panelet.

<a id="automating-a-panel-from-home-assistant"></a>

## Automatiser panelet fra Home Assistant

Bruk panelets entiteter og de vanlige Home Assistant-tjenestene. Du trenger ingen direkte forespørsel til panelet.

- **Spill av lyd eller les opp en melding.** Kall `media_player.play_media` på panelets mediespiller med en URL eller mediekilde. Sett `announce: true` for å spille av en melding over lyden som allerede spilles. `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop`, `media_player.volume_set` og `media_player.volume_mute` fungerer som for andre mediespillere.
- **Juster volumet.** På et panel med høyttaler bruker du `media_player.volume_set` på mediespillerentiteten. På et panel uten høyttaler bruker du `number.set_value` på tallentiteten for volum.
- **Styr skjerm og dashbord.** Bruk lysentiteten for skjermen, tekstentiteten for navigering, tekstentiteten for startdashbordet og knappen for å laste dashbordet på nytt.
- **Overvåk panelet.** Følg med på statussensoren og attributtene dens, sammen med diagnostikksensorene ovenfor. De erstatter skript som regelmessig henter statuslinjen, og Home Assistant tar vare på historikken.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Lyd som hentes over HTTPS, bruker Androids sertifikatlager og verifisering av vertsnavn. Et selvsignert sertifikat avvises med mindre den tilhørende sertifikatutstederen er installert på panelet. Ukryptert HTTP kan fortsatt brukes for klarerte kilder på lokalnettet.

<a id="the-panels-own-pages-and-endpoints"></a>

## Panelets egne sider og endepunkter

Velg **Besøk** på enhetssiden for panelet i Home Assistant for å åpne panelets lokale side. Hvert panel tilbyr et lite, fast sett med stier på HTTP-porten, som er `8888` som standard (for eksempel `http://<panel>:8888/`). Bare disse stiene er dokumentert og kan forventes å være tilgjengelige.

| Sti                           | Formål                                                                                                                                                                                                                                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Panelstatus, funksjoner, diagnostikk og forhåndsvisning av gjeldende dashbord. Dette er Home Assistant-enhetens `configuration_url`.                                                                                                                                                                                      |
| `/setup`                      | Veiledet førstegangsoppsett og tilbakestilling med valg for identitet, tilkobling, visning, startdashbord og entitetsfiltrering.                                                                                                                                                                                          |
| `/configure`                  | Innstillinger for visning og panelatferd.                                                                                                                                                                                                                                                                                 |
| `/profiles`                   | Valg og inspeksjon av enhetsprofiler og redigering av YAML i den utgitte panelappen 1.0. Panelapp 1.1 viser bare veiledning på siden som den eldre integrasjonen bygger inn. En direkte forespørsel som når sidehåndtereren, får `404`. I Panel Assistant 1.1 bruker du **Alle paneler** → **Profiler** i Home Assistant. |
| `/entities`                   | Entitetslæring, regler og overstyringer for den innebygde visningen.                                                                                                                                                                                                                                                      |
| `/install`                    | Programvare, sikkerhetskopiering, gjenoppretting og vedlikehold.                                                                                                                                                                                                                                                          |
| `/logs`                       | Sladdede applogger i sanntid.                                                                                                                                                                                                                                                                                             |
| `/health` og `/api/v1/health` | Statusrapporten på én linje, beskrevet nedenfor.                                                                                                                                                                                                                                                                          |
| `/diag` og `/api/v1/diag`     | Diagnostikkrapport i ren tekst. Se gjennom den før du deler den.                                                                                                                                                                                                                                                          |
| `/ui`                         | Sokkelen panelets egne sider bruker. Den er ikke et skriptgrensesnitt og kan endres mellom utgivelser.                                                                                                                                                                                                                    |

Sidene laster også skript, stilark og ikoner fra panelet.

<a id="the-health-line"></a>

### Statuslinjen

Statuslinjen kan vise `ha=<state>`, der tilstanden er `normal`, `shutting_down`, `starting`, `back_online` eller `connection_lost`. Panel Assistant sender egne livsløpsvarsler. `connection_lost` betyr at forbindelsen ble brutt uten et varsel om avslutning. Det skiller et brudd fra en planlagt avslutning.

`ha_src=native` angir en livsløpstilstand observert gjennom Panel Assistant. Lokalt utledede tilstander kan utelate dette merket. MQTT brukes ikke som kilde for livsløpstilstand.

Når panelet holder en autentisert sokkel til Home Assistant åpen, for eksempel for en Home Assistant-entitet som kilde til omgivelseslys eller tilstedeværelse, eller for overvåking av registeret, viser statuslinjen også målinger av forbindelsen til Home Assistant.

- Når ICMP-ekkotesten har fått svar, bruker `ha_net` og panelvarselet vurderingen av de seks siste seriene, inkludert forsinkelse og pakketap på nettverksveien. Når testen ikke støttes eller ennå ikke har fått svar, brukes WebSocket-målinger over fem minutter. Mer enn 5 % ubesvarte målinger, med minst to uteblitte svar, gir advarsel. To uteblitte svar på rad gir alvorlig status.
- WebSocket-responstid vurderes separat som `ha_resp` og utløser aldri panelvarselet. `ha_resp=<healthy|warning|severe>` gir advarsel når over 5 % av svarene i vinduet, og minst to svar, tar mer enn 250 ms. Alvorlig status følger samme regel med 1 000 ms. Dette er kun en ytelsesmåling.
- `ha_net_p95=<ms>` er 95-persentilen etter nærmeste-rang-metoden for tur-retur-tiden til appens egne WebSocket-pinger (`-1` til det første svaret). `ha_net_n=<count>` er antall målinger i vinduet, `ha_net_miss=<count>` er antall uteblitte svar, og `ha_net_age=<ms>` er tiden siden sist en måling fikk svar (`-1` når ingen har svart). Dette skiller en nylig tilkoblet sokkel fra en som har sluttet å måle.
- De første tre minuttene etter at appen starter, rapporteres bare `ha_net=settling` og ingen tilstand vurderes. Oppstartsbelastningen gjør da at tur-retur-tiden sier mer om panelet enn forbindelsen. Ett enkelt uteblitt WebSocket-svar eller én topp i svartiden gir aldri alarm. Feil som skyldes Home Assistant selv, som at forbindelsen lukkes eller avvises under omstart eller at påloggingen avvises, telles separat og aldri som pakketap. Hvis en måling ikke får svar mens andre rammer fortsatt kommer inn, inkludert et forsinket svar på en tidligere måling, regnes tjeneren som opptatt. Det telles som tjenerfeil og ikke som brudd på nettverksveien, og den delte sokkelen holdes åpen.

Målingene tilhører en autentisert sokkel. Feltene vises først når panelet faktisk har koblet til og logget på, og de forsvinner når forbindelsen avsluttes, for eksempel fordi påloggingsinformasjon mangler, ingen funksjoner trenger sokkelen eller appen har gitt opp tilkoblingen. Når appen prøver å gjenopprette en tidligere aktiv sokkel, vises feltene fortsatt, slik at et brudd rapporteres mens det pågår. En frisk forbindelse rapporteres derfor uttrykkelig.

Rapporten `/diag` viser begge vurderingene på én `[ha-network]`-linje. Den viser aldri Home Assistant-adressen, nettverksnavnet eller enkeltmålinger. En annen, uavhengig måling av den samme nettverksveien står på linjen `[ha-path-probe]` i `/diag`. Panelet sender en kort serie ICMP-ekkoforsøk til adressen Home Assistant-sokkelen faktisk er koblet til. Testen kjøres med mellomrom. Intervallet øker så lenge forbindelsen ser frisk ut, og går straks tilbake til minsteverdien når noe ser galt ut. `state=unsupported` betyr at plattformen ikke gir appen en ICMP-sokkel. `state=unproven` vises til et ekko faktisk har fått svar. Stillhet før første svar telles ikke som tap, slik at en Home Assistant-instans bak en omvendt proxy eller på en vert som filtrerer ICMP, ikke fremstår som en nettverksfeil på en fungerende forbindelse. Begge diagnostikklinjene viser også **adressefamilien sokkelen faktisk er koblet til** (`family=ipv4` eller `family=ipv6`) i alle tilstander, også `unsupported`. Adressefamilien er særlig nyttig når annen informasjon fra nettverkslaget mangler. Feltet inneholder ingen adresse, vertsnavn eller nettverksnavn.

På siden **Konfigurer** (<span lang="en">**Configure**</span> i 1.0) kan du starte vanlig Home Assistant-pålogging i nettleseren. Åpne lenken eller kopier den til et privat nettleservindu for å slippe å skrive inn påloggingsinformasjon på panelet. Home Assistant videresender til et lokalt endepunkt på panelet. ha-paneld veksler inn engangskoden selv og sender aldri tilgangs- eller fornyelsestokener tilbake til nettleseren. Endepunktet er underlagt de samme kontrollene for klarert lokalnett og Host som resten av panelets HTTP-tjeneste. Det er bundet til paneladressen som startet påloggingen, utløper etter ti minutter og svarer med `no-store`/`no-referrer`.

Tjenesten forutsetter et lokalnett du stoler på, uten generell autentisering. Den avviser klienter utenfor lokalnettet og ikke-tillatte Host-hoder. Ved tilstandsendringer må en ikke-tom Origin, eller Referer når den brukes som reserve, angi samme vert og port som Host-hodet. Rutene for aktive lesinger sjekker opprinnelsen separat. Vanlige GET-forespørsler hopper over opprinnelseskontrollen. Hold panelets HTTP-tjeneste på et lokalnett du stoler på, uten direkte eksponering mot internett. [Sikkerhetsreferansen](/nb/reference/security/) beskriver hele modellen.

<a id="the-rest-api-is-deprecated"></a>

## REST API-et fases ut

REST API-et under `/api/v1` fases ut, og OpenAPI-referansen publiseres ikke lenger. Når en forespørsel passerer tilgangskontrollene, svarer utgåtte stier med `410` og JSON-feltet `error` satt til `gone`. I panelapp 1.0.8 gjelder svaret også ruter som lukkes når integrasjonen forhandler om utfasing av eldre ruter.

Med panelapp 1.1 er **REST API** slått av som standard når Panel Assistant 1.1 administrerer panelet. Det begrenser direkte fjerntilgang. HTTP-forespørsler som avvises av innstillingen, får `403` med JSON-feltet `error` satt til `rest_api_off`. Den lokale sløyfen, de innebygde sidene, status og diagnostikk er fortsatt tilgjengelige med sine egne kontroller. Panel Assistant kan fortsatt foreta tillatte lesinger fra adressene den har registrert, eller bruke autentiserte lesinger for gjenoppretting. Hvis gjenoppretting fra en sikkerhetskopi ikke fullføres, slås **REST API** på. En fullført gjenoppretting beholder den gjeldende innstillingen. Se [Hva en oppdatering beskytter](/nb/manage/updates-and-recovery/#hva-en-oppdatering-beskytter). Bruk Home Assistant til automatisering og overvåking.

<a id="pairing-and-discovery"></a>

## Paring og oppdagelse

ha-paneld annonserer `_ha-paneld._tcp.local.` med metadata for versjon, funksjoner, rute og visningsnavn. Et ugjennomsiktig testtoken per svarinstans lar panelet sjekke om den gjeldende annonseringen fortsatt er synlig på lokalnettet. Etter gjentatte uteblitte svar oppretter panelet svarinstansen på nytt med et begrenset antall forsøk. Diagnostikken varsler hvis mulighetene for gjenoppretting er brukt opp.
