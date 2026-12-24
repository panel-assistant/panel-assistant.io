---
title: Profilformat og kompatibilitet
description: Kommenteret oversigt over panelprofiler med skema 2 og de regler for validering, matchning og kompatibilitet, som panelappen håndhæver.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Panelprofiler, der indlæses under kørsel, er YAML-dokumenter med et lukket, versioneret skema. Denne side er en kommenteret oversigt. Den kørende panelapp leverer den maskinlæsbare beskrivelse til profilredigering og driverkataloget. Brug den selvstændige side <span lang="en">**Profile**</span> i den udgivne panelapp 1.0. I det kompatible udviklingsmiljø med Panel Assistant 1.1 skal du åbne **Alle paneler** → **Profiler** og vælge et panel under **Kontrollér på**. Editoren bruger det pågældende panels skema, og **Kontrollér** validerer på det panel.

<a id="document-model"></a>

## Dokumentmodel

En profil består af følgende områder:

| Område                | Formål                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Skema                 | Vælger det dokumentformat, ha-paneld kan fortolke.                                                                       |
| Identitet             | Stabilt profil-id og særskilt versioneret profilindhold.                                                                 |
| Metadata              | Læsbart navn, forfatter, kilde, links til visning, licens, modenhed, testet firmware og kendte begrænsninger.            |
| Krav                  | Mindste kompatible ha-paneld-kerne og de kompilerede drivere og funktioner, som dokumentet kræver.                       |
| Matchning             | Afgrænsede regler for panelets fingeraftryk.                                                                             |
| Funktioner og drivere | Hardwareoplysninger, valg af kompilerede drivere og typebestemte parametre.                                              |
| Navngivne strategier  | Valgfrie regler styret af kernen for det lille sæt understøttede firmware- og modelafhængige værdier.                    |
| Klargøringsønsker     | Software- og skærmanbefalinger, ønsket pakketilstand og valg af opskrifter styret af kernen. Giver aldrig en tilladelse. |

Rodfelterne omfatter `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` og `provisioning`. Feltnavne skrives med små bogstaver i `snake_case`. Store og små bogstaver skelnes i værdier, medmindre feltbeskrivelsen siger andet. Se det [minimale fællesskabseksempel](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

De nøjagtige tilladte enumværdier og id'er for drivere og opdateringsfiler fremgår af skemaet og driverkataloget fra den kørende version. Validér med samme udgivelse, som skal aktivere profilen.

<a id="closed-schema"></a>

## Lukket skema

Ukendte felter er fejl. Det fanger stavefejl, der ellers ubemærket kunne fjerne en sikkerhedsegenskab eller efterlade en funktion ukonfigureret. Skema 2 har intet frit udvidelsesområde. Angiv forfatter, HTTPS-kilde, licens i SPDX-stil, modenheden `draft`, `experimental` eller `verified`, testet firmware og begrænsninger i `metadata`. Disse værdier kan ikke angive matchning, drivere, adgang eller adfærd under kørsel.

Dublerede YAML-nøgler, aliaser og rekursive nøgler er fejl. Præcis ét YAML-dokument er tilladt. YAML-tags kan ikke konstruere app- eller Java-objekter, og profiler kan ikke indeholde betingelser med regulære udtryk. Indlæsningen tillader højst 20 indlejringsniveauer, 20.000 parserhændelser, 512 elementer i en enkelt mapning eller liste og 16.384 tegn i én streng. Hold dokumenterne enkle og eksplicitte, selv om YAML-editoren understøtter mere kompleks syntaks.

Hver YAML-revision må fylde højst 128 KiB. Det importerede katalog på hvert panel er adskilt fra Home Assistants bibliotek og begrænset til 128 revisioner i alt, 16 revisioner pr. profil-id og 4 MiB YAML. Eksportér og slet forældede, inaktive lokale revisioner, før du gemmer flere. Aktive, afventende og senest fungerende revisioner er fortsat beskyttet. Grænserne forhindrer, at profildeling opbruger panelets lager, eller at opstart skal fortolke et ubegrænset katalog.

Obligatoriske felter kan ikke være null. For valgfrie felter behandler den nuværende indlæsning normalt null, som om værdien manglede. Udelad ukendte værdier for at gøre hensigten tydelig. Tomme strenge, tomme lister og mapninger, nul og false er faktiske værdier og kan adskille sig fra en udeladt værdi eller en dokumenteret standardværdi.

<a id="identity-and-versions"></a>

## Identitet og versioner

Brug et stabilt, entydigt profil-id på 1 til 128 tegn. Det må kun indeholde små ASCII-bogstaver og cifre samt punktummer og bindestreger inde i id'et. To punktummer i træk er ikke tilladt. Brug helst forfatteren eller organisationen som præfiks, hvis et almindeligt modelnavn kan give kollision, f.eks. `org.example.wallpanel-x1`. Angiv ikke et firmwarenummer i id'et, hvis én profil med navngivne strategier kan dække hardwarefamilien.

Forfatteren bestemmer indholdsversionen og ændrer den, når profilens oplysninger eller adfærd ændres. Brug semantisk versionering, hvis profilen skal deles:

- Patch: Præciseringer eller metadata, der ikke ændrer matchning eller adfærd under kørsel.
- Minor: Supplerende funktionsoplysninger, en ny kompatibel firmwarevariant eller en sikrere anbefaling.
- Major: Ændret matchidentitet, drivervalg, rettighedskrav eller en anden ændring, der kræver en bevidst migrering.

ha-paneld bestemmer skemaversionen. Forfattere må ikke forhøje den for at versionere deres egen profil.

<a id="annotated-schema-2-field-overview"></a>

## Kommenteret feltoversigt for skema 2

»Påkrævet« betyder, at nøglen skal findes med den angivne type. »Valgfrit, standard …« angiver værdien ved udeladelse eller null for et valgfrit felt. `metadata.maturity`, `field` og `op` i en betingelse samt `desired_state` og `importance` for en pakke kan udelades, men må ikke være null. Ukendte nøgler på ethvert niveau giver fejl. Alle heltal skal kunne rummes i et 32-bit heltal med fortegn, før feltets snævrere interval kontrolleres. Tal skal forblive endelige efter konvertering til et 32-bit flydende kommatal, hvor feltet bruger denne taltype.

<a id="root-fields"></a>

### Rodfelter

| Felt           | Tilstedeværelse               | Type og validering                                                                                                                                                                                                                     |
| -------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Påkrævet                      | Heltal, præcis `2`. Skema 1 accepteres ikke.                                                                                                                                                                                           |
| `id`           | Påkrævet                      | Streng på 1 til 128 tegn. Små ASCII-bogstaver og cifre, med `.` eller `-` kun inde i strengen. `..` er forbudt.                                                                                                                        |
| `version`      | Påkrævet                      | Profilens indholdsversion med præcis tre punktumadskilte dele, hver `0` eller 1 til 9 cifre uden foranstillet nul. Valgfri punktumadskilte forhåndsudgivelses-id'er af ASCII-bogstaver, cifre og `-`. Intet suffiks med buildmetadata. |
| `display_name` | Påkrævet                      | Ikke-blank streng på 1 til 100 tegn.                                                                                                                                                                                                   |
| `soc_class`    | Påkrævet                      | Ikke-blank streng på 1 til 100 tegn.                                                                                                                                                                                                   |
| `soc`          | Valgfrit, ingen standardværdi | Strukturerede SoC-oplysninger dokumenteret i profilen. Se felterne nedenfor.                                                                                                                                                           |
| `metadata`     | Påkrævet                      | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `requires`     | Påkrævet                      | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `match`        | Påkrævet                      | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `platform`     | Påkrævet                      | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `hardware`     | Påkrævet                      | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `sensors`      | Valgfrit, standard `{}`       | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `identity`     | Valgfrit, standard `{}`       | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `input`        | Valgfrit, standard `{}`       | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `cpu`          | Valgfrit, standard `{}`       | Mapning. Se felterne nedenfor.                                                                                                                                                                                                         |
| `display`      | Valgfrit, standard `{}`       | Fysiske skærmoplysninger. Se felterne nedenfor.                                                                                                                                                                                        |
| `provisioning` | Påkrævet                      | Mapning med klargøringsønsker. Se felterne nedenfor.                                                                                                                                                                                   |

<a id="metadata-and-requires"></a>

### `metadata` og `requires`

| Felt                        | Tilstedeværelse               | Type og validering                                                                                                                                                                                                                                                                                |
| --------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Påkrævet                      | Ikke-blank streng på 1 til 100 tegn.                                                                                                                                                                                                                                                              |
| `metadata.source`           | Valgfrit, ingen standardværdi | Absolut HTTPS-URL på højst 500 tegn med ikke-tomt værtsnavn og uden brugeroplysninger i adressen.                                                                                                                                                                                                 |
| `metadata.links`            | Valgfrit, standard `[]`       | Liste med højst otte eksterne links til visning. ha-paneld henter eller forudindlæser dem aldrig og bruger dem aldrig til klargøring. URL'er og etiketter skal være unikke, og et link må ikke gentage `metadata.source`.                                                                         |
| `metadata.links[].label`    | Påkrævet pr. element          | Ikke-blank visningsetiket på 1 til 48 tegn uden kontroltegn eller Unicode-formateringstegn. Profilgrænsefladen viser også destinationsværtsnavnet i et isoleret tekstafsnit.                                                                                                                      |
| `metadata.links[].url`      | Påkrævet pr. element          | Absolut HTTPS-URL med samme regler for de 500 tegn, værtsnavn og fravær af brugeroplysninger som `metadata.source`.                                                                                                                                                                               |
| `metadata.license`          | Påkrævet                      | Streng i SPDX-stil med et eller flere id'er på 1 til 64 tegn, der matcher `[A-Za-z0-9][A-Za-z0-9.+-]*`, kun adskilt med `AND` eller `OR`. Parenteser, `WITH` og fri tekst accepteres ikke.                                                                                                        |
| `metadata.maturity`         | Valgfrit, standard `draft`    | `draft`, `experimental` eller `verified`.                                                                                                                                                                                                                                                         |
| `metadata.tested_firmware`  | Valgfrit, standard `[]`       | Liste med højst 32 ikke-blanke strenge på hver højst 120 tegn.                                                                                                                                                                                                                                    |
| `metadata.limitations`      | Valgfrit, standard `[]`       | Liste med højst 32 ikke-blanke strenge på hver højst 500 tegn.                                                                                                                                                                                                                                    |
| `requires.min_core_version` | Valgfrit, ingen standardværdi | Punktumadskilt udgivelsesversion på højst 64 tegn: 1 til 4 numeriske dele på 1 til 6 cifre hver, eventuelt med punktumadskilte forhåndsudgivelses-id'er af alfanumeriske ASCII-tegn og `-`. Den kørende kerne skal være samme eller nyere version, også efter rækkefølgen for forhåndsudgivelser. |
| `requires.drivers`          | Påkrævet                      | Liste med kerne-driver-id'er. Ukendte id'er giver fejl. Drivere krævet af en angivet funktion skal stå på listen. En driver, der ellers ikke bruges, giver en advarsel.                                                                                                                           |

### `soc`

`soc_class` er stadig den obligatoriske, brede familiebetegnelse. Den valgfrie, strukturerede blok indeholder oplysninger, Android generelt ikke kan fastslå pålideligt, f.eks. om et nominelt firekernet panel bruger Cortex-A35- eller Cortex-A55-kerner. Panelets oversigt (<span lang="en">**Dashboard**</span> i 1.0, **Oversigt** i 1.1-udviklingsversionen) kan vise oplysningerne. Det kan siden <span lang="en">**Profile**</span> i den udgivne 1.0-app også. Den korte offentlige `/diag`-rapport udelader dem. Angiv kun oplysninger fra en offentlig kilde eller med dokumentation fra hardware. Udelad ukendte felter frem for at gætte.

| Felt                           | Tilstedeværelse               | Type og validering                                                                                                                                       |
| ------------------------------ | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Påkrævet, når `soc` findes    | Ikke-blankt modelnavn på 1 til 100 tegn uden C0- eller DEL-kontroltegn.                                                                                  |
| `soc.introduced_year`          | Valgfrit, ingen standardværdi | Heltal fra 1970 til 2100. Brug året for SoC'ens offentlige introduktion frem for panelets udgivelsesår.                                                  |
| `soc.cpu_cores`                | Valgfrit, standard `[]`       | Højst otte arkitekturgrupper og 256 kerner i alt. En tom liste betyder, at modellen er kendt, men at CPU-topologien ikke er tilstrækkeligt dokumenteret. |
| `soc.cpu_cores[].architecture` | Påkrævet pr. element          | Ikke-blank kernearkitektur på 1 til 64 tegn uden kontroltegn. Arkitekturerne skal være unikke uanset store og små bogstaver.                             |
| `soc.cpu_cores[].count`        | Påkrævet pr. element          | Heltal fra 1 til 128.                                                                                                                                    |

### `match`

`match.any` betyder ELLER mellem grupper. En gruppes `all`-liste betyder OG mellem betingelser. En betingelses `values`-liste betyder ELLER. Sammenligningen skelner mellem store og små bogstaver i buildoplysninger, som ha-paneld allerede har konverteret til små bogstaver.

| Felt                       | Tilstedeværelse             | Type og validering                                                                                                                                                                                                                                                   |
| -------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Påkrævet                    | Heltal fra 0 til 1000. Afgør rækkefølgen efter sammenligning af matchende gruppers prioritet.                                                                                                                                                                        |
| `match.fallback`           | Påkrævet                    | Boolesk værdi. `true` er kun gyldigt for den medfølgende profil med id'et `generic`. Importerede profiler og fællesskabsprofiler kan ikke være reservevalg.                                                                                                          |
| `match.any`                | Påkrævet                    | Liste med højst 64 gruppeobjekter. En profil uden reservestatus kræver mindst én gruppe. Medfølgende Generic må bruge en tom liste.                                                                                                                                  |
| `match.any[].priority`     | Påkrævet                    | Heltal fra 0 til 1000. Angiver grenens specificitet og bruges før profilprioriteten.                                                                                                                                                                                 |
| `match.any[].all`          | Påkrævet                    | Liste med 1 til 8 betingelsesobjekter.                                                                                                                                                                                                                               |
| `match.any[].all[].field`  | Valgfrit, standard `model`  | `model`, `device`, `product_version` eller `build_display`. Panelapp 1.1 accepterer også: `lineage_device`, `system_device`, `smatek_show_navigationbar`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board`, `product`. |
| `match.any[].all[].op`     | Valgfrit, standard `equals` | `equals`, `starts_with` eller `contains`. Panelapp 1.1 accepterer også: `not_equals`. I 1.1 skal en gruppe have mindst én betingelse, der ikke bruger `not_equals`.                                                                                                  |
| `match.any[].all[].values` | Påkrævet                    | Liste med 1 til 32 ikke-blanke strenge med små bogstaver. Hver må højst have 100 tegn og må ikke indeholde C0- eller DEL-kontroltegn.                                                                                                                                |

<a id="platform-and-hardware"></a>

### `platform` og `hardware`

| Felt                                     | Tilstedeværelse               | Type og validering                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Påkrævet                      | `none`, `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                  |
| `platform.app_can_su`                    | Påkrævet                      | Boolesk værdi. Skal være `false`, når `su_form` er `none`. Formen `android` eller `toolbox` kan stadig angives med `false`, hvis appens sandkasse afskærer adgang.                                                                                                                                                                                                                                  |
| `platform.has_recents`                   | Valgfrit, standard `true`     | Boolesk værdi.                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_native_navbar`             | Valgfrit, ingen standardværdi | Udelad feltet for at kontrollere, om firmwarens navigationslinje er synlig. Et udtrykkeligt `true` eller `false` tilsidesætter kontrollen.                                                                                                                                                                                                                                                          |
| `platform.launcher.vendor_home_packages` | Valgfrit, standard tom liste  | Liste med højst 8 unikke Android-pakkenavne. Det kan være producentapps, der registreres som Androids startskærm uden at være en appoversigt, f.eks. producentens kontrolapp. Navigationslinjens startappknap springer dem over. Hvis ingen andre kvalificerer sig, åbner den panelets startapp, som stadig viser dem i applisten.                                                                  |
| `hardware.led`                           | Påkrævet                      | Mapning med LED-felterne nedenfor.                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.led.mechanism`                 | Påkrævet                      | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` eller `sysfs-daemon`. Mekanismer, der kun virker via dæmonen, afvises, når `platform.app_can_su` er `true`.                                                                                                                                                                                                                             |
| `hardware.led.transfer`                  | Valgfrit, standard `identity` | Vælger en kompileret omsætningskurve. Eksempler er `identity`, `rk3576-four-bit`, `perceptual`, `gamma` og målte `points`. Brug skemaet fra panelet til parametrene.                                                                                                                                                                                                                                |
| `hardware.screen_off`                    | Påkrævet                      | Vælger en kompileret driver til slukning af skærmen, f.eks. `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` eller `vendor-rpc`. Krav til rettigheder og lokal vækning afhænger af den valgte vej. Brug panelets skema, og verificér vejen på hardware.                                                                                              |
| `hardware.has_button_backlight`          | Valgfrit, standard `false`    | Boolesk værdi. Sand vælger den afgrænsede funktion til knapbagbelysning via hjælpeprocessen.                                                                                                                                                                                                                                                                                                        |
| `hardware.local_wake`                    | Valgfrit, ingen standardværdi | Liste med unikke værdier fra `touch`, `proximity` og `button`. De angiver, hvordan et helt mørkt panel kan vækkes lokalt. `touch` betyder enhver berøring, `proximity` et vink efter nærhedskalibrering og `button` en fysisk knap. Udelad, hvis det er ukendt. En tom liste erklærer, at kun Home Assistant kan vække panelet. Home Assistant kan altid vække det og står derfor aldrig på listen. |
| `hardware.zigbee_gateway_dir`            | Valgfrit, ingen standardværdi | Den nøjagtige tilladte sti `/vendor/bin/siliconlabs_host`. Ingen anden sti accepteres.                                                                                                                                                                                                                                                                                                              |
| `hardware.relay_base`                    | Valgfrit, ingen standardværdi | Én nøjagtig, tilladt sti: `/sys/class/relay`, `/sys/class/st_relay` eller `/sys/class/strelay`. Panelapp 1.1 accepterer også: `/sys/devices/platform/leds`.                                                                                                                                                                                                                                         |
| `hardware.relay_base_fallbacks`          | Valgfrit, standard `[]`       | Liste med højst tre stier fra samme tilladelsesliste for relæer. Elementerne skal være unikke og må ikke gentage `relay_base`.                                                                                                                                                                                                                                                                      |
| `hardware.button_led_gpio_base`          | Valgfrit, ingen standardværdi | Heltal fra 0 til 4092, som angiver den første GPIO i en blok på fire.                                                                                                                                                                                                                                                                                                                               |
| `hardware.camera`                        | Valgfrit, ingen standardværdi | Boolesk værdi med tre tilstande. Udeladelse tillader Android-registrering, `true` erklærer en kandidat, selv om registreringen fejler, og `false` undertrykker kameraet. Optagelse kræver altid en tilknyttet skærmindikator. Mens skærmen er slukket, kræves også aktiv LED-indikation. Uden indikator, der virker med slukket skærm, stopper optagelsen, når skærmen slukkes.                     |
| `hardware.microphone`                    | Valgfrit, ingen standardværdi | `true` erklærer en dokumenteret mikrofon, og `false` undertrykker den. Udelades feltet, undersøger appen, om Android registrerer en indbygget mikrofon, og kontrollerer derefter optagelse, før den begynder at lytte. Uafhængigt af, om der er et kamera.                                                                                                                                          |
| `hardware.camera_lens_offset_px`         | Valgfrit                      | Heltal med antal skærmpixel fra den øverste kant af det aktive skærmområde op til midten af kameralinsen. Aktivitetsindikatoren tegnes som en bue centreret om linsen. Feltet placerer buen. Målet afhænger af kanten omkring skærmen og varierer mellem enheder. Har du ikke målt det, kan feltet udelades, så indikatoren bruger standardværdien.                                                 |
| `hardware.touch_click_gain`              | Valgfrit, standard `0.2`      | Tal fra 0,05 til og med 1,0. Skalerer lydstyrken for bekræftelsesklik ved berøring, hvis standardlyden er for høj eller lav på enheden.                                                                                                                                                                                                                                                             |

<a id="sensors-and-identity"></a>

### `sensors` og `identity`

| Felt                            | Tilstedeværelse                   | Type og validering                                                                                                                                                                             |
| ------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Valgfrit, ingen standardværdi     | Ikke-blank streng på 1 til 100 tegn uden C0- eller DEL-kontroltegn. Angiver brug af Androids nærhedssensor, når feltet findes.                                                                 |
| `sensors.proximity_gpio`        | Valgfrit, ingen standardværdi     | Heltal fra 0 til 4095 for den understøttede binære GPIO-vej via root.                                                                                                                          |
| `sensors.light_technology`      | Valgfrit, ingen standardværdi     | Ikke-blank streng på 1 til 100 tegn uden C0- eller DEL-kontroltegn. Angiver brug af Androids sensor for omgivelseslys, når feltet findes.                                                      |
| `sensors.vi530x`                | Valgfrit, standard `false`        | Boolesk værdi. Stiller en VI530x-afstandskilde med løbetidsmåling til rådighed. Den startes via ioctl af hjælpeprocessen og aflæses derefter løbende. Kræver den autentificerede hjælpeproces. |
| `sensors.cht8305`               | Valgfrit, standard `false`        | Boolesk værdi. Aktiverer den nøjagtige CHT8305-kompatible indeklimaindgang, som kernen understøtter via den autentificerede hjælpeproces.                                                      |
| `sensors.room_temp_offset_c`    | Valgfrit, standard `0.0`          | Endeligt tal fra -30 til og med 30 °C.                                                                                                                                                         |
| `identity.manufacturer`         | Valgfrit, ingen standardværdi     | Ikke-blank streng på 1 til 100 tegn uden C0- eller DEL-kontroltegn. Hvis feltet mangler, udledes værdien under kørsel.                                                                         |
| `identity.model`                | Valgfrit, ingen standardværdi     | Ikke-blank streng på 1 til 100 tegn uden C0- eller DEL-kontroltegn. Hvis feltet mangler, udledes værdien under kørsel.                                                                         |
| `identity.model_label_strategy` | Valgfrit, standard `display-name` | `display-name` eller `nspanel-product-version`.                                                                                                                                                |

En gemt revision med skema 2 kan indeholde `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` eller `proximity_graded_strategy`. Indlæsningen accepterer de udgåede nøgler af kompatibilitetshensyn. De ignoreres ved indlæsning og udelades, når et profildokument serialiseres. Eksport af en uforanderlig, gemt revision bevarer de oprindelige byte. Det særskilte felt `sensors.proximity_calibration` kan angive målte standardkalibreringer til egnede, aktuelle kilder. Appen kontrollerer kilden under kørsel, før den rapporterer normaliserede værdier, og kan bruge kalibrering gemt gennem den guidede opsætning.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` og `display`

| Felt                                | Tilstedeværelse                              | Type og validering                                                                                                                                                                                       |
| ----------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Valgfrit, standard `[]`                      | Liste med højst 32 evdev-tilknytningsobjekter. Dublerede par af `(sw, code)` afvises, selv om deres enhedsknuder er forskellige. Tilknytninger med forskellige `device_name`-værdier må bruge samme par. |
| `input.evdev_buttons[].node`        | Påkrævet, medmindre `device_name` er angivet | Streng, der matcher `/dev/input/eventN`, hvor `N` er 1 til 3 decimalcifre. Ingen anden enhedssti accepteres.                                                                                             |
| `input.evdev_buttons[].device_name` | Påkrævet, medmindre `node` er angivet        | Det nøjagtige navn på inputenheden i Android, højst 128 tegn. Tasterne modtages via Androids `AccessibilityService` uden hjælpeprocessen. Kan ikke kombineres med `node`, `grab: true` eller `sw: true`. |
| `input.evdev_buttons[].code`        | Påkrævet pr. element                         | Kode for en Linux-inputhændelse eller kontakt, som heltal fra 1 til 767.                                                                                                                                 |
| `input.evdev_buttons[].grab`        | Påkrævet pr. element                         | Boolesk værdi. Sand anmoder om eksklusiv `EVIOCGRAB`.                                                                                                                                                    |
| `input.evdev_buttons[].event_type`  | Påkrævet pr. element                         | Streng på højst 64 tegn, der matcher `KEYCODE_[A-Z0-9_]+`.                                                                                                                                               |
| `input.evdev_buttons[].sw`          | Valgfrit, standard `false`                   | Boolesk værdi. Falsk vælger `EV_KEY`, sand vælger `EV_SW`.                                                                                                                                               |
| `input.evdev_buttons[].release`     | Valgfrit, standard `false`                   | Boolesk værdi. Sand rapporterer også, når tasten slippes, som værdien af `event_type` efterfulgt af `_RELEASED`.                                                                                         |
| `cpu.governors`                     | Valgfrit, ingen standardværdi                | Mapning, hvor kun nøglerne `Performance`, `Efficiency` og `Auto` er tilladt. Hver værdi er et navn på en CPU-regulator på 1 til 32 tegn, der matcher `[a-z][a-z0-9_-]*`.                                 |
| `display.physical_ppi`              | Valgfrit, ingen standardværdi                | Heltal fra 50 til 1000.                                                                                                                                                                                  |

### `provisioning`

| Felt                                          | Tilstedeværelse                                        | Type og validering                                                                                                                                                                                                   |
| --------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Udgået kompatibilitetsfelt                             | Ældre værdier accepteres og ignoreres. De giver ingen adgang under kørsel.                                                                                                                                           |
| `provisioning.software`                       | Valgfrit, standard `{}`                                | Mapning med softwareregler styret af kernen.                                                                                                                                                                         |
| `provisioning.software.webview.artifact`      | Valgfrit, ingen standardværdi                          | Et id styret af kernen fra tabellen nedenfor. Profilen kan ikke angive URL, version eller signeringshash.                                                                                                            |
| `provisioning.software.companion.max_version` | Påkrævet, når `provisioning.software.companion` findes | Punktumadskilt udgivelsesversion med samme syntaks og 64-tegnsgrænse som `requires.min_core_version`.                                                                                                                |
| `provisioning.display.density`                | Valgfrit, ingen standardværdi                          | Heltal fra 80 til 640 dpi eller den navngivne strategi `nspanel-variant`.                                                                                                                                            |
| `provisioning.display.font_scale`             | Valgfrit, ingen standardværdi                          | Endeligt tal fra 0,5 til og med 1,5.                                                                                                                                                                                 |
| `provisioning.packages`                       | Valgfrit, standard `[]`                                | Liste med 0 til 128 objekter, der angiver ønsket pakketilstand.                                                                                                                                                      |
| `provisioning.packages[].package`             | Påkrævet pr. element                                   | Unikt Android-pakkenavn, der matcher `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                                      |
| `provisioning.packages[].desired_state`       | Valgfrit, standard `disabled`                          | `disabled`. Beskriver måltilstanden og udgør ikke et samtykke til at udføre ændringen.                                                                                                                               |
| `provisioning.packages[].importance`          | Valgfrit, standard `optional`                          | `recommended` eller `optional`. Vigtigheden styrer kun visningen. Ingen af værdierne betyder, at ændringen anvendes som standard.                                                                                    |
| `provisioning.packages[].tags`                | Valgfrit, standard `[]`                                | Liste med højst otte mærker. Hvert mærke har 1 til 24 tegn, begynder med et lille ASCII-bogstav og kan derefter kun indeholde små bogstaver, cifre eller `-`.                                                        |
| `provisioning.packages[].note`                | Valgfrit, standard tom streng                          | Streng på højst 500 tegn. Bemærkningerne forklarer anbefalingen og angiver ingen fremgangsmåde.                                                                                                                      |
| `provisioning.recipes`                        | Valgfrit, standard `[]`                                | Liste med højst 32 valg af opskrifter styret af kernen.                                                                                                                                                              |
| `provisioning.recipes[].id`                   | Påkrævet pr. element                                   | Unikt registreret id. Skema 2 kender `nspanel-pro.watchdog-e2big-repair` og `tpa10.vendor-stack-minimize`. Et opskriftselement må ikke indeholde argumenter, kommandoer, URL'er eller definitioner af arbejdsforløb. |

WebView-id'erne nedenfor matcher følgende builds og kompatibilitetsoplysninger, som kernen styrer:

| Fil-id                | Build styret af kernen                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`. ARM-ABI'er `armeabi-v7a` og `arm64-v8a`. Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`. ARM-ABI `armeabi-v7a`. Android 10 eller nyere.                   |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`. ARM-ABI'er `armeabi-v7a` og `arm64-v8a`. Android 10 eller nyere. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`. ARM-ABI `armeabi-v7a`. Android 10 eller nyere.                   |

Feltet for WebView-opdateringsfil vælger et build, hvis hentested, kontrolsum, pakke, version og signeringsidentitet er kompileret ind i kernen. En opdatering af panelappen, der startes fra Home Assistant, kan også installere en kompatibel WebView. Hvis opdateringen ikke bliver færdig, kan du prøve igen via opdateringens reparation. Import eller aktivering af en profil starter ikke en opdatering. Se [Opdatér WebView](/da/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Betingede driverkrav

Hver driver, som angivne felter vælger, skal fremgå af `requires.drivers`. Panelets driverkatalog angiver de rettigheder, hver driver kræver. Flere veje via Android og producenttjenester virker uden root.

| Betingelse i profilen                                                      | Krævet driver               |
| -------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` og `platform.app_can_su: true`                 | `access.android-su`         |
| `platform.su_form: toolbox` og `platform.app_can_su: true`                 | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                       | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                     | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                              | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                     | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                                     | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                          | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                      | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                            | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                      | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                        | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                          | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                            | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` er angivet                                   | `radio.siliconlabs-host`    |
| `hardware.relay_base` er angivet, eller `relay_base_fallbacks` er ikke tom | `relay.sysfs`               |
| `hardware.button_led_gpio_base` er angivet                                 | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                      | `input.button-backlight`    |
| `sensors.proximity_technology` eller `sensors.light_technology` er angivet | `sensor.android`            |
| `sensors.proximity_gpio` er angivet                                        | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                    | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                     | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` er angivet                                    | `input.evdev`               |
| `input.evdev_buttons[].device_name` er angivet                             | `input.android-keys`        |
| `provisioning.software.webview` er angivet                                 | `update.webview`            |

<a id="syntax-and-storage-quotas"></a>

### Syntaks- og lagergrænser

| Omfang                                     | Grænse                                        |
| ------------------------------------------ | --------------------------------------------- |
| Én rå YAML-revision                        | 128 KiB i UTF-8-byte.                         |
| Antal YAML-dokumenter                      | Præcis ét. Tomt input er ugyldigt.            |
| YAML-aliaser                               | Ingen.                                        |
| Indlejring                                 | Højst 20 niveauer af samlinger.               |
| Parserarbejde                              | Højst 20.000 parserhændelser.                 |
| En enkelt mapning eller liste              | Højst 512 elementer før snævrere feltgrænser. |
| En enkelt streng                           | Højst 16.384 tegn før snævrere feltgrænser.   |
| Panelets katalog over importerede profiler | Højst 128 revisioner.                         |
| Ét importeret profil-id på et panel        | Højst 16 revisioner.                          |
| Lager til importeret YAML på et panel      | Højst 4 MiB i alt.                            |

<a id="requirements"></a>

## Krav

Profilen angiver den krævede minimumsadfærd fra kernen og de kompilerede drivere, den behøver. Valideringen afviser profilen, hvis et krav ikke kan opfyldes. Et uopfyldt krav betyder, at det kørende ha-paneld-build ikke kender mekanismen. En mislykket kontrol under kørsel betyder, at mekanismen findes i kernen, men ikke kunne tilgås på dette panel.

Udvid ikke kravene på forhånd. En ubrugt driver, der kræver forhøjede rettigheder, gør profilen sværere at køre og gennemgå uden at tilføje funktioner.

<a id="match-rules"></a>

## Matchregler

Matchregler bruger kun de uforanderlige værdier for `match.any[].all[].field`, som ha-paneld stiller til rådighed. En `match.any`-liste er ELLER. Betingelserne i en gruppes `all`-liste er OG. Betingelserne understøtter `equals`, `not_equals` (1.1), `starts_with` og `contains` mod forventede værdier med små bogstaver. Regulære udtryk er aldrig tilladt.

Hver gruppe har en grenprioritet `priority` fra 0 til 1000. Den matchende medfølgende profil med den højest prioriterede matchende gruppe vinder. Profilens `match.priority` afgør valget, hvis grupperne står lige. Ved fuldstændig lighed vælges Generic. Brug højere gruppeprioritet til eksakt produktidentitet og lavere prioritet til brede reservevalg. En regel, der kun matcher `px30`, `rk3326`, `rk3566`, `rk3576` eller et tilsvarende genbrugt referencenavn, er ikke tilstrækkelig dokumentation til hardwarespecifik betjening.

Matchning vælger en kandidatprofil. Driverne kontrollerer stadig under kørsel, om funktionen er tilgængelig. Hvis kontrollen og erklæringen er uenige, gælder det konservative resultat.

<a id="named-model-strategies"></a>

## Navngivne modelstrategier

Skemaet har intet generelt udtrykssprog og ingen sektion til vilkårlige betingede ændringer. Kernen styrer et lille, afgrænset sæt navngivne strategier:

- `identity.model_label_strategy: nspanel-product-version` afkoder NSPanel-varianten og firmwarebetegnelsen.
- `provisioning.display.density: nspanel-variant` vælger den dokumenterede skærmtæthed for 86P eller 120P.
- Standarden `display-name` og faste heltalsværdier springer disse omregninger over.

`hardware.relay_base_fallbacks` er almindelige, afgrænsede data for kendte, understøttede omdøbninger af relæklasser. Feltet giver hverken adgang til et udtryk eller en vilkårlig søgning efter stier.

Strategierne er kompilerede, afgrænsede omregninger med navne i skemaet. De er ikke scripts fra profilen og kan hverken udføre I/O eller kalde drivere. Skemaet fra panelet beskriver de understøttede strategier og deres input.

Opret særskilte profiler, hvis ingen navngiven strategi dækker forskellen, eller hvis produkterne kræver andre kompilerede drivere, rettighedsniveauer, gendannelsesforventninger eller særskilt vedligeholdt dokumentation.

<a id="capabilities-and-compiled-drivers"></a>

## Funktioner og kompilerede drivere

En funktionserklæring indeholder hardwareoplysninger og ved behov et driver-id med typebestemte parametre. Driver-id'erne angiver implementeringer, der er kompileret ind i ha-paneld. Driveren validerer stier, intervaller, hændelseskoder, pakkenavne og andet sikkerhedsfølsomt input. Privilegerede stier vælges fra kernens tilladelseslister. De bevarede metadata i `provisioning.software.webview.artifact` angiver en URL, version, kontrolsum og signeringshash, der er indbygget i og gennemgået sammen med kernen. En profil kan ikke omdefinere dette tillidsgrundlag. En opdatering, som ejeren starter, kontrollerer den installerede WebView-udbyder og dens kompatibilitet, før den bruger filen. Profilen kan ikke angive en anden download eller et andet tillidsgrundlag.

Profiler kan ikke levere:

- Shellkommandoer eller argumentlister.
- Kommandonavne til hjælpeprocessen.
- Vilkårlige læse- eller skriveoperationer på filsystemet.
- Native biblioteker, ioctl-numre eller byteindhold.
- APK-URL'er, signeringshashes eller nye opdateringsfiler.
- Eksekverbare udtryk med adgang til netværk, filsystem, processer, refleksion eller ur.
- Loginoplysninger, Home Assistant-tokens eller MQTT-konfiguration.

En erklæret funktion er kun en kandidat, indtil driveren bekræfter den. Grænsefladen og diagnostikken bør skelne mellem **erklæret**, **tilgængelig**, **utilgængelig** og **manglende rettigheder**, frem for at bruge YAML som bevis.

<a id="compatibility-behaviour"></a>

## Adfærd ved kompatibilitetsproblemer

ha-paneld behandler kompatibilitetsfejl som problemer med inaktive profiler og holder panelets opstart i gang:

- Skema `2` er det eneste accepterede dokumentformat. Gemte revisioner med skema 1 kan stadig vises, eksporteres og slettes, men kan ikke aktiveres. Hvis en valgt revision er inkompatibel, vælges en senest fungerende, kompatibel revision med skema 2, en matchende medfølgende profil eller den medfølgende `generic.yaml`.
- En ukendt påkrævet driver eller omregning forhindrer aktivering.
- Installerede lokale revisioner valideres igen efter en opdatering af appen.
- Den oprindelige YAML og dens indholdshash kan stadig identificeres efter validering og normalisering.
- En mislykket aktivering vender tilbage til den senest fungerende revision.
- Hvis ingen panelspecifik profil kan køre, starter ha-paneld med den konservative adfærd fra den medfølgende `generic.yaml`. Hvis den medfølgende reserveprofil mangler eller er beskadiget, holder en nødkontrakt uden funktionserklæringer den lokale administrationsgrænseflade tilgængelig uden at antage noget om panelets hardware.

En indholdshash og en særskilt offentliggjort signatur beskriver forskellige forhold. Ved lokal aktivering identificerer revisionens hash præcis den YAML, der blev gemt og valgt. En ekstern signatur kan hjælpe med at identificere udgiveren, men indlæsningen af profiler bruger den ikke til at afgøre rettigheder. Ingen af delene giver root eller tilladelse til at omgå validering og bekræftelse.

<a id="matching-precedence"></a>

## Rækkefølge for matchning

Rækkefølgen beskytter kendte produkter mod, at fællesskabsprofiler aktiveres implicit:

1. Administratorens udtrykkelige, gyldige valg fastlåst til en nøjagtig medfølgende eller lokal revision.
2. Eksakt automatisk match af medfølgende profiler.
3. Automatisk medfølgende reservevalg for kompatibilitet.
4. Generic.

Matchregler for lokale profiler og fællesskabsprofiler vurderes kun ved forhåndsvisning og sammenligning. De deltager aldrig i automatisk valg, så import og gemning kan ikke tilsidesætte den medfølgende registrering. Aktivering kræver altid et udtrykkeligt valg, der fastlåser revisionen.

<a id="compatibility-checklist-for-authors"></a>

## Tjekliste til profilforfattere

Kontrollér følgende, før du deler en ny revision:

- Skema `2` og hvert felt validerer på den ældste kerneversion, filen angiver.
- Hver påkrævet driver findes i den pågældende version.
- Testdata for eksakte fingeraftryk dækker alle angivne modeller og firmwarefamilier.
- En test med en næsten identisk identitet matcher ikke et andet produkt med samme SoC.
- Hver grænse i en navngiven strategi er testet lige under, præcis på og lige over overgangen, hvor det er relevant.
- Hver eksakt matchgruppe har højere grenprioritet end sit brede reservevalg. Datagrundlaget omfatter test af kollisioner mellem profiler.
- Profilen fungerer uden tilgængelig valgfri hardware og uden tilgængelige rettigheder og uden at blokere opstarten.
- Den tidligere aktive revision kan stadig bruges til tilbagerulning.
