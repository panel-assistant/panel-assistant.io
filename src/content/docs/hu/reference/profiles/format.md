---
title: A profil formátuma és kompatibilitása
description: A 2-es sémájú panelprofilok mezőinek, értékeinek és korlátainak áttekintése a panelalkalmazás által érvényesített illesztési és kompatibilitási szabályokkal.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Indulj ki a [minimális közösségi példából](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml), és szerkeszd az alábbi mezőket. Ezután ellenőrizd a fájlt azon a panelen, amely használni fogja.

- **Panel Assistant 1.1 az 1.1-es panelalkalmazással:** nyisd meg az **Összes panel** → **Profilok** oldalt. Válaszd ki a panelt az **Ellenőrzés ezen a panelen** mezőben, majd válaszd az **Ellenőrzés** lehetőséget.
- **1.0-s panelalkalmazás:** nyisd meg a panel **Profil** oldalát, és válaszd a **YAML érvényesítése** lehetőséget.

Azzal az alkalmazásverzióval ellenőrizd a profilt, amely majd aktiválja. Ez az oldal áttekintést ad. Az összes mezőt és megengedett értéket az adott kiadás sémája és illesztőprogram-katalógusa határozza meg. A részletes lépéseket lásd a [Futásidejű panelprofilok](/hu/reference/profiles/) oldalon.

Ha az ellenőrzés sikertelen, keresd meg a hibaüzenetben megadott mezőútvonalat és sort. Lásd [A YAML nem importálható](/hu/reference/profiles/testing/#the-yaml-will-not-import) részt.

<a id="writing-rules"></a>

## Szerkesztési szabályok

- A mezőnevek kisbetűsek, formátumuk `snake_case`. Az értékeknél számít a kis- és nagybetű, ha a mező leírása másként nem rendelkezik.
- A panelalkalmazás számára ismeretlen mezők, az ismétlődő kulcsok, az aliasok és a rekurzív kulcsok hibát okoznak.
- YAML-címkékkel nem lehet objektumokat létrehozni. Reguláris kifejezések nem használhatók.
- A kötelező mezők értéke nem lehet null. Ha nem ismersz egy opcionális értéket, hagyd el a mezőt.
- Az üres karakterlánc, lista vagy leképezés, a nulla és a `false` hatása eltérhet a mező elhagyásáétól.

<a id="syntax-and-storage-quotas"></a>

### Szintaktikai és tárhelykorlátok

| Hatókör                                 | Korlát                                                               |
| --------------------------------------- | -------------------------------------------------------------------- |
| Egy nyers YAML-revízió                  | 128 KiB UTF-8-kódolással.                                            |
| YAML-dokumentumok száma                 | Pontosan egy. Az üres bemenet érvénytelen.                           |
| YAML-aliasok                            | Nulla.                                                               |
| Egymásba ágyazás                        | Legfeljebb 20 gyűjteményszint.                                       |
| Az elemző munkája                       | Legfeljebb 20 000 elemzőesemény.                                     |
| Egy leképezés vagy lista                | Legfeljebb 512 bejegyzés. Egyes mezőknél kevesebb is lehet a korlát. |
| Egy karakterlánc                        | Legfeljebb 16 384 karakter. Egyes mezőknél kisebb a korlát.          |
| Importált profilok egy panelen          | Legfeljebb 128 revízió.                                              |
| Egy importált profilazonosító a panelen | Legfeljebb 16 revízió.                                               |
| Az importált YAML tárhelye a panelen    | Összesen legfeljebb 4 MiB.                                           |

Az utolsó három korlát nem vonatkozik a Home Assistant könyvtárára. Ha helyet szeretnél felszabadítani a panelen, lásd [A helyi profilkatalógus megtelt](/hu/reference/profiles/testing/#the-local-profile-catalogue-is-full) részt.

<a id="identity-and-versions"></a>

## Azonosítás és verziók

Válassz állandó `id` értéket. Ha a modellnév ütközhet más névvel, használj előtagot, például `org.example.wallpanel-x1`.

Ha változik a profil, növeld a `version` értékét. A `schema` értéke maradjon `2`. Ha megosztod a profilt, használj szemantikus verziózást.

- Hibajavító verzió (patch) az illesztést és a működést nem érintő változásokhoz.
- Kisebb verzió (minor) új képességekhez, új kompatibilis firmware-változathoz vagy biztonságosabb ajánláshoz.
- Főverzió (major) az illesztéshez használt azonosítók, az illesztőprogramok vagy a jogosultságigény módosításához, illetve más, átállást igénylő változáshoz.

<a id="fields"></a>

## Mezők

A „Kötelező” jelölésű kulcsoknak szerepelniük kell, `[]` jelölésű mezőknél minden elemben. Ha csak az „Opcionális” jelölés szerepel, nincs alapérték. A legtöbb opcionális mezőnél a null érték a kulcs elhagyásával egyenértékű.

Az „Egyszerű szöveg” olyan nem üres karakterlánc, amely nem csak üres helyekből áll, és nem tartalmaz C0 vagy DEL vezérlőkaraktert.

Az alábbi opcionális mezők értéke nem lehet null.

- `metadata.maturity`
- A feltételek `field` és `op` mezője.
- A csomagok `desired_state` és `importance` mezője.

Minden egész számnak el kell férnie előjeles 32 bites értékben. A lebegőpontos számot használó mezőkben a többi számnak 32 bites lebegőpontos értékként is végesnek kell lennie.

<a id="root-fields"></a>

### Gyökérmezők

| Mező           | Megadás                     | Típus és ellenőrzés                                                                                                                                                                                                                                          |
| -------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `schema`       | Kötelező                    | Egész szám, pontosan `2`.                                                                                                                                                                                                                                    |
| `id`           | Kötelező                    | 1–128 karakteres karakterlánc kisbetűs ASCII-betűkből és számjegyekből. A `.` vagy a `-` csak belül állhat, a `..` tiltott.                                                                                                                                  |
| `version`      | Kötelező                    | Pontosan három, ponttal elválasztott tag, egyenként `0` vagy 1–9 számjegy kezdő nulla nélkül. Opcionálisan ponttal elválasztott előzetes kiadási azonosítók követhetik ASCII-betűkből, számjegyekből és `-` jelekből. Build-metaadat-utótag nem megengedett. |
| `display_name` | Kötelező                    | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll.                                                                                                                                                                                            |
| `soc_class`    | Kötelező                    | A tágabb chipcsalád megnevezése. 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll.                                                                                                                                                           |
| `soc`          | Opcionális                  | Leképezés.                                                                                                                                                                                                                                                   |
| `metadata`     | Kötelező                    | Leképezés.                                                                                                                                                                                                                                                   |
| `requires`     | Kötelező                    | Leképezés.                                                                                                                                                                                                                                                   |
| `match`        | Kötelező                    | Leképezés.                                                                                                                                                                                                                                                   |
| `platform`     | Kötelező                    | Leképezés.                                                                                                                                                                                                                                                   |
| `hardware`     | Kötelező                    | Leképezés.                                                                                                                                                                                                                                                   |
| `sensors`      | Opcionális, alapértéke `{}` | Leképezés.                                                                                                                                                                                                                                                   |
| `identity`     | Opcionális, alapértéke `{}` | Leképezés.                                                                                                                                                                                                                                                   |
| `input`        | Opcionális, alapértéke `{}` | Leképezés.                                                                                                                                                                                                                                                   |
| `cpu`          | Opcionális, alapértéke `{}` | Leképezés.                                                                                                                                                                                                                                                   |
| `display`      | Opcionális, alapértéke `{}` | Leképezés.                                                                                                                                                                                                                                                   |
| `provisioning` | Kötelező                    | Leképezés.                                                                                                                                                                                                                                                   |

<a id="metadata-and-requires"></a>

### `metadata` és `requires`

| Mező                        | Megadás                        | Típus és ellenőrzés                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Kötelező                       | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll.                                                                                                                                                                                                                                                                   |
| `metadata.source`           | Opcionális                     | Abszolút HTTPS-URL, legfeljebb 500 karakter. A kiszolgálónév nem lehet üres, az URL nem tartalmazhat felhasználói adatokat.                                                                                                                                                                                                         |
| `metadata.links`            | Opcionális, alapértéke `[]`    | Legfeljebb nyolc, csak megjelenítésre szolgáló hivatkozás listája. Az URL-eknek és a címkéknek egyedinek kell lenniük, és egyik hivatkozás sem ismételheti meg a `metadata.source` értékét.                                                                                                                                         |
| `metadata.links[].label`    | Kötelező                       | 1–48 karakteres karakterlánc, amely nem állhat csak üres helyekből, és nem tartalmazhat vezérlő- vagy Unicode-formázó karaktereket.                                                                                                                                                                                                 |
| `metadata.links[].url`      | Kötelező                       | Ugyanazok a szabályok érvényesek rá, mint a `metadata.source` mezőre.                                                                                                                                                                                                                                                               |
| `metadata.license`          | Kötelező                       | Egy vagy több, 1–64 karakteres, a `[A-Za-z0-9][A-Za-z0-9.+-]*` mintára illeszkedő SPDX-formájú azonosító. Az azonosítókat csak `AND` vagy `OR` választhatja el. Zárójel, `WITH` és szabad szöveg nem megengedett.                                                                                                                   |
| `metadata.maturity`         | Opcionális, alapértéke `draft` | `draft`, `experimental` vagy `verified`.                                                                                                                                                                                                                                                                                            |
| `metadata.tested_firmware`  | Opcionális, alapértéke `[]`    | Legfeljebb 32, egyenként legfeljebb 120 karakteres, nem üres és nem csak üres helyekből álló karakterlánc listája.                                                                                                                                                                                                                  |
| `metadata.limitations`      | Opcionális, alapértéke `[]`    | Legfeljebb 32, egyenként legfeljebb 500 karakteres, nem üres és nem csak üres helyekből álló karakterlánc listája.                                                                                                                                                                                                                  |
| `requires.min_core_version` | Opcionális                     | Pontokkal tagolt kiadási verzió, legfeljebb 64 karakter. 1–4, egyenként 1–6 számjegyű tagból állhat, opcionális, ponttal tagolt, ASCII-betűkből, számjegyekből és `-` jelekből álló előzetes kiadási utótaggal. A panelalkalmazás verziójának legalább ilyen újnak kell lennie, az előzetes kiadások sorrendjét is figyelembe véve. |
| `requires.drivers`          | Kötelező                       | Az alapvető illesztőprogramok azonosítóinak listája. Az ismeretlen azonosító hibát, a nem használt illesztőprogram figyelmeztetést eredményez. Lásd az [illesztőprogramok táblázatát](#conditional-driver-requirements).                                                                                                            |

A metaadatok nem befolyásolhatják az illesztést, az illesztőprogramokat, a hozzáférést vagy a működést.

### `soc`

Csak nyilvános forrással vagy hardveres bizonyítékkal alátámasztott adatot adj meg.

| Mező                           | Megadás                       | Típus és ellenőrzés                                                                                                                                   |
| ------------------------------ | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Kötelező, ha a `soc` szerepel | 1–100 karakteres egyszerű szöveg.                                                                                                                     |
| `soc.introduced_year`          | Opcionális                    | 1970 és 2100 közötti egész szám. A SoC megjelenési évét add meg a panelé helyett.                                                                     |
| `soc.cpu_cores`                | Opcionális, alapértéke `[]`   | Legfeljebb nyolc architektúránkénti csoport és összesen legfeljebb 256 mag. Az üres lista azt jelenti, hogy a processzormagok elrendezése ismeretlen. |
| `soc.cpu_cores[].architecture` | Kötelező                      | 1–64 karakteres egyszerű szöveg. A kis- és nagybetűktől függetlenül egyedinek kell lennie.                                                            |
| `soc.cpu_cores[].count`        | Kötelező                      | 1 és 128 közötti egész szám.                                                                                                                          |

### `match`

A profil akkor illeszkedik, ha a `match.any` bármelyik csoportja illeszkedik. A csoport `all` listájában minden feltételnek (egy-egy mező vizsgálatának) teljesülnie kell. Egy feltétel `values` listájából bármelyik érték elegendő.

Az értékeket kisbetűvel írd, mert a panelalkalmazás először kisbetűssé alakítja a panel buildadatait.

Az 1.0-s panelalkalmazással és Generic profillal működő panelen az [Eszközvázlat létrehozása](/hu/reference/profiles/#starting-from-generic) rögzíti a panel saját értékeit. A Panel Assistant 1.1-ben nyisd meg az **Összes panel** → **Profilok** oldalt, és válaszd ki a panelt a **Paneleszközök** részen. Itt látható a termékverzió, a modell és az eszköz.

| Mező                       | Megadás                         | Típus és ellenőrzés                                                                                                                                                                                                                                                                                                                              |
| -------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `match.priority`           | Kötelező                        | 0 és 1000 közötti egész szám. Azonos csoportprioritás esetén ez dönt a profilok között.                                                                                                                                                                                                                                                          |
| `match.fallback`           | Kötelező                        | Logikai érték. A `true` csak a beépített `generic` profilhoz érvényes.                                                                                                                                                                                                                                                                           |
| `match.any`                | Kötelező                        | Legfeljebb 64 csoportobjektum listája. Csak a beépített Generic használhat üres listát.                                                                                                                                                                                                                                                          |
| `match.any[].priority`     | Kötelező                        | 0 és 1000 közötti egész szám. A profil prioritásánál előbb veszi figyelembe a rendszer.                                                                                                                                                                                                                                                          |
| `match.any[].all`          | Kötelező                        | 1–8 feltételobjektum listája.                                                                                                                                                                                                                                                                                                                    |
| `match.any[].all[].field`  | Opcionális, alapértéke `model`  | `model`, `device`, `product_version` vagy `build_display`. Az 1.0.10-es és újabb panelalkalmazás a `smatek_show_navigationbar` értéket is elfogadja. Az 1.1-es panelalkalmazásban a `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` és `product` is megadható. |
| `match.any[].all[].op`     | Opcionális, alapértéke `equals` | `equals`, `starts_with` vagy `contains`. Az 1.1-es panelalkalmazás a `not_equals` műveletet is elfogadja. Az 1.1-ben egy csoportnak legalább egy olyan feltételt kell tartalmaznia, amely nem a `not_equals` műveletet használja.                                                                                                                |
| `match.any[].all[].values` | Kötelező                        | 1–32 kisbetűs, egyszerű szöveges érték listája, egyenként legfeljebb 100 karakterrel.                                                                                                                                                                                                                                                            |

A pontos termékegyezéshez adj nagyobb csoportprioritást, mint a tágabb tartalékszabályhoz. Egy több terméknél is használt név, például a `px30`, `rk3326`, `rk3566` vagy `rk3576` önmagában nem elég bizonyíték a hardverspecifikus vezérléshez.

<a id="platform-and-hardware"></a>

### `platform` és `hardware`

Számos itteni beállításhoz, köztük a kijelző kikapcsolásához és a relékhez is szükséges egy bejegyzés a `requires.drivers` listában. Lásd az [illesztőprogramok táblázatát](#conditional-driver-requirements).

| Mező                                     | Megadás                           | Típus és ellenőrzés                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Kötelező                          | `none`, `android` vagy `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.app_can_su`                    | Kötelező                          | Logikai érték. Ha a `su_form` értéke `none`, akkor kötelezően `false`. Az `android` és a `toolbox` mellett is lehet `false`.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_recents`                   | Opcionális, alapértéke `true`     | Logikai érték.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `platform.has_native_navbar`             | Opcionális                        | Logikai érték. Felülírja a panelalkalmazás saját ellenőrzését. Hagyd el, ha meg szeretnéd tartani az ellenőrzést.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.launcher.vendor_home_packages` | Opcionális, alapból üres          | Legfeljebb 8 különböző Android-csomagnév listája. Azokat a gyártói kezdőképernyő-alkalmazásokat sorolja fel, amelyek nem alkalmazáslisták. A navigációs sáv Alkalmazásindító gombja átugorja ezeket, és ha nincs más megfelelő alkalmazás, a panel alkalmazásindítóját nyitja meg.                                                                                                                                                                                                                                                                                |
| `hardware.led`                           | Kötelező                          | Leképezés.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.led.mechanism`                 | Kötelező                          | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` vagy `sysfs-daemon`. Az 1.1.0-rc2 verziótól a `sysfs` is használható, a LED-ek elérési útját a `hardware.led.sysfs` mezőben kell megadni. Ha a `platform.app_can_su` értéke `true`, a kizárólag háttérszolgáltatással használható mechanizmusok nem fogadhatók el.                                                                                                                                                                                                                                    |
| `hardware.led.transfer`                  | Opcionális, alapértéke `identity` | Átviteli görbe, például `identity`, `rk3576-four-bit`, `perceptual`, `gamma` vagy mért `points`. A paramétereket a szolgáltatott séma sorolja fel.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.screen_off`                    | Kötelező                          | A kijelzőt kikapcsoló illesztőprogram, például `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` vagy `accessibility-lock` (1.0.9-től). A `vendor-rpc` használatához a `platform.launcher.vendor_service` is szükséges. Ez a leképezés a gyártói alkalmazás `activity` értékét (például `com.example.app/.MainActivity`) és a helyi TCP-portot (`port`) tartalmazza. A hozzáférés és az ébresztés feltételei illesztőprogramonként eltérnek. Nézd meg a szolgáltatott sémát, és tesztelj a hardveren. |
| `hardware.has_button_backlight`          | Opcionális, alapértéke `false`    | Logikai érték. A `true` a segédprogramon keresztül engedélyezi a gombok háttérvilágítását.                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.local_wake`                    | Opcionális                        | A `touch` (érintés), `proximity` (kalibrálás után egy kézmozdulat) és `button` (fizikai gomb) értékekből álló, ismétlés nélküli lista. Azt adja meg, mi ébreszti fel a teljesen elsötétült panelt. Ha nem ismert, hagyd el. Üres lista vagy null esetén csak a Home Assistant ébreszti fel.                                                                                                                                                                                                                                                                       |
| `hardware.zigbee_gateway_dir`            | Opcionális                        | Csak a `/vendor/bin/siliconlabs_host` lehet.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.relay_base`                    | Opcionális                        | `/sys/class/relay`, `/sys/class/st_relay` vagy `/sys/class/strelay`. Az 1.0.7-es és újabb panelalkalmazás a `/sys/devices/platform/leds` útvonalat is elfogadja.                                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.relay_base_fallbacks`          | Opcionális, alapértéke `[]`       | Legfeljebb három különböző útvonal a fenti készletből. A `relay_base` értéke nem ismétlődhet meg.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `hardware.relay_polarity`                | Opcionális, alapértéke `normal`   | Az 1.1-es és újabb panelalkalmazásban érhető el. `normal` (1 a bekapcsolt állapot) vagy `inverted` (0 a bekapcsolt állapot). A hibás érték minden relé működését megfordítja.                                                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.button_led_gpio_base`          | Opcionális                        | 0 és 4092 közötti egész szám, egy négy GPIO-ból álló blokk első GPIO-ja.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.camera`                        | Opcionális                        | Logikai érték. Hagyd el az Android által felsorolt kamerák használatához. A `true` akkor is felajánl egy kamerát, ha az Android egyet sem sorol fel, a `false` elrejti. A képrögzítéshez mindig kell képernyős jelzés. Kikapcsolt kijelzőnél működő LED-es jelzés is szükséges, különben a képrögzítés leáll.                                                                                                                                                                                                                                                     |
| `hardware.microphone`                    | Opcionális                        | A `true` igazolt mikrofont jelöl, a `false` elrejti. Hagyd el, ha a hangrögzítés ellenőrzése után az Android által felsorolt mikrofont szeretnéd használni.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.camera_lens_offset_px`         | Opcionális                        | Egész szám, az aktív kijelzőterület felső szélétől felfelé a kameralencse közepéig mért távolság képpontokban. A kamera használatát jelző fény helyét szabályozza. Ha nem mérted meg, hagyd el a mezőt, és a jelzőfény az alapértéket használja.                                                                                                                                                                                                                                                                                                                  |
| `hardware.touch_click_gain`              | Opcionális, alapértéke `0.2`      | 0,05 és 1,0 közötti szám, a határértékeket beleértve. Az érintéskor hallható kattanás hangerejét szabályozza.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

<a id="sensors-and-identity"></a>

### `sensors` és `identity`

| Mező                            | Megadás                               | Típus és ellenőrzés                                                                                    |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `sensors.proximity_technology`  | Opcionális                            | 1–100 karakteres egyszerű szöveg. Androidos közelségérzékelőt jelöl.                                   |
| `sensors.proximity_gpio`        | Opcionális                            | 0 és 4095 közötti egész szám. Root jogosultság szükséges hozzá.                                        |
| `sensors.light_technology`      | Opcionális                            | 1–100 karakteres egyszerű szöveg. Androidos környezetifény-érzékelőt jelöl.                            |
| `sensors.vi530x`                | Opcionális, alapértéke `false`        | Logikai érték. VI530x futásidőméréses távolságérzékelő. Hitelesített segédprogram szükséges hozzá.     |
| `sensors.cht8305`               | Opcionális, alapértéke `false`        | Logikai érték. CHT8305-kompatibilis helyiségklíma-érzékelő. Hitelesített segédprogram szükséges hozzá. |
| `sensors.room_temp_offset_c`    | Opcionális, alapértéke `0.0`          | Véges szám −30 és 30 °C között, a határértékeket beleértve.                                            |
| `identity.manufacturer`         | Opcionális                            | 1–100 karakteres egyszerű szöveg. Ha elhagyod, a rendszer automatikusan felismeri a gyártót.           |
| `identity.model`                | Opcionális                            | 1–100 karakteres egyszerű szöveg. Ha elhagyod, a rendszer automatikusan felismeri a modellt.           |
| `identity.model_label_strategy` | Opcionális, alapértéke `display-name` | `display-name` vagy `nspanel-product-version`.                                                         |

Az `nspanel-product-version` a panel termékverziójából olvassa ki az NSPanel-változatot és a firmware címkéjét.

A `sensors.proximity_calibration` mérésen alapuló kalibrációs alapértékeket adhat az erre alkalmas élő érzékelőforrásokhoz.

A rendszer négy visszavont kulcsot továbbra is elfogad, de figyelmen kívül hagyja őket. Ezek a `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` és `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` és `display`

| Mező                                | Megadás                                    | Típus és ellenőrzés                                                                                                                                                                                                                                         |
| ----------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Opcionális, alapértéke `[]`                | Legfeljebb 32 evdev-leképezési objektum listája. Az ismétlődő `(sw, code)` párok akkor sem fogadhatók el, ha az eszközcsomópontjuk eltér. Az eltérő `device_name` értékű leképezések használhatják ugyanazt a párt.                                         |
| `input.evdev_buttons[].node`        | Kötelező, ha a `device_name` nincs megadva | A `/dev/input/eventN` mintára illeszkedő karakterlánc, ahol `N` 1–3 számjegy.                                                                                                                                                                               |
| `input.evdev_buttons[].device_name` | Kötelező, ha a `node` nincs megadva        | Az Android beviteli eszközének pontos neve, legfeljebb 128 karakter. A billentyűesemények az Android `AccessibilityService` szolgáltatásán keresztül, a segédprogram nélkül érkeznek. Nem kombinálható a `node`, `grab: true` vagy `sw: true` beállítással. |
| `input.evdev_buttons[].code`        | Kötelező                                   | 1 és 767 közötti egész Linux-bemeneti vagy kapcsolókód.                                                                                                                                                                                                     |
| `input.evdev_buttons[].grab`        | Kötelező                                   | Logikai érték. A true érték kizárólagos `EVIOCGRAB` műveletet kér.                                                                                                                                                                                          |
| `input.evdev_buttons[].event_type`  | Kötelező                                   | Legfeljebb 64 karakteres, a `KEYCODE_[A-Z0-9_]+` mintára illeszkedő karakterlánc.                                                                                                                                                                           |
| `input.evdev_buttons[].sw`          | Opcionális, alapértéke `false`             | Logikai érték. A false érték az `EV_KEY`, a true az `EV_SW` eseményt választja ki.                                                                                                                                                                          |
| `input.evdev_buttons[].release`     | Opcionális, alapértéke `false`             | Logikai érték. A true érték esetén a billentyű felengedését is jelzi az `event_type` értékéhez fűzött `_RELEASED` utótaggal.                                                                                                                                |
| `cpu.governors`                     | Opcionális                                 | Leképezés, amelyben csak a `Performance`, `Efficiency` és `Auto` kulcsok szerepelhetnek. Minden érték 1–32 karakteres, az `[a-z][a-z0-9_-]*` mintára illeszkedő CPU-szabályozónév.                                                                          |
| `display.physical_ppi`              | Opcionális                                 | 50 és 1000 közötti egész szám.                                                                                                                                                                                                                              |

### `provisioning`

| Mező                                          | Megadás                                                   | Típus és ellenőrzés                                                                                                                                                                                                  |
| --------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Visszavont                                                | A rendszer elfogadja, de figyelmen kívül hagyja.                                                                                                                                                                     |
| `provisioning.software`                       | Opcionális, alapértéke `{}`                               | Leképezés.                                                                                                                                                                                                           |
| `provisioning.software.webview.artifact`      | Kötelező, ha a `provisioning.software.webview` szerepel   | Egy azonosító az alábbi táblázatból.                                                                                                                                                                                 |
| `provisioning.software.companion.max_version` | Kötelező, ha a `provisioning.software.companion` szerepel | A szintaxis és a hosszkorlát megegyezik a `requires.min_core_version` mezőével.                                                                                                                                      |
| `provisioning.display.density`                | Opcionális                                                | 80–640 dpi közötti egész szám vagy `nspanel-variant`.                                                                                                                                                                |
| `provisioning.display.font_scale`             | Opcionális                                                | Véges szám 0,5 és 1,5 között, a határértékeket beleértve.                                                                                                                                                            |
| `provisioning.packages`                       | Opcionális, alapértéke `[]`                               | Legfeljebb 128 csomagobjektum listája.                                                                                                                                                                               |
| `provisioning.packages[].package`             | Kötelező                                                  | A `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+` mintára illeszkedő, egyedi Android-csomagnév.                                                                                                                            |
| `provisioning.packages[].desired_state`       | Opcionális, alapértéke `disabled`                         | `disabled`. A célállapotot írja le, az alkalmazásához nem ad hozzájárulást.                                                                                                                                          |
| `provisioning.packages[].importance`          | Opcionális, alapértéke `optional`                         | `recommended` vagy `optional`. Csak a megjelenítést szabályozza. A rendszer alapértelmezés szerint soha nem alkalmazza a beállítást.                                                                                 |
| `provisioning.packages[].tags`                | Opcionális, alapértéke `[]`                               | Legfeljebb nyolc címke listája. Mindegyik 1–24 karakterből áll, kisbetűs ASCII-betűvel kezdődik, utána csak kisbetűs ASCII-betű, számjegy vagy `-` állhat.                                                           |
| `provisioning.packages[].note`                | Opcionális, alapértéke üres karakterlánc                  | Legfeljebb 500 karakterből álló karakterlánc.                                                                                                                                                                        |
| `provisioning.recipes`                        | Opcionális, alapértéke `[]`                               | Legfeljebb 32 eljárás listája.                                                                                                                                                                                       |
| `provisioning.recipes[].id`                   | Kötelező                                                  | Egyedi, regisztrált azonosító. A 2-es séma az `nspanel-pro.watchdog-e2big-repair` és a `tpa10.vendor-stack-minimize` azonosítót ismeri. Argumentumok, parancsok, URL-ek és munkafolyamat-definíciók nem adhatók meg. |

Az `nspanel-variant` a panel termékverziója alapján választja ki a 86P vagy a 120P dokumentált képpontsűrűségét.

A `provisioning.software.webview.artifact` az alábbi azonosítókat fogadja el.

| Frissítési csomag azonosítója | Összeállítás                                                                                             |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`           | LineageOS System WebView `138.0.7204.63`, ARM ABI-k `armeabi-v7a` és `arm64-v8a`, Android 8–9.           |
| `lineageos-150-arm`           | LineageOS System WebView `150.0.7871.63`, ARM ABI `armeabi-v7a`, Android 10 vagy újabb.                  |
| `lineageos-150-arm64`         | LineageOS System WebView `150.0.7871.63`, ARM ABI-k `armeabi-v7a` és `arm64-v8a`, Android 10 vagy újabb. |
| `lineageos-156-arm`           | LineageOS System WebView `156.0.8078.47`, ARM ABI `armeabi-v7a`, Android 10 vagy újabb.                  |

A profil importálása vagy aktiválása nem indít frissítést. Lásd [A WebView frissítése](/hu/hardware/guides/update-the-webview/) oldalt.

<a id="conditional-driver-requirements"></a>

### Feltételes illesztőprogram-követelmények

Az illesztőprogramok a panelalkalmazásba vannak beépítve. A kitöltött mezők által kiválasztott minden illesztőprogramot sorolj fel a `requires.drivers` listában. Több közülük root jogosultság nélkül is működik.

| Profilfeltétel                                                              | Szükséges illesztőprogram   |
| --------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` és `platform.app_can_su: true`                  | `access.android-su`         |
| `platform.su_form: toolbox` és `platform.app_can_su: true`                  | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                        | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                      | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                               | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                      | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 és újabb verziók)                | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                      | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                           | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                       | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                             | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                       | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                         | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                           | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9-től)                       | `screen.accessibility-lock` |
| Szerepel a `hardware.zigbee_gateway_dir`                                    | `radio.siliconlabs-host`    |
| Szerepel a `hardware.relay_base`, vagy a `relay_base_fallbacks` nem üres    | `relay.sysfs`               |
| Szerepel a `hardware.button_led_gpio_base`                                  | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                       | `input.button-backlight`    |
| Szerepel a `sensors.proximity_technology` vagy a `sensors.light_technology` | `sensor.android`            |
| Szerepel a `sensors.proximity_gpio`                                         | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                     | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                      | `sensor.vi530x-daemon`      |
| Szerepel az `input.evdev_buttons[].node`                                    | `input.evdev`               |
| Szerepel az `input.evdev_buttons[].device_name`                             | `input.android-keys`        |
| Szerepel a `provisioning.software.webview`                                  | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Képességek és beépített illesztőprogramok

A profilban nem adhatók meg az alábbiak.

- Parancsértelmező-parancsok vagy argumentumtömbök.
- A háttérben futó segédprogram parancsnevei.
- Tetszőleges fájlrendszer-olvasási vagy -írási műveletek.
- Natív függvénytárak, ioctl-számok vagy bináris adatblokkok.
- APK-URL-ek, aláírói hash-értékek vagy új frissítési csomagok.
- Hálózathoz, fájlrendszerhez, folyamatokhoz, reflexióhoz vagy órához hozzáférő végrehajtható kifejezések.
- Hitelesítő adatok, Home Assistant-tokenek vagy MQTT-beállítások.

Egy képesség megadása önmagában nem bizonyítja, hogy működik.

<a id="match-rules"></a>

## Illesztési szabályok

A panel az alábbiak közül az első alkalmazható lehetőséget választja.

1. Az általad kiválasztott érvényes profil, egy konkrét revízióhoz rögzítve.
2. A termékre pontosan illeszkedő, az alkalmazásba beépített profil.
3. Beépített kompatibilitási tartalékprofil.
4. Generic.

Az illeszkedő beépített profilok közül az nyer, amelyiknek a legmagasabb prioritású az illeszkedő csoportja. Holtversenyben a `match.priority` dönt. Ha ez is azonos, a panel a Generic profilt választja.

A panel prioritástól függetlenül soha nem választ automatikusan importált profilt. Neked kell kiválasztanod, és a szabályainak illeszkedniük kell a panelre.

Az 1.0-s panelalkalmazásban mentsd a profilt, majd a **Profil** oldalon válaszd az **Aktiválás** lehetőséget. Valakinek a panelnél kell lennie. Lásd az [1.0-s panelalkalmazás](/hu/reference/profiles/#panel-app-10) részt.

A Panel Assistant 1.1-ben nyisd meg az **Összes panel** → **Profilok** oldalt, ahol egy panelhez vagy egy paneltípushoz választhatsz profilt. Ha itt mented egy megosztott profil módosításait, az azt használó panelek automatikusan frissülnek.

<a id="compatibility-behaviour"></a>

## Működés kompatibilitási problémák esetén

Az inkompatibilis profil nem akadályozza meg a panelalkalmazás elindulását.

- Az 1-es sémájú revíziók listázhatók, exportálhatók és törölhetők, de nem aktiválhatók.
- Egy ismeretlen kötelező illesztőprogram vagy átalakítás megakadályozza az aktiválást.
- Az alkalmazás frissítése után a panel újra ellenőrzi a helyi revíziókat.
- Ha a kiválasztott revízió inkompatibilis, a panel az utolsó ismerten működő revízióra, egy illeszkedő beépített profilra vagy a Generic profilra vált.
- Sikertelen aktiváláskor a rendszer visszatér az utolsó ismerten működő revízióhoz.
- Ha egyetlen panelre szabott profil sem futtatható, a panel a beépített `generic.yaml` fájlt használja.
- Ha ez a fájl hiányzik vagy sérült, a helyi kezelőoldalak továbbra is elérhetők maradnak, de a hardverfunkciók egyike sem használható.

<a id="compatibility-checklist-for-authors"></a>

## Kompatibilitási ellenőrzőlista szerzőknek

Egy új revízió megosztása előtt ellenőrizd a következőket.

- Minden mező és szükséges illesztőprogram működik a fájlban támogatottként jelzett legrégebbi panelalkalmazás-verzióval.
- Minden támogatottként megjelölt modellhez és firmware-családhoz van pontos egyezést vizsgáló teszt.
- A fájl nem illeszkedik másik, ugyanolyan SoC-t használó termékre.
- Minden név szerint megadott stratégiát, például az `nspanel-variant` stratégiát is tesztelted közvetlenül a váltási küszöb alatt, a küszöbértéken és közvetlenül fölötte.
- Minden pontosan illeszkedő csoport prioritása nagyobb a tágabb tartalékcsoporténál, és tesztelted a más profilokkal való ütközéseket.
- Az opcionális hardver vagy hozzáférés hiánya nem akadályozza az indulást.
- Továbbra is vissza tudsz állni az előző revízióra.
