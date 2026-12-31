---
title: Profielformaat en compatibiliteit
description: Een overzicht van de velden, waarden en limieten van schema-2-paneelprofielen en de koppelings- en compatibiliteitsregels die de paneel-app afdwingt.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Begin met het [minimale communityvoorbeeld](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) en pas de onderstaande velden aan. Controleer het bestand daarna op het paneel dat het gaat gebruiken:

- **Panel Assistant 1.1 met paneel-app 1.1:** open **Alle panelen** → **Profielen**. Kies het paneel onder **Controleren op** en selecteer **Controleren**.
- **Paneel-app 1.0:** open de pagina **Profiel** van het paneel en selecteer **YAML valideren**.

Controleer het profiel met de appversie die het gaat activeren. Deze pagina geeft een overzicht. Het schema en de drivercatalogus van die versie bepalen alle velden en toegestane waarden. Zie [Runtime-paneelprofielen](/nl/reference/profiles/) voor alle stappen.

Mislukt de controle, ga dan naar het veldpad en de regel in de foutmelding. Zie [De YAML kan niet worden geïmporteerd](/nl/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Schrijfregels

- Veldnamen gebruiken kleine letters in `snake_case`. Waarden zijn hoofdlettergevoelig tenzij de veldbeschrijving anders vermeldt.
- Velden die de paneel-app niet kent, dubbele sleutels, aliassen en recursieve sleutels zijn fouten.
- YAML-tags kunnen geen objecten aanmaken. Reguliere expressies worden niet ondersteund.
- Verplichte velden mogen niet null zijn. Laat een optioneel veld weg als je de waarde niet weet.
- Lege tekenreeksen, lijsten of mappings, nul en `false` kunnen een ander effect hebben dan het weglaten van het veld.

<a id="syntax-and-storage-quotas"></a>

### Syntaxis- en opslagquota

| Reikwijdte                                   | Limiet                                                      |
| -------------------------------------------- | ----------------------------------------------------------- |
| Eén ruwe YAML-revisie                        | 128 KiB aan UTF-8-bytes.                                    |
| Aantal YAML-documenten                       | Precies één. Lege invoer is ongeldig.                       |
| YAML-aliassen                                | Nul.                                                        |
| Nestingsdiepte                               | Maximaal 20 collectieniveaus.                               |
| Parserwerk                                   | Maximaal 20.000 parsergebeurtenissen.                       |
| Elke afzonderlijke mapping of lijst          | Maximaal 512 vermeldingen. Sommige velden staan minder toe. |
| Elke afzonderlijke tekenreeks                | Maximaal 16.384 tekens. Sommige velden staan minder toe.    |
| Geïmporteerde profielen op een paneel        | Maximaal 128 revisies.                                      |
| Eén geïmporteerde profiel-ID op een paneel   | Maximaal 16 revisies.                                       |
| Opslag voor geïmporteerde YAML op een paneel | Maximaal 4 MiB in totaal.                                   |

De laatste drie limieten gelden niet voor de Home Assistant-bibliotheek. Zie [De lokale profielcatalogus is vol](/nl/reference/profiles/testing/#the-local-profile-catalogue-is-full) om ruimte vrij te maken op een paneel.

<a id="identity-and-versions"></a>

## Identiteit en versies

Kies een `id` die niet verandert. Als een modelnaam tot conflicten kan leiden, voeg dan een voorvoegsel toe, bijvoorbeeld `org.example.wallpanel-x1`.

Verhoog `version` wanneer het profiel verandert. Laat `schema` op `2` staan. Gebruik semantische versienummering als je het profiel deelt:

- patch: geen wijziging in koppeling of gedrag;
- minor: extra functies, een nieuwe compatibele firmwarevariant of een veiligere aanbeveling;
- major: wijzigingen in de identificatie voor koppeling, de drivers of de benodigde rechten, of een andere wijziging die migratie vereist.

<a id="fields"></a>

## Velden

Sleutels met de aanduiding ‘Verplicht’ moeten aanwezig zijn, bij een veld met `[]` in elk item. Alleen ‘Optioneel’ betekent dat er geen standaardwaarde is. Bij de meeste optionele velden heeft null hetzelfde effect als het weglaten van de sleutel.

‘Platte tekst’ betekent een tekenreeks die niet leeg is, niet uitsluitend uit witruimte bestaat en geen C0- of DEL-besturingstekens bevat.

De volgende optionele velden mogen niet null zijn:

- `metadata.maturity`;
- `field` en `op` van een predicaat;
- `desired_state` en `importance` van een pakket.

Gehele getallen moeten passen in een 32-bits geheel getal met teken. Andere getallen moeten eindige 32-bits drijvendekommagetallen zijn als het veld dat type gebruikt.

<a id="root-fields"></a>

### Hoofdvelden

| Veld           | Aanwezigheid              | Type en validatie                                                                                                                                                                                                                   |
| -------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Verplicht                 | Geheel getal, exact `2`.                                                                                                                                                                                                            |
| `id`           | Verplicht                 | Tekenreeks van 1 tot 128 tekens met kleine ASCII-letters of cijfers. `.` en `-` mogen alleen binnenin staan. `..` is verboden.                                                                                                      |
| `version`      | Verplicht                 | Exact drie door punten gescheiden componenten, elk `0` of 1 tot 9 cijfers zonder voorloopnul. Optioneel door punten gescheiden prerelease-identificatoren met ASCII-letters, cijfers en `-`. Geen achtervoegsel voor buildmetadata. |
| `display_name` | Verplicht                 | Niet-lege tekenreeks van 1 tot 100 tekens die niet uitsluitend uit witruimte bestaat.                                                                                                                                               |
| `soc_class`    | Verplicht                 | Algemeen label voor de chipfamilie. Niet-lege tekenreeks van 1 tot 100 tekens die niet uitsluitend uit witruimte bestaat.                                                                                                           |
| `soc`          | Optioneel                 | Mapping.                                                                                                                                                                                                                            |
| `metadata`     | Verplicht                 | Mapping.                                                                                                                                                                                                                            |
| `requires`     | Verplicht                 | Mapping.                                                                                                                                                                                                                            |
| `match`        | Verplicht                 | Mapping.                                                                                                                                                                                                                            |
| `platform`     | Verplicht                 | Mapping.                                                                                                                                                                                                                            |
| `hardware`     | Verplicht                 | Mapping.                                                                                                                                                                                                                            |
| `sensors`      | Optioneel, standaard `{}` | Mapping.                                                                                                                                                                                                                            |
| `identity`     | Optioneel, standaard `{}` | Mapping.                                                                                                                                                                                                                            |
| `input`        | Optioneel, standaard `{}` | Mapping.                                                                                                                                                                                                                            |
| `cpu`          | Optioneel, standaard `{}` | Mapping.                                                                                                                                                                                                                            |
| `display`      | Optioneel, standaard `{}` | Mapping.                                                                                                                                                                                                                            |
| `provisioning` | Verplicht                 | Mapping.                                                                                                                                                                                                                            |

<a id="metadata-and-requires"></a>

### `metadata` en `requires`

| Veld                        | Aanwezigheid                 | Type en validatie                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Verplicht                    | Niet-lege tekenreeks van 1 tot 100 tekens die niet uitsluitend uit witruimte bestaat.                                                                                                                                                                                                                                             |
| `metadata.source`           | Optioneel                    | Absolute HTTPS-URL van maximaal 500 tekens, met een niet-lege host en zonder gebruikersinformatie.                                                                                                                                                                                                                                |
| `metadata.links`            | Optioneel, standaard `[]`    | Lijst met maximaal acht links, alleen voor weergave. URL’s en labels moeten uniek zijn en een link mag `metadata.source` niet herhalen.                                                                                                                                                                                           |
| `metadata.links[].label`    | Verplicht                    | Niet-lege tekenreeks van 1 tot 48 tekens zonder besturings- of Unicode-opmaaktekens. De waarde mag niet uitsluitend uit witruimte bestaan.                                                                                                                                                                                        |
| `metadata.links[].url`      | Verplicht                    | Dezelfde regels als voor `metadata.source`.                                                                                                                                                                                                                                                                                       |
| `metadata.license`          | Verplicht                    | Eén of meer identificatoren in SPDX-stijl van 1 tot 64 tekens die voldoen aan `[A-Za-z0-9][A-Za-z0-9.+-]*`, alleen gescheiden door `AND` of `OR`. Geen haakjes, `WITH` of vrije tekst.                                                                                                                                            |
| `metadata.maturity`         | Optioneel, standaard `draft` | `draft`, `experimental` of `verified`.                                                                                                                                                                                                                                                                                            |
| `metadata.tested_firmware`  | Optioneel, standaard `[]`    | Lijst met maximaal 32 niet-lege tekenreeksen van elk maximaal 120 tekens. Waarden mogen niet uitsluitend uit witruimte bestaan.                                                                                                                                                                                                   |
| `metadata.limitations`      | Optioneel, standaard `[]`    | Lijst met maximaal 32 niet-lege tekenreeksen van elk maximaal 500 tekens. Waarden mogen niet uitsluitend uit witruimte bestaan.                                                                                                                                                                                                   |
| `requires.min_core_version` | Optioneel                    | Releaseversie met punten van maximaal 64 tekens. Gebruik 1 tot 4 numerieke componenten van elk 1 tot 6 cijfers, met een optioneel door punten gescheiden prerelease-achtervoegsel van ASCII-letters, cijfers en `-`. De paneel-app moet dezelfde of een nieuwere versie hebben, rekening houdend met de volgorde van prereleases. |
| `requires.drivers`          | Verplicht                    | Lijst met kerndriver-ID’s. Onbekende ID’s zijn fouten. Een ongebruikte driver geeft een waarschuwing. Zie [de drivertabel](#conditional-driver-requirements).                                                                                                                                                                     |

Metadata kunnen de koppeling, drivers, toegang of het gedrag niet beïnvloeden.

### `soc`

Voeg alleen feiten toe die door een openbare bron of hardwarebewijs worden onderbouwd.

| Veld                           | Aanwezigheid                    | Type en validatie                                                                                                    |
| ------------------------------ | ------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Verplicht als `soc` aanwezig is | Platte tekst, 1 tot 100 tekens.                                                                                      |
| `soc.introduced_year`          | Optioneel                       | Geheel getal van 1970 tot 2100. Gebruik het introductiejaar van de SoC, niet dat van het paneel.                     |
| `soc.cpu_cores`                | Optioneel, standaard `[]`       | Maximaal acht architectuurclusters en 256 kernen in totaal. Een lege lijst betekent dat de CPU-indeling onbekend is. |
| `soc.cpu_cores[].architecture` | Verplicht                       | Platte tekst, 1 tot 64 tekens. Moet uniek zijn, ongeacht hoofdletters en kleine letters.                             |
| `soc.cpu_cores[].count`        | Verplicht                       | Geheel getal van 1 tot 128.                                                                                          |

### `match`

Een profiel komt overeen als minstens één groep in `match.any` overeenkomt. Elk predicaat (een test van één veld) in de lijst `all` van een groep moet overeenkomen. Eén van de `values` van een predicaat volstaat.

Schrijf waarden in kleine letters, want de paneel-app zet de buildgegevens van het paneel eerst om naar kleine letters.

Op een paneel met versie 1.0 en Generic legt [Apparaatconcept genereren](/nl/reference/profiles/#starting-from-generic) de eigen waarden van het paneel vast. Open in Panel Assistant 1.1 **Alle panelen** → **Profielen** en kies het paneel onder **Paneelhulpmiddelen**. Daar zie je de productversie, het model en het apparaat.

| Veld                       | Aanwezigheid                  | Type en validatie                                                                                                                                                                                                                                                                                             |
| -------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Verplicht                     | Geheel getal van 0 tot 1000. Geeft de doorslag bij gelijke groepsprioriteit.                                                                                                                                                                                                                                  |
| `match.fallback`           | Verplicht                     | Booleaans. `true` is alleen geldig voor het gebundelde profiel `generic`.                                                                                                                                                                                                                                     |
| `match.any`                | Verplicht                     | Lijst met maximaal 64 groepsobjecten. Alleen het gebundelde profiel Generic mag een lege lijst gebruiken.                                                                                                                                                                                                     |
| `match.any[].priority`     | Verplicht                     | Geheel getal van 0 tot 1000. Wordt vóór de profielprioriteit vergeleken.                                                                                                                                                                                                                                      |
| `match.any[].all`          | Verplicht                     | Lijst met 1 tot 8 predicaatobjecten.                                                                                                                                                                                                                                                                          |
| `match.any[].all[].field`  | Optioneel, standaard `model`  | `model`, `device`, `product_version` of `build_display`. Paneel-app 1.0.10 en hoger accepteren ook `smatek_show_navigationbar`. Paneel-app 1.1 accepteert ook `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` en `product`. |
| `match.any[].all[].op`     | Optioneel, standaard `equals` | `equals`, `starts_with` of `contains`. Paneel-app 1.1 accepteert ook `not_equals`. In 1.1 heeft een groep minstens één predicaat nodig dat geen `not_equals` gebruikt.                                                                                                                                        |
| `match.any[].all[].values` | Verplicht                     | Lijst met 1 tot 32 waarden in platte tekst in kleine letters, elk maximaal 100 tekens.                                                                                                                                                                                                                        |

Geef een exacte productovereenkomst een hogere groepsprioriteit dan een algemene terugvaloptie. Alleen een gedeelde naam zoals `px30`, `rk3326`, `rk3566` of `rk3576` is onvoldoende bewijs voor hardwarespecifieke bediening.

<a id="platform-and-hardware"></a>

### `platform` en `hardware`

Veel keuzes hier, waaronder de opties voor schermuitschakeling en relais, vereisen ook een vermelding in `requires.drivers`. Zie [de drivertabel](#conditional-driver-requirements).

| Veld                                     | Aanwezigheid                    | Type en validatie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Verplicht                       | `none`, `android` of `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `platform.app_can_su`                    | Verplicht                       | Booleaans. Moet `false` zijn als `su_form` gelijk is aan `none`. Mag `false` zijn bij `android` of `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `platform.has_recents`                   | Optioneel, standaard `true`     | Booleaans.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `platform.has_native_navbar`             | Optioneel                       | Booleaans. Overschrijft de eigen controle van de paneel-app. Laat het veld weg om die controle te behouden.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `platform.launcher.vendor_home_packages` | Optioneel, standaard leeg       | Lijst met maximaal 8 Android-pakketnamen, zonder duplicaten. Vermeld hier startschermapps van de fabrikant die geen appoverzicht bieden. De knop Launcher in de navigatiebalk slaat ze over en opent de Paneellauncher als geen andere app geschikt is.                                                                                                                                                                                                                                                                                  |
| `hardware.led`                           | Verplicht                       | Mapping.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `hardware.led.mechanism`                 | Verplicht                       | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` of `sysfs-daemon`. Vanaf 1.1.0-rc2 ook `sysfs`, met de LED-paden in `hardware.led.sysfs`. Mechanismen die alleen via een daemon werken, worden afgewezen als `platform.app_can_su` gelijk is aan `true`.                                                                                                                                                                                                                                                                     |
| `hardware.led.transfer`                  | Optioneel, standaard `identity` | Overdrachtscurve, zoals `identity`, `rk3576-four-bit`, `perceptual`, `gamma` of gemeten `points`. Het aangeboden schema vermeldt de parameters.                                                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.screen_off`                    | Verplicht                       | Driver voor het uitschakelen van het scherm, zoals `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` of `accessibility-lock` (1.0.9 en hoger). `vendor-rpc` vereist ook `platform.launcher.vendor_service`, een mapping met de `activity` van de fabrikantapp (zoals `com.example.app/.MainActivity`) en de lokale TCP-poort `port`. De vereisten voor toegang en het wekken van het paneel verschillen per driver. Controleer het aangeboden schema en test op de hardware. |
| `hardware.has_button_backlight`          | Optioneel, standaard `false`    | Booleaans. `true` schakelt de knopverlichting in via de helper.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.local_wake`                    | Optioneel                       | Unieke waarden uit `touch`, `proximity` (een zwaaibeweging na kalibratie) en `button` (hardwareknop). Ze bepalen wat een volledig donker paneel wekt. Laat het veld weg als dit onbekend is. Een lege lijst of null betekent dat alleen Home Assistant het paneel wekt.                                                                                                                                                                                                                                                                  |
| `hardware.zigbee_gateway_dir`            | Optioneel                       | Alleen `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.relay_base`                    | Optioneel                       | Een van de paden `/sys/class/relay`, `/sys/class/st_relay` of `/sys/class/strelay`. Paneel-app 1.0.7 en hoger accepteren ook `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                                               |
| `hardware.relay_base_fallbacks`          | Optioneel, standaard `[]`       | Lijst met maximaal drie unieke paden uit dezelfde reeks, zonder `relay_base` te herhalen.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.relay_polarity`                | Optioneel, standaard `normal`   | Paneel-app 1.1 en hoger. `normal` (1 is aan) of `inverted` (0 is aan). Een verkeerde waarde keert de werking van alle relais om.                                                                                                                                                                                                                                                                                                                                                                                                         |
| `hardware.button_led_gpio_base`          | Optioneel                       | Geheel getal van 0 tot 4092 voor de eerste van vier GPIO’s.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `hardware.camera`                        | Optioneel                       | Booleaans. Laat het veld weg om de camera’s te gebruiken die Android vermeldt. `true` stelt een camera voor, ook als Android er geen vermeldt. `false` verbergt de camera. Opnemen vereist altijd een indicator op het scherm. Als het scherm uitstaat, moet er ook een led branden, anders stopt de opname.                                                                                                                                                                                                                             |
| `hardware.microphone`                    | Optioneel                       | `true` geeft aan dat de aanwezigheid van een microfoon is bevestigd. `false` verbergt de microfoon. Laat het veld weg om na een opnamecontrole de microfoon te gebruiken die Android vermeldt.                                                                                                                                                                                                                                                                                                                                           |
| `hardware.camera_lens_offset_px`         | Optioneel                       | Geheel getal. Afstand in schermpixels vanaf de bovenkant van het actieve schermgebied omhoog tot het midden van de lens. Bepaalt de positie van het lampje voor cameragebruik. Laat het veld weg als je de afstand niet hebt gemeten. Het lampje gebruikt dan een standaardwaarde.                                                                                                                                                                                                                                                       |
| `hardware.touch_click_gain`              | Optioneel, standaard `0.2`      | Getal van 0.05 tot en met 1.0. Past het volume van het klikgeluid bij aanraking aan.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

<a id="sensors-and-identity"></a>

### `sensors` en `identity`

| Veld                            | Aanwezigheid                        | Type en validatie                                                                                    |
| ------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Optioneel                           | Platte tekst, 1 tot 100 tekens. Geeft aan dat er een Android-nabijheidssensor is.                    |
| `sensors.proximity_gpio`        | Optioneel                           | Geheel getal van 0 tot 4095. Vereist root.                                                           |
| `sensors.light_technology`      | Optioneel                           | Platte tekst, 1 tot 100 tekens. Geeft aan dat er een Android-lichtsensor is.                         |
| `sensors.vi530x`                | Optioneel, standaard `false`        | Booleaans. VI530x-afstandssensor met time-of-flight-technologie. Vereist de geauthenticeerde helper. |
| `sensors.cht8305`               | Optioneel, standaard `false`        | Booleaans. CHT8305-compatibele sensor voor het binnenklimaat. Vereist de geauthenticeerde helper.    |
| `sensors.room_temp_offset_c`    | Optioneel, standaard `0.0`          | Eindig getal van -30 tot en met 30 °C.                                                               |
| `identity.manufacturer`         | Optioneel                           | Platte tekst, 1 tot 100 tekens. Wordt automatisch gedetecteerd als je het veld weglaat.              |
| `identity.model`                | Optioneel                           | Platte tekst, 1 tot 100 tekens. Wordt automatisch gedetecteerd als je het veld weglaat.              |
| `identity.model_label_strategy` | Optioneel, standaard `display-name` | `display-name` of `nspanel-product-version`.                                                         |

`nspanel-product-version` leest de NSPanel-variant en het firmwarelabel uit de productversie van het paneel.

`sensors.proximity_calibration` kan gemeten standaardwaarden voor de kalibratie leveren voor geschikte actieve bronnen.

Vier vervallen sleutels worden nog geaccepteerd, maar genegeerd: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` en `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` en `display`

| Veld                                | Aanwezigheid                                | Type en validatie                                                                                                                                                                                                    |
| ----------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Optioneel, standaard `[]`                   | Lijst met maximaal 32 evdev-koppelingsobjecten. Geen dubbele paren `(sw, code)`, ook niet bij verschillende nodes. Verschillende waarden voor `device_name` mogen hetzelfde paar gebruiken.                          |
| `input.evdev_buttons[].node`        | Verplicht tenzij `device_name` is ingesteld | Tekenreeks die voldoet aan `/dev/input/eventN`, waarbij `N` uit 1 tot 3 cijfers bestaat.                                                                                                                             |
| `input.evdev_buttons[].device_name` | Verplicht tenzij `node` is ingesteld        | Exacte naam van het Android-invoerapparaat, maximaal 128 tekens. Toetsaanslagen komen binnen via de `AccessibilityService` van Android, zonder de helper. Niet te combineren met `node`, `grab: true` of `sw: true`. |
| `input.evdev_buttons[].code`        | Verplicht                                   | Linux-invoer- of schakelcode (geheel getal van 1 tot 767).                                                                                                                                                           |
| `input.evdev_buttons[].grab`        | Verplicht                                   | Booleaans. true vraagt exclusieve toegang via `EVIOCGRAB`.                                                                                                                                                           |
| `input.evdev_buttons[].event_type`  | Verplicht                                   | Tekenreeks van maximaal 64 tekens die voldoet aan `KEYCODE_[A-Z0-9_]+`.                                                                                                                                              |
| `input.evdev_buttons[].sw`          | Optioneel, standaard `false`                | Booleaans. false selecteert `EV_KEY`, true selecteert `EV_SW`.                                                                                                                                                       |
| `input.evdev_buttons[].release`     | Optioneel, standaard `false`                | Booleaans. true meldt ook het loslaten van de toets, als de waarde van `event_type` gevolgd door `_RELEASED`.                                                                                                        |
| `cpu.governors`                     | Optioneel                                   | Mapping waarin alleen de sleutels `Performance`, `Efficiency` en `Auto` zijn toegestaan. Elke waarde is een governornaam van 1 tot 32 tekens die voldoet aan `[a-z][a-z0-9_-]*`.                                     |
| `display.physical_ppi`              | Optioneel                                   | Geheel getal van 50 tot 1000.                                                                                                                                                                                        |

### `provisioning`

| Veld                                          | Aanwezigheid                                                | Type en validatie                                                                                                                                                     |
| --------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Vervallen                                                   | Wordt geaccepteerd en genegeerd.                                                                                                                                      |
| `provisioning.software`                       | Optioneel, standaard `{}`                                   | Mapping.                                                                                                                                                              |
| `provisioning.software.webview.artifact`      | Verplicht als `provisioning.software.webview` aanwezig is   | Een ID uit de onderstaande tabel.                                                                                                                                     |
| `provisioning.software.companion.max_version` | Verplicht als `provisioning.software.companion` aanwezig is | Dezelfde syntaxis en lengte als `requires.min_core_version`.                                                                                                          |
| `provisioning.display.density`                | Optioneel                                                   | Geheel getal van 80 tot 640 dpi, of `nspanel-variant`.                                                                                                                |
| `provisioning.display.font_scale`             | Optioneel                                                   | Eindig getal van 0.5 tot en met 1.5.                                                                                                                                  |
| `provisioning.packages`                       | Optioneel, standaard `[]`                                   | Lijst met maximaal 128 pakketobjecten.                                                                                                                                |
| `provisioning.packages[].package`             | Verplicht                                                   | Unieke Android-pakketnaam die voldoet aan `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                  |
| `provisioning.packages[].desired_state`       | Optioneel, standaard `disabled`                             | `disabled`. Dit beschrijft de doeltoestand en geeft geen toestemming om die toe te passen.                                                                            |
| `provisioning.packages[].importance`          | Optioneel, standaard `optional`                             | `recommended` of `optional`. Heeft alleen invloed op de weergave. De wijziging wordt nooit standaard toegepast.                                                       |
| `provisioning.packages[].tags`                | Optioneel, standaard `[]`                                   | Lijst met maximaal acht tags. Elke tag bestaat uit 1 tot 24 kleine ASCII-letters, cijfers of `-` en begint met een letter.                                            |
| `provisioning.packages[].note`                | Optioneel, standaard lege tekenreeks                        | Tekenreeks van maximaal 500 tekens.                                                                                                                                   |
| `provisioning.recipes`                        | Optioneel, standaard `[]`                                   | Lijst met maximaal 32 recepten.                                                                                                                                       |
| `provisioning.recipes[].id`                   | Verplicht                                                   | Uniek geregistreerd ID. Schema 2 kent `nspanel-pro.watchdog-e2big-repair` en `tpa10.vendor-stack-minimize`. Geen argumenten, opdrachten, URL’s of workflowdefinities. |

`nspanel-variant` kiest op basis van de productversie van het paneel de gedocumenteerde dichtheid voor 86P of 120P.

`provisioning.software.webview.artifact` accepteert de volgende ID’s:

| Artefact-ID           | Build                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ARM-ABI’s `armeabi-v7a` en `arm64-v8a`, Android 8–9.           |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ARM-ABI `armeabi-v7a`, Android 10 of nieuwer.                  |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ARM-ABI’s `armeabi-v7a` en `arm64-v8a`, Android 10 of nieuwer. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ARM-ABI `armeabi-v7a`, Android 10 of nieuwer.                  |

Het importeren of activeren van een profiel start geen update. Zie [De WebView bijwerken](/nl/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Voorwaardelijke driververeisten

De drivers zijn ingebouwd in de paneel-app. Vermeld elke driver die je velden selecteren in `requires.drivers`. Verschillende drivers werken zonder root.

| Profielvoorwaarde                                                        | Vereiste driver             |
| ------------------------------------------------------------------------ | --------------------------- |
| `platform.su_form: android` en `platform.app_can_su: true`               | `access.android-su`         |
| `platform.su_form: toolbox` en `platform.app_can_su: true`               | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                     | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                   | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                            | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                   | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 en later)                     | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                   | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                        | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                    | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                          | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                    | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                      | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                        | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 en hoger)               | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` is aanwezig                                | `radio.siliconlabs-host`    |
| `hardware.relay_base` is aanwezig of `relay_base_fallbacks` is niet leeg | `relay.sysfs`               |
| `hardware.button_led_gpio_base` is aanwezig                              | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                    | `input.button-backlight`    |
| `sensors.proximity_technology` of `sensors.light_technology` is aanwezig | `sensor.android`            |
| `sensors.proximity_gpio` is aanwezig                                     | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                  | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                   | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` is aanwezig                                 | `input.evdev`               |
| `input.evdev_buttons[].device_name` is aanwezig                          | `input.android-keys`        |
| `provisioning.software.webview` is aanwezig                              | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Functies en gecompileerde drivers

Een profiel kan het volgende niet leveren:

- shellopdrachten of argumentarrays;
- opdrachtnamen voor hulpdaemons;
- willekeurige lees- of schrijfbewerkingen op het bestandssysteem;
- native bibliotheken, ioctl-nummers of bytepayloads;
- APK-URL’s, ondertekenaarhashes of nieuwe update-artefacten;
- uitvoerbare expressies met toegang tot het netwerk, het bestandssysteem, processen, reflectie of de klok;
- aanmeldgegevens, Home Assistant-tokens of MQTT-configuratie.

Een functie declareren bewijst niet dat die werkt.

<a id="match-rules"></a>

## Koppelingsregels

Het paneel kiest de eerste toepasselijke optie uit deze lijst:

1. een geldig profiel dat je hebt gekozen en op een exacte revisie hebt vastgezet;
2. een gebundeld profiel (ingebouwd in de app) dat exact overeenkomt met het product;
3. een gebundeld terugvalprofiel voor compatibiliteit;
4. Generic.

Bij meerdere passende gebundelde profielen wint het profiel waarvan de overeenkomende groep de hoogste prioriteit heeft. Bij gelijke groepsprioriteit geeft `match.priority` de doorslag. Is ook die gelijk, dan kiest het paneel Generic.

Het paneel kiest nooit automatisch een geïmporteerd profiel, ongeacht de prioriteit. Je moet het zelf kiezen en de regels moeten overeenkomen met het paneel.

Sla in paneel-app 1.0 het profiel op en selecteer daarna **Activeren** op de pagina **Profiel**. Er moet iemand bij het paneel zijn. Zie [Paneel-app 1.0](/nl/reference/profiles/#panel-app-10).

Open in Panel Assistant 1.1 **Alle panelen** → **Profielen** om een profiel voor één paneel of een paneeltype te kiezen. Als je daar een wijziging in een gedeeld profiel opslaat, worden de panelen die het gebruiken automatisch bijgewerkt.

<a id="compatibility-behaviour"></a>

## Compatibiliteitsgedrag

Een incompatibel profiel verhindert niet dat de paneel-app opstart.

- Je kunt schema-1-revisies bekijken in een lijst, exporteren en verwijderen, maar niet activeren.
- Een onbekende vereiste driver of omzetting verhindert activering.
- Na een appupdate controleert het paneel de lokale revisies opnieuw.
- Als de geselecteerde revisie incompatibel is, valt het paneel terug op de laatst bekende werkende revisie, een overeenkomend gebundeld profiel of Generic.
- Als de activering mislukt, keert het paneel terug naar de laatst bekende werkende revisie.
- Als geen paneelspecifiek profiel kan draaien, gebruikt het paneel het gebundelde `generic.yaml`.
- Als dat bestand ontbreekt of beschadigd is, blijven de lokale beheerpagina’s beschikbaar zonder hardwarefuncties.

<a id="compatibility-checklist-for-authors"></a>

## Compatibiliteitschecklist voor auteurs

Controleer voordat je een nieuwe revisie deelt of:

- alle velden en vereiste drivers werken in de oudste versie van de paneel-app die het bestand als ondersteund vermeldt;
- er voor elk vermeld model en elke vermelde firmwarefamilie een test op exacte overeenkomst is;
- het bestand niet overeenkomt met een ander product met dezelfde SoC;
- elke benoemde strategie, zoals `nspanel-variant`, net onder, op en net boven de overgang is getest;
- elke groep voor exacte overeenkomsten een hogere prioriteit heeft dan de bijbehorende algemene terugvaloptie en er is getest op conflicten met andere profielen;
- ontbrekende optionele hardware of toegang het opstarten niet blokkeert;
- je nog steeds kunt terugkeren naar de vorige revisie.
