---
title: Profilformat och kompatibilitet
description: En kommenterad översikt över panelprofiler enligt schema 2 och panelappens regler för validering, matchning och kompatibilitet.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Panelprofiler som läses in vid körning är YAML-dokument med ett slutet, versionshanterat schema. Den här sidan ger en kommenterad översikt. Den panelapp som körs tillhandahåller den maskinläsbara beskrivningen för profilredigering och katalogen över drivrutiner. I den utgivna panelappen 1.0 använder du den fristående sidan <span lang="en">**Profile**</span> (profil). Med den kompatibla utvecklingsmiljön för Panel Assistant 1.1 väljer du en panel under **Kontrollera på** i **Alla paneler** → **Profiler**. Redigeraren använder den panelens schema och **Kontrollera** validerar på panelen.

<a id="document-model"></a>

## Dokumentmodell

Varje profil innehåller följande delar:

| Del                        | Syfte                                                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Schema                     | Väljer det dokumentspråk för profiler som ha-paneld förstår.                                                                     |
| Identitet                  | Stabilt profil-ID och separat version för profilinnehållet.                                                                      |
| Metadata                   | Läsbart namn, upphovsperson, källa, länkar som bara visas, licens, mognadsgrad, testad fast programvara och kända begränsningar. |
| Krav                       | Äldsta kompatibla version av ha-paneld-kärnan och de kompilerade drivrutiner och funktioner som dokumentet kräver.               |
| Matchning                  | Avgränsade regler för panelens fingeravtryck.                                                                                    |
| Funktioner och drivrutiner | Hårdvarufakta, val av kompilerade drivrutiner och typade parametrar.                                                             |
| Namngivna strategier       | Valfria regler som kärnan tillhandahåller för det fåtal värden som kan bero på fast programvara eller modell.                    |
| Installationsavsikt        | Rekommendationer för programvara och skärm, önskat pakettillstånd och valda recept från kärnan. Ger aldrig behörighet.           |

Rotfälten omfattar `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` och `provisioning`. Fältnamnen skrivs med gemener i `snake_case`. Värden är skiftlägeskänsliga om inget annat anges för fältet. Se [det minimala exemplet för användarprofiler](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

Exakt vilka uppräkningsvärden, drivrutiner och uppdateringspaket som tillåts framgår av schemat och drivrutinskatalogen från den version som körs. Validera mot samma utgåva som ska aktivera profilen.

<a id="closed-schema"></a>

## Slutet schema

Okända fält är fel. Det fångar stavfel som annars tyst skulle kunna ta bort en säkerhetsegenskap eller lämna en funktion utan konfiguration. Schema 2 har inget fritt område för tillägg. Lägg upphovsperson, HTTPS-källa, licens i SPDX-stil, mognadsgraden `draft`/`experimental`/`verified`, testad fast programvara och begränsningar i `metadata`. Dessa värden kan inte definiera matchning, drivrutiner, åtkomst eller beteende vid körning.

Dubblerade YAML-nycklar, alias och rekursiva nycklar är fel. Exakt ett YAML-dokument är tillåtet. YAML-taggar kan inte skapa programobjekt eller Java-objekt, och profiler kan inte innehålla villkor med reguljära uttryck. Inläsningen godtar högst 20 kapslingsnivåer, 20 000 händelser vid parsning, 512 poster per mappning eller lista och 16 384 tecken per sträng. Håll dokumenten enkla och uttryckliga även när YAML-redigeraren stöder mer avancerad syntax.

Varje YAML-revision får vara högst 128 KiB. Katalogen för importerade profiler på varje panel är skild från biblioteket i Home Assistant och begränsas till totalt 128 revisioner, 16 revisioner per profil-ID och sammanlagt 4 MiB YAML. Exportera och ta bort föråldrade inaktiva lokala revisioner innan du sparar fler. Aktiva, väntande och senast fungerande revisioner förblir skyddade. Gränserna hindrar delning av profiler från att fylla panelens lagring eller tvinga tjänsten att läsa en obegränsad katalog vid start.

Obligatoriska fält får inte vara null. För valfria fält behandlar den aktuella inläsaren i allmänhet null som om fältet saknades. Utelämna okända värden så att avsikten framgår. Tomma strängar, listor och mappningar samt noll och false är faktiska värden som kan skilja sig från att utelämna fältet eller från ett dokumenterat standardvärde.

<a id="identity-and-versions"></a>

## Identitet och versioner

Använd ett stabilt, särskiljbart profil-ID på 1 till 128 tecken med gemena ASCII-bokstäver och siffror. Punkter och bindestreck får bara stå inuti ID:t. Två punkter i följd är inte tillåtna. Använd gärna ett prefix för upphovspersonen eller organisationen om ett generiskt modellnamn kan kollidera, till exempel `org.example.wallpanel-x1`. Lägg inte in ett versionsnummer för fast programvara i ID:t om en enda profil kan täcka hårdvarufamiljen med sina namngivna strategier.

Profilens innehållsversion tillhör upphovspersonen och ändras när profilens kunskap eller beteende ändras. Använd semantisk versionshantering om profilen ska delas:

- patch: förtydliganden eller metadata som inte ändrar matchning eller körbeteende
- minor: kompletterande kunskap om funktioner, en ny kompatibel variant av fast programvara eller en säkrare rekommendation
- major: ändrad matchningsidentitet, val av drivrutin, krav på privilegier eller någon annan ändring som motiverar en avsiktlig migrering.

Schemaversionen tillhör ha-paneld. Ändra den aldrig för att versionshantera din egen profil.

<a id="annotated-schema-2-field-overview"></a>

## Kommenterad fältöversikt för schema 2

”Obligatoriskt” betyder att nyckeln måste finnas och ha angiven typ. ”Valfritt, standard …” betyder att det värdet används om fältet utelämnas eller om ett valfritt fält har värdet null. `metadata.maturity`, `field` och `op` i ett villkor samt `desired_state` och `importance` för ett paket får utelämnas men inte vara null. Okända nycklar är fel på alla nivåer. Alla heltal måste rymmas i ett heltal med tecken på 32 bitar innan fältets snävare intervall kontrolleras. Tal måste förbli ändliga när de omvandlas till ett flyttal på 32 bitar där fältet använder ett sådant tal.

<a id="root-fields"></a>

### Rotfält

| Fält           | Förekomst                     | Typ och validering                                                                                                                                                                                                                        |
| -------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatoriskt                 | Heltal, exakt `2`. Schema 1 godtas inte.                                                                                                                                                                                                  |
| `id`           | Obligatoriskt                 | Sträng med 1 till 128 tecken. Gemena ASCII-bokstäver och siffror, med `.` eller `-` endast inuti strängen. `..` är förbjudet.                                                                                                             |
| `version`      | Obligatoriskt                 | Profilens innehållsversion. Exakt tre punktavgränsade delar, var och en `0` eller 1 till 9 siffror utan inledande nolla. Valfria punktavgränsade förhandsbeteckningar av ASCII-bokstäver, siffror och `-`. Inget suffix för byggmetadata. |
| `display_name` | Obligatoriskt                 | Icke-blank sträng med 1 till 100 tecken.                                                                                                                                                                                                  |
| `soc_class`    | Obligatoriskt                 | Icke-blank sträng med 1 till 100 tecken.                                                                                                                                                                                                  |
| `soc`          | Valfritt, saknas som standard | Strukturerade SoC-fakta med underlag i profilen. Se fälten nedan.                                                                                                                                                                         |
| `metadata`     | Obligatoriskt                 | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `requires`     | Obligatoriskt                 | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `match`        | Obligatoriskt                 | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `platform`     | Obligatoriskt                 | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `hardware`     | Obligatoriskt                 | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `sensors`      | Valfritt, standard `{}`       | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `identity`     | Valfritt, standard `{}`       | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `input`        | Valfritt, standard `{}`       | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `cpu`          | Valfritt, standard `{}`       | Mappning. Se fälten nedan.                                                                                                                                                                                                                |
| `display`      | Valfritt, standard `{}`       | Fysiska skärmuppgifter. Se fälten nedan.                                                                                                                                                                                                  |
| `provisioning` | Obligatoriskt                 | Mappning för installationsavsikt. Se fälten nedan.                                                                                                                                                                                        |

<a id="metadata-and-requires"></a>

### `metadata` och `requires`

| Fält                        | Förekomst                     | Typ och validering                                                                                                                                                                                                                                                                            |
| --------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obligatoriskt                 | Icke-blank sträng med 1 till 100 tecken.                                                                                                                                                                                                                                                      |
| `metadata.source`           | Valfritt, saknas som standard | Absolut HTTPS-URL med högst 500 tecken, ett icke-tomt värdnamn och utan användaruppgifter.                                                                                                                                                                                                    |
| `metadata.links`            | Valfritt, standard `[]`       | Lista med högst åtta externa länkar som bara visas. ha-paneld hämtar dem aldrig, laddar dem aldrig i förväg och använder dem aldrig vid installation. URL:er och etiketter måste vara unika och en länk får inte upprepa `metadata.source`.                                                   |
| `metadata.links[].label`    | Obligatoriskt per post        | Icke-blank visningsetikett med 1 till 48 tecken utan styrtecken eller Unicode-formateringstecken. Gränssnittet för profiler visar också målets värdnamn i ett isolerat textavsnitt.                                                                                                           |
| `metadata.links[].url`      | Obligatoriskt per post        | Absolut HTTPS-URL med samma gräns på 500 tecken och samma regler för värdnamn och avsaknad av användaruppgifter som `metadata.source`.                                                                                                                                                        |
| `metadata.license`          | Obligatoriskt                 | Sträng i SPDX-stil med en eller flera identifierare på 1 till 64 tecken som matchar `[A-Za-z0-9][A-Za-z0-9.+-]*`, avgränsade endast med `AND` eller `OR`. Parenteser, `WITH` och godtycklig fritext godtas inte.                                                                              |
| `metadata.maturity`         | Valfritt, standard `draft`    | `draft`, `experimental` eller `verified`.                                                                                                                                                                                                                                                     |
| `metadata.tested_firmware`  | Valfritt, standard `[]`       | Lista med högst 32 icke-blanka strängar på högst 120 tecken vardera.                                                                                                                                                                                                                          |
| `metadata.limitations`      | Valfritt, standard `[]`       | Lista med högst 32 icke-blanka strängar på högst 500 tecken vardera.                                                                                                                                                                                                                          |
| `requires.min_core_version` | Valfritt, saknas som standard | Punktavgränsad utgåveversion på högst 64 tecken: 1 till 4 numeriska delar på 1 till 6 siffror vardera med valfritt punktavgränsat förhandssuffix av alfanumeriska ASCII-tecken eller `-`. Kärnan som körs måste vara samma version eller nyare, med hänsyn till förhandsversionernas ordning. |
| `requires.drivers`          | Obligatoriskt                 | Lista med kärnans drivrutins-ID:n. Okända ID:n är fel. En drivrutin som krävs av en ifylld funktion måste anges. En drivrutin som i övrigt inte används ger en varning.                                                                                                                       |

### `soc`

`soc_class` är fortfarande den obligatoriska breda familjebeteckningen. Det valfria strukturerade blocket anger uppgifter som Android i allmänhet inte kan avgöra tillförlitligt, till exempel om en panel som anges ha fyra kärnor använder Cortex-A35 eller Cortex-A55. Panelappens **Kontrollpanel** i utvecklingsversion 1.1 (<span lang="en">**Dashboard**</span> i den utgivna panelappen 1.0) och den fristående sidan <span lang="en">**Profile**</span> i 1.0 kan visa värdena. Den korta offentliga rapporten `/diag` utelämnar dem. Lägg bara till fakta som stöds av en offentlig källa eller belägg från hårdvaran. Utelämna okända fält i stället för att gissa.

| Fält                           | Förekomst                     | Typ och validering                                                                                                                                                  |
| ------------------------------ | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatoriskt när `soc` finns | Icke-blankt modellnamn med 1 till 100 tecken, utan styrtecken i C0 eller DEL.                                                                                       |
| `soc.introduced_year`          | Valfritt, saknas som standard | Heltal från 1970 till 2100. Ange året då SoC:n presenterades offentligt. Panelens utgivningsår är en annan uppgift.                                                 |
| `soc.cpu_cores`                | Valfritt, standard `[]`       | Högst åtta arkitekturgrupper och sammanlagt högst 256 kärnor. En tom lista betyder att modellen är känd men att det saknas tillräckligt underlag för CPU-topologin. |
| `soc.cpu_cores[].architecture` | Obligatoriskt per post        | Icke-blank kärnarkitektur med 1 till 64 tecken utan styrtecken. Arkitekturer måste vara unika oavsett skiftläge.                                                    |
| `soc.cpu_cores[].count`        | Obligatoriskt per post        | Heltal från 1 till 128.                                                                                                                                             |

### `match`

`match.any` tillämpar OR mellan grupper. En grupps lista `all` tillämpar AND mellan villkor och villkorets lista `values` tillämpar OR. Jämförelserna är skiftlägeskänsliga och görs mot bygguppgifter som ha-paneld redan har gjort om till gemener.

| Fält                       | Förekomst                   | Typ och validering                                                                                                                                                                                                                                                 |
| -------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `match.priority`           | Obligatoriskt               | Heltal från 0 till 1000. Avgör mellan profiler vid lika prioritet för matchande grupper.                                                                                                                                                                           |
| `match.fallback`           | Obligatoriskt               | Booleskt värde. `true` är giltigt endast för den medföljande profilen med ID `generic`. Importerade profiler och profiler från användare kan inte vara reservval.                                                                                                  |
| `match.any`                | Obligatoriskt               | Lista med högst 64 gruppobjekt. Profiler som inte är reservval kräver minst en grupp. Medföljande Generic får ha en tom lista.                                                                                                                                     |
| `match.any[].priority`     | Obligatoriskt               | Heltal från 0 till 1000. Grenens specificitet används före profilprioriteten.                                                                                                                                                                                      |
| `match.any[].all`          | Obligatoriskt               | Lista med 1 till 8 villkorsobjekt.                                                                                                                                                                                                                                 |
| `match.any[].all[].field`  | Valfritt, standard `model`  | `model`, `device`, `product_version` eller `build_display`. Panelappen 1.1 godtar även: `lineage_device`, `system_device`, `smatek_show_navigationbar`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board`, `product`. |
| `match.any[].all[].op`     | Valfritt, standard `equals` | `equals`, `starts_with` eller `contains`. Panelappen 1.1 godtar även: `not_equals`. I 1.1 måste en grupp ha minst ett villkor som inte använder `not_equals`.                                                                                                      |
| `match.any[].all[].values` | Obligatoriskt               | Lista med 1 till 32 icke-blanka strängar i gemener. Varje sträng får ha högst 100 tecken och får inte innehålla styrtecken i C0 eller DEL.                                                                                                                         |

<a id="platform-and-hardware"></a>

### `platform` och `hardware`

| Fält                                     | Förekomst                     | Typ och validering                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `platform.su_form`                       | Obligatoriskt                 | `none`, `android` eller `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `platform.app_can_su`                    | Obligatoriskt                 | Booleskt värde. Måste vara `false` när `su_form` är `none`. `android` eller `toolbox` kan också anges med `false` om appen är spärrad av sandlådan.                                                                                                                                                                                                                                                                                                          |
| `platform.has_recents`                   | Valfritt, standard `true`     | Booleskt värde.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `platform.has_native_navbar`             | Valfritt, saknas som standard | Utelämna fältet för att kontrollera om navigeringsfältet i den fasta programvaran syns. Ett uttryckligt `true` eller `false` åsidosätter kontrollen.                                                                                                                                                                                                                                                                                                         |
| `platform.launcher.vendor_home_packages` | Valfritt, tomt som standard   | Lista med högst 8 Android-paketnamn utan dubbletter. Tillverkarappar som registrerar sig som Androids hemskärm men inte innehåller en applista, till exempel en styrapp från tillverkaren. Startknappen i navigeringsfältet hoppar över dem. Om inget annat passar öppnas panelens startskärm där de fortfarande listas som appar.                                                                                                                           |
| `hardware.led`                           | Obligatoriskt                 | Mappning med LED-fälten nedan.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `hardware.led.mechanism`                 | Obligatoriskt                 | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` eller `sysfs-daemon`. Mekanismer som kräver hjälptjänsten avvisas när `platform.app_can_su` är `true`.                                                                                                                                                                                                                                                                                           |
| `hardware.led.transfer`                  | Valfritt, standard `identity` | Väljer en kompilerad överföringskurva. Exempel är `identity`, `rk3576-four-bit`, `perceptual`, `gamma` och uppmätta `points`. Se det schema som panelen tillhandahåller för parametrar.                                                                                                                                                                                                                                                                      |
| `hardware.screen_off`                    | Obligatoriskt                 | Väljer en kompilerad drivrutin som släcker skärmen, exempelvis `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` eller `vendor-rpc`. Behörighet och krav för lokal väckning beror på valet. Använd schemat från panelen och verifiera vägen på hårdvaran.                                                                                                                                                      |
| `hardware.has_button_backlight`          | Valfritt, standard `false`    | Booleskt värde. Väljer den avgränsade funktionen för knappbelysning via hjälptjänsten när värdet är true.                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.local_wake`                    | Valfritt, saknas som standard | Lista över unika värden från `touch`, `proximity` och `button`. Anger hur en helt mörk panel kan väckas vid själva panelen. `touch` betyder att varje beröring väcker den, `proximity` att en vinkning väcker den när närhet har kalibrerats och `button` att en fysisk knapp väcker den. Utelämna fältet om det är okänt. En tom lista betyder att bara Home Assistant kan väcka panelen. Home Assistant kan alltid väcka panelen och listas därför aldrig. |
| `hardware.zigbee_gateway_dir`            | Valfritt, saknas som standard | Exakt den tillåtna sökvägen `/vendor/bin/siliconlabs_host`. Ingen annan sökväg godtas.                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.relay_base`                    | Valfritt, saknas som standard | En exakt tillåten sökväg: `/sys/class/relay`, `/sys/class/st_relay` eller `/sys/class/strelay`. Panelappen 1.1 godtar även: `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                    |
| `hardware.relay_base_fallbacks`          | Valfritt, standard `[]`       | Lista med högst tre sökvägar från samma lista över tillåtna reläer. Posterna måste vara unika och får inte upprepa `relay_base`.                                                                                                                                                                                                                                                                                                                             |
| `hardware.button_led_gpio_base`          | Valfritt, saknas som standard | Heltal från 0 till 4092, som anger den första GPIO:n i ett block med fyra GPIO:er.                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.camera`                        | Valfritt, saknas som standard | Booleskt värde med tre lägen. Ett utelämnat fält tillåter Androids listning. `true` deklarerar en kandidat även när listningen misslyckas. `false` döljer kameran. Bildtagning kräver alltid en indikator som är kopplad till skärmens gränssnitt. När skärmen är av krävs dessutom fungerande LED-indikering. Utan indikering som fungerar när skärmen är av upphör bildtagningen när skärmen släcks.                                                       |
| `hardware.microphone`                    | Valfritt, saknas som standard | `true` deklarerar en bekräftad mikrofon, `false` döljer den och ett utelämnat fält använder Androids listning över inbyggda mikrofoner följt av en inspelningskontroll innan avlyssning. Oberoende av om en kamera finns.                                                                                                                                                                                                                                    |
| `hardware.camera_lens_offset_px`         | Valfritt                      | Heltal. Skärmpixlar uppåt från det aktiva bildområdets överkant till kameralinsens centrum. Kamerans användningsindikator ritas som en båge med linsen som mittpunkt. Måttet placerar bågen, mäts på ramen och varierar mellan kort. Utelämna fältet om du inte har mätt. Då får indikatorn en standardplacering.                                                                                                                                            |
| `hardware.touch_click_gain`              | Valfritt, standard `0.2`      | Tal från 0,05 till och med 1,0. Skalar ljudvolymen för tryckklick på kort där klicket är för högt eller lågt med systemets standardvärde.                                                                                                                                                                                                                                                                                                                    |

<a id="sensors-and-identity"></a>

### `sensors` och `identity`

| Fält                            | Förekomst                         | Typ och validering                                                                                                                                                                                           |
| ------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `sensors.proximity_technology`  | Valfritt, saknas som standard     | Icke-blank sträng med 1 till 100 tecken utan styrtecken i C0 eller DEL. Om fältet anges deklarerar det användning av Androids närhetssensor.                                                                 |
| `sensors.proximity_gpio`        | Valfritt, saknas som standard     | Heltal från 0 till 4095 för den binära GPIO-väg som stöds med root.                                                                                                                                          |
| `sensors.light_technology`      | Valfritt, saknas som standard     | Icke-blank sträng med 1 till 100 tecken utan styrtecken i C0 eller DEL. Om fältet anges deklarerar det användning av Androids sensor för omgivningsljus.                                                     |
| `sensors.vi530x`                | Valfritt, standard `false`        | Booleskt värde. Exponerar en VI530x-källa för avståndsmätning med flygtidsmetoden via hjälptjänsten, som startar den över ioctl och sedan läser av den återkommande. Kräver den autentiserade hjälptjänsten. |
| `sensors.cht8305`               | Valfritt, standard `false`        | Booleskt värde. Aktiverar en exakt CHT8305-kompatibel källa för rumsklimat som kärnan stöder via den autentiserade hjälptjänsten.                                                                            |
| `sensors.room_temp_offset_c`    | Valfritt, standard `0.0`          | Ändligt tal från −30 till och med 30 °C.                                                                                                                                                                     |
| `identity.manufacturer`         | Valfritt, saknas som standard     | Icke-blank sträng med 1 till 100 tecken utan styrtecken i C0 eller DEL. Om fältet saknas härleds värdet vid körning.                                                                                         |
| `identity.model`                | Valfritt, saknas som standard     | Icke-blank sträng med 1 till 100 tecken utan styrtecken i C0 eller DEL. Om fältet saknas härleds värdet vid körning.                                                                                         |
| `identity.model_label_strategy` | Valfritt, standard `display-name` | `display-name` eller `nspanel-product-version`.                                                                                                                                                              |

En sparad revision enligt schema 2 kan innehålla `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` eller `proximity_graded_strategy`. Inläsaren accepterar de utfasade nycklarna enbart för kompatibilitet. De ignoreras vid inläsning och utelämnas när ett profildokument serialiseras. En export av en oföränderlig sparad revision bevarar dess ursprungliga byte. Det separata fältet `sensors.proximity_calibration` kan tillhandahålla uppmätta standardvärden för kalibrering av källor som stöds vid körning. Systemet kontrollerar källan innan det rapporterar normaliserade värden och kan använda kalibrering som sparats via den guidade konfigurationen.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` och `display`

| Fält                                | Förekomst                                 | Typ och validering                                                                                                                                                                                            |
| ----------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Valfritt, standard `[]`                   | Lista med högst 32 mappningsobjekt för evdev. Dubblerade `(sw, code)`-par avvisas även om noderna skiljer sig. Mappningar med olika `device_name`-värden får använda samma par.                               |
| `input.evdev_buttons[].node`        | Obligatoriskt om inte `device_name` anges | Sträng som matchar `/dev/input/eventN`, där `N` är 1 till 3 decimalsiffror. Ingen annan enhetssökväg godtas.                                                                                                  |
| `input.evdev_buttons[].device_name` | Obligatoriskt om inte `node` anges        | Det exakta namnet på Androids inmatningsenhet, högst 128 tecken. Tangenterna tas emot via Androids `AccessibilityService`, utan hjälptjänsten. Kan inte kombineras med `node`, `grab: true` eller `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatoriskt per post                    | Heltal från 1 till 767 för inmatnings- eller brytarkod i Linux.                                                                                                                                               |
| `input.evdev_buttons[].grab`        | Obligatoriskt per post                    | Booleskt värde. true begär exklusiv `EVIOCGRAB`.                                                                                                                                                              |
| `input.evdev_buttons[].event_type`  | Obligatoriskt per post                    | Sträng på högst 64 tecken som matchar `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                   |
| `input.evdev_buttons[].sw`          | Valfritt, standard `false`                | Booleskt värde. false väljer `EV_KEY` och true väljer `EV_SW`.                                                                                                                                                |
| `input.evdev_buttons[].release`     | Valfritt, standard `false`                | Booleskt värde. true rapporterar även när tangenten släpps, som värdet för `event_type` följt av `_RELEASED`.                                                                                                 |
| `cpu.governors`                     | Valfritt, saknas som standard             | Mappning vars enda tillåtna nycklar är `Performance`, `Efficiency` och `Auto`. Varje värde är namnet på ett reglerläge med 1 till 32 tecken som matchar `[a-z][a-z0-9_-]*`.                                   |
| `display.physical_ppi`              | Valfritt, saknas som standard             | Heltal från 50 till 1000.                                                                                                                                                                                     |

### `provisioning`

| Fält                                          | Förekomst                                                 | Typ och validering                                                                                                                                                                                |
| --------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Utfasat kompatibilitetsfält                               | Äldre värden godtas och ignoreras. De ger ingen åtkomst vid körning.                                                                                                                              |
| `provisioning.software`                       | Valfritt, standard `{}`                                   | Mappning med policy för programvara som kärnan hanterar.                                                                                                                                          |
| `provisioning.software.webview.artifact`      | Valfritt, saknas som standard                             | Ett ID som kärnan hanterar från tabellen nedan. En profil kan inte tillhandahålla URL, version eller signerarhash.                                                                                |
| `provisioning.software.companion.max_version` | Obligatoriskt när `provisioning.software.companion` finns | Punktavgränsad utgåveversion med samma syntax och gräns på 64 tecken som `requires.min_core_version`.                                                                                             |
| `provisioning.display.density`                | Valfritt, saknas som standard                             | Heltal från 80 till 640 dpi eller den namngivna strategin `nspanel-variant`.                                                                                                                      |
| `provisioning.display.font_scale`             | Valfritt, saknas som standard                             | Ändligt tal från 0,5 till och med 1,5.                                                                                                                                                            |
| `provisioning.packages`                       | Valfritt, standard `[]`                                   | Lista med 0 till 128 objekt för önskat pakettillstånd.                                                                                                                                            |
| `provisioning.packages[].package`             | Obligatoriskt per post                                    | Unikt Android-paketnamn som matchar `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                    |
| `provisioning.packages[].desired_state`       | Valfritt, standard `disabled`                             | `disabled`. Anger önskat tillstånd och ger inget samtycke till att verkställa det.                                                                                                                |
| `provisioning.packages[].importance`          | Valfritt, standard `optional`                             | `recommended` eller `optional`. Påverkar bara presentationen och innebär aldrig att ändringen ska tillämpas som standard.                                                                         |
| `provisioning.packages[].tags`                | Valfritt, standard `[]`                                   | Lista med högst åtta etiketter. Varje etikett har 1 till 24 tecken, börjar med en gemen ASCII-bokstav och innehåller därefter bara gemena bokstäver, siffror eller `-`.                           |
| `provisioning.packages[].note`                | Valfritt, tom sträng som standard                         | Sträng med högst 500 tecken. Kommentarer är kompletterande förklaringar och fungerar inte som procedurer.                                                                                         |
| `provisioning.recipes`                        | Valfritt, standard `[]`                                   | Lista med högst 32 val av recept som kärnan hanterar.                                                                                                                                             |
| `provisioning.recipes[].id`                   | Obligatoriskt per post                                    | Unikt registrerat ID. Schema 2 känner till `nspanel-pro.watchdog-e2big-repair` och `tpa10.vendor-stack-minimize`. Receptposter får inte innehålla argument, kommandon, URL:er eller arbetsflöden. |

WebView-ID:n nedan väljer följande byggen och kompatibilitetsuppgifter som kärnan hanterar:

| Paket-ID              | Bygge som kärnan hanterar                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`. ARM-ABI:er `armeabi-v7a` och `arm64-v8a`. Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`. ARM-ABI `armeabi-v7a`. Android 10 eller nyare.                    |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`. ARM-ABI:er `armeabi-v7a` och `arm64-v8a`. Android 10 eller nyare. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`. ARM-ABI `armeabi-v7a`. Android 10 eller nyare.                    |

Fältet för WebView-paket väljer ett bygge vars hämtning, kontrollsumma, paket, version och signerare är kompilerade i kärnan. En panelappuppdatering som startas från Home Assistant kan också installera en kompatibel WebView. Om den uppdateringen inte slutförs använder du reparationsåtgärden för uppdateringen för att försöka igen. Import eller aktivering av en profil startar ingen uppdatering. Se [Uppdatera WebView](/sv/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Villkorliga krav på drivrutiner

Varje drivrutin som väljs av ifyllda fält måste finnas i `requires.drivers`. Katalogen över drivrutiner anger varje drivrutins behörighetskrav. Flera vägar via Android eller tillverkartjänster fungerar utan root.

| Profilvillkor                                                         | Drivrutin som krävs         |
| --------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` och `platform.app_can_su: true`           | `access.android-su`         |
| `platform.su_form: toolbox` och `platform.app_can_su: true`           | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                  | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                         | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                                | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                     | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                 | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                       | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                 | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                   | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                     | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                       | `screen.accessibility-lock` |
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

<a id="syntax-and-storage-quotas"></a>

### Gränser för syntax och lagring

| Omfattning                                   | Gräns                                         |
| -------------------------------------------- | --------------------------------------------- |
| En rå YAML-revision                          | 128 KiB UTF-8-byte.                           |
| Antal YAML-dokument                          | Exakt ett. Tom indata är ogiltig.             |
| YAML-alias                                   | Inga.                                         |
| Kapsling                                     | Högst 20 samlingsnivåer.                      |
| Arbete vid parsning                          | Högst 20 000 parserhändelser.                 |
| En enskild mappning eller lista              | Högst 512 poster före snävare fältgränser.    |
| En enskild sträng                            | Högst 16 384 tecken före snävare fältgränser. |
| Katalog över importerade profiler på panelen | Högst 128 tillåtna revisioner.                |
| Ett importerat profil-ID på en panel         | Högst 16 tillåtna revisioner.                 |
| Lagring av importerad YAML på en panel       | Högst 4 MiB totalt.                           |

<a id="requirements"></a>

## Krav

En profil anger vilket minsta beteende i kärnan och vilka kompilerade drivrutiner den behöver. Om ett krav inte är tillgängligt underkänns valideringen. Det skiljer sig från en misslyckad kontroll vid körning: i det första fallet känner den här versionen av ha-paneld inte till mekanismen, i det andra fallet finns mekanismen i kärnan men gick inte att nå på panelen.

Bredda inte kraven i förebyggande syfte. En oanvänd drivrutin med krav på privilegier gör profilen svårare att köra och granska utan att lägga till någon funktion.

<a id="match-rules"></a>

## Matchningsregler

Matchningsregler tillämpas endast på de oföränderliga uppgifterna `match.any[].all[].field` som ha-paneld tillhandahåller. Listan `match.any` tillämpar OR mellan grupper. Villkor i en grupps lista `all` tillämpar AND. Villkoren stöder `equals`, `not_equals` (1.1), `starts_with` och `contains` mot förväntade värden i gemener. Reguljära uttryck stöds inte.

Varje grupp har en grenprioritet `priority` från 0 till 1000. Den medföljande profil som har högst prioritet i en matchande grupp vinner. Vid lika gruppprioritet avgör `match.priority` på profilnivå. Om även den är exakt lika används Generic av säkerhetsskäl. Använd högre gruppprioritet för exakta produktidentiteter och lägre för breda reservregler för kompatibilitet. En regel som bara matchar `px30`, `rk3326`, `rk3566`, `rk3576` eller ett liknande återanvänt referensnamn är inte tillräckligt underlag för hårdvaruspecifika reglage.

Matchningen väljer en kandidatprofil och bevisar ingen funktion. Drivrutinerna kontrollerar ändå den faktiska tillgängligheten. Det försiktigare utfallet gäller när belägg och deklaration inte stämmer överens.

<a id="named-model-strategies"></a>

## Namngivna modellstrategier

Schemat har inget allmänt uttrycksspråk eller fält för godtyckliga villkorliga ändringar. Kärnan äger följande avsiktligt avgränsade strategier:

- `identity.model_label_strategy: nspanel-product-version` avkodar NSPanel-varianten och beteckningen för fast programvara.
- `provisioning.display.density: nspanel-variant` väljer den dokumenterade densiteten för 86P eller 120P.
- Standardvärdet `display-name` och fasta heltal undviker de omvandlingarna.

`hardware.relay_base_fallbacks` är vanliga avgränsade data för kända namnbyten av reläklasser som stöds. Fältet är inget uttryck och gör ingen godtycklig sökning efter sökvägar.

Strategier är kompilerade och avgränsade omvandlingar som namnges i schemat. De kör inga skript ur profilen och kan varken utföra I/O eller anropa drivrutiner. Schemat från panelen beskriver strategierna som stöds och vilka indata de tar emot.

Skapa separata profiler när ingen namngiven strategi täcker skillnaden eller när produkterna behöver olika kompilerade drivrutiner, behörighetsnivåer, villkor för återställning eller underlag som underhålls var för sig.

<a id="capabilities-and-compiled-drivers"></a>

## Funktioner och kompilerade drivrutiner

En funktionsdeklaration innehåller hårdvarufakta och vid behov ett drivrutins-ID med typade parametrar. Drivrutins-ID:n anger implementationer som kompilerats in i ha-paneld. Drivrutinen ansvarar för att validera sökvägar, intervall, händelsekoder, paketnamn och annan säkerhetskänslig indata. Privilegierade sökvägar väljs från kärnans listor över tillåtna värden. De bevarade uppgifterna i `provisioning.software.webview.artifact` väljer en URL, version, kontrollsumma och signerarhash som kompilerats in i och granskats med kärnan. En profil kan inte ändra den grunden för tillit. En uppdatering som ägaren startar kontrollerar den installerade leverantören och dess kompatibilitet före användning av paketet. Profilen kan varken ange en annan hämtning eller en annan grund för tillit.

Profiler kan inte tillhandahålla följande:

- skalkommandon eller listor med argument
- kommandonamn för hjälptjänsten
- godtyckliga läsningar eller skrivningar i filsystemet
- nativa bibliotek, ioctl-nummer eller nyttolaster i byte
- APK-adresser, signerarhashar eller nya uppdateringspaket
- körbara uttryck med åtkomst till nätverk, filsystem, processer, reflektion eller klocka
- inloggningsuppgifter, Home Assistant-token eller MQTT-konfiguration.

En deklarerad funktion är en kandidat tills drivrutinen har bekräftat den. Gränssnittet och diagnostiken bör skilja mellan **deklarerad**, **tillgänglig**, **otillgänglig** och **saknar behörighet**. YAML räcker inte som bevis.

<a id="compatibility-behaviour"></a>

## Beteende vid kompatibilitetsproblem

ha-paneld hanterar kompatibilitetsfel som problem med en inaktiv profil utan att stoppa panelens start:

- Schema `2` är det enda dokumentformat som godtas. Sparade revisioner enligt schema 1 går fortfarande att lista, exportera och ta bort, men de kan inte aktiveras. Ett inkompatibelt valt alternativ ersätts av en kompatibel senast fungerande revision enligt schema 2, en matchande medföljande profil eller medföljande `generic.yaml`.
- En okänd obligatorisk drivrutin eller omvandling hindrar aktivering.
- Installerade lokala revisioner valideras på nytt efter en appuppdatering.
- Den ursprungliga YAML-filen och dess innehållshash går fortfarande att identifiera efter validering och normalisering.
- Vid misslyckad aktivering återgår panelen till den senast fungerande revisionen.
- Om ingen panelspecifik profil kan köras startar ha-paneld med det försiktiga medföljande beteendet i `generic.yaml`. Om det medföljande reservvalet saknas eller är skadat håller ett reservkontrakt utan hårdvarufunktioner det lokala gränssnittet för hantering tillgängligt utan att göra antaganden om panelens hårdvara.

Innehållshashar och separat publicerade signaturer svarar på olika frågor. Vid panelens lokala aktivering identifierar revisionens hash exakt vilken YAML som sparats och valts. En extern signatur kan hjälpa till att identifiera utgivaren. Profilinläsaren tolkar den aldrig som behörighet. Varken hash eller signatur ger root eller rätt att kringgå validering och bekräftelse.

<a id="matching-precedence"></a>

## Prioritetsordning för matchning

Reglerna för profilval skyddar kända produkter från att filer från användare aktiveras automatiskt:

1. ett uttryckligt, giltigt administratörsval låst till en exakt medföljande eller lokal revision
2. automatisk exakt matchning av medföljande profiler
3. automatiska medföljande reservregler för kompatibilitet
4. Generic.

Matchningsregler i lokala profiler och profiler från användare används enbart vid förhandsvisning och jämförelse. De deltar aldrig i det automatiska valet. Import och sparande kan därför inte åsidosätta den medföljande detekteringen. Aktivering kräver alltid att en exakt revision väljs uttryckligen.

<a id="compatibility-checklist-for-authors"></a>

## Checklista för kompatibilitet för profilförfattare

Bekräfta följande innan du delar en ny revision:

- schema `2` och alla fält valideras på den äldsta kärnversion som filen uppger sig stödja
- alla nödvändiga drivrutiner finns i den versionen
- exakta testfall för fingeravtryck täcker alla uppgivna modeller och familjer av fast programvara
- ett testfall som nästan matchar väljer inte en annan produkt med samma SoC
- varje gräns för en namngiven strategi har testats omedelbart under, precis vid och över övergången där det är tillämpligt
- varje exakt matchningsgrupp har högre grenprioritet än sin breda reservregel, med testfall för kollisioner mellan profiler
- profilen fungerar med otillgänglig valfri hårdvara och saknad behörighet utan att blockera starten
- den tidigare aktiva revisionen kan fortfarande användas som mål för återställning.
