---
title: Profilformat og kompatibilitet
description: En oversikt over felt, verdier og grenser for panelprofiler med skjema 2 og reglene panelappen håndhever for samsvar og kompatibilitet.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ta utgangspunkt i [det minimale fellesskapseksempelet](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) og rediger feltene nedenfor. Kontroller deretter filen på panelet som skal bruke den.

- **Panel Assistant 1.1 med panelapp 1.1:** Åpne **Alle paneler** → **Profiler**. Velg panelet under **Kontroller på**, og velg deretter **Kontroller**.
- **Panelapp 1.0:** Åpne siden **Profil** på panelet og velg **Valider YAML**.

Kontroller filen mot appversjonen som skal aktivere profilen. Denne siden gir en oversikt. Skjemaet og driverkatalogen for den aktuelle versjonen definerer alle felt og tillatte verdier. Se [Panelprofiler under kjøring](/nb/reference/profiles/) for hele fremgangsmåten.

Hvis kontrollen mislykkes, går du til feltstien og linjen som er angitt i feilmeldingen. Se [YAML-filen kan ikke importeres](/nb/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Skriveregler

- Feltnavn skrives med små bokstaver i `snake_case`. Verdiene skiller mellom store og små bokstaver med mindre feltbeskrivelsen sier noe annet.
- Felt panelappen ikke kjenner, dupliserte nøkler, aliaser og rekursive nøkler regnes som feil.
- YAML-tagger kan ikke opprette objekter. Regulære uttrykk støttes ikke.
- Obligatoriske felt kan ikke være null. Utelat valgfrie felt du ikke kjenner verdien av.
- Tomme strenger, lister eller YAML-ordbøker, tallet null og `false` kan ha en annen betydning enn å utelate feltet.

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
| Importerte profiler på et panel              | Høyst 128 revisjoner.                                   |
| Én importert profil-ID på et panel           | Høyst 16 revisjoner.                                    |
| Lagringsplass for importert YAML på et panel | Høyst 4 MiB totalt.                                     |

De tre siste grensene gjelder ikke biblioteket i Home Assistant. Se [Den lokale profilkatalogen er full](/nb/reference/profiles/testing/#the-local-profile-catalogue-is-full) for å frigjøre plass på et panel.

<a id="identity-and-versions"></a>

## Identitet og versjoner

Velg en `id` som ikke vil endre seg. Hvis et modellnavn kan kollidere med et annet, legger du til et prefiks, for eksempel `org.example.wallpanel-x1`.

Øk `version` når profilen endres. La `schema` stå på `2`. Bruk semantisk versjonering hvis du deler profilen.

- Rettelsesversjon ved endringer som ikke påvirker samsvar eller oppførsel.
- Underversjon ved nye funksjoner, en ny kompatibel fastvarevariant eller en sikrere anbefaling.
- Hovedversjon ved endringer i identiteten samsvarsreglene bruker, drivere, krav til privilegier eller annet som krever migrering.

<a id="fields"></a>

## Felt

«Obligatorisk» betyr at nøkkelen må finnes. For et `[]`-felt må den finnes i hver oppføring. «Valgfritt» alene betyr at feltet ikke har noen standardverdi. For de fleste valgfrie felt har null samme virkning som å utelate nøkkelen.

«Ren tekst» betyr en streng med minst ett tegn som ikke er blanktegn, uten kontrolltegn fra C0 eller DEL.

Disse valgfrie feltene kan ikke være null.

- `metadata.maturity`
- `field` og `op` i et predikat
- `desired_state` og `importance` for en pakke

Heltall må kunne representeres som 32-biters heltall med fortegn. Andre tall må være endelige 32-biters flyttall der feltet bruker denne typen.

<a id="root-fields"></a>

### Felter på toppnivå

| Felt           | Krav                     | Type og validering                                                                                                                                                                                                                                               |
| -------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatorisk             | Heltall, nøyaktig `2`.                                                                                                                                                                                                                                           |
| `id`           | Obligatorisk             | Streng på 1 til 128 tegn med små ASCII-bokstaver eller sifre. `.` og `-` er bare tillatt mellom tegn, og `..` er forbudt.                                                                                                                                        |
| `version`      | Obligatorisk             | Nøyaktig tre ledd adskilt med punktum. Hvert ledd er `0` eller 1 til 9 sifre uten innledende null. Valgfrie identifikatorer for forhåndsutgivelser kan inneholde ASCII-bokstaver, sifre og `-` og skilles med punktum. Suffiks med byggmetadata er ikke tillatt. |
| `display_name` | Obligatorisk             | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn.                                                                                                                                                                                               |
| `soc_class`    | Obligatorisk             | Navn på den overordnede brikkefamilien. Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn.                                                                                                                                                       |
| `soc`          | Valgfritt                | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `metadata`     | Obligatorisk             | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `requires`     | Obligatorisk             | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `match`        | Obligatorisk             | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `platform`     | Obligatorisk             | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `hardware`     | Obligatorisk             | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `sensors`      | Valgfritt, standard `{}` | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `identity`     | Valgfritt, standard `{}` | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `input`        | Valgfritt, standard `{}` | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `cpu`          | Valgfritt, standard `{}` | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `display`      | Valgfritt, standard `{}` | YAML-ordbok.                                                                                                                                                                                                                                                     |
| `provisioning` | Obligatorisk             | YAML-ordbok.                                                                                                                                                                                                                                                     |

<a id="metadata-and-requires"></a>

### `metadata` og `requires`

| Felt                        | Krav                        | Type og validering                                                                                                                                                                                                                                                                                                     |
| --------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obligatorisk                | Streng på 1 til 100 tegn med minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                                                     |
| `metadata.source`           | Valgfritt                   | Absolutt HTTPS-URL på høyst 500 tegn, med et vertsnavn og uten brukerinformasjon i URL-en.                                                                                                                                                                                                                             |
| `metadata.links`            | Valgfritt, standard `[]`    | Liste med høyst åtte lenker som bare brukes til visning. URL-er og lenketekster må være unike, og ingen lenke kan gjenta `metadata.source`.                                                                                                                                                                            |
| `metadata.links[].label`    | Obligatorisk                | Streng på 1 til 48 tegn med minst ett tegn som ikke er blanktegn, uten kontrolltegn eller Unicode-formateringstegn.                                                                                                                                                                                                    |
| `metadata.links[].url`      | Obligatorisk                | Samme regler som for `metadata.source`.                                                                                                                                                                                                                                                                                |
| `metadata.license`          | Obligatorisk                | Én eller flere identifikatorer i SPDX-stil på 1 til 64 tegn som samsvarer med `[A-Za-z0-9][A-Za-z0-9.+-]*`, adskilt bare med `AND` eller `OR`. Parenteser, `WITH` og fritekst godtas ikke.                                                                                                                             |
| `metadata.maturity`         | Valgfritt, standard `draft` | `draft`, `experimental` eller `verified`.                                                                                                                                                                                                                                                                              |
| `metadata.tested_firmware`  | Valgfritt, standard `[]`    | Liste med høyst 32 strenger. Hver streng har høyst 120 tegn og minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                   |
| `metadata.limitations`      | Valgfritt, standard `[]`    | Liste med høyst 32 strenger. Hver streng har høyst 500 tegn og minst ett tegn som ikke er blanktegn.                                                                                                                                                                                                                   |
| `requires.min_core_version` | Valgfritt                   | Utgivelsesversjon på høyst 64 tegn med 1 til 4 ledd adskilt med punktum, hvert på 1 til 6 sifre. Et valgfritt suffiks for forhåndsutgivelser kan inneholde ledd av ASCII-bokstaver, sifre og `-` adskilt med punktum. Panelappen må ha samme eller nyere versjon, også når rekkefølgen for forhåndsutgivelser tas med. |
| `requires.drivers`          | Obligatorisk                | Liste over driver-ID-er i kjernen. Ukjente ID-er regnes som feil. En ubrukt driver gir en advarsel. Se [drivertabellen](#conditional-driver-requirements).                                                                                                                                                             |

Metadata kan ikke påvirke samsvar, drivere, tilgang eller oppførsel.

### `soc`

Oppgi bare fakta som underbygges av en offentlig kilde eller av undersøkelser av maskinvaren.

| Felt                           | Krav                             | Type og validering                                                                                          |
| ------------------------------ | -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatorisk når `soc` er angitt | Ren tekst på 1 til 100 tegn.                                                                                |
| `soc.introduced_year`          | Valgfritt                        | Heltall fra 1970 til 2100. Bruk lanseringsåret for SoC-en, ikke for panelet.                                |
| `soc.cpu_cores`                | Valgfritt, standard `[]`         | Høyst åtte arkitekturgrupper og totalt høyst 256 kjerner. En tom liste betyr at CPU-oppbygningen er ukjent. |
| `soc.cpu_cores[].architecture` | Obligatorisk                     | Ren tekst på 1 til 64 tegn. Verdien må være unik uavhengig av store og små bokstaver.                       |
| `soc.cpu_cores[].count`        | Obligatorisk                     | Heltall fra 1 til 128.                                                                                      |

### `match`

En profil samsvarer når minst én gruppe i `match.any` samsvarer. Alle predikater (tester av enkeltfelt) i gruppens `all`-liste må være oppfylt. Det holder at én av verdiene i predikatets `values` samsvarer.

Skriv verdiene med små bokstaver, siden panelappen først gjør om panelets byggopplysninger til små bokstaver.

På et panel med versjon 1.0 som bruker Generic, registrerer [Generer enhetsutkast](/nb/reference/profiles/#starting-from-generic) panelets egne verdier. I Panel Assistant 1.1 åpner du **Alle paneler** → **Profiler** og velger panelet under **Panelverktøy**. Der ser du produktversjon, modell og enhet.

| Felt                       | Krav                         | Type og validering                                                                                                                                                                                                                                                                                          |
| -------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obligatorisk                 | Heltall fra 0 til 1000. Avgjør valget mellom profiler når de samsvarende gruppene har lik prioritet.                                                                                                                                                                                                        |
| `match.fallback`           | Obligatorisk                 | Boolsk verdi. `true` er bare gyldig for den medfølgende profilen `generic`.                                                                                                                                                                                                                                 |
| `match.any`                | Obligatorisk                 | Liste med høyst 64 gruppeobjekter. Bare den medfølgende Generic-profilen kan bruke en tom liste.                                                                                                                                                                                                            |
| `match.any[].priority`     | Obligatorisk                 | Heltall fra 0 til 1000. Sammenlignes før profilprioriteten.                                                                                                                                                                                                                                                 |
| `match.any[].all`          | Obligatorisk                 | Liste med 1 til 8 predikatobjekter.                                                                                                                                                                                                                                                                         |
| `match.any[].all[].field`  | Valgfritt, standard `model`  | `model`, `device`, `product_version` eller `build_display`. Panelapp 1.0.10 og nyere godtar også `smatek_show_navigationbar`. Panelapp 1.1 godtar i tillegg `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` og `product`. |
| `match.any[].all[].op`     | Valgfritt, standard `equals` | `equals`, `starts_with` eller `contains`. Panelapp 1.1 godtar også `not_equals`. I 1.1 må en gruppe ha minst ett predikat som ikke bruker `not_equals`.                                                                                                                                                     |
| `match.any[].all[].values` | Obligatorisk                 | Liste med 1 til 32 verdier i ren tekst med små bokstaver, hver på høyst 100 tegn.                                                                                                                                                                                                                           |

Gi en gruppe med eksakt produktsamsvar høyere prioritet enn en bred reserveregel. Et felles navn som `px30`, `rk3326`, `rk3566` eller `rk3576` gir alene for lite grunnlag for maskinvarespesifikke styringsfunksjoner.

<a id="platform-and-hardware"></a>

### `platform` og `hardware`

Mange av valgene her, blant annet for å slå av skjermen og styre releer, krever også en oppføring i `requires.drivers`. Se [drivertabellen](#conditional-driver-requirements).

| Felt                                     | Krav                           | Type og validering                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obligatorisk                   | `none`, `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `platform.app_can_su`                    | Obligatorisk                   | Boolsk verdi. Må være `false` når `su_form` er `none`. Kan være `false` med `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                              |
| `platform.has_recents`                   | Valgfritt, standard `true`     | Boolsk verdi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `platform.has_native_navbar`             | Valgfritt                      | Boolsk verdi som overstyrer panelappens egen kontroll. Utelat feltet for å beholde kontrollen.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.launcher.vendor_home_packages` | Valgfritt, tom som standard    | Liste med høyst 8 unike Android-pakkenavn. Oppgi leverandørens startskjermapper som ikke fungerer som appmenyer. Knappen Appstarter på navigasjonslinjen hopper over dem og åpner panelets appstarter hvis ingen annen app oppfyller kravene.                                                                                                                                                                                                                                                       |
| `hardware.led`                           | Obligatorisk                   | YAML-ordbok.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.led.mechanism`                 | Obligatorisk                   | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` eller `sysfs-daemon`. Fra og med 1.1.0-rc2 også `sysfs`, med LED-stiene i `hardware.led.sysfs`. Mekanismer som bare virker via en bakgrunnstjeneste, avvises når `platform.app_can_su` er `true`.                                                                                                                                                                                                                                       |
| `hardware.led.transfer`                  | Valgfritt, standard `identity` | Overføringskurve, for eksempel `identity`, `rk3576-four-bit`, `perceptual`, `gamma` eller målepunkter (`points`). Skjemaet fra appen viser parameterne.                                                                                                                                                                                                                                                                                                                                             |
| `hardware.screen_off`                    | Obligatorisk                   | Driver for å slå av skjermen, for eksempel `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` eller `accessibility-lock` (1.0.9 og nyere). `vendor-rpc` krever også `platform.launcher.vendor_service`, en YAML-ordbok med leverandørappens `activity` (for eksempel `com.example.app/.MainActivity`) og lokal TCP-port (`port`). Kravene til tilgang og vekking varierer med driveren. Sjekk skjemaet fra appen og test på maskinvaren. |
| `hardware.has_button_backlight`          | Valgfritt, standard `false`    | Boolsk verdi. `true` aktiverer bakgrunnsbelysning av knapper via hjelpetjenesten.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.local_wake`                    | Valgfritt                      | Unike verdier som angir hva som vekker et helt mørkt panel. Velg blant `touch`, `proximity` (en håndbevegelse etter kalibrering) og `button` (fysisk knapp). Utelat feltet hvis metodene er ukjente. En tom liste eller null betyr at bare Home Assistant kan vekke panelet.                                                                                                                                                                                                                        |
| `hardware.zigbee_gateway_dir`            | Valgfritt                      | Bare `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.relay_base`                    | Valgfritt                      | Én av stiene `/sys/class/relay`, `/sys/class/st_relay` eller `/sys/class/strelay`. Panelapp 1.0.7 og nyere godtar også `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                |
| `hardware.relay_base_fallbacks`          | Valgfritt, standard `[]`       | Liste med høyst tre unike stier fra samme utvalg, uten å gjenta `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.relay_polarity`                | Valgfritt, standard `normal`   | Panelapp 1.1 og nyere. `normal` (1 er på) eller `inverted` (0 er på). Feil verdi snur virkemåten til alle releene.                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.button_led_gpio_base`          | Valgfritt                      | Heltall fra 0 til 4092 som angir den første av fire GPIO-er.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.camera`                        | Valgfritt                      | Boolsk verdi. Utelat feltet for å bruke kameraene Android viser. `true` angir et mulig kamera selv om Android ikke viser noen, og `false` skjuler det. Opptak krever alltid en indikator på skjermen. Når skjermen er av, kreves også en aktiv LED-indikator, ellers stopper opptaket.                                                                                                                                                                                                              |
| `hardware.microphone`                    | Valgfritt                      | `true` angir en verifisert mikrofon, og `false` skjuler den. Utelat feltet for å bruke mikrofonen Android viser, etter en opptakskontroll.                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.camera_lens_offset_px`         | Valgfritt                      | Heltall som angir avstanden i skjermpiksler oppover fra toppen av det aktive skjermområdet til midten av kameralinsen. Bestemmer plasseringen av lyset som viser at kameraet er i bruk. Utelat feltet hvis du ikke har målt avstanden. Indikatoren bruker da en standardverdi.                                                                                                                                                                                                                      |
| `hardware.touch_click_gain`              | Valgfritt, standard `0.2`      | Tall fra 0,05 til og med 1,0. Justerer volumet på klikklyden ved berøring.                                                                                                                                                                                                                                                                                                                                                                                                                          |

<a id="sensors-and-identity"></a>

### `sensors` og `identity`

| Felt                            | Krav                               | Type og validering                                                                                    |
| ------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Valgfritt                          | Ren tekst på 1 til 100 tegn. Angir en nærhetssensor i Android.                                        |
| `sensors.proximity_gpio`        | Valgfritt                          | Heltall fra 0 til 4095. Krever root-tilgang.                                                          |
| `sensors.light_technology`      | Valgfritt                          | Ren tekst på 1 til 100 tegn. Angir en lyssensor i Android.                                            |
| `sensors.vi530x`                | Valgfritt, standard `false`        | Boolsk verdi. VI530x-avstandssensor som måler lysets flytid. Krever den autentiserte hjelpetjenesten. |
| `sensors.cht8305`               | Valgfritt, standard `false`        | Boolsk verdi. CHT8305-kompatibel sensor for romklima. Krever den autentiserte hjelpetjenesten.        |
| `sensors.room_temp_offset_c`    | Valgfritt, standard `0.0`          | Endelig tall fra −30 til og med 30 °C.                                                                |
| `identity.manufacturer`         | Valgfritt                          | Ren tekst på 1 til 100 tegn. Produsenten registreres automatisk hvis feltet utelates.                 |
| `identity.model`                | Valgfritt                          | Ren tekst på 1 til 100 tegn. Modellen registreres automatisk hvis feltet utelates.                    |
| `identity.model_label_strategy` | Valgfritt, standard `display-name` | `display-name` eller `nspanel-product-version`.                                                       |

`nspanel-product-version` leser NSPanel-varianten og fastvarebetegnelsen fra panelets produktversjon.

`sensors.proximity_calibration` kan angi målte kalibreringsverdier som standard for egnede, aktive kilder.

Fire utgåtte nøkler godtas fortsatt, men ignoreres. Det gjelder `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` og `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` og `display`

| Felt                                | Krav                                            | Type og validering                                                                                                                                                                                                 |
| ----------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `input.evdev_buttons`               | Valgfritt, standard `[]`                        | Liste med høyst 32 objekter for evdev-tilordninger. Dupliserte `(sw, code)`-par avvises selv om enhetsnodene er ulike. Tilordninger med ulike `device_name`-verdier kan bruke samme par.                           |
| `input.evdev_buttons[].node`        | Obligatorisk med mindre `device_name` er angitt | Streng som samsvarer med `/dev/input/eventN`, der `N` består av 1 til 3 sifre.                                                                                                                                     |
| `input.evdev_buttons[].device_name` | Obligatorisk med mindre `node` er angitt        | Det nøyaktige navnet på inndataenheten i Android, høyst 128 tegn. Tastehendelsene mottas via Androids `AccessibilityService`, uten hjelpetjenesten. Kan ikke kombineres med `node`, `grab: true` eller `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatorisk                                    | Heltall fra 1 til 767 for Linux-koden til en inndata- eller bryterhendelse.                                                                                                                                        |
| `input.evdev_buttons[].grab`        | Obligatorisk                                    | Boolsk verdi. Verdien true ber om eksklusiv tilgang med `EVIOCGRAB`.                                                                                                                                               |
| `input.evdev_buttons[].event_type`  | Obligatorisk                                    | Streng på høyst 64 tegn som samsvarer med `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                    |
| `input.evdev_buttons[].sw`          | Valgfritt, standard `false`                     | Boolsk verdi. Verdien false velger `EV_KEY`, og true velger `EV_SW`.                                                                                                                                               |
| `input.evdev_buttons[].release`     | Valgfritt, standard `false`                     | Boolsk verdi. Med verdien true rapporteres også tastens slipp som `event_type` etterfulgt av `_RELEASED`.                                                                                                          |
| `cpu.governors`                     | Valgfritt                                       | YAML-ordbok med `Performance`, `Efficiency` og `Auto` som eneste tillatte nøkler. Hver verdi er navnet på en regulator for prosessorfrekvens på 1 til 32 tegn som samsvarer med `[a-z][a-z0-9_-]*`.                |
| `display.physical_ppi`              | Valgfritt                                       | Heltall fra 50 til 1000.                                                                                                                                                                                           |

### `provisioning`

| Felt                                          | Krav                                                         | Type og validering                                                                                                                                                                    |
| --------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Utgått                                                       | Godtas og ignoreres.                                                                                                                                                                  |
| `provisioning.software`                       | Valgfritt, standard `{}`                                     | YAML-ordbok.                                                                                                                                                                          |
| `provisioning.software.webview.artifact`      | Obligatorisk når `provisioning.software.webview` er angitt   | En ID fra tabellen nedenfor.                                                                                                                                                          |
| `provisioning.software.companion.max_version` | Obligatorisk når `provisioning.software.companion` er angitt | Samme syntaks og lengdegrense som `requires.min_core_version`.                                                                                                                        |
| `provisioning.display.density`                | Valgfritt                                                    | Heltall fra 80 til 640 dpi eller `nspanel-variant`.                                                                                                                                   |
| `provisioning.display.font_scale`             | Valgfritt                                                    | Endelig tall fra 0,5 til og med 1,5.                                                                                                                                                  |
| `provisioning.packages`                       | Valgfritt, standard `[]`                                     | Liste med høyst 128 pakkeobjekter.                                                                                                                                                    |
| `provisioning.packages[].package`             | Obligatorisk                                                 | Unikt Android-pakkenavn som samsvarer med `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                  |
| `provisioning.packages[].desired_state`       | Valgfritt, standard `disabled`                               | `disabled`. Beskriver ønsket tilstand uten å gi samtykke til å gjennomføre endringen.                                                                                                 |
| `provisioning.packages[].importance`          | Valgfritt, standard `optional`                               | `recommended` eller `optional`. Påvirker bare hvordan valget vises. Endringen gjennomføres aldri som standard.                                                                        |
| `provisioning.packages[].tags`                | Valgfritt, standard `[]`                                     | Liste med høyst åtte etiketter. Hver etikett består av 1 til 24 små ASCII-bokstaver, sifre eller `-` og begynner med en bokstav.                                                      |
| `provisioning.packages[].note`                | Valgfritt, tom streng som standard                           | Streng på høyst 500 tegn.                                                                                                                                                             |
| `provisioning.recipes`                        | Valgfritt, standard `[]`                                     | Liste med høyst 32 oppskrifter.                                                                                                                                                       |
| `provisioning.recipes[].id`                   | Obligatorisk                                                 | Unik registrert ID. Skjema 2 kjenner `nspanel-pro.watchdog-e2big-repair` og `tpa10.vendor-stack-minimize`. Argumenter, kommandoer, URL-er og arbeidsflytdefinisjoner er ikke tillatt. |

`nspanel-variant` velger den dokumenterte tettheten for 86P eller 120P ut fra panelets produktversjon.

`provisioning.software.webview.artifact` godtar følgende ID-er.

| Artefakt-ID           | Bygg                                                                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ARM-ABI-ene `armeabi-v7a` og `arm64-v8a`, Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ARM-ABI-en `armeabi-v7a`, Android 10 eller nyere.                 |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ARM-ABI-ene `armeabi-v7a` og `arm64-v8a`, Android 10 eller nyere. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ARM-ABI-en `armeabi-v7a`, Android 10 eller nyere.                 |

Import eller aktivering av en profil starter ingen oppdatering. Se [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Betingede driverkrav

Driverne er innebygd i panelappen. Alle drivere som velges gjennom utfylte felt, må stå i `requires.drivers`. Flere fungerer uten root-tilgang.

| Betingelse i profilen                                                         | Påkrevd driver              |
| ----------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` og `platform.app_can_su: true`                    | `access.android-su`         |
| `platform.su_form: toolbox` og `platform.app_can_su: true`                    | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                          | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                        | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                                 | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                        | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 og nyere)                          | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                        | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                             | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                         | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                               | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                         | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                           | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                             | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 og nyere)                    | `screen.accessibility-lock` |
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

<a id="capabilities-and-compiled-drivers"></a>

## Funksjoner og innebygde drivere

En profil kan ikke inneholde følgende.

- Skallkommandoer eller lister med argumenter
- Kommandonavn for hjelpetjenesten
- Vilkårlige lese- eller skriveoperasjoner i filsystemet
- Native biblioteker, ioctl-numre eller nyttelaster i byteformat
- APK-URL-er, hashverdier for signatører eller nye oppdateringsartefakter
- Kjørbare uttrykk med tilgang til nettverk, filsystem, prosesser, refleksjon eller klokke
- Påloggingsopplysninger, Home Assistant-tokener eller MQTT-konfigurasjon

At en funksjon er angitt i profilen, beviser ikke at den virker.

<a id="match-rules"></a>

## Samsvarsregler

Panelet velger det første alternativet som gjelder.

1. En gyldig profil du har valgt, låst til en bestemt revisjon.
2. En medfølgende profil (innebygd i appen) som samsvarer nøyaktig med produktet.
3. En medfølgende reserveprofil for kompatibilitet.
4. Generic.

Av de medfølgende profilene som samsvarer, vinner den med høyest prioritet i en samsvarende gruppe. Ved lik gruppeprioritet avgjør profilens `match.priority`. Hvis de fortsatt står likt, velges Generic.

Panelet velger aldri en importert profil automatisk, uansett prioritet. Du må velge den selv, og reglene må samsvare med panelet.

I panelapp 1.0 lagrer du profilen og velger deretter **Aktiver** på siden **Profil**. Noen må være ved panelet. Se [Panelapp 1.0](/nb/reference/profiles/#panel-app-10).

I Panel Assistant 1.1 åpner du **Alle paneler** → **Profiler** for å velge en profil for ett panel eller en paneltype. Når du lagrer en endring i en delt profil der, oppdateres panelene som bruker den, automatisk.

<a id="compatibility-behaviour"></a>

## Håndtering av kompatibilitet

En inkompatibel profil hindrer ikke panelappen i å starte.

- Revisjoner med skjema 1 kan vises i listen, eksporteres og slettes, men ikke aktiveres.
- En ukjent påkrevd driver eller omforming hindrer aktivering.
- Panelet kontrollerer de lokale revisjonene på nytt etter en appoppdatering.
- Hvis den valgte revisjonen er inkompatibel, bruker panelet sist fungerende revisjon, en samsvarende medfølgende profil eller Generic.
- Ved en aktiveringsfeil går appen tilbake til sist fungerende revisjon.
- Hvis ingen panelspesifikk profil kan kjøres, bruker panelet den medfølgende `generic.yaml`.
- Hvis filen mangler eller er skadet, er de lokale administrasjonssidene fortsatt tilgjengelige uten maskinvarefunksjoner.

<a id="compatibility-checklist-for-authors"></a>

## Sjekkliste for kompatibilitet for profilforfattere

Kontroller følgende før du deler en ny revisjon.

- Alle felt og påkrevde drivere fungerer i den eldste versjonen av panelappen som filen oppgir å støtte.
- Det finnes en test for eksakt samsvar for hver modell og fastvarefamilie du oppgir å støtte.
- Filen gir ikke treff på et annet produkt med samme SoC.
- Hver navngitte strategi, for eksempel `nspanel-variant`, er testet rett under, på og rett over overgangsgrensen.
- Hver gruppe med eksakt samsvar har høyere prioritet enn den brede reserveregelen, og kollisjoner med andre profiler er testet.
- Manglende valgfri maskinvare eller tilgang hindrer ikke oppstart.
- Du kan fortsatt gå tilbake til forrige revisjon.
