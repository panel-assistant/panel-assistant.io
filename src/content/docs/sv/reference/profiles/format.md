---
title: Profilformat och kompatibilitet
description: En översikt över fält, värden och gränser för panelprofiler enligt schema 2 och panelappens regler för matchning och kompatibilitet.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Utgå från [det minimala exemplet på en gemenskapsprofil](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) och redigera fälten nedan. Kontrollera sedan filen på den panel som ska använda den.

- **Panel Assistant 1.1 med panelappen 1.1:** Öppna **Alla paneler** → **Profiler**. Välj panelen under **Kontrollera på** och välj sedan **Kontrollera**.
- **Panelappen 1.0:** Öppna sidan **Profil** på panelen och välj **Validera YAML**.

Kontrollera filen mot den appversion som ska aktivera profilen. Den här sidan ger en översikt. Versionens schema och drivrutinskatalog definierar alla fält och tillåtna värden. Se [Panelprofiler som läses in vid körning](/sv/reference/profiles/) för alla steg.

Om kontrollen misslyckas går du till den fältsökväg och rad som anges i felmeddelandet. Se [Det går inte att importera YAML-filen](/sv/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Skrivregler

- Fältnamnen skrivs med gemener i `snake_case`. Värden är skiftlägeskänsliga om inget annat anges för fältet.
- Fält som panelappen inte känner till, dubblerade nycklar, alias och rekursiva nycklar är fel.
- YAML-taggar kan inte skapa objekt. Reguljära uttryck stöds inte.
- Obligatoriska fält får inte vara null. Utelämna valfria fält om du inte känner till värdet.
- Tomma strängar, listor eller mappningar samt noll och `false` kan ge andra resultat än om du utelämnar fältet.

<a id="syntax-and-storage-quotas"></a>

### Gränser för syntax och lagring

| Omfattning                             | Gräns                                           |
| -------------------------------------- | ----------------------------------------------- |
| En rå YAML-revision                    | 128 KiB i UTF-8.                                |
| Antal YAML-dokument                    | Exakt ett. Tom indata är ogiltig.               |
| YAML-alias                             | Inga.                                           |
| Kapsling                               | Högst 20 samlingsnivåer.                        |
| Arbete vid parsning                    | Högst 20 000 parserhändelser.                   |
| En enskild mappning eller lista        | Högst 512 poster. Vissa fält tillåter färre.    |
| En enskild sträng                      | Högst 16 384 tecken. Vissa fält tillåter färre. |
| Importerade profiler på en panel       | Högst 128 revisioner.                           |
| Ett importerat profil-ID på en panel   | Högst 16 revisioner.                            |
| Lagring av importerad YAML på en panel | Högst 4 MiB totalt.                             |

De tre sista gränserna gäller inte biblioteket i Home Assistant. För att frigöra utrymme på en panel, se [Den lokala profilkatalogen är full](/sv/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Identitet och versioner

Välj ett `id` som inte kommer att ändras. Om ett modellnamn kan kollidera med ett annat lägger du till ett prefix, till exempel `org.example.wallpanel-x1`.

Höj `version` när profilen ändras. Låt `schema` vara `2`. Använd semantisk versionshantering om du delar profilen.

- patch: ingen ändring av matchning eller beteende
- minor: nya funktioner, en ny kompatibel variant av fast programvara eller en säkrare rekommendation
- major: ändrad matchningsidentitet, ändrade drivrutiner eller behörighetskrav eller någon annan ändring som kräver migrering.

<a id="fields"></a>

## Fält

”Obligatoriskt” betyder att nyckeln måste finnas. För ett `[]`-fält måste den finnas i varje post. Enbart ”Valfritt” betyder att det saknas ett standardvärde. För de flesta valfria fält har null samma effekt som att utelämna nyckeln.

”Oformaterad text” betyder en sträng som innehåller minst ett tecken som inte är blanksteg eller annat tomrum och som saknar C0-styrtecken och DEL.

Följande valfria fält får inte vara null.

- `metadata.maturity`
- `field` och `op` i ett villkor
- `desired_state` och `importance` för ett paket.

Heltal måste rymmas i ett 32-bitars heltal med tecken. Andra tal måste vara ändliga 32-bitars flyttal där fältet använder sådana.

<a id="root-fields"></a>

### Rotfält

| Fält           | Förekomst               | Typ och validering                                                                                                                                                                                                                      |
| -------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatoriskt           | Heltal, exakt `2`.                                                                                                                                                                                                                      |
| `id`           | Obligatoriskt           | Sträng med 1 till 128 tecken. Gemena ASCII-bokstäver och siffror, med `.` eller `-` endast inuti strängen. `..` är förbjudet.                                                                                                           |
| `version`      | Obligatoriskt           | Exakt tre punktavgränsade delar, var och en `0` eller 1 till 9 siffror utan inledande nolla. Valfria punktavgränsade identifierare för förhandsversioner som består av ASCII-bokstäver, siffror och `-`. Inget suffix för byggmetadata. |
| `display_name` | Obligatoriskt           | Icke-blank sträng med 1 till 100 tecken.                                                                                                                                                                                                |
| `soc_class`    | Obligatoriskt           | Övergripande beteckning för chipfamiljen. Icke-blank sträng med 1 till 100 tecken.                                                                                                                                                      |
| `soc`          | Valfritt                | Mappning.                                                                                                                                                                                                                               |
| `metadata`     | Obligatoriskt           | Mappning.                                                                                                                                                                                                                               |
| `requires`     | Obligatoriskt           | Mappning.                                                                                                                                                                                                                               |
| `match`        | Obligatoriskt           | Mappning.                                                                                                                                                                                                                               |
| `platform`     | Obligatoriskt           | Mappning.                                                                                                                                                                                                                               |
| `hardware`     | Obligatoriskt           | Mappning.                                                                                                                                                                                                                               |
| `sensors`      | Valfritt, standard `{}` | Mappning.                                                                                                                                                                                                                               |
| `identity`     | Valfritt, standard `{}` | Mappning.                                                                                                                                                                                                                               |
| `input`        | Valfritt, standard `{}` | Mappning.                                                                                                                                                                                                                               |
| `cpu`          | Valfritt, standard `{}` | Mappning.                                                                                                                                                                                                                               |
| `display`      | Valfritt, standard `{}` | Mappning.                                                                                                                                                                                                                               |
| `provisioning` | Obligatoriskt           | Mappning.                                                                                                                                                                                                                               |

<a id="metadata-and-requires"></a>

### `metadata` och `requires`

| Fält                        | Förekomst                  | Typ och validering                                                                                                                                                                                                                                                                                              |
| --------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obligatoriskt              | Icke-blank sträng med 1 till 100 tecken.                                                                                                                                                                                                                                                                        |
| `metadata.source`           | Valfritt                   | Absolut HTTPS-URL med högst 500 tecken, ett icke-tomt värdnamn och utan användaruppgifter.                                                                                                                                                                                                                      |
| `metadata.links`            | Valfritt, standard `[]`    | Lista med högst åtta länkar som bara visas. URL:er och etiketter måste vara unika och en länk får inte upprepa `metadata.source`.                                                                                                                                                                               |
| `metadata.links[].label`    | Obligatoriskt              | Icke-blank sträng med 1 till 48 tecken utan styrtecken eller Unicode-formateringstecken.                                                                                                                                                                                                                        |
| `metadata.links[].url`      | Obligatoriskt              | Samma regler som för `metadata.source`.                                                                                                                                                                                                                                                                         |
| `metadata.license`          | Obligatoriskt              | En eller flera identifierare i SPDX-stil på 1 till 64 tecken som matchar `[A-Za-z0-9][A-Za-z0-9.+-]*`, avgränsade endast med `AND` eller `OR`. Parenteser, `WITH` och fritext godtas inte.                                                                                                                      |
| `metadata.maturity`         | Valfritt, standard `draft` | `draft`, `experimental` eller `verified`.                                                                                                                                                                                                                                                                       |
| `metadata.tested_firmware`  | Valfritt, standard `[]`    | Lista med högst 32 icke-blanka strängar på högst 120 tecken vardera.                                                                                                                                                                                                                                            |
| `metadata.limitations`      | Valfritt, standard `[]`    | Lista med högst 32 icke-blanka strängar på högst 500 tecken vardera.                                                                                                                                                                                                                                            |
| `requires.min_core_version` | Valfritt                   | Punktavgränsad utgåveversion på högst 64 tecken med 1 till 4 numeriska delar på 1 till 6 siffror vardera och ett valfritt punktavgränsat suffix för förhandsversioner med alfanumeriska ASCII-tecken eller `-`. Panelappen måste ha samma eller en nyare version, med hänsyn till förhandsversionernas ordning. |
| `requires.drivers`          | Obligatoriskt              | Lista med ID:n för de inbyggda drivrutinerna. Okända ID:n är fel. En oanvänd drivrutin ger en varning. Se [drivrutinstabellen](#conditional-driver-requirements).                                                                                                                                               |

Metadata kan inte påverka matchning, drivrutiner, åtkomst eller beteende.

### `soc`

Lägg bara till fakta som stöds av en offentlig källa eller belägg från hårdvaran.

| Fält                           | Förekomst                     | Typ och validering                                                                                                         |
| ------------------------------ | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatoriskt när `soc` finns | Oformaterad text med 1 till 100 tecken.                                                                                    |
| `soc.introduced_year`          | Valfritt                      | Heltal från 1970 till 2100. Ange året för SoC:n, inte för panelen.                                                         |
| `soc.cpu_cores`                | Valfritt, standard `[]`       | Högst åtta arkitekturgrupper och sammanlagt högst 256 kärnor. En tom lista betyder att processorns kärnindelning är okänd. |
| `soc.cpu_cores[].architecture` | Obligatoriskt                 | Oformaterad text med 1 till 64 tecken. Måste vara unik oavsett skiftläge.                                                  |
| `soc.cpu_cores[].count`        | Obligatoriskt                 | Heltal från 1 till 128.                                                                                                    |

### `match`

En profil matchar om någon grupp i `match.any` matchar. Alla villkor i gruppens lista `all` måste vara uppfyllda. Varje villkor testar ett fält. Det räcker att ett av värdena i villkorets `values` matchar.

Skriv värdena med gemener eftersom panelappen först omvandlar panelens bygguppgifter till gemener.

På en panel med version 1.0 som kör Generic registrerar [Skapa enhetsutkast](/sv/reference/profiles/#starting-from-generic) panelens egna värden. I Panel Assistant 1.1 öppnar du **Alla paneler** → **Profiler** och väljer panelen under **Panelverktyg**. Där visas produktversion, modell och enhet.

| Fält                       | Förekomst                   | Typ och validering                                                                                                                                                                                                                                                                                            |
| -------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obligatoriskt               | Heltal från 0 till 1000. Avgör mellan profiler vid lika prioritet för matchande grupper.                                                                                                                                                                                                                      |
| `match.fallback`           | Obligatoriskt               | Booleskt värde. `true` är giltigt endast för den medföljande profilen `generic`.                                                                                                                                                                                                                              |
| `match.any`                | Obligatoriskt               | Lista med högst 64 gruppobjekt. Endast medföljande Generic får ha en tom lista.                                                                                                                                                                                                                               |
| `match.any[].priority`     | Obligatoriskt               | Heltal från 0 till 1000. Jämförs före profilprioriteten.                                                                                                                                                                                                                                                      |
| `match.any[].all`          | Obligatoriskt               | Lista med 1 till 8 villkorsobjekt.                                                                                                                                                                                                                                                                            |
| `match.any[].all[].field`  | Valfritt, standard `model`  | `model`, `device`, `product_version` eller `build_display`. Panelappen 1.0.10 och senare godtar även `smatek_show_navigationbar`. Panelappen 1.1 godtar även `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` och `product`. |
| `match.any[].all[].op`     | Valfritt, standard `equals` | `equals`, `starts_with` eller `contains`. Panelappen 1.1 godtar även `not_equals`. I 1.1 måste en grupp ha minst ett villkor som inte använder `not_equals`.                                                                                                                                                  |
| `match.any[].all[].values` | Obligatoriskt               | Lista med 1 till 32 värden i oformaterad text med gemener, högst 100 tecken vardera.                                                                                                                                                                                                                          |

Ge en exakt produktmatchning högre gruppprioritet än en bred reservregel. Ett gemensamt namn som `px30`, `rk3326`, `rk3566` eller `rk3576` är i sig inte tillräckligt underlag för hårdvaruspecifika reglage.

<a id="platform-and-hardware"></a>

### `platform` och `hardware`

Många val här, bland annat skärmsläckning och reläer, kräver också en post i `requires.drivers`. Se [drivrutinstabellen](#conditional-driver-requirements).

| Fält                                     | Förekomst                     | Typ och validering                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obligatoriskt                 | `none`, `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `platform.app_can_su`                    | Obligatoriskt                 | Booleskt värde. Måste vara `false` när `su_form` är `none`. Får vara `false` med `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_recents`                   | Valfritt, standard `true`     | Booleskt värde.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `platform.has_native_navbar`             | Valfritt                      | Booleskt värde som åsidosätter panelappens egen kontroll. Utelämna fältet för att behålla kontrollen.                                                                                                                                                                                                                                                                                                                                                                                                            |
| `platform.launcher.vendor_home_packages` | Valfritt, tomt som standard   | Lista med högst 8 Android-paketnamn utan dubbletter. Anger tillverkarens hemskärmsappar som saknar applista. Knappen för appstartaren i navigeringsfältet hoppar över dem. Om inget annat alternativ uppfyller kraven öppnas panelens appstartare.                                                                                                                                                                                                                                                               |
| `hardware.led`                           | Obligatoriskt                 | Mappning.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.led.mechanism`                 | Obligatoriskt                 | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` eller `sysfs-daemon`. Från och med 1.1.0-rc2 även `sysfs`, med sökvägarna till lysdioderna i `hardware.led.sysfs`. Mekanismer som kräver hjälptjänsten avvisas när `platform.app_can_su` är `true`.                                                                                                                                                                                                                                                  |
| `hardware.led.transfer`                  | Valfritt, standard `identity` | Överföringskurva, till exempel `identity`, `rk3576-four-bit`, `perceptual`, `gamma` eller uppmätta `points`. Parametrarna anges i schemat som panelen tillhandahåller.                                                                                                                                                                                                                                                                                                                                           |
| `hardware.screen_off`                    | Obligatoriskt                 | Drivrutin som släcker skärmen, till exempel `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` eller `accessibility-lock` (1.0.9 och senare). `vendor-rpc` kräver även `platform.launcher.vendor_service`, en mappning med tillverkarappens `activity` (till exempel `com.example.app/.MainActivity`) och lokal TCP-port `port`. Kraven på åtkomst och väckning varierar mellan drivrutiner. Kontrollera schemat från panelen och testa på hårdvaran. |
| `hardware.has_button_backlight`          | Valfritt, standard `false`    | Booleskt värde. `true` aktiverar knappbelysningen via hjälptjänsten.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.local_wake`                    | Valfritt                      | Unika värden som anger vad som väcker en helt mörk panel. Välj bland `touch`, `proximity` (en vinkning efter kalibrering) och `button` (fysisk knapp). Utelämna fältet om det är okänt. En tom lista eller null betyder att bara Home Assistant kan väcka panelen.                                                                                                                                                                                                                                               |
| `hardware.zigbee_gateway_dir`            | Valfritt                      | Endast `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.relay_base`                    | Valfritt                      | En av sökvägarna `/sys/class/relay`, `/sys/class/st_relay` eller `/sys/class/strelay`. Panelappen 1.0.7 och senare godtar även `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.relay_base_fallbacks`          | Valfritt, standard `[]`       | Lista med högst tre unika sökvägar från samma uppsättning, utan att upprepa `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.relay_polarity`                | Valfritt, standard `normal`   | Panelappen 1.1 och senare. `normal` (1 är på) eller `inverted` (0 är på). Fel värde inverterar alla reläers till- och frånslag.                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.button_led_gpio_base`          | Valfritt                      | Heltal från 0 till 4092 som anger den första av fyra GPIO:er.                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.camera`                        | Valfritt                      | Booleskt värde. Utelämna fältet för att använda de kameror som Android listar. `true` föreslår en kamera även om Android inte listar någon. `false` döljer den. Bildtagning kräver alltid en indikator på skärmen. När skärmen är av måste dessutom en LED-indikator lysa, annars avbryts bildtagningen.                                                                                                                                                                                                         |
| `hardware.microphone`                    | Valfritt                      | `true` anger att en mikrofon har bekräftats. `false` döljer den. Utelämna fältet för att använda den mikrofon som Android listar när inspelningsfunktionen har kontrollerats.                                                                                                                                                                                                                                                                                                                                    |
| `hardware.camera_lens_offset_px`         | Valfritt                      | Heltal. Antal skärmpixlar uppåt från det aktiva bildområdets överkant till kameralinsens centrum. Anger placeringen av ljusindikatorn som visar att kameran används. Utelämna fältet om du inte har mätt. Då får indikatorn en standardplacering.                                                                                                                                                                                                                                                                |
| `hardware.touch_click_gain`              | Valfritt, standard `0.2`      | Tal från 0,05 till och med 1,0. Skalar volymen på klickljudet vid beröring.                                                                                                                                                                                                                                                                                                                                                                                                                                      |

<a id="sensors-and-identity"></a>

### `sensors` och `identity`

| Fält                            | Förekomst                         | Typ och validering                                                                                             |
| ------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Valfritt                          | Oformaterad text med 1 till 100 tecken. Anger en närhetssensor i Android.                                      |
| `sensors.proximity_gpio`        | Valfritt                          | Heltal från 0 till 4095. Kräver root.                                                                          |
| `sensors.light_technology`      | Valfritt                          | Oformaterad text med 1 till 100 tecken. Anger en ljussensor i Android.                                         |
| `sensors.vi530x`                | Valfritt, standard `false`        | Booleskt värde. VI530x-sensor för avståndsmätning med flygtidsmetoden. Kräver den autentiserade hjälptjänsten. |
| `sensors.cht8305`               | Valfritt, standard `false`        | Booleskt värde. CHT8305-kompatibel sensor för rumsklimat. Kräver den autentiserade hjälptjänsten.              |
| `sensors.room_temp_offset_c`    | Valfritt, standard `0.0`          | Ändligt tal från −30 till och med 30 °C.                                                                       |
| `identity.manufacturer`         | Valfritt                          | Oformaterad text med 1 till 100 tecken. Identifieras automatiskt om fältet utelämnas.                          |
| `identity.model`                | Valfritt                          | Oformaterad text med 1 till 100 tecken. Identifieras automatiskt om fältet utelämnas.                          |
| `identity.model_label_strategy` | Valfritt, standard `display-name` | `display-name` eller `nspanel-product-version`.                                                                |

`nspanel-product-version` läser av NSPanel-varianten och beteckningen för fast programvara från panelens produktversion.

`sensors.proximity_calibration` kan tillhandahålla uppmätta standardvärden för kalibrering av aktiva källor som stöds.

Fyra utfasade nycklar godtas fortfarande men ignoreras. Det gäller `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` och `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` och `display`

| Fält                                | Förekomst                                 | Typ och validering                                                                                                                                                                                                   |
| ----------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Valfritt, standard `[]`                   | Lista med högst 32 mappningsobjekt för evdev. Dubblerade `(sw, code)`-par avvisas även om noderna skiljer sig. Mappningar med olika `device_name`-värden får använda samma par.                                      |
| `input.evdev_buttons[].node`        | Obligatoriskt om inte `device_name` anges | Sträng som matchar `/dev/input/eventN`, där `N` är 1 till 3 siffror.                                                                                                                                                 |
| `input.evdev_buttons[].device_name` | Obligatoriskt om inte `node` anges        | Det exakta namnet på Androids inmatningsenhet, högst 128 tecken. Tangenttryckningar tas emot via Androids `AccessibilityService`, utan hjälptjänsten. Kan inte kombineras med `node`, `grab: true` eller `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatoriskt                             | Heltal från 1 till 767 för inmatnings- eller brytarkod i Linux.                                                                                                                                                      |
| `input.evdev_buttons[].grab`        | Obligatoriskt                             | Booleskt värde. true begär exklusiv `EVIOCGRAB`.                                                                                                                                                                     |
| `input.evdev_buttons[].event_type`  | Obligatoriskt                             | Sträng på högst 64 tecken som matchar `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                          |
| `input.evdev_buttons[].sw`          | Valfritt, standard `false`                | Booleskt värde. false väljer `EV_KEY` och true väljer `EV_SW`.                                                                                                                                                       |
| `input.evdev_buttons[].release`     | Valfritt, standard `false`                | Booleskt värde. true rapporterar även när tangenten släpps, som värdet för `event_type` följt av `_RELEASED`.                                                                                                        |
| `cpu.governors`                     | Valfritt                                  | Mappning vars enda tillåtna nycklar är `Performance`, `Efficiency` och `Auto`. Varje värde är namnet på en frekvensregulator. Namnet ska ha 1 till 32 tecken och matcha `[a-z][a-z0-9_-]*`.                          |
| `display.physical_ppi`              | Valfritt                                  | Heltal från 50 till 1000.                                                                                                                                                                                            |

### `provisioning`

| Fält                                          | Förekomst                                                 | Typ och validering                                                                                                                                                                         |
| --------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `provisioning.access.shizuku`                 | Utfasat                                                   | Godtas och ignoreras.                                                                                                                                                                      |
| `provisioning.software`                       | Valfritt, standard `{}`                                   | Mappning.                                                                                                                                                                                  |
| `provisioning.software.webview.artifact`      | Obligatoriskt när `provisioning.software.webview` finns   | Ett ID från tabellen nedan.                                                                                                                                                                |
| `provisioning.software.companion.max_version` | Obligatoriskt när `provisioning.software.companion` finns | Samma syntax och längd som för `requires.min_core_version`.                                                                                                                                |
| `provisioning.display.density`                | Valfritt                                                  | Heltal från 80 till 640 dpi eller `nspanel-variant`.                                                                                                                                       |
| `provisioning.display.font_scale`             | Valfritt                                                  | Ändligt tal från 0,5 till och med 1,5.                                                                                                                                                     |
| `provisioning.packages`                       | Valfritt, standard `[]`                                   | Lista med högst 128 paketobjekt.                                                                                                                                                           |
| `provisioning.packages[].package`             | Obligatoriskt                                             | Unikt Android-paketnamn som matchar `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                             |
| `provisioning.packages[].desired_state`       | Valfritt, standard `disabled`                             | `disabled`. Anger önskat tillstånd och ger inget samtycke till att verkställa det.                                                                                                         |
| `provisioning.packages[].importance`          | Valfritt, standard `optional`                             | `recommended` eller `optional`. Påverkar bara presentationen. Ändringen tillämpas aldrig som standard.                                                                                     |
| `provisioning.packages[].tags`                | Valfritt, standard `[]`                                   | Lista med högst åtta etiketter. Varje etikett har 1 till 24 tecken, börjar med en bokstav och får bara innehålla gemena ASCII-bokstäver, siffror eller `-`.                                |
| `provisioning.packages[].note`                | Valfritt, tom sträng som standard                         | Sträng med högst 500 tecken.                                                                                                                                                               |
| `provisioning.recipes`                        | Valfritt, standard `[]`                                   | Lista med högst 32 recept.                                                                                                                                                                 |
| `provisioning.recipes[].id`                   | Obligatoriskt                                             | Unikt registrerat ID. Schema 2 känner till `nspanel-pro.watchdog-e2big-repair` och `tpa10.vendor-stack-minimize`. Inga argument, kommandon, URL:er eller arbetsflödesdefinitioner tillåts. |

`nspanel-variant` väljer den dokumenterade skärmtätheten för 86P eller 120P utifrån panelens produktversion.

`provisioning.software.webview.artifact` godtar följande ID:n.

| Artefakt-ID           | Byggversion                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`. ARM-ABI:er `armeabi-v7a` och `arm64-v8a`. Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`. ARM-ABI `armeabi-v7a`. Android 10 eller nyare.                    |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`. ARM-ABI:er `armeabi-v7a` och `arm64-v8a`. Android 10 eller nyare. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`. ARM-ABI `armeabi-v7a`. Android 10 eller nyare.                    |

Import eller aktivering av en profil startar ingen uppdatering. Se [Uppdatera WebView](/sv/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Villkorliga krav på drivrutiner

Drivrutinerna är inbyggda i panelappen. Ange alla drivrutiner som fälten väljer i `requires.drivers`. Flera fungerar utan root.

| Profilvillkor                                                         | Drivrutin som krävs         |
| --------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` och `platform.app_can_su: true`           | `access.android-su`         |
| `platform.su_form: toolbox` och `platform.app_can_su: true`           | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                  | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                         | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 och senare)                | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                     | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                 | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                       | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                 | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                   | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                     | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 och senare)          | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` finns                                   | `radio.siliconlabs-host`    |
| `hardware.relay_base` finns eller `relay_base_fallbacks` är inte tom  | `relay.sysfs`               |
| `hardware.button_led_gpio_base` finns                                 | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                 | `input.button-backlight`    |
| `sensors.proximity_technology` eller `sensors.light_technology` finns | `sensor.android`            |
| `sensors.proximity_gpio` finns                                        | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                               | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` finns                                    | `input.evdev`               |
| `input.evdev_buttons[].device_name` finns                             | `input.android-keys`        |
| `provisioning.software.webview` finns                                 | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Funktioner och kompilerade drivrutiner

En profil kan inte tillhandahålla följande.

- skalkommandon eller listor med argument
- kommandonamn för hjälptjänsten
- godtyckliga läsningar eller skrivningar i filsystemet
- nativa bibliotek, ioctl-nummer eller nyttolaster i byte
- URL:er till APK-filer, hashvärden för signerare eller nya uppdateringsartefakter
- körbara uttryck med åtkomst till nätverk, filsystem, processer, reflektion eller klocka
- inloggningsuppgifter, Home Assistant-token eller MQTT-konfiguration.

Att en funktion deklareras bevisar inte att den fungerar.

<a id="match-rules"></a>

## Matchningsregler

Panelen väljer det första alternativet som gäller.

1. en giltig profil som du har valt och låst till en exakt revision
2. en medföljande profil (inbyggd i appen) som matchar produkten exakt
3. en medföljande reservprofil för kompatibilitet
4. Generic.

Bland de medföljande profiler som matchar vinner den med högst prioritet för en matchande grupp. Vid lika gruppprioritet avgör `match.priority`. Om även den är lika används Generic.

Panelen väljer aldrig en importerad profil automatiskt, oavsett prioritet. Du måste välja den och dess regler måste matcha panelen.

I panelappen 1.0 sparar du profilen och väljer sedan **Aktivera** på sidan **Profil**. Någon måste vara på plats vid panelen. Se [Panelappen 1.0](/sv/reference/profiles/#panel-app-10).

I Panel Assistant 1.1 öppnar du **Alla paneler** → **Profiler** för att välja en profil för en panel eller en paneltyp. När du sparar en ändring i en delad profil där uppdateras panelerna som använder den automatiskt.

<a id="compatibility-behaviour"></a>

## Beteende vid kompatibilitetsproblem

En inkompatibel profil hindrar inte panelappen från att starta.

- Revisioner enligt schema 1 går att lista, exportera och ta bort, men de kan inte aktiveras.
- En okänd obligatorisk drivrutin eller omvandling hindrar aktivering.
- Panelen kontrollerar sina lokala revisioner på nytt efter en appuppdatering.
- Om den valda revisionen är inkompatibel ersätts den av den senast fungerande revisionen, en matchande medföljande profil eller Generic.
- Vid misslyckad aktivering återgår panelen till den senast fungerande revisionen.
- Om ingen panelspecifik profil kan köras använder panelen den medföljande filen `generic.yaml`.
- Om filen saknas eller är skadad är de lokala hanteringssidorna fortfarande tillgängliga utan hårdvarufunktioner.

<a id="compatibility-checklist-for-authors"></a>

## Kompatibilitetschecklista för profilförfattare

Kontrollera följande innan du delar en ny revision.

- Alla fält och nödvändiga drivrutiner fungerar i den äldsta version av panelappen som filen uppger sig stödja.
- Det finns ett test för exakt matchning för varje angiven modell och familj av fast programvara.
- Filen matchar inte en annan produkt med samma SoC.
- Varje namngiven strategi, till exempel `nspanel-variant`, har testats strax under, precis vid och strax över sin övergångsgräns.
- Varje grupp för exakt matchning har högre prioritet än sin breda reservregel och kollisioner med andra profiler har testats.
- Avsaknad av valfri hårdvara eller valfri åtkomst hindrar inte starten.
- Du kan fortfarande återgå till föregående revision.
