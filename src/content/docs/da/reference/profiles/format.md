---
title: Profilformat og kompatibilitet
description: Oversigt over felter, værdier og grænser for panelprofiler med skema 2 samt de regler for matchning og kompatibilitet, som panelappen håndhæver.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Tag udgangspunkt i det [minimale fællesskabseksempel](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml), og rediger felterne nedenfor. Kontrollér derefter filen på det panel, der skal bruge den:

- **Panel Assistant 1.1 med panelapp 1.1:** Åbn **Alle paneler** → **Profiler**. Vælg panelet under **Kontrollér på**, og vælg derefter **Kontrollér**.
- **Panelapp 1.0:** Åbn siden **Profil** på panelet, og vælg **Validér YAML**.

Kontrollér filen med den appversion, der skal aktivere profilen. Denne side giver et overblik. Den pågældende versions skema og driverkatalog definerer alle felter og tilladte værdier. Se hele fremgangsmåden i [Panelprofiler, der indlæses under kørsel](/da/reference/profiles/).

Hvis kontrollen mislykkes, skal du gå til den feltsti og linje, som fejlmeddelelsen angiver. Se [YAML-filen kan ikke importeres](/da/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Skriveregler

- Feltnavne skrives med små bogstaver i `snake_case`. Der skelnes mellem store og små bogstaver i værdier, medmindre feltbeskrivelsen siger andet.
- Felter, som panelappen ikke kender, dublerede nøgler, aliaser og rekursive nøgler giver fejl.
- YAML-tags kan ikke oprette objekter. Regulære udtryk understøttes ikke.
- Obligatoriske felter kan ikke være null. Udelad et valgfrit felt, hvis du ikke kender værdien.
- Tomme strenge, lister eller mapninger, nul og `false` kan give et andet resultat end at udelade feltet.

<a id="syntax-and-storage-quotas"></a>

### Syntaks- og lagergrænser

| Omfang                                | Grænse                                            |
| ------------------------------------- | ------------------------------------------------- |
| Én rå YAML-revision                   | 128 KiB målt i UTF-8-byte.                        |
| Antal YAML-dokumenter                 | Præcis ét. Tomt input er ugyldigt.                |
| YAML-aliaser                          | Ingen.                                            |
| Indlejring                            | Højst 20 niveauer af samlinger.                   |
| Parserarbejde                         | Højst 20.000 parserhændelser.                     |
| En enkelt mapning eller liste         | Højst 512 elementer. Nogle felter tillader færre. |
| En enkelt streng                      | Højst 16.384 tegn. Nogle felter tillader færre.   |
| Importerede profiler på et panel      | Højst 128 revisioner.                             |
| Ét importeret profil-id på et panel   | Højst 16 revisioner.                              |
| Lager til importeret YAML på et panel | Højst 4 MiB i alt.                                |

De sidste tre grænser gælder ikke for Home Assistants bibliotek. Se [Det lokale profilkatalog er fuldt](/da/reference/profiles/testing/#the-local-profile-catalogue-is-full) for at frigøre plads på et panel.

<a id="identity-and-versions"></a>

## Identitet og versioner

Vælg et `id`, der ikke ændrer sig. Hvis et modelnavn kan give en kollision, skal du tilføje et præfiks, f.eks. `org.example.wallpanel-x1`.

Forøg `version`, når profilen ændres. Lad `schema` stå på `2`. Brug semantisk versionering, hvis du deler profilen:

- Patch: Ingen ændring af matchning eller adfærd.
- Minor: Nye funktioner, en ny kompatibel firmwarevariant eller en sikrere anbefaling.
- Major: Ændret matchidentitet, drivere eller rettighedskrav eller andre ændringer, der kræver migrering.

<a id="fields"></a>

## Felter

»Påkrævet« betyder, at nøglen skal findes. For et felt med `[]` skal den findes i hvert element. »Valgfrit« alene betyder, at der ikke er nogen standardværdi. For de fleste valgfrie felter svarer null til at udelade nøglen.

»Almindelig tekst« betyder en ikke-blank streng uden C0- eller DEL-kontroltegn.

Disse valgfrie felter må ikke være null:

- `metadata.maturity`
- `field` og `op` i en betingelse
- `desired_state` og `importance` for en pakke.

Heltal skal kunne rummes i et 32-bit heltal med fortegn. I felter med flydende tal skal værdierne være endelige og kunne repræsenteres med 32 bit.

<a id="root-fields"></a>

### Rodfelter

| Felt           | Tilstedeværelse         | Type og validering                                                                                                                                                                                        |
| -------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Påkrævet                | Heltal, præcis `2`.                                                                                                                                                                                       |
| `id`           | Påkrævet                | Streng på 1 til 128 tegn. Små ASCII-bogstaver og cifre, med `.` eller `-` kun inde i strengen. `..` er forbudt.                                                                                           |
| `version`      | Påkrævet                | Præcis tre punktumadskilte dele, hver `0` eller 1 til 9 cifre uden foranstillet nul. Valgfrie punktumadskilte forhåndsudgivelses-id'er af ASCII-bogstaver, cifre og `-`. Intet suffiks med buildmetadata. |
| `display_name` | Påkrævet                | Ikke-blank streng på 1 til 100 tegn.                                                                                                                                                                      |
| `soc_class`    | Påkrævet                | Overordnet betegnelse for chipfamilien. Ikke-blank streng på 1 til 100 tegn.                                                                                                                              |
| `soc`          | Valgfrit                | Mapning.                                                                                                                                                                                                  |
| `metadata`     | Påkrævet                | Mapning.                                                                                                                                                                                                  |
| `requires`     | Påkrævet                | Mapning.                                                                                                                                                                                                  |
| `match`        | Påkrævet                | Mapning.                                                                                                                                                                                                  |
| `platform`     | Påkrævet                | Mapning.                                                                                                                                                                                                  |
| `hardware`     | Påkrævet                | Mapning.                                                                                                                                                                                                  |
| `sensors`      | Valgfrit, standard `{}` | Mapning.                                                                                                                                                                                                  |
| `identity`     | Valgfrit, standard `{}` | Mapning.                                                                                                                                                                                                  |
| `input`        | Valgfrit, standard `{}` | Mapning.                                                                                                                                                                                                  |
| `cpu`          | Valgfrit, standard `{}` | Mapning.                                                                                                                                                                                                  |
| `display`      | Valgfrit, standard `{}` | Mapning.                                                                                                                                                                                                  |
| `provisioning` | Påkrævet                | Mapning.                                                                                                                                                                                                  |

<a id="metadata-and-requires"></a>

### `metadata` og `requires`

| Felt                        | Tilstedeværelse            | Type og validering                                                                                                                                                                                                                                                                               |
| --------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `metadata.author`           | Påkrævet                   | Ikke-blank streng på 1 til 100 tegn.                                                                                                                                                                                                                                                             |
| `metadata.source`           | Valgfrit                   | Absolut HTTPS-URL på højst 500 tegn med ikke-tomt værtsnavn og uden brugeroplysninger i adressen.                                                                                                                                                                                                |
| `metadata.links`            | Valgfrit, standard `[]`    | Liste med højst otte links, kun til visning. URL'er og etiketter skal være unikke, og et link må ikke gentage `metadata.source`.                                                                                                                                                                 |
| `metadata.links[].label`    | Påkrævet                   | Ikke-blank streng på 1 til 48 tegn uden kontroltegn eller Unicode-formateringstegn.                                                                                                                                                                                                              |
| `metadata.links[].url`      | Påkrævet                   | Samme regler som for `metadata.source`.                                                                                                                                                                                                                                                          |
| `metadata.license`          | Påkrævet                   | Et eller flere id'er i SPDX-stil på 1 til 64 tegn, der matcher `[A-Za-z0-9][A-Za-z0-9.+-]*`, kun adskilt med `AND` eller `OR`. Parenteser, `WITH` og fri tekst accepteres ikke.                                                                                                                  |
| `metadata.maturity`         | Valgfrit, standard `draft` | `draft`, `experimental` eller `verified`.                                                                                                                                                                                                                                                        |
| `metadata.tested_firmware`  | Valgfrit, standard `[]`    | Liste med højst 32 ikke-blanke strenge på hver højst 120 tegn.                                                                                                                                                                                                                                   |
| `metadata.limitations`      | Valgfrit, standard `[]`    | Liste med højst 32 ikke-blanke strenge på hver højst 500 tegn.                                                                                                                                                                                                                                   |
| `requires.min_core_version` | Valgfrit                   | Punktumadskilt udgivelsesversion på højst 64 tegn med 1 til 4 numeriske dele på 1 til 6 cifre hver, eventuelt med punktumadskilte forhåndsudgivelses-id'er af alfanumeriske ASCII-tegn og `-`. Panelappen skal have samme version eller en nyere. Rækkefølgen af forhåndsudgivelser tæller også. |
| `requires.drivers`          | Påkrævet                   | Liste med id'er for kernens drivere. Ukendte id'er giver fejl. En ubrugt driver giver en advarsel. Se [drivertabellen](#conditional-driver-requirements).                                                                                                                                        |

Metadata kan ikke påvirke matchning, drivere, adgang eller adfærd.

### `soc`

Angiv kun oplysninger, der kan dokumenteres med en offentlig kilde eller ved undersøgelse af hardwaren.

| Felt                           | Tilstedeværelse            | Type og validering                                                                                      |
| ------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Påkrævet, når `soc` findes | Almindelig tekst på 1 til 100 tegn.                                                                     |
| `soc.introduced_year`          | Valgfrit                   | Heltal fra 1970 til 2100. Angiv introduktionsåret for SoC'en, ikke for panelet.                         |
| `soc.cpu_cores`                | Valgfrit, standard `[]`    | Højst otte arkitekturgrupper og 256 kerner i alt. En tom liste betyder, at CPU'ens opbygning er ukendt. |
| `soc.cpu_cores[].architecture` | Påkrævet                   | Almindelig tekst på 1 til 64 tegn. Skal være unik uanset store og små bogstaver.                        |
| `soc.cpu_cores[].count`        | Påkrævet                   | Heltal fra 1 til 128.                                                                                   |

### `match`

En profil matcher, når mindst én gruppe i `match.any` matcher. Alle betingelser (én test af ét felt pr. betingelse) i gruppens `all`-liste skal være opfyldt. Det er nok, at én af værdierne i betingelsens `values` matcher.

Skriv værdier med små bogstaver, da panelappen først konverterer panelets buildoplysninger til små bogstaver.

På et 1.0-panel, der kører Generic, registrerer [Opret enhedsudkast](/da/reference/profiles/#starting-from-generic) panelets egne værdier. I Panel Assistant 1.1 skal du åbne **Alle paneler** → **Profiler** og vælge panelet under **Panelværktøjer**. Her vises produktversion, model og enhed.

| Felt                       | Tilstedeværelse             | Type og validering                                                                                                                                                                                                                                                                                             |
| -------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Påkrævet                    | Heltal fra 0 til 1000. Afgør valget, hvis grupperne har samme prioritet.                                                                                                                                                                                                                                       |
| `match.fallback`           | Påkrævet                    | Boolesk værdi. `true` er kun gyldigt for den medfølgende profil med id'et `generic`.                                                                                                                                                                                                                           |
| `match.any`                | Påkrævet                    | Liste med højst 64 gruppeobjekter. Kun den medfølgende Generic må bruge en tom liste.                                                                                                                                                                                                                          |
| `match.any[].priority`     | Påkrævet                    | Heltal fra 0 til 1000. Sammenlignes før profilprioriteten.                                                                                                                                                                                                                                                     |
| `match.any[].all`          | Påkrævet                    | Liste med 1 til 8 betingelsesobjekter.                                                                                                                                                                                                                                                                         |
| `match.any[].all[].field`  | Valgfrit, standard `model`  | `model`, `device`, `product_version` eller `build_display`. Panelapp 1.0.10 og nyere accepterer også `smatek_show_navigationbar`. Panelapp 1.1 accepterer også `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` og `product`. |
| `match.any[].all[].op`     | Valgfrit, standard `equals` | `equals`, `starts_with` eller `contains`. Panelapp 1.1 accepterer også `not_equals`. I 1.1 skal en gruppe have mindst én betingelse, der ikke bruger `not_equals`.                                                                                                                                             |
| `match.any[].all[].values` | Påkrævet                    | Liste med 1 til 32 værdier i almindelig tekst med små bogstaver, hver på højst 100 tegn.                                                                                                                                                                                                                       |

Giv et eksakt produktmatch højere gruppeprioritet end et bredt reservevalg. Et fælles navn som `px30`, `rk3326`, `rk3566` eller `rk3576` er ikke i sig selv tilstrækkelig dokumentation til hardwarespecifik betjening.

<a id="platform-and-hardware"></a>

### `platform` og `hardware`

Mange af valgene her, herunder skærmslukning og relæer, kræver også en post i `requires.drivers`. Se [drivertabellen](#conditional-driver-requirements).

| Felt                                     | Tilstedeværelse               | Type og validering                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Påkrævet                      | `none`, `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.app_can_su`                    | Påkrævet                      | Boolesk værdi. Skal være `false`, når `su_form` er `none`. Må være `false` med `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                          |
| `platform.has_recents`                   | Valgfrit, standard `true`     | Boolesk værdi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `platform.has_native_navbar`             | Valgfrit                      | Boolesk værdi. Tilsidesætter panelappens egen kontrol. Udelad feltet for at bevare kontrollen.                                                                                                                                                                                                                                                                                                                                                                                     |
| `platform.launcher.vendor_home_packages` | Valgfrit, standard tom liste  | Liste med højst 8 unikke Android-pakkenavne. Angiver producentens startskærmsapps, der ikke er appoversigter. Knappen Startapp på navigationslinjen springer dem over og åbner panelets startapp, hvis ingen andre opfylder kravene.                                                                                                                                                                                                                                               |
| `hardware.led`                           | Påkrævet                      | Mapning.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.led.mechanism`                 | Påkrævet                      | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` eller `sysfs-daemon`. Fra 1.1.0-rc2 også `sysfs` med LED-stierne i `hardware.led.sysfs`. Mekanismer, der kun virker via dæmonen, afvises, når `platform.app_can_su` er `true`.                                                                                                                                                                                                                                         |
| `hardware.led.transfer`                  | Valgfrit, standard `identity` | Omsætningskurve, f.eks. `identity`, `rk3576-four-bit`, `perceptual`, `gamma` eller målte `points`. Parametrene fremgår af skemaet fra panelet.                                                                                                                                                                                                                                                                                                                                     |
| `hardware.screen_off`                    | Påkrævet                      | Driver til slukning af skærmen, f.eks. `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` eller `accessibility-lock` (1.0.9 og nyere). `vendor-rpc` kræver også `platform.launcher.vendor_service`, en mapning med producentappens `activity` (f.eks. `com.example.app/.MainActivity`) og lokale TCP-port `port`. Krav til adgang og vækning afhænger af driveren. Kontrollér skemaet fra panelet, og test på hardware. |
| `hardware.has_button_backlight`          | Valgfrit, standard `false`    | Boolesk værdi. `true` aktiverer knappernes bagbelysning via hjælpeprocessen.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.local_wake`                    | Valgfrit                      | Unikke værdier blandt `touch`, `proximity` (et vink efter kalibrering) og `button` (fysisk knap). De angiver, hvad der vækker et helt mørkt panel. Udelad feltet, hvis det er ukendt. En tom liste eller null betyder, at kun Home Assistant vækker panelet.                                                                                                                                                                                                                       |
| `hardware.zigbee_gateway_dir`            | Valgfrit                      | Kun `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.relay_base`                    | Valgfrit                      | En af stierne `/sys/class/relay`, `/sys/class/st_relay` eller `/sys/class/strelay`. Panelapp 1.0.7 og nyere accepterer også `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                          |
| `hardware.relay_base_fallbacks`          | Valgfrit, standard `[]`       | Liste med højst tre unikke stier fra samme sæt uden gentagelse af `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.relay_polarity`                | Valgfrit, standard `normal`   | Panelapp 1.1 og nyere. `normal` (1 er tændt) eller `inverted` (0 er tændt). En forkert værdi vender funktionen af alle relæer om.                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.button_led_gpio_base`          | Valgfrit                      | Heltal fra 0 til 4092, som angiver den første af fire GPIO'er.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.camera`                        | Valgfrit                      | Boolesk værdi. Udelad feltet for at bruge de kameraer, Android registrerer. `true` foreslår et kamera, selv om Android ikke registrerer nogen. `false` skjuler det. Optagelse kræver altid en indikator på skærmen. Når skærmen er slukket, skal en LED også lyse. Ellers stopper optagelsen.                                                                                                                                                                                      |
| `hardware.microphone`                    | Valgfrit                      | `true` angiver en dokumenteret mikrofon, og `false` skjuler den. Udelad feltet for at bruge den mikrofon, Android registrerer, efter en optagelseskontrol.                                                                                                                                                                                                                                                                                                                         |
| `hardware.camera_lens_offset_px`         | Valgfrit                      | Heltal med antal skærmpixel fra den øverste kant af det aktive skærmområde op til midten af kameralinsen. Placerer lysindikatoren for kameraaktivitet. Udelad feltet, hvis du ikke har målt afstanden. Indikatoren bruger så en standardværdi.                                                                                                                                                                                                                                     |
| `hardware.touch_click_gain`              | Valgfrit, standard `0.2`      | Tal fra 0,05 til og med 1,0. Skalerer lydstyrken for klik ved berøring.                                                                                                                                                                                                                                                                                                                                                                                                            |

<a id="sensors-and-identity"></a>

### `sensors` og `identity`

| Felt                            | Tilstedeværelse                   | Type og validering                                                                                |
| ------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Valgfrit                          | Almindelig tekst på 1 til 100 tegn. Angiver en Android-nærhedssensor.                             |
| `sensors.proximity_gpio`        | Valgfrit                          | Heltal fra 0 til 4095. Kræver root.                                                               |
| `sensors.light_technology`      | Valgfrit                          | Almindelig tekst på 1 til 100 tegn. Angiver en Android-lyssensor.                                 |
| `sensors.vi530x`                | Valgfrit, standard `false`        | Boolesk værdi. VI530x-afstandssensor med løbetidsmåling. Kræver den autentificerede hjælpeproces. |
| `sensors.cht8305`               | Valgfrit, standard `false`        | Boolesk værdi. CHT8305-kompatibel indeklimasensor. Kræver den autentificerede hjælpeproces.       |
| `sensors.room_temp_offset_c`    | Valgfrit, standard `0.0`          | Endeligt tal fra -30 til og med 30 °C.                                                            |
| `identity.manufacturer`         | Valgfrit                          | Almindelig tekst på 1 til 100 tegn. Registreres automatisk, hvis feltet udelades.                 |
| `identity.model`                | Valgfrit                          | Almindelig tekst på 1 til 100 tegn. Registreres automatisk, hvis feltet udelades.                 |
| `identity.model_label_strategy` | Valgfrit, standard `display-name` | `display-name` eller `nspanel-product-version`.                                                   |

`nspanel-product-version` aflæser NSPanel-varianten og firmwarebetegnelsen fra panelets produktversion.

`sensors.proximity_calibration` kan angive målte standardværdier for kalibrering af egnede aktive kilder.

Fire udgåede nøgler accepteres stadig, men ignoreres: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` og `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` og `display`

| Felt                                | Tilstedeværelse                              | Type og validering                                                                                                                                                                                        |
| ----------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Valgfrit, standard `[]`                      | Liste med højst 32 evdev-tilknytningsobjekter. Dublerede par af `(sw, code)` afvises, selv om deres enhedsknuder er forskellige. Tilknytninger med forskellige `device_name`-værdier må bruge samme par.  |
| `input.evdev_buttons[].node`        | Påkrævet, medmindre `device_name` er angivet | Streng, der matcher `/dev/input/eventN`, hvor `N` er 1 til 3 cifre.                                                                                                                                       |
| `input.evdev_buttons[].device_name` | Påkrævet, medmindre `node` er angivet        | Det nøjagtige navn på inputenheden i Android, højst 128 tegn. Tastetryk modtages via Androids `AccessibilityService` uden hjælpeprocessen. Kan ikke kombineres med `node`, `grab: true` eller `sw: true`. |
| `input.evdev_buttons[].code`        | Påkrævet                                     | Kode for en Linux-inputhændelse eller kontakt, som heltal fra 1 til 767.                                                                                                                                  |
| `input.evdev_buttons[].grab`        | Påkrævet                                     | Boolesk værdi. Værdien true anmoder om eksklusiv adgang med `EVIOCGRAB`.                                                                                                                                  |
| `input.evdev_buttons[].event_type`  | Påkrævet                                     | Streng på højst 64 tegn, der matcher `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                |
| `input.evdev_buttons[].sw`          | Valgfrit, standard `false`                   | Boolesk værdi. Værdien false vælger `EV_KEY`, og true vælger `EV_SW`.                                                                                                                                     |
| `input.evdev_buttons[].release`     | Valgfrit, standard `false`                   | Boolesk værdi. Med værdien true rapporteres det også, når tasten slippes, med værdien af `event_type` efterfulgt af `_RELEASED`.                                                                          |
| `cpu.governors`                     | Valgfrit                                     | Mapning, hvor kun nøglerne `Performance`, `Efficiency` og `Auto` er tilladt. Hver værdi er et navn på en CPU-regulator på 1 til 32 tegn, der matcher `[a-z][a-z0-9_-]*`.                                  |
| `display.physical_ppi`              | Valgfrit                                     | Heltal fra 50 til 1000.                                                                                                                                                                                   |

### `provisioning`

| Felt                                          | Tilstedeværelse                                        | Type og validering                                                                                                                                                                   |
| --------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `provisioning.access.shizuku`                 | Udgået                                                 | Accepteres og ignoreres.                                                                                                                                                             |
| `provisioning.software`                       | Valgfrit, standard `{}`                                | Mapning.                                                                                                                                                                             |
| `provisioning.software.webview.artifact`      | Påkrævet, når `provisioning.software.webview` findes   | Et id fra tabellen nedenfor.                                                                                                                                                         |
| `provisioning.software.companion.max_version` | Påkrævet, når `provisioning.software.companion` findes | Samme syntaks og længde som `requires.min_core_version`.                                                                                                                             |
| `provisioning.display.density`                | Valgfrit                                               | Heltal fra 80 til 640 dpi eller `nspanel-variant`.                                                                                                                                   |
| `provisioning.display.font_scale`             | Valgfrit                                               | Endeligt tal fra 0,5 til og med 1,5.                                                                                                                                                 |
| `provisioning.packages`                       | Valgfrit, standard `[]`                                | Liste med højst 128 pakkeobjekter.                                                                                                                                                   |
| `provisioning.packages[].package`             | Påkrævet                                               | Unikt Android-pakkenavn, der matcher `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                      |
| `provisioning.packages[].desired_state`       | Valgfrit, standard `disabled`                          | `disabled`. Beskriver måltilstanden og udgør ikke et samtykke til at udføre ændringen.                                                                                               |
| `provisioning.packages[].importance`          | Valgfrit, standard `optional`                          | `recommended` eller `optional`. Vigtigheden styrer kun visningen. Ændringen anvendes aldrig som standard.                                                                            |
| `provisioning.packages[].tags`                | Valgfrit, standard `[]`                                | Liste med højst otte mærker. Hvert mærke har 1 til 24 tegn, begynder med et bogstav og må kun indeholde små ASCII-bogstaver, cifre eller `-`.                                        |
| `provisioning.packages[].note`                | Valgfrit, standard tom streng                          | Streng på højst 500 tegn.                                                                                                                                                            |
| `provisioning.recipes`                        | Valgfrit, standard `[]`                                | Liste med højst 32 opskrifter.                                                                                                                                                       |
| `provisioning.recipes[].id`                   | Påkrævet                                               | Unikt registreret id. Skema 2 kender `nspanel-pro.watchdog-e2big-repair` og `tpa10.vendor-stack-minimize`. Ingen argumenter, kommandoer, URL'er eller definitioner af arbejdsforløb. |

`nspanel-variant` vælger den dokumenterede skærmtæthed for 86P eller 120P ud fra panelets produktversion.

`provisioning.software.webview.artifact` accepterer disse id'er:

| Artefakt-id           | Buildversion                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`. ARM-ABI'er `armeabi-v7a` og `arm64-v8a`. Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`. ARM-ABI `armeabi-v7a`. Android 10 eller nyere.                   |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`. ARM-ABI'er `armeabi-v7a` og `arm64-v8a`. Android 10 eller nyere. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`. ARM-ABI `armeabi-v7a`. Android 10 eller nyere.                   |

Import eller aktivering af en profil starter ikke en opdatering. Se [Opdatér WebView](/da/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Betingede driverkrav

Driverne er indbygget i panelappen. Angiv alle drivere, som dine felter vælger, i `requires.drivers`. Flere virker uden root.

| Betingelse i profilen                                                      | Krævet driver               |
| -------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` og `platform.app_can_su: true`                 | `access.android-su`         |
| `platform.su_form: toolbox` og `platform.app_can_su: true`                 | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                       | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                     | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                              | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                     | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 og nyere)                       | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                     | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                          | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                      | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                            | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                      | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                        | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                          | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 og nyere)                 | `screen.accessibility-lock` |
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

<a id="capabilities-and-compiled-drivers"></a>

## Funktioner og kompilerede drivere

En profil kan ikke levere:

- Shellkommandoer eller argumentlister.
- Kommandonavne til hjælpedæmonen.
- Vilkårlige læse- eller skriveoperationer på filsystemet.
- Native biblioteker, ioctl-numre eller byteindhold.
- APK-URL'er, hashværdier for underskrivere eller nye opdateringsartefakter.
- Eksekverbare udtryk med adgang til netværk, filsystem, processer, refleksion eller ur.
- Loginoplysninger, Home Assistant-tokens eller MQTT-konfiguration.

At en funktion er angivet i profilen, beviser ikke, at den virker.

<a id="match-rules"></a>

## Matchregler

Panelet vælger den første mulighed, der gælder:

1. En gyldig profil, du har valgt og fastlåst til en bestemt revision.
2. En medfølgende profil (indbygget i appen), der matcher produktet nøjagtigt.
3. En medfølgende reserveprofil til kompatibilitet.
4. Generic.

Blandt de medfølgende profiler, der matcher, vinder profilen med den højest prioriterede matchende gruppe. Hvis grupperne står lige, afgør `match.priority` valget. Ved fuldstændig lighed vælges Generic.

Panelet vælger aldrig automatisk en importeret profil, uanset dens prioritet. Du skal selv vælge den, og dens regler skal matche panelet.

I panelapp 1.0 skal du gemme profilen og derefter vælge **Aktivér** på siden **Profil**. Der skal være nogen ved panelet. Se [Panelapp 1.0](/da/reference/profiles/#panel-app-10).

I Panel Assistant 1.1 skal du åbne **Alle paneler** → **Profiler** for at vælge en profil til ét panel eller en paneltype. Når du gemmer en ændring af en delt profil der, opdateres de paneler, der bruger den, automatisk.

<a id="compatibility-behaviour"></a>

## Adfærd ved kompatibilitetsproblemer

En inkompatibel profil forhindrer ikke panelappen i at starte.

- Revisioner med skema 1 kan vises på en liste, eksporteres og slettes, men kan ikke aktiveres.
- En ukendt påkrævet driver eller transformation forhindrer aktivering.
- Panelet kontrollerer sine lokale revisioner igen efter en opdatering af appen.
- Hvis den valgte revision er inkompatibel, bruger panelet den senest fungerende revision, en matchende medfølgende profil eller Generic.
- Hvis aktiveringen mislykkes, vender panelet tilbage til den senest fungerende revision.
- Hvis ingen panelspecifik profil kan køre, bruger panelet den medfølgende `generic.yaml`.
- Hvis filen mangler eller er beskadiget, er de lokale administrationssider stadig tilgængelige uden hardwarefunktioner.

<a id="compatibility-checklist-for-authors"></a>

## Tjekliste for kompatibilitet til profilforfattere

Kontrollér følgende, før du deler en ny revision:

- Alle felter og påkrævede drivere virker i den ældste version af panelappen, som filen angiver, at den understøtter.
- Der er en test af eksakt match for hver angivet model og firmwarefamilie.
- Filen matcher ikke et andet produkt med samme SoC.
- Hver navngiven strategi, f.eks. `nspanel-variant`, er testet lige under, præcis på og lige over sin overgangsgrænse.
- Hver gruppe med et eksakt match har højere prioritet end sit brede reservevalg, og kollisioner med andre profiler er testet.
- Manglende valgfri hardware eller adgang blokerer ikke opstarten.
- Du kan stadig rulle tilbage til den tidligere revision.
