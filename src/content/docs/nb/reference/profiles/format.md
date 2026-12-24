---
title: Profilformat og kompatibilitet
description: En kommentert oversikt over panelprofiler med skjema 2 og reglene panelappen håndhever ved validering, profilsamsvar og kompatibilitetskontroll.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Panelprofilene som brukes under kjøring, er YAML-dokumenter med et lukket, versjonert skjema. Denne siden gir en kommentert oversikt. Panelappen som kjører, leverer den maskinlesbare beskrivelsen for profilforfattere og driverkatalogen. I den utgitte panelappen 1.0 bruker du den frittstående siden <span lang="en">**Profile**</span>. I det kompatible utviklingsmiljøet for Panel Assistant 1.1 velger du et panel under **Kontroller på** i **Alle paneler** → **Profiler**. Redigeringsprogrammet bruker skjemaet fra det valgte panelet, og **Kontroller** validerer profilen på det panelet.

<a id="document-model"></a>

## Dokumentmodell

Hver profil inneholder følgende typer opplysninger.

| Del                   | Formål                                                                                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Skjema                | Velger profilspråket ha-paneld skal tolke.                                                                                    |
| Identitet             | Stabil profil-ID og separat versjonering av profilinnholdet.                                                                  |
| Metadata              | Lesbart navn, forfatter, kilde, lenker som bare vises, lisens, modenhet, testet fastvare og kjente begrensninger.             |
| Krav                  | Laveste kompatible versjon av ha-paneld-kjernen og de innebygde driverne og funksjonene dokumentet krever.                    |
| Samsvar               | Avgrensede regler for panelets fingeravtrykk.                                                                                 |
| Funksjoner og drivere | Maskinvarefakta, valg av innebygde drivere og parametere med angitte typer.                                                   |
| Navngitte strategier  | Valgfrie regler i kjernen for det lille settet av støttede verdier som varierer med fastvare eller modell.                    |
| Ønsket oppsett        | Anbefalinger for programvare og skjerm, ønsket tilstand for pakker og valg av oppskrifter fra kjernen. Gir aldri tillatelser. |

Feltene på toppnivå omfatter `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` og `provisioning`. Feltnavn skrives med små bokstaver i `snake_case`. Verdiene skiller mellom store og små bokstaver med mindre feltbeskrivelsen sier noe annet. Se [det minimale fellesskapseksempelet](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

Skjemaet og driverkatalogen fra versjonen som kjører, angir de nøyaktige tillatte enumverdiene og hvilke drivere og artefakter som kan velges. Valider mot den samme utgaven som skal aktivere profilen.

<a id="closed-schema"></a>

## Lukket skjema

Ukjente felt regnes som feil. Dermed fanges skrivefeil som ellers kunne fjernet en sikkerhetsegenskap eller latt en funksjon stå uten konfigurasjon uten at noen fikk beskjed. Skjema 2 har ingen utvidelsesdel med fritt format. Oppgi forfatter, HTTPS-kilde, lisens i SPDX-stil, modenhet (`draft`/`experimental`/`verified`), testet fastvare og begrensninger i `metadata`. Disse verdiene kan ikke styre samsvar, drivere, tilgang eller oppførsel under kjøring.

Dupliserte YAML-nøkler, aliaser og rekursive nøkler regnes som feil. Nøyaktig ett YAML-dokument er tillatt. YAML-tagger kan ikke opprette app- eller Java-objekter, og profiler kan ikke inneholde predikater med regulære uttrykk. Innleseren godtar høyst 20 nøstingsnivåer, 20 000 tolkehendelser, 512 oppføringer i én enkelt YAML-ordbok eller liste og 16 384 tegn i én enkelt streng. Hold dokumentene enkle og eksplisitte, selv om YAML-redigeringsprogrammet støtter mer avansert syntaks.

Hver YAML-revisjon kan være på høyst 128 KiB. Katalogen over importerte revisjoner på hvert panel er adskilt fra biblioteket i Home Assistant og kan inneholde høyst 128 revisjoner totalt, 16 revisjoner per profil-ID og 4 MiB YAML. Eksporter og slett foreldede, inaktive lokale revisjoner før du lagrer flere. Aktive og ventende revisjoner og sist fungerende revisjoner er beskyttet. Grensene gjør at deling av profiler ikke kan fylle opp lagringsplassen på panelet eller tvinge appen til å tolke en katalog uten størrelsesgrense under oppstart.

Obligatoriske felt kan ikke være null. Den nåværende innleseren behandler vanligvis null i valgfrie felt som et utelatt felt. Utelat ukjente verdier for å gjøre hensikten tydelig. Tomme strenger, tomme lister og YAML-ordbøker, tallet null og den boolske verdien usann er faktiske verdier som kan avvike fra et utelatt felt eller en dokumentert standardverdi.

<a id="identity-and-versions"></a>

## Identitet og versjoner

Bruk en stabil profil-ID som er lett å skille fra andre, med 1 til 128 små ASCII-bokstaver eller sifre. Punktum og bindestrek er tillatt mellom tegn, men kan ikke stå først eller sist. To punktum kan ikke stå rett etter hverandre. Bruk gjerne forfatterens eller organisasjonens navn som prefiks hvis et generisk modellnavn kan kollidere, for eksempel `org.example.wallpanel-x1`. Utelat fastvarenummeret fra ID-en hvis én profil med navngitte strategier kan dekke hele maskinvarefamilien.

Forfatteren forvalter profilens innholdsversjon og endrer den når opplysningene i profilen eller profilens oppførsel endres. Bruk semantisk versjonering hvis profilen skal deles.

- Oppdater rettelsesversjonen ved presiseringer eller metadataendringer som ikke påvirker samsvar eller oppførsel under kjøring.
- Oppdater underversjonen når du legger til opplysninger om en funksjon, støtter en ny kompatibel fastvarevariant eller kommer med en sikrere anbefaling.
- Oppdater hovedversjonen ved endringer i identiteten samsvarsreglene bruker, drivervalg, krav til privilegier eller andre endringer som krever en planlagt migrering.

ha-paneld forvalter skjemaversjonen. Forfattere må la den stå og bruke innholdsversjonen til å versjonere egne profiler.

<a id="annotated-schema-2-field-overview"></a>

## Kommentert feltoversikt for skjema 2

«Obligatorisk» betyr at nøkkelen må finnes og ha angitt type. «Valgfritt, standard …» angir verdien som brukes hvis feltet utelates eller settes til null. `metadata.maturity`, `field` og `op` i et predikat og `desired_state` og `importance` for en pakke kan utelates, men ikke settes til null. Ukjente nøkler på alle nivåer regnes som feil. Alle heltall må kunne representeres som 32-biters heltall med fortegn før den snevrere feltgrensen kontrolleres. Alle tall må være endelige etter konvertering til 32-biters flyttall der feltet tar et tall.

<a id="root-fields"></a>

### Felter på toppnivå

| Felt           | Krav                            | Type og validering                                                                                                                                                                                                                                                                              |
| -------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatorisk                    | Heltall, nøyaktig `2`. Skjema 1 godtas ikke.                                                                                                                                                                                                                                                    |
| `id`           | Obligatorisk                    | Streng på 1 til 128 tegn med små ASCII-bokstaver eller sifre. `.` og `-` er bare tillatt mellom tegn, og `..` er forbudt.                                                                                                                                                                       |
| `version`      | Obligatorisk                    | Profilens innholdsversjon består av nøyaktig tre ledd adskilt med punktum. Hvert ledd er `0` eller 1 til 9 sifre uten innledende null. Valgfrie forhåndsutgivelsesidentifikatorer kan inneholde ASCII-bokstaver, sifre og `-` og skilles med punktum. Suffiks med byggmetadata er ikke tillatt. |
| `display_name` | Obligatorisk                    | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                              |
| `soc_class`    | Obligatorisk                    | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                              |
| `soc`          | Valgfritt, utelatt som standard | Strukturerte SoC-fakta som profilen har belegg for. Se feltene nedenfor.                                                                                                                                                                                                                        |
| `metadata`     | Obligatorisk                    | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `requires`     | Obligatorisk                    | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `match`        | Obligatorisk                    | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `platform`     | Obligatorisk                    | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `hardware`     | Obligatorisk                    | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `sensors`      | Valgfritt, standard `{}`        | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `identity`     | Valgfritt, standard `{}`        | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `input`        | Valgfritt, standard `{}`        | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `cpu`          | Valgfritt, standard `{}`        | YAML-ordbok. Se feltene nedenfor.                                                                                                                                                                                                                                                               |
| `display`      | Valgfritt, standard `{}`        | Fysiske skjermdata. Se feltene nedenfor.                                                                                                                                                                                                                                                        |
| `provisioning` | Obligatorisk                    | YAML-ordbok for ønsket oppsett. Se feltene nedenfor.                                                                                                                                                                                                                                            |

<a id="metadata-and-requires"></a>

### `metadata` og `requires`

| Felt                        | Krav                            | Type og validering                                                                                                                                                                                                                                                                                                       |
| --------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `metadata.author`           | Obligatorisk                    | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                                                       |
| `metadata.source`           | Valgfritt, utelatt som standard | Absolutt HTTPS-URL på høyst 500 tegn, med et vertsnavn og uten brukerinformasjon i URL-en.                                                                                                                                                                                                                               |
| `metadata.links`            | Valgfritt, standard `[]`        | Liste med høyst åtte eksterne lenker som bare vises. ha-paneld henter eller forhåndslaster dem aldri og bruker dem aldri til oppsett. URL-er og lenketekster må være unike, og ingen lenke kan gjenta `metadata.source`.                                                                                                 |
| `metadata.links[].label`    | Obligatorisk for hver oppføring | Lenketekst på 1 til 48 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn eller Unicode-formateringstegn. **Profiler** viser også vertsnavnet til lenkemålet i et isolert tekstsegment.                                                                                                                    |
| `metadata.links[].url`      | Obligatorisk for hver oppføring | Absolutt HTTPS-URL. De samme reglene om høyst 500 tegn, vertsnavn og fravær av brukerinformasjon gjelder som for `metadata.source`.                                                                                                                                                                                      |
| `metadata.license`          | Obligatorisk                    | Streng i SPDX-stil med én eller flere identifikatorer på 1 til 64 tegn som samsvarer med `[A-Za-z0-9][A-Za-z0-9.+-]*`, adskilt bare med `AND` eller `OR`. Parenteser, `WITH` og fritekst godtas ikke.                                                                                                                    |
| `metadata.maturity`         | Valgfritt, standard `draft`     | `draft`, `experimental` eller `verified`.                                                                                                                                                                                                                                                                                |
| `metadata.tested_firmware`  | Valgfritt, standard `[]`        | Liste med høyst 32 strenger. Hver streng har høyst 120 tegn og minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                     |
| `metadata.limitations`      | Valgfritt, standard `[]`        | Liste med høyst 32 strenger. Hver streng har høyst 500 tegn og minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                     |
| `requires.min_core_version` | Valgfritt, utelatt som standard | Utgivelsesversjon på høyst 64 tegn med 1 til 4 ledd adskilt med punktum, hvert på 1 til 6 sifre. Et valgfritt forhåndsutgivelsessuffiks kan inneholde ledd av ASCII-bokstaver, sifre og `-` adskilt med punktum. Kjernen som kjører, må ha lik eller nyere versjon, også når rekkefølgen for forhåndsutgivelser tas med. |
| `requires.drivers`          | Obligatorisk                    | Liste over driver-ID-er i kjernen. Ukjente ID-er regnes som feil. En driver som kreves av en angitt funksjon, må stå på listen. En driver som står på listen uten å bli brukt, gir en advarsel.                                                                                                                          |

### `soc`

`soc_class` er fortsatt det obligatoriske navnet på den overordnede familien. Den valgfrie, strukturerte blokken registrerer fakta som Android vanligvis ikke kan fastslå pålitelig, for eksempel om et panel med oppgitt firekjerners prosessor bruker Cortex-A35- eller Cortex-A55-kjerner. Panelets <span lang="en">**Dashboard**</span> og siden <span lang="en">**Profile**</span> i den utgitte 1.0-appen kan vise disse verdiene. Den korte, offentlige `/diag`-rapporten utelater dem. Oppgi bare fakta som underbygges av en offentlig kilde eller av undersøkelser av maskinvaren. Utelat ukjente felter.

| Felt                           | Krav                             | Type og validering                                                                                                                                               |
| ------------------------------ | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatorisk når `soc` er angitt | Modellnavn på 1 til 100 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn fra C0 eller DEL.                                                       |
| `soc.introduced_year`          | Valgfritt, utelatt som standard  | Heltall fra 1970 til 2100. Bruk året da SoC-en ble offentlig introdusert, uavhengig av når panelet ble lansert.                                                  |
| `soc.cpu_cores`                | Valgfritt, standard `[]`         | Høyst åtte arkitekturgrupper og totalt høyst 256 kjerner. En tom liste betyr at modellen er kjent, men at CPU-topologien ikke er tilstrekkelig dokumentert.      |
| `soc.cpu_cores[].architecture` | Obligatorisk for hver oppføring  | Kjernearkitektur på 1 til 64 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn. Arkitekturnavn må være unike uavhengig av store og små bokstaver. |
| `soc.cpu_cores[].count`        | Obligatorisk for hver oppføring  | Heltall fra 1 til 128.                                                                                                                                           |

### `match`

`match.any` kombinerer grupper med ELLER. Listen `all` i én gruppe kombinerer predikater med OG. Listen `values` i ett predikat kombinerer verdier med ELLER. Sammenligningene skiller mellom store og små bokstaver og bruker byggopplysninger som ha-paneld allerede har gjort om til små bokstaver.

| Felt                       | Krav                         | Type og validering                                                                                                                                                                                                                                               |
| -------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obligatorisk                 | Heltall fra 0 til 1000. Avgjør valget mellom profiler når de samsvarende gruppene har lik prioritet.                                                                                                                                                             |
| `match.fallback`           | Obligatorisk                 | Boolsk verdi. `true` gjelder bare for den medfølgende profilen med ID-en `generic`. Importerte profiler og fellesskapsprofiler kan ikke brukes som reserveprofil.                                                                                                |
| `match.any`                | Obligatorisk                 | Liste med høyst 64 gruppeobjekter. En profil som ikke er en reserveprofil, krever minst én gruppe. Den medfølgende Generic-profilen kan bruke en tom liste.                                                                                                      |
| `match.any[].priority`     | Obligatorisk                 | Heltall fra 0 til 1000. Prioriterer gruppen etter spesifisitet før profilprioriteten brukes.                                                                                                                                                                     |
| `match.any[].all`          | Obligatorisk                 | Liste med 1 til 8 predikatobjekter.                                                                                                                                                                                                                              |
| `match.any[].all[].field`  | Valgfritt, standard `model`  | `model`, `device`, `product_version` eller `build_display`. Panelapp 1.1 godtar også: `lineage_device`, `system_device`, `smatek_show_navigationbar`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board`, `product`. |
| `match.any[].all[].op`     | Valgfritt, standard `equals` | `equals`, `starts_with` eller `contains`. Panelapp 1.1 godtar også: `not_equals`. I 1.1 må en gruppe ha minst ett predikat som ikke bruker `not_equals`.                                                                                                         |
| `match.any[].all[].values` | Obligatorisk                 | Liste med 1 til 32 strenger skrevet med små bokstaver. Hver streng har høyst 100 tegn, har minst ett tegn som ikke er blanktegn, og kan ikke inneholde kontrolltegn fra C0 eller DEL.                                                                            |

<a id="platform-and-hardware"></a>

### `platform` og `hardware`

| Felt                                     | Krav                            | Type og validering                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obligatorisk                    | `none`, `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `platform.app_can_su`                    | Obligatorisk                    | Boolsk verdi. Må være `false` når `su_form` er `none`. Formen `android` eller `toolbox` kan angis sammen med `false` når appens sandkasse blokkerer tilgangen.                                                                                                                                                                                                                                                                                                                                           |
| `platform.has_recents`                   | Valgfritt, standard `true`      | Boolsk verdi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `platform.has_native_navbar`             | Valgfritt, utelatt som standard | Utelat feltet for å undersøke om fastvarens navigasjonslinje er synlig. En eksplisitt verdi på `true` eller `false` overstyrer undersøkelsen.                                                                                                                                                                                                                                                                                                                                                            |
| `platform.launcher.vendor_home_packages` | Valgfritt, tom som standard     | Liste med høyst 8 unike Android-pakkenavn. Oppgi leverandørapper som registrerer seg som Androids startskjerm uten å fungere som appmeny, for eksempel produsentens styringsapp. Knappen <span lang="en">**Launcher**</span> på navigasjonslinjen hopper over dem og åpner <span lang="en">**Panel launcher**</span> hvis ingen annen app oppfyller kravene. Der vises de fortsatt i applisten.                                                                                                          |
| `hardware.led`                           | Obligatorisk                    | YAML-ordbok med LED-feltene nedenfor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.led.mechanism`                 | Obligatorisk                    | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` eller `sysfs-daemon`. Mekanismer som bare virker via en bakgrunnstjeneste, avvises når `platform.app_can_su` er `true`.                                                                                                                                                                                                                                                                                                                      |
| `hardware.led.transfer`                  | Valgfritt, standard `identity`  | Velger en innebygd overføringskurve. Eksempler er `identity`, `rk3576-four-bit`, `perceptual`, `gamma` og målepunkter (`points`). Bruk skjemaet fra appen for å finne parameterne.                                                                                                                                                                                                                                                                                                                       |
| `hardware.screen_off`                    | Obligatorisk                    | Velger en innebygd driver for å slå av skjermen, for eksempel `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` eller `vendor-rpc`. Krav til tilgang og lokal vekking avhenger av hvilken metode du velger. Bruk skjemaet fra appen og verifiser metoden på maskinvaren.                                                                                                                                                                                   |
| `hardware.has_button_backlight`          | Valgfritt, standard `false`     | Boolsk verdi. Sann aktiverer den avgrensede funksjonen for bakgrunnsbelysning av knapper via hjelpetjenesten.                                                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.local_wake`                    | Valgfritt, utelatt som standard | Liste med unike verdier blant `touch`, `proximity` og `button` som beskriver hvordan et helt mørkt panel kan vekkes på selve panelet. `touch` betyr at enhver berøring vekker panelet, `proximity` betyr at en håndbevegelse vekker det etter at nærhetssensoren er kalibrert, og `button` betyr at en fysisk knapp vekker det. Utelat feltet hvis metodene er ukjente. En tom liste angir at bare Home Assistant kan vekke panelet. Home Assistant kan alltid vekke det og står derfor aldri på listen. |
| `hardware.zigbee_gateway_dir`            | Valgfritt, utelatt som standard | Bare den eksakte stien `/vendor/bin/siliconlabs_host` er tillatt.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.relay_base`                    | Valgfritt, utelatt som standard | Én eksakt tillatt sti, enten `/sys/class/relay`, `/sys/class/st_relay` eller `/sys/class/strelay`. Panelapp 1.1 godtar også: `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                               |
| `hardware.relay_base_fallbacks`          | Valgfritt, standard `[]`        | Liste med høyst tre stier fra den samme listen over tillatte reléstier. Oppføringene må være unike, og ingen kan gjenta `relay_base`.                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.button_led_gpio_base`          | Valgfritt, utelatt som standard | Heltall fra 0 til 4092 som angir den første GPIO-en i en blokk på fire GPIO-er.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.camera`                        | Valgfritt, utelatt som standard | Boolsk verdi med tre tilstander. Et utelatt felt lar Android lete etter kamera, `true` angir et mulig kamera selv når letingen mislykkes, og `false` deaktiverer kameraet. Bildeopptak krever alltid en tilknyttet skjermindikator. Når skjermen er av, kreves også en aktiv LED-indikator. Uten en slik indikator stopper opptaket når skjermen slås av.                                                                                                                                                |
| `hardware.microphone`                    | Valgfritt, utelatt som standard | `true` angir en verifisert mikrofon, og `false` deaktiverer den. Når feltet utelates, brukes Androids registrering av innebygde mikrofoner, etterfulgt av en opptakskontroll før lytting. Dette er uavhengig av om panelet har kamera.                                                                                                                                                                                                                                                                   |
| `hardware.camera_lens_offset_px`         | Valgfritt                       | Heltall som angir avstanden i skjermpiksler oppover fra toppen av det aktive skjermområdet til midten av kameralinsen. Kameraindikatoren tegnes som en bue med linsen i sentrum. Dette målet langs skjermrammen plasserer buen og varierer mellom kretskort. Utelat feltet hvis du ikke har målt avstanden. Indikatoren bruker da en standardverdi.                                                                                                                                                      |
| `hardware.touch_click_gain`              | Valgfritt, standard `0.2`       | Tall fra 0,05 til og med 1,0. Justerer volumet på klikklyden ved berøring for kretskort der systemets standardvolum er for høyt eller for lavt.                                                                                                                                                                                                                                                                                                                                                          |

<a id="sensors-and-identity"></a>

### `sensors` og `identity`

| Felt                            | Krav                               | Type og validering                                                                                                                                                                                  |
| ------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Valgfritt, utelatt som standard    | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn fra C0 eller DEL. Når feltet er angitt, skal Androids nærhetssensor brukes.                                    |
| `sensors.proximity_gpio`        | Valgfritt, utelatt som standard    | Heltall fra 0 til 4095 for den støttede binære GPIO-metoden med root-tilgang.                                                                                                                       |
| `sensors.light_technology`      | Valgfritt, utelatt som standard    | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn fra C0 eller DEL. Når feltet er angitt, skal Androids sensor for omgivelseslys brukes.                         |
| `sensors.vi530x`                | Valgfritt, standard `false`        | Boolsk verdi. Gjør en VI530x-avstandskilde som måler lysets flytid tilgjengelig via hjelpetjenesten. Kilden startes via ioctl, og målingene leses jevnlig. Krever den autentiserte hjelpetjenesten. |
| `sensors.cht8305`               | Valgfritt, standard `false`        | Boolsk verdi. Aktiverer en bestemt CHT8305-kompatibel kilde for romklima som kjernen støtter via den autentiserte hjelpetjenesten.                                                                  |
| `sensors.room_temp_offset_c`    | Valgfritt, standard `0.0`          | Endelig tall fra −30 til og med 30 °C.                                                                                                                                                              |
| `identity.manufacturer`         | Valgfritt, utelatt som standard    | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn fra C0 eller DEL. Når feltet utelates, bestemmes produsenten under kjøring.                                    |
| `identity.model`                | Valgfritt, utelatt som standard    | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn fra C0 eller DEL. Når feltet utelates, bestemmes modellen under kjøring.                                       |
| `identity.model_label_strategy` | Valgfritt, standard `display-name` | `display-name` eller `nspanel-product-version`.                                                                                                                                                     |

En lagret revisjon med skjema 2 kan inneholde `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` eller `proximity_graded_strategy`. Innleseren godtar disse utgåtte nøklene bare av hensyn til kompatibilitet. De ignoreres ved innlesing og utelates ved serialisering av et profildokument. Ved eksport av en uforanderlig lagret revisjon bevares de opprinnelige bytene. Det separate feltet `sensors.proximity_calibration` kan angi målte kalibreringsverdier som standard for egnede, aktive kilder. Appen kontrollerer kilden før den rapporterer normaliserte verdier, og kan bruke kalibrering som er lagret via det veiledede oppsettet.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` og `display`

| Felt                                | Krav                                            | Type og validering                                                                                                                                                                                         |
| ----------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Valgfritt, standard `[]`                        | Liste med høyst 32 objekter for evdev-tilordninger. Dupliserte `(sw, code)`-par avvises selv om enhetsnodene er ulike. Tilordninger med ulike `device_name`-verdier kan bruke samme par.                   |
| `input.evdev_buttons[].node`        | Obligatorisk med mindre `device_name` er angitt | Streng som samsvarer med `/dev/input/eventN`, der `N` består av 1 til 3 desimalsifre. Ingen andre enhetsstier godtas.                                                                                      |
| `input.evdev_buttons[].device_name` | Obligatorisk med mindre `node` er angitt        | Det nøyaktige navnet på inndataenheten i Android, høyst 128 tegn. Tastene kommer via Androids `AccessibilityService`, uten hjelpetjenesten. Kan ikke kombineres med `node`, `grab: true` eller `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatorisk for hver oppføring                 | Heltall fra 1 til 767 for Linux-koden til en inndata- eller bryterhendelse.                                                                                                                                |
| `input.evdev_buttons[].grab`        | Obligatorisk for hver oppføring                 | Boolsk verdi. Sann ber om eksklusiv tilgang med `EVIOCGRAB`.                                                                                                                                               |
| `input.evdev_buttons[].event_type`  | Obligatorisk for hver oppføring                 | Streng på høyst 64 tegn som samsvarer med `KEYCODE_[A-Z0-9_]+`.                                                                                                                                            |
| `input.evdev_buttons[].sw`          | Valgfritt, standard `false`                     | Boolsk verdi. Usann velger `EV_KEY`, og sann velger `EV_SW`.                                                                                                                                               |
| `input.evdev_buttons[].release`     | Valgfritt, standard `false`                     | Boolsk verdi. Sann rapporterer også når tasten slippes, som verdien av `event_type` etterfulgt av `_RELEASED`.                                                                                             |
| `cpu.governors`                     | Valgfritt, utelatt som standard                 | YAML-ordbok med `Performance`, `Efficiency` og `Auto` som eneste tillatte nøkler. Hver verdi er navnet på en regulator for prosessorfrekvens på 1 til 32 tegn som samsvarer med `[a-z][a-z0-9_-]*`.        |
| `display.physical_ppi`              | Valgfritt, utelatt som standard                 | Heltall fra 50 til 1000.                                                                                                                                                                                   |

### `provisioning`

| Felt                                          | Krav                                                         | Type og validering                                                                                                                                                                                          |
| --------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Utgått kompatibilitetsfelt                                   | Gamle verdier godtas og ignoreres. De gir ingen tilgangsmulighet under kjøring.                                                                                                                             |
| `provisioning.software`                       | Valgfritt, standard `{}`                                     | YAML-ordbok for programvareregler som kjernen styrer.                                                                                                                                                       |
| `provisioning.software.webview.artifact`      | Valgfritt, utelatt som standard                              | En ID fra tabellen nedenfor for et bygg som kjernen definerer. Profilen kan ikke angi URL, versjon eller signaturens hash.                                                                                  |
| `provisioning.software.companion.max_version` | Obligatorisk når `provisioning.software.companion` er angitt | Utgivelsesversjon adskilt med punktum, med samme syntaks og grense på 64 tegn som `requires.min_core_version`.                                                                                              |
| `provisioning.display.density`                | Valgfritt, utelatt som standard                              | Heltall fra 80 til 640 dpi eller den navngitte strategien `nspanel-variant`.                                                                                                                                |
| `provisioning.display.font_scale`             | Valgfritt, utelatt som standard                              | Endelig tall fra 0,5 til og med 1,5.                                                                                                                                                                        |
| `provisioning.packages`                       | Valgfritt, standard `[]`                                     | Liste med 0 til 128 objekter som beskriver ønsket pakketilstand.                                                                                                                                            |
| `provisioning.packages[].package`             | Obligatorisk for hver oppføring                              | Unikt Android-pakkenavn som samsvarer med `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                        |
| `provisioning.packages[].desired_state`       | Valgfritt, standard `disabled`                               | `disabled`. Beskriver ønsket tilstand uten å gi samtykke til å gjennomføre endringen.                                                                                                                       |
| `provisioning.packages[].importance`          | Valgfritt, standard `optional`                               | `recommended` eller `optional`. Viktighetsgraden påvirker bare hvordan valget vises, og fører aldri til at endringen brukes som standard.                                                                   |
| `provisioning.packages[].tags`                | Valgfritt, standard `[]`                                     | Liste med høyst åtte etiketter. Hver etikett har 1 til 24 tegn, begynner med en liten ASCII-bokstav og kan deretter bare ha små bokstaver, sifre eller `-`.                                                 |
| `provisioning.packages[].note`                | Valgfritt, tom streng som standard                           | Streng på høyst 500 tegn. Merknader gir utfyllende forklaringer og kan ikke angi prosedyrer.                                                                                                                |
| `provisioning.recipes`                        | Valgfritt, standard `[]`                                     | Liste med høyst 32 valg av oppskrifter som kjernen definerer.                                                                                                                                               |
| `provisioning.recipes[].id`                   | Obligatorisk for hver oppføring                              | Unik registrert ID. Skjema 2 kjenner `nspanel-pro.watchdog-e2big-repair` og `tpa10.vendor-stack-minimize`. Oppskriftsoppføringene kan ikke ha argumenter, kommandoer, URL-er eller arbeidsflytdefinisjoner. |

WebView-ID-ene nedenfor viser til bygg og kompatibilitetsopplysninger som er definert i kjernen.

| Artefakt-ID           | Bygg definert i kjernen                                                                                     |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ARM-ABI-ene `armeabi-v7a` og `arm64-v8a`, Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ARM-ABI-en `armeabi-v7a`, Android 10 eller nyere.                 |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ARM-ABI-ene `armeabi-v7a` og `arm64-v8a`, Android 10 eller nyere. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ARM-ABI-en `armeabi-v7a`, Android 10 eller nyere.                 |

Feltet for WebView-artefakt velger et bygg med nedlasting, kontrollsum, pakke, versjon og signatar som er kompilert inn i kjernen. En panelappoppdatering startet fra Home Assistant kan også installere en kompatibel WebView. Hvis oppdateringen ikke fullføres, velger du **Prøv på nytt** i reparasjonen for den aktuelle oppdateringen. Import eller aktivering av en profil starter ingen oppdatering. Se [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Betingede driverkrav

Alle drivere som velges gjennom utfylte felt, må stå i `requires.drivers`. Driverkatalogen fra appen angir hvilke tilganger hver driver krever. Flere metoder bruker Android eller en leverandørtjeneste og fungerer uten root.

| Betingelse i profilen                                                         | Påkrevd driver              |
| ----------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` og `platform.app_can_su: true`                    | `access.android-su`         |
| `platform.su_form: toolbox` og `platform.app_can_su: true`                    | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                          | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                        | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                                 | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                        | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                                        | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                             | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                         | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                               | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                         | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                           | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                             | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                               | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` er angitt                                       | `radio.siliconlabs-host`    |
| `hardware.relay_base` er angitt, eller `relay_base_fallbacks` har oppføringer | `relay.sysfs`               |
| `hardware.button_led_gpio_base` er angitt                                     | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                         | `input.button-backlight`    |
| `sensors.proximity_technology` eller `sensors.light_technology` er angitt     | `sensor.android`            |
| `sensors.proximity_gpio` er angitt                                            | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                       | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                        | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` er angitt                                        | `input.evdev`               |
| `input.evdev_buttons[].device_name` er angitt                                 | `input.android-keys`        |
| `provisioning.software.webview` er angitt                                     | `update.webview`            |

<a id="syntax-and-storage-quotas"></a>

### Syntaks- og lagringsgrenser

| Omfang                                       | Grense                                                  |
| -------------------------------------------- | ------------------------------------------------------- |
| Én rå YAML-revisjon                          | 128 KiB UTF-8-data.                                     |
| Antall YAML-dokumenter                       | Nøyaktig ett. Tom inndata er ugyldig.                   |
| YAML-aliaser                                 | Null.                                                   |
| Nøsting                                      | Høyst 20 nivåer med samlinger.                          |
| Tolking                                      | Høyst 20 000 tolkehendelser.                            |
| Én YAML-ordbok eller liste                   | Høyst 512 oppføringer. Enkelte felt har lavere grenser. |
| Én streng                                    | Høyst 16 384 tegn. Enkelte felt har lavere grenser.     |
| Katalog med importerte profiler på et panel  | Høyst 128 revisjoner.                                   |
| Én importert profil-ID på et panel           | Høyst 16 revisjoner.                                    |
| Lagringsplass for importert YAML på et panel | Høyst 4 MiB totalt.                                     |

<a id="requirements"></a>

## Krav

En profil angir hvilke minimumsegenskaper i kjernen og hvilke innebygde drivere den trenger. Valideringen avviser profilen når et krav ikke kan oppfylles. Et utilgjengelig krav betyr at dette ha-paneld-bygget ikke kjenner den etterspurte mekanismen. En mislykket kontroll på et panel betyr at mekanismen finnes i kjernen, men at panelet ikke kunne bruke den.

Legg bare til krav du har bruk for. Krav om en ubrukt privilegert driver gjør profilen vanskeligere å kjøre og gjennomgå uten å tilføre funksjonalitet.

<a id="match-rules"></a>

## Samsvarsregler

Samsvarsreglene bruker bare de uforanderlige opplysningene `match.any[].all[].field` som ha-paneld gjør tilgjengelige. Listen `match.any` kombinerer grupper med ELLER. Predikatene i gruppens `all`-liste kombineres med OG. Predikatene støtter `equals`, `not_equals` (1.1), `starts_with` og `contains` mot forventede verdier skrevet med små bokstaver. Regulære uttrykk støttes ikke.

Hver gruppe har en `priority` fra 0 til 1000. Av de medfølgende profilene som samsvarer, vinner den med høyest prioritet i en samsvarende gruppe. Ved lik gruppeprioritet avgjør profilens `match.priority`. Hvis de fortsatt står likt, velges Generic som sikker reserve. Bruk høyere gruppeprioritet for eksakte produktidentiteter og lavere prioritet for brede kompatibilitetsregler. En regel som bare matcher `px30`, `rk3326`, `rk3566`, `rk3576` eller et annet referansenavn som brukes om flere produkter, gir for lite grunnlag for maskinvarespesifikke funksjoner.

Samsvar velger en mulig profil. Driverne kontrollerer fortsatt hva som er tilgjengelig på panelet, og appen velger det mest forsiktige resultatet hvis kontrollen og profilens deklarasjon avviker.

<a id="named-model-strategies"></a>

## Navngitte modellstrategier

Skjemaet har verken et generelt uttrykksspråk eller en del for vilkårlige betingede endringer. De navngitte strategiene er avgrensede og definert i kjernen.

- `identity.model_label_strategy: nspanel-product-version` tolker NSPanel-varianten og fastvarebetegnelsen.
- `provisioning.display.density: nspanel-variant` velger den dokumenterte tettheten for 86P eller 120P.
- Standardverdien `display-name` og faste heltallsverdier krever ingen slik omforming.

`hardware.relay_base_fallbacks` er en avgrenset liste med kjente og støttede alternative navn på reléklasser. Feltet kan ikke angi et uttrykk eller søke fritt etter stier.

Strategiene er avgrensede omforminger som er kompilert inn i kjernen og navngitt i skjemaet. Profilen kan ikke levere egne skript. Strategiene kan ikke utføre I/O eller kalle drivere. Skjemaet fra appen beskriver hvilke strategier og inndata som støttes.

Lag egne profiler når ingen navngitt strategi dekker forskjellen, eller når produktene krever ulike innebygde drivere, tilgangsnivåer, forutsetninger for gjenoppretting eller dokumentasjon som må vedlikeholdes separat.

<a id="capabilities-and-compiled-drivers"></a>

## Funksjoner og innebygde drivere

En funksjonsdeklarasjon inneholder maskinvarefakta og ved behov en driver-ID med parametere av angitte typer. Driver-ID-er viser til implementasjoner kompilert inn i ha-paneld. Driveren validerer stier, verdiområder, hendelseskoder, pakkenavn og andre sikkerhetskritiske inndata. Stier som krever privilegier, velges fra kjernens lister over tillatte stier. De bevarte metadataene `provisioning.software.webview.artifact` viser til en URL, en versjon, en kontrollsum for artefakten og hashen til signataren. Disse opplysningene kompileres inn i og gjennomgås sammen med kjernen. Profilen kan ikke endre dette tillitsgrunnlaget. En oppdatering som eieren starter, sjekker den installerte leverandøren og kompatibiliteten før artefakten brukes. Profilen kan ikke angi en annen nedlasting eller et annet tillitsgrunnlag.

En profil kan ikke inneholde følgende.

- Skallkommandoer eller lister med argumenter
- Kommandonavn for hjelpetjenesten
- Vilkårlige lese- eller skriveoperasjoner i filsystemet
- Native biblioteker, ioctl-numre eller nyttelaster i byteformat
- APK-URL-er, signatarhasher eller nye oppdateringsartefakter
- Kjørbare uttrykk med tilgang til nettverk, filsystem, prosesser, refleksjon eller klokke
- Påloggingsopplysninger, Home Assistant-tokener eller MQTT-konfigurasjon

En deklarert funksjon er foreløpig bare en kandidat frem til driveren bekrefter den. Grensesnittet og diagnostikken bør skille mellom **deklarert**, **tilgjengelig**, **utilgjengelig** og **mangler tilgang**. YAML alene kan ikke bekrefte funksjonen.

<a id="compatibility-behaviour"></a>

## Håndtering av kompatibilitet

Ved kompatibilitetsfeil holder ha-paneld profilen inaktiv og lar panelet starte.

- Skjema `2` er det eneste godkjente dokumentspråket. Lagrede revisjoner med skjema 1 kan fortsatt vises i listen, eksporteres og slettes, men kan ikke aktiveres. Velges en inkompatibel revisjon, går appen tilbake til en kompatibel sist fungerende revisjon med skjema 2, en samsvarende medfølgende profil eller den medfølgende `generic.yaml`.
- En ukjent påkrevd driver eller omforming hindrer aktivering.
- Appen validerer installerte lokale revisjoner på nytt etter en oppdatering.
- Den opprinnelige YAML-en og innholdshashen kan fortsatt identifiseres etter validering og normalisering.
- Ved en aktiveringsfeil går appen tilbake til sist fungerende revisjon.
- Hvis ingen panelspesifikk profil kan kjøres, starter ha-paneld med den forsiktige oppførselen i den medfølgende `generic.yaml`. Hvis reserveprofilen mangler eller er skadet, holder en nødkonfigurasjon uten maskinvarefunksjoner det lokale administrasjonsgrensesnittet tilgjengelig, uten å deklarere panelmaskinvare.

Innholdshasher og eventuelle separat publiserte signaturer har ulike formål. I panelets egen aktiveringstransaksjon identifiserer revisjonshashen nøyaktig hvilken YAML som ble lagret og valgt. En ekstern signatur kan bidra til å identifisere en utgiver. Profilinnleseren bruker den aldri til å avgjøre hvilke tilganger som er tillatt. Verken hash eller signatur gir root-tilgang eller tillatelse til å hoppe over validering og bekreftelse.

<a id="matching-precedence"></a>

## Prioritert rekkefølge ved profilvalg

Denne rekkefølgen hindrer at fellesskapsfiler automatisk overtar på kjente produkter.

1. Et eksplisitt, gyldig administratorvalg låst til en eksakt medfølgende eller lokal revisjon.
2. Automatisk eksakt samsvar med en medfølgende profil.
3. Automatisk bruk av en medfølgende reserveprofil for kompatibilitet.
4. Generic.

Samsvarsregler for lokale profiler og fellesskapsprofiler vurderes bare ved forhåndsvisning og sammenligning. De inngår aldri i det automatiske profilvalget, så import eller lagring av en fil kan ikke overstyre gjenkjenningen av medfølgende profiler. Aktivering krever alltid et eksplisitt valg av en bestemt revisjon.

<a id="compatibility-checklist-for-authors"></a>

## Sjekkliste for kompatibilitet for profilforfattere

Kontroller følgende før du deler en ny revisjon.

- Skjema `2` og hvert felt valideres på den eldste kjerneversjonen filen oppgir å støtte.
- Alle påkrevde drivere finnes i denne versjonen.
- Testdata med eksakte fingeravtrykk dekker hver modell og fastvarefamilie du oppgir å støtte.
- Testdata som nesten samsvarer, gir ikke treff på et annet produkt med samme SoC.
- Hver overgang i en navngitt strategi er testet rett under, på og rett over grensen der det er relevant.
- Hver eksakte samsvarsgruppe har høyere gruppeprioritet enn sin brede kompatibilitetsregel, og testdata dekker overlapping mellom profiler.
- Profilen fungerer med utilgjengelig valgfri maskinvare og manglende tilgang uten å blokkere oppstart.
- Det er fortsatt mulig å gå tilbake til den forrige aktive revisjonen.
