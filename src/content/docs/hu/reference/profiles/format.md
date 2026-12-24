---
title: A profil formátuma és kompatibilitása
description: A 2-es sémájú panelprofilok magyarázatos áttekintése a panelalkalmazás érvényesítési, illesztési és kompatibilitási szabályaival.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

A futásidejű panelprofilok zárt, verziózott sémájú YAML-dokumentumok. Ez az oldal magyarázatokkal mutatja be a formátumot. A géppel olvasható szerkesztési leírót és az illesztőprogramok katalógusát a futó panelalkalmazás szolgáltatja. A panelalkalmazás kiadott 1.0-s verziójában használd a különálló <span lang="en">**Profile**</span> (Profil) oldalt. A kompatibilis Panel Assistant 1.1-es fejlesztői rendszerben válassz panelt az **Összes panel** → **Profilok** oldalon az **Ellenőrzés ezen a panelen** mezőben. A szerkesztő annak a panelnek a sémáját használja, az **Ellenőrzés** pedig azon a panelen ellenőrzi a profilt.

<a id="document-model"></a>

## A dokumentum felépítése

Minden profil a következő részekből áll.

| Rész                            | Rendeltetés                                                                                                                                          |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Séma                            | Kiválasztja a ha-paneld által értelmezett profildokumentum-nyelvet.                                                                                  |
| Azonosítás                      | Állandó profilazonosító és önállóan verziózott profiltartalom.                                                                                       |
| Metaadatok                      | Olvasható név, szerző, forrás, csak megjelenítésre szolgáló hivatkozások, licenc, készültségi szint, tesztelt firmware és ismert korlátok.           |
| Követelmények                   | A minimális kompatibilis ha-paneld-mag, valamint a dokumentumhoz szükséges beépített illesztőprogramok és funkciók.                                  |
| Illesztés                       | Korlátozott szabályok a panel ujjlenyomatára.                                                                                                        |
| Képességek és illesztőprogramok | Hardveradatok, beépített illesztőprogramok kiválasztása és típusos paraméterek.                                                                      |
| Nevesített stratégiák           | A magban meghatározott, választható szabályok a támogatott, firmware- vagy modellfüggő értékek szűk köréhez.                                         |
| Beállítási szándék              | Szoftver- és kijelzőajánlások, a csomagok kívánt állapota és a mag beépített eljárásainak kijelölése. Jogosultságot egyetlen ilyen bejegyzés sem ad. |

A gyökérmezők közé tartozik a `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` és `provisioning`. A mezőnevek kisbetűsek, formátumuk `snake_case`. Az értékeknél számít a kis- és nagybetű, ha a mező leírása másként nem rendelkezik. Lásd a [minimális közösségi példát](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

A megengedett felsorolásértékeket, valamint az illesztőprogramok és telepítési csomagok pontos azonosítóit a futó verzió által szolgáltatott séma és illesztőprogram-katalógus határozza meg. Azzal a kiadással ellenőrizd a profilt, amely majd aktiválja.

<a id="closed-schema"></a>

## Zárt séma

Az ismeretlen mezők hibát okoznak. Így észrevehetők az elírások, amelyek miatt különben észrevétlenül kimaradna egy biztonsági tulajdonság vagy egy képesség beállítása. A 2-es sémának nincs szabadon bővíthető része. A szerző, a HTTPS-forrás, az SPDX-formájú licenc, a `draft`/`experimental`/`verified` készültségi szint, a tesztelt firmware és a korlátok a `metadata` mezőbe kerülnek. Ezek az értékek nem szabályozhatják az illesztést, az illesztőprogramokat, a hozzáférést vagy a futásidejű viselkedést.

Az ismétlődő YAML-kulcsok, az aliasok és a rekurzív kulcsok hibát okoznak. A fájlban pontosan egy YAML-dokumentum lehet. A YAML-címkékkel nem lehet alkalmazás- vagy Java-objektumokat létrehozni, és a profilokban nem lehetnek reguláris kifejezésen alapuló feltételek. A betöltő legfeljebb 20 egymásba ágyazási szintet, 20 000 elemzőeseményt, leképezésenként vagy listánként 512 bejegyzést és karakterlánconként 16 384 karaktert fogad el. A dokumentum maradjon egyszerű és egyértelmű akkor is, ha a YAML-szerkesztő bonyolultabb szintaxist is támogat.

Egy YAML-revízió legfeljebb 128 KiB. A panelenkénti importált katalógus a Home Assistant könyvtárától különálló tároló. Összesen 128 revízió, egy profilazonosítóhoz 16 revízió és 4 MiB YAML fér el benne. Újabb mentés előtt exportáld és töröld az elavult, inaktív helyi revíziókat. Az aktív, a függőben lévő és az utolsó ismerten működő revízió védett marad. Így a profilcsere nem merítheti ki a panel tárhelyét, és az induláskor sem kell korlátlan méretű katalógust feldolgozni.

A kötelező mezők értéke nem lehet null. Az opcionális mezőknél az aktuális beolvasó általában hiányzóként kezeli a null értéket. Ha nem ismersz egy opcionális értéket, hagyd el a mezőt, hogy a szándék egyértelmű maradjon. Az üres karakterlánc, az üres lista vagy leképezés, a nulla és a false tényleges értékek, és eltérhetnek az elhagyástól vagy a dokumentált alapértéktől.

<a id="identity-and-versions"></a>

## Azonosítás és verziók

Válassz állandó, megkülönböztethető, 1–128 karakteres profilazonosítót. Kisbetűs ASCII-betűket és számjegyeket használj. Pont és kötőjel csak az azonosító belsejében állhat, két pont nem állhat egymás mellett. Ha az általános modellnév ütközhet más névvel, érdemes szerzői vagy szervezeti előtagot használni, például `org.example.wallpanel-x1`. Ha egy profil és nevesített stratégiái lefedik a hardvercsaládot, a firmware száma maradjon ki az azonosítóból.

A profiltartalom verzióját a szerző kezeli, és akkor változtatja, ha a profil ismeretanyaga vagy viselkedése változik. Megosztásra szánt profilnál használj szemantikus verziózást.

- Hibajavító verzió (patch) az illesztést és a futásidejű működést nem érintő pontosításokhoz vagy metaadatokhoz.
- Kisebb verzió (minor) új képességadatokhoz, új kompatibilis firmware-változathoz vagy biztonságosabb ajánláshoz.
- Főverzió (major) az illesztési azonosítás, az illesztőprogram-választás vagy a jogosultságigény módosításához, illetve más, tudatos átállást igénylő változáshoz.

A sémaverziót a ha-paneld határozza meg. A szerzők a saját profiljuk verziózásához nem növelhetik ezt a számot.

<a id="annotated-schema-2-field-overview"></a>

## A 2-es séma mezőinek magyarázata

A „Kötelező” mezőnek szerepelnie kell a megadott típussal. Az „Opcionális, alapértéke …” azt jelzi, hogy elhagyás vagy opcionális mezőnél null esetén ez lesz az érték. A `metadata.maturity`, a feltételek `field` és `op`, valamint a csomagok `desired_state` és `importance` mezője elhagyható, de nem lehet null. Az ismeretlen kulcsok minden szinten hibát okoznak. Minden egész számnak el kell férnie előjeles 32 bites értékben, még a mező szűkebb tartományának ellenőrzése előtt. A szám típusú mezők értékeinek 32 bites lebegőpontos számmá alakítva is végesnek kell maradniuk.

<a id="root-fields"></a>

### Gyökérmezők

| Mező           | Megadás                      | Típus és ellenőrzés                                                                                                                                                                                                                                                                     |
| -------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Kötelező                     | Egész szám, pontosan `2`. Az 1-es séma nem fogadható el.                                                                                                                                                                                                                                |
| `id`           | Kötelező                     | 1–128 karakteres karakterlánc kisbetűs ASCII-betűkből és számjegyekből. A `.` vagy a `-` csak belül állhat, a `..` tiltott.                                                                                                                                                             |
| `version`      | Kötelező                     | A profiltartalom verziója. Pontosan három, ponttal elválasztott tag, egyenként `0` vagy 1–9 számjegy kezdő nulla nélkül. Opcionálisan ponttal elválasztott előzetes kiadási azonosítók követhetik ASCII-betűkből, számjegyekből és `-` jelekből. Build-metaadat-utótag nem megengedett. |
| `display_name` | Kötelező                     | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll.                                                                                                                                                                                                                       |
| `soc_class`    | Kötelező                     | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll.                                                                                                                                                                                                                       |
| `soc`          | Opcionális, alapból hiányzik | A profil bizonyítékain alapuló strukturált SoC-adatok. A mezőket lásd alább.                                                                                                                                                                                                            |
| `metadata`     | Kötelező                     | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `requires`     | Kötelező                     | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `match`        | Kötelező                     | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `platform`     | Kötelező                     | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `hardware`     | Kötelező                     | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `sensors`      | Opcionális, alapértéke `{}`  | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `identity`     | Opcionális, alapértéke `{}`  | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `input`        | Opcionális, alapértéke `{}`  | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `cpu`          | Opcionális, alapértéke `{}`  | Leképezés, a mezőket lásd alább.                                                                                                                                                                                                                                                        |
| `display`      | Opcionális, alapértéke `{}`  | A fizikai kijelző adatai. A mezőket lásd alább.                                                                                                                                                                                                                                         |
| `provisioning` | Kötelező                     | Beállítási szándékot leíró leképezés, a mezőket lásd alább.                                                                                                                                                                                                                             |

<a id="metadata-and-requires"></a>

### `metadata` és `requires`

| Mező                        | Megadás                        | Típus és ellenőrzés                                                                                                                                                                                                                                                                                                        |
| --------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Kötelező                       | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll.                                                                                                                                                                                                                                                          |
| `metadata.source`           | Opcionális, alapból hiányzik   | Abszolút HTTPS-URL, legfeljebb 500 karakter. A kiszolgálónév része nem lehet üres, felhasználói információt tartalmazó összetevője nem lehet.                                                                                                                                                                              |
| `metadata.links`            | Opcionális, alapértéke `[]`    | Legfeljebb nyolc, csak megjelenítésre szolgáló külső hivatkozás listája. A ha-paneld nem tölti be, nem tölti elő és nem használja őket a beállítások alkalmazásához. Az URL-eknek és a címkéknek egyedinek kell lenniük, és egyik hivatkozás sem ismételheti meg a `metadata.source` értékét.                              |
| `metadata.links[].label`    | Elemenként kötelező            | 1–48 karakteres megjelenítési címke, amely nem állhat csak üres helyekből, és nem tartalmazhat vezérlő- vagy Unicode-formázó karaktereket. A Profilok felülete a cél kiszolgálónevét elkülönített szövegrészben is megjeleníti.                                                                                            |
| `metadata.links[].url`      | Elemenként kötelező            | Abszolút HTTPS-URL, a `metadata.source` mezővel egyező 500 karakteres korláttal, kiszolgálónév-követelménnyel és a felhasználói információ tiltásával.                                                                                                                                                                     |
| `metadata.license`          | Kötelező                       | SPDX-formájú karakterlánc egy vagy több, 1–64 karakteres, a `[A-Za-z0-9][A-Za-z0-9.+-]*` mintára illeszkedő azonosítóval. Azonosítókat csak `AND` vagy `OR` választhat el. Zárójel, `WITH` és szabad szöveg nem megengedett.                                                                                               |
| `metadata.maturity`         | Opcionális, alapértéke `draft` | `draft`, `experimental` vagy `verified`.                                                                                                                                                                                                                                                                                   |
| `metadata.tested_firmware`  | Opcionális, alapértéke `[]`    | Legfeljebb 32, egyenként legfeljebb 120 karakteres, nem csak üres helyekből álló karakterlánc listája.                                                                                                                                                                                                                     |
| `metadata.limitations`      | Opcionális, alapértéke `[]`    | Legfeljebb 32, egyenként legfeljebb 500 karakteres, nem csak üres helyekből álló karakterlánc listája.                                                                                                                                                                                                                     |
| `requires.min_core_version` | Opcionális, alapból hiányzik   | Pontokkal tagolt kiadási verzió, legfeljebb 64 karakter. 1–4, egyenként 1–6 számjegyű tagból állhat, opcionális, ponttal tagolt ASCII-betűkből, számjegyekből és `-` jelekből álló előzetes kiadási utótaggal. A futó mag verziójának legalább ilyen újnak kell lennie az előzetes kiadások sorrendjét is figyelembe véve. |
| `requires.drivers`          | Kötelező                       | A mag illesztőprogram-azonosítóinak listája. Az ismeretlen azonosító hiba, és minden megadott képességhez szükséges illesztőprogramot fel kell sorolni. A máshol nem használt illesztőprogram figyelmeztetést eredményez.                                                                                                  |

### `soc`

A `soc_class` továbbra is a kötelező, tágabb családot jelölő mező. Az opcionális strukturált részben olyan adatok rögzíthetők, amelyeket az Android általában nem tud megbízhatóan megállapítani, például hogy egy névleg négymagos panel Cortex-A35 vagy Cortex-A55 magokat használ-e. Ezeket a panel kezelőfelülete és a kiadott 1.0 különálló <span lang="en">**Profile**</span> (Profil) oldala is megjelenítheti. A rövid, nyilvános `/diag` jelentés kihagyja őket. Csak nyilvános forrással vagy hardveres bizonyítékkal alátámasztott adatot adj meg, az ismeretlen mezőket hagyd el.

| Mező                           | Megadás                       | Típus és ellenőrzés                                                                                                                                                                    |
| ------------------------------ | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Kötelező, ha a `soc` szerepel | 1–100 karakteres, nem csak üres helyekből álló modellnév C0 és DEL vezérlőkarakterek nélkül.                                                                                           |
| `soc.introduced_year`          | Opcionális, alapból hiányzik  | 1970 és 2100 közötti egész szám. A SoC nyilvános bemutatásának évét add meg a panel megjelenési éve helyett.                                                                           |
| `soc.cpu_cores`                | Opcionális, alapértéke `[]`   | Legfeljebb nyolc architektúránkénti csoport és összesen legfeljebb 256 mag. Az üres lista azt jelenti, hogy a modell ismert, de a processzormagok felépítéséhez nincs elég bizonyíték. |
| `soc.cpu_cores[].architecture` | Elemenként kötelező           | 1–64 karakteres, nem csak üres helyekből álló magarchitektúra vezérlőkarakterek nélkül. Az architektúráknak a kis- és nagybetűtől függetlenül egyedinek kell lenniük.                  |
| `soc.cpu_cores[].count`        | Elemenként kötelező           | 1 és 128 közötti egész szám.                                                                                                                                                           |

### `match`

A `match.any` VAGY kapcsolat a csoportok között. Az egy csoporton belüli `all` lista ÉS kapcsolat a feltételek között, az egy feltételen belüli `values` lista pedig VAGY kapcsolat. Az összehasonlítás kis- és nagybetűérzékeny, és olyan buildadatokra vonatkozik, amelyeket a ha-paneld már kisbetűssé alakított.

| Mező                       | Megadás                         | Típus és ellenőrzés                                                                                                                                                                                                                                                            |
| -------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `match.priority`           | Kötelező                        | 0 és 1000 közötti egész szám. A találatot adó csoportok azonos prioritása esetén ez dönt a profilok között.                                                                                                                                                                    |
| `match.fallback`           | Kötelező                        | Logikai érték. A `true` csak a beépített `generic` azonosítójú profilhoz érvényes. Importált és közösségi profil nem lehet tartalék.                                                                                                                                           |
| `match.any`                | Kötelező                        | Legfeljebb 64 csoportobjektum listája. A nem tartalék profilhoz legalább egy csoport szükséges. A beépített Generic üres listát is használhat.                                                                                                                                 |
| `match.any[].priority`     | Kötelező                        | 0 és 1000 közötti egész szám. Az illesztési ág pontosságát jelzi, a profil prioritásánál előbb veszik figyelembe.                                                                                                                                                              |
| `match.any[].all`          | Kötelező                        | 1–8 feltételobjektum listája.                                                                                                                                                                                                                                                  |
| `match.any[].all[].field`  | Opcionális, alapértéke `model`  | `model`, `device`, `product_version` vagy `build_display`. Az 1.1-es panelalkalmazás elfogadja még: `lineage_device`, `system_device`, `smatek_show_navigationbar`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board`, `product`. |
| `match.any[].all[].op`     | Opcionális, alapértéke `equals` | `equals`, `starts_with` vagy `contains`. Az 1.1-es panelalkalmazás elfogadja még: `not_equals`. Az 1.1-ben egy csoportnak legalább egy olyan feltételt kell tartalmaznia, amely nem a `not_equals` műveletet használja.                                                        |
| `match.any[].all[].values` | Kötelező                        | 1–32 kisbetűs, nem csak üres helyekből álló karakterlánc listája. Egyenként legfeljebb 100 karakterből állhatnak, C0 és DEL vezérlőkarakter nélkül.                                                                                                                            |

<a id="platform-and-hardware"></a>

### `platform` és `hardware`

| Mező                                     | Megadás                           | Típus és ellenőrzés                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Kötelező                          | `none`, `android` vagy `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.app_can_su`                    | Kötelező                          | Logikai érték. Ha a `su_form` értéke `none`, akkor kötelezően `false`. Ha az alkalmazás elkülönített környezete miatt nem fér hozzá, `android` vagy `toolbox` forma mellett is megadható a `false` érték.                                                                                                                                                                                                                                                                                         |
| `platform.has_recents`                   | Opcionális, alapértéke `true`     | Logikai érték.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `platform.has_native_navbar`             | Opcionális, alapból hiányzik      | Hagyd el, ha a navigációs sáv láthatóságát a firmware vizsgálatával akarod megállapítani. A megadott `true` vagy `false` felülírja a vizsgálatot.                                                                                                                                                                                                                                                                                                                                                 |
| `platform.launcher.vendor_home_packages` | Opcionális, alapból üres          | Legfeljebb 8 különböző Android-csomagnév listája. Olyan gyártói alkalmazások, amelyek androidos kezdőképernyőként regisztráltak, de nem alkalmazáslisták, például a gyártó vezérlőalkalmazása. A navigációs sáv indítógombja átugorja ezeket, és ha nincs más megfelelő alkalmazás, a panel alkalmazásindítóját nyitja meg. Abban ezek továbbra is megjelennek alkalmazásként.                                                                                                                    |
| `hardware.led`                           | Kötelező                          | Az alábbi LED-mezőket tartalmazó leképezés.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.led.mechanism`                 | Kötelező                          | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` vagy `sysfs-daemon`. Ha a `platform.app_can_su` értéke `true`, a kizárólag háttérszolgáltatással használható mechanizmusok nem fogadhatók el.                                                                                                                                                                                                                                                                                         |
| `hardware.led.transfer`                  | Opcionális, alapértéke `identity` | Beépített átviteli görbét választ. Példák az `identity`, a `rk3576-four-bit`, a `perceptual`, a `gamma` és a mért `points`. A paramétereket a szolgáltatott sémában keresd.                                                                                                                                                                                                                                                                                                                       |
| `hardware.screen_off`                    | Kötelező                          | Beépített kijelzőkikapcsoló illesztőprogramot választ, például `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` vagy `vendor-rpc`. A jogosultság és a helyi ébresztés feltételei a kiválasztott útvonaltól függenek. Használd a szolgáltatott sémát, és ellenőrizd az útvonalat a hardveren.                                                                                                                                                       |
| `hardware.has_button_backlight`          | Opcionális, alapértéke `false`    | Logikai érték. Igaz értéknél a segédprogrammal működő, korlátozott gombháttérvilágítási képességet választja ki.                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.local_wake`                    | Opcionális, alapból hiányzik      | A `touch`, `proximity` és `button` értékekből álló, ismétlés nélküli lista. Azt adja meg, hogyan ébreszthető fel helyben a kikapcsolt kijelzőjű panel. A `touch` bármilyen érintést, a `proximity` a közelségérzékelő kalibrálása után egy kézmozdulatot, a `button` pedig egy fizikai gomb megnyomását jelenti. Ha nem ismert, hagyd el. Az üres lista azt jelzi, hogy a panelt csak a Home Assistant ébreszti fel. A Home Assistant mindig fel tudja ébreszteni, ezért nem szerepel a listában. |
| `hardware.zigbee_gateway_dir`            | Opcionális, alapból hiányzik      | Az engedélyezési listán szereplő pontos útvonal, `/vendor/bin/siliconlabs_host`. Más útvonal nem fogadható el.                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.relay_base`                    | Opcionális, alapból hiányzik      | Egy pontos útvonal az engedélyezési listáról, `/sys/class/relay`, `/sys/class/st_relay` vagy `/sys/class/strelay`. Az 1.1-es panelalkalmazás elfogadja még: `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                         |
| `hardware.relay_base_fallbacks`          | Opcionális, alapértéke `[]`       | Legfeljebb három útvonal ugyanarról a reléengedélyezési listáról. A bejegyzések nem ismétlődhetnek, és nem egyezhetnek a `relay_base` értékével.                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.button_led_gpio_base`          | Opcionális, alapból hiányzik      | 0 és 4092 közötti egész szám, egy négy GPIO-ból álló blokk első GPIO-ja.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.camera`                        | Opcionális, alapból hiányzik      | Háromállapotú logikai érték. Elhagyáskor az Android keres kamerát. A `true` akkor is megad egy kamerajelöltet, ha a keresés nem talál kamerát. A `false` letiltja a kamerát. A képrögzítéshez mindig csatolt képernyős jelzés kell, kikapcsolt kijelző mellett pedig működő LED-es jelzés is. Ha kikapcsolt kijelzőnél nincs jelzés, a kijelző kikapcsolásakor a képrögzítés leáll.                                                                                                               |
| `hardware.microphone`                    | Opcionális, alapból hiányzik      | A `true` igazolt mikrofont jelöl, a `false` letiltja. Ha hiányzik, az Android megkeresi a beépített mikrofont, és a rendszer a hallgatás megkezdése előtt ellenőrzi a hangrögzítést. A kamera jelenlététől független.                                                                                                                                                                                                                                                                             |
| `hardware.camera_lens_offset_px`         | Opcionális                        | Egész szám, az aktív kijelzőterület felső szélétől a kameralencse közepéig mért távolság képpontokban. A kamera használatát jelző fény a lencse köré rajzolt ív, ennek helyét szabályozza a mező. Ez a kereten mért távolság panelenként változhat. Ha nem mérted meg, hagyd el a mezőt, és a jelzőfény az alapértéket használja.                                                                                                                                                                 |
| `hardware.touch_click_gain`              | Opcionális, alapértéke `0.2`      | 0,05–1,0 közötti szám. Az érintéskor hallható visszajelzés hangerejét állítja olyan panelen, ahol a rendszer alapértékével a kattanás túl hangos vagy túl halk.                                                                                                                                                                                                                                                                                                                                   |

<a id="sensors-and-identity"></a>

### `sensors` és `identity`

| Mező                            | Megadás                               | Típus és ellenőrzés                                                                                                                                                                                                                   |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Opcionális, alapból hiányzik          | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll, és nem tartalmaz C0 vagy DEL vezérlőkaraktert. Jelenléte androidos közelségérzékelő használatát jelzi.                                                              |
| `sensors.proximity_gpio`        | Opcionális, alapból hiányzik          | 0 és 4095 közötti egész szám a támogatott, root jogosultságú bináris GPIO-útvonalhoz.                                                                                                                                                 |
| `sensors.light_technology`      | Opcionális, alapból hiányzik          | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll, és nem tartalmaz C0 vagy DEL vezérlőkaraktert. Jelenléte androidos környezetifény-érzékelő használatát jelzi.                                                       |
| `sensors.vi530x`                | Opcionális, alapértéke `false`        | Logikai érték. A segédprogrammal indított VI530x futásidőméréses távolságforrást teszi elérhetővé. Az indítás ioctl hívással történik, utána rendszeres lekérdezéssel érkeznek az értékek. Hitelesített segédprogram szükséges hozzá. |
| `sensors.cht8305`               | Opcionális, alapértéke `false`        | Logikai érték. A mag által pontosan támogatott, CHT8305-kompatibilis helyiségklíma-bemenetet engedélyezi a hitelesített segédprogramon keresztül.                                                                                     |
| `sensors.room_temp_offset_c`    | Opcionális, alapértéke `0.0`          | Véges szám −30 és 30 °C között, a határértékeket beleértve.                                                                                                                                                                           |
| `identity.manufacturer`         | Opcionális, alapból hiányzik          | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll, és nem tartalmaz C0 vagy DEL vezérlőkaraktert. Hiányában futásidőben állapítja meg a rendszer.                                                                      |
| `identity.model`                | Opcionális, alapból hiányzik          | 1–100 karakteres karakterlánc, amely nem csak üres helyekből áll, és nem tartalmaz C0 vagy DEL vezérlőkaraktert. Hiányában futásidőben állapítja meg a rendszer.                                                                      |
| `identity.model_label_strategy` | Opcionális, alapértéke `display-name` | `display-name` vagy `nspanel-product-version`.                                                                                                                                                                                        |

Egy tárolt, 2-es sémájú revízióban előfordulhat a `proximity_near_below`, a `proximity_near_raw`, a `proximity_far_raw` vagy a `proximity_graded_strategy` kulcs. A betöltő a visszavont kulcsokat csak visszafelé kompatibilitásból fogadja el. Betöltéskor figyelmen kívül hagyja, a profildokumentum szerializálásakor kihagyja őket. A változatlanul tárolt revízió exportálásakor az eredeti bájtok megmaradnak. A különálló `sensors.proximity_calibration` mező mérésen alapuló kalibrációs alapértékeket adhat az erre alkalmas élő érzékelőforrásokhoz. A futtatókörnyezet a normalizált értékek jelentése előtt ellenőrzi a forrást, és használhatja a vezetett beállítás során mentett kalibrációt.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` és `display`

| Mező                                | Megadás                                    | Típus és ellenőrzés                                                                                                                                                                                                                                 |
| ----------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Opcionális, alapértéke `[]`                | Legfeljebb 32 evdev-leképezés listája. Az ismétlődő `(sw, code)` párok akkor sem fogadhatók el, ha az eszközcsomópontjuk eltér. Az eltérő `device_name` értékű leképezések használhatják ugyanazt a párt.                                           |
| `input.evdev_buttons[].node`        | Kötelező, ha a `device_name` nincs megadva | A `/dev/input/eventN` mintára illeszkedő karakterlánc, ahol `N` 1–3 decimális számjegy. Más eszközútvonal nem fogadható el.                                                                                                                         |
| `input.evdev_buttons[].device_name` | Kötelező, ha a `node` nincs megadva        | Az Android beviteli eszközének pontos neve, legfeljebb 128 karakter. A billentyűk az Android `AccessibilityService` szolgáltatásán keresztül, a segédprogram nélkül érkeznek. Nem kombinálható a `node`, `grab: true` vagy `sw: true` beállítással. |
| `input.evdev_buttons[].code`        | Elemenként kötelező                        | 1 és 767 közötti egész Linux-bemeneti vagy kapcsolókód.                                                                                                                                                                                             |
| `input.evdev_buttons[].grab`        | Elemenként kötelező                        | Logikai érték. Igaz értéknél kizárólagos `EVIOCGRAB` műveletet kér.                                                                                                                                                                                 |
| `input.evdev_buttons[].event_type`  | Elemenként kötelező                        | Legfeljebb 64 karakteres, a `KEYCODE_[A-Z0-9_]+` mintára illeszkedő karakterlánc.                                                                                                                                                                   |
| `input.evdev_buttons[].sw`          | Opcionális, alapértéke `false`             | Logikai érték. Hamis értéknél `EV_KEY`, igaz értéknél `EV_SW` eseményt választ.                                                                                                                                                                     |
| `input.evdev_buttons[].release`     | Opcionális, alapértéke `false`             | Logikai érték. Igaz értéknél a billentyű felengedését is jelenti, az `event_type` értékével és az utána álló `_RELEASED` utótaggal.                                                                                                                 |
| `cpu.governors`                     | Opcionális, alapból hiányzik               | Leképezés, amelyben csak a `Performance`, `Efficiency` és `Auto` kulcsok szerepelhetnek. Minden érték 1–32 karakteres, az `[a-z][a-z0-9_-]*` mintára illeszkedő CPU-szabályozónév.                                                                  |
| `display.physical_ppi`              | Opcionális, alapból hiányzik               | 50 és 1000 közötti egész szám.                                                                                                                                                                                                                      |

### `provisioning`

| Mező                                          | Megadás                                                   | Típus és ellenőrzés                                                                                                                                                                                                                                       |
| --------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Visszavont, kompatibilitási mező                          | A régi értékeket elfogadja és figyelmen kívül hagyja. Ezek futásidőben nem adnak hozzáférési útvonalat.                                                                                                                                                   |
| `provisioning.software`                       | Opcionális, alapértéke `{}`                               | A magban meghatározott szoftverszabályokat tartalmazó leképezés.                                                                                                                                                                                          |
| `provisioning.software.webview.artifact`      | Opcionális, alapból hiányzik                              | A maghoz tartozó azonosító az alábbi táblázatból. A profil nem adhat meg URL-t, verziót vagy aláírói hash-értéket.                                                                                                                                        |
| `provisioning.software.companion.max_version` | Kötelező, ha a `provisioning.software.companion` szerepel | Pontokkal tagolt kiadási verzió a `requires.min_core_version` mezővel egyező szintaxissal és 64 karakteres korláttal.                                                                                                                                     |
| `provisioning.display.density`                | Opcionális, alapból hiányzik                              | 80–640 dpi közötti egész szám vagy az `nspanel-variant` nevesített stratégia.                                                                                                                                                                             |
| `provisioning.display.font_scale`             | Opcionális, alapból hiányzik                              | Véges szám 0,5 és 1,5 között, a határértékeket beleértve.                                                                                                                                                                                                 |
| `provisioning.packages`                       | Opcionális, alapértéke `[]`                               | A csomagok kívánt állapotát leíró objektumok listája, 0–128 elemmel.                                                                                                                                                                                      |
| `provisioning.packages[].package`             | Elemenként kötelező                                       | A `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+` mintára illeszkedő, egyedi androidos csomagnév.                                                                                                                                                               |
| `provisioning.packages[].desired_state`       | Opcionális, alapértéke `disabled`                         | `disabled`. A célállapotot írja le, végrehajtási hozzájárulást nem ad.                                                                                                                                                                                    |
| `provisioning.packages[].importance`          | Opcionális, alapértéke `optional`                         | `recommended` vagy `optional`. A fontosság csak a megjelenítést szabályozza, alapértelmezett alkalmazást soha nem jelent.                                                                                                                                 |
| `provisioning.packages[].tags`                | Opcionális, alapértéke `[]`                               | Legfeljebb nyolc címke listája. Mindegyik 1–24 karakterből áll, kisbetűs ASCII-betűvel kezdődik, utána csak kisbetű, számjegy vagy `-` állhat.                                                                                                            |
| `provisioning.packages[].note`                | Opcionális, alapértéke üres karakterlánc                  | Legfeljebb 500 karakterből álló karakterlánc. A megjegyzések kiegészítő magyarázatok, eljárásokat nem írnak elő.                                                                                                                                          |
| `provisioning.recipes`                        | Opcionális, alapértéke `[]`                               | Legfeljebb 32, a magban meghatározott eljárás kijelölése.                                                                                                                                                                                                 |
| `provisioning.recipes[].id`                   | Elemenként kötelező                                       | Egyedi, regisztrált azonosító. A 2-es séma az `nspanel-pro.watchdog-e2big-repair` és a `tpa10.vendor-stack-minimize` azonosítót ismeri. Az eljárás bejegyzései nem tartalmazhatnak argumentumokat, parancsokat, URL-eket vagy munkafolyamat-definíciókat. |

Az alábbi WebView-azonosítók a magba épített verziókra és a hozzájuk tartozó kompatibilitási adatokra mutatnak.

| Csomagazonosító       | A magban rögzített verzió                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ARM ABI-k `armeabi-v7a` és `arm64-v8a`, Android 8–9.           |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ARM ABI `armeabi-v7a`, Android 10 vagy újabb.                  |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ARM ABI-k `armeabi-v7a` és `arm64-v8a`, Android 10 vagy újabb. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ARM ABI `armeabi-v7a`, Android 10 vagy újabb.                  |

A WebView-csomag mezője olyan buildet választ, amelynek letöltési adatait, ellenőrzőösszegét, csomagnevét, verzióját és aláíróját a magba fordították. A Home Assistantból indított panelalkalmazás-frissítés kompatibilis WebView-t is telepíthet. Ha az a frissítés nem fejeződik be, a hozzá tartozó javítással próbálkozz újra. A profil importálása vagy aktiválása nem indít frissítést. Lásd [A WebView frissítése](/hu/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Feltételes illesztőprogram-követelmények

A kitöltött mezők által kiválasztott minden illesztőprogramnak szerepelnie kell a `requires.drivers` listában. A szolgáltatott illesztőprogram-katalógus megadja az egyes illesztőprogramok jogosultsági követelményeit. Számos androidos és gyártói szolgáltatáson át elérhető útvonal root jogosultság nélkül működik.

| Profilfeltétel                                                              | Szükséges illesztőprogram   |
| --------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` és `platform.app_can_su: true`                  | `access.android-su`         |
| `platform.su_form: toolbox` és `platform.app_can_su: true`                  | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                        | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                      | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                               | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                      | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                                      | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                           | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                       | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                             | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                       | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                         | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                           | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                             | `screen.accessibility-lock` |
| Szerepel a `hardware.zigbee_gateway_dir`                                    | `radio.siliconlabs-host`    |
| Szerepel a `hardware.relay_base`, vagy a `relay_base_fallbacks` nem üres    | `relay.sysfs`               |
| Szerepel a `hardware.button_led_gpio_base`                                  | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                       | `input.button-backlight`    |
| Szerepel a `sensors.proximity_technology` vagy a `sensors.light_technology` | `sensor.android`            |
| Szerepel a `sensors.proximity_gpio`                                         | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                     | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                      | `sensor.vi530x-daemon`      |
| Szerepel a `input.evdev_buttons[].node`                                     | `input.evdev`               |
| Szerepel a `input.evdev_buttons[].device_name`                              | `input.android-keys`        |
| Szerepel a `provisioning.software.webview`                                  | `update.webview`            |

<a id="syntax-and-storage-quotas"></a>

### Szintaktikai és tárhelykorlátok

| Hatókör                                 | Korlát                                                               |
| --------------------------------------- | -------------------------------------------------------------------- |
| Egy nyers YAML-revízió                  | 128 KiB UTF-8-bájt.                                                  |
| YAML-dokumentumok száma                 | Pontosan egy. Az üres bemenet érvénytelen.                           |
| YAML-aliasok                            | Nulla.                                                               |
| Egymásba ágyazás                        | Legfeljebb 20 gyűjteményszint.                                       |
| Az elemző munkája                       | Legfeljebb 20 000 elemzőesemény.                                     |
| Egy leképezés vagy lista                | Legfeljebb 512 bejegyzés a szűkebb mezőkorlátok alkalmazása előtt.   |
| Egy karakterlánc                        | Legfeljebb 16 384 karakter a szűkebb mezőkorlátok alkalmazása előtt. |
| A panel importált katalógusa            | Legfeljebb 128 revízió fogadható be.                                 |
| Egy importált profilazonosító a panelen | Legfeljebb 16 revízió fogadható be.                                  |
| Az importált YAML tárhelye a panelen    | Összesen legfeljebb 4 MiB.                                           |

<a id="requirements"></a>

## Követelmények

A profil megadja, hogy a mag milyen minimális működésére és mely beépített illesztőprogramokra van szüksége. Ha valamelyik követelmény nem érhető el, az ellenőrzés elutasítja a profilt. Ha egy követelmény nem érhető el, a ha-paneld adott buildje nem ismeri a kért mechanizmust. A sikertelen élő vizsgálat azt jelenti, hogy a mechanizmus benne van a magban, de ezen a panelen nem volt elérhető.

Elővigyázatosságból ne bővítsd a követelményeket. Egy nem használt, külön jogosultságot igénylő illesztőprogram megkövetelése nehezíti a profil futtatását és ellenőrzését, új képességet pedig nem ad.

<a id="match-rules"></a>

## Illesztési szabályok

Az illesztési szabályok kizárólag a ha-paneld által elérhetővé tett, nem változó `match.any[].all[].field` tényadatokra vonatkoznak. A `match.any` lista VAGY kapcsolat, egy csoport `all` listájának feltételei pedig ÉS kapcsolatban állnak. A feltételek az `equals`, `not_equals` (1.1), `starts_with` és `contains` műveleteket támogatják kisbetűs elvárt értékekkel. Reguláris kifejezések nem használhatók.

Minden csoport illesztési ágának `priority` értéke 0 és 1000 közötti. Az illeszkedő beépített profilok közül az nyer, amelyiknek legnagyobb a találatot adó csoportprioritása. Holtversenyben a profil szintű `match.priority` dönt. Ha ezek is megegyeznek, a rendszer biztonsági okból az általános Generic profilra vált. Pontos termékazonosítóhoz használj nagyobb csoportprioritást, tágabb kompatibilitási tartalékhoz kisebbet. Egy pusztán `px30`, `rk3326`, `rk3566` vagy `rk3576` értékre, illetve hasonlóan több termékben használt referencianévre illeszkedő szabály nem elég erős bizonyíték a hardverspecifikus vezérléshez.

Az illesztés profiljelöltet választ. A képességeket az illesztőprogramok a működés közbeni elérhetőségi vizsgálatokkal ellenőrzik. Ha a bizonyíték és a deklaráció eltér, az óvatosabb eredmény érvényesül.

<a id="named-model-strategies"></a>

## Nevesített modellstratégiák

A séma nem tartalmaz általános kifejezésnyelvet vagy tetszőleges feltételes módosítási részt. A nevesített stratégiák szűk körűek, és a mag határozza meg őket.

- Az `identity.model_label_strategy: nspanel-product-version` dekódolja az NSPanel-változatot és a firmware címkéjét.
- A `provisioning.display.density: nspanel-variant` a dokumentált 86P/120P képpontsűrűséget választja.
- Az alapértelmezett `display-name` és a rögzített egész értékek elkerülik ezeket az átalakításokat.

A `hardware.relay_base_fallbacks` korlátozott adatmező az ismert és támogatott reléosztály-átnevezésekhez. Kifejezést vagy tetszőleges útvonal keresését nem teszi lehetővé.

A stratégiák a sémában megnevezett, beépített, korlátozott átalakítások. A profil nem adhat hozzájuk szkripteket. Nem indíthatnak I/O-műveleteket és nem hívhatnak illesztőprogramokat. A szolgáltatott séma leírja a támogatott stratégiákat és bemeneteiket.

Készíts külön profilokat, ha a különbséget egyik nevesített stratégia sem fedi le, vagy ha a termékek eltérő beépített illesztőprogramokat, jogosultsági szinteket, helyreállítási elvárásokat vagy egymástól függetlenül karbantartott bizonyítékokat igényelnek.

<a id="capabilities-and-compiled-drivers"></a>

## Képességek és beépített illesztőprogramok

A képességdeklaráció hardveradatokat és szükség esetén egy illesztőprogram-azonosítót tartalmaz típusos paraméterekkel. Az azonosítók a ha-paneld-be fordított megvalósításokra utalnak. Az útvonalakat, tartományokat, eseménykódokat, csomagneveket és egyéb biztonságérzékeny bemeneteket az illesztőprogram ellenőrzi. A külön jogosultságot igénylő útvonalak a mag engedélyezési listáiról választhatók. A megtartott `provisioning.software.webview.artifact` metaadat a magba fordított és azzal együtt ellenőrzött URL-re, verzióra, csomag-ellenőrzőösszegre és aláírói hash-értékre mutat. A profil ezt a bizalmi alapot nem határozhatja újra. A tulajdonos által indított frissítés a csomag használata előtt ellenőrzi a telepített szolgáltatót és annak kompatibilitását. A profil nem adhat meg másik letöltést vagy bizalmi alapot.

A profilban nem adhatók meg az alábbiak.

- Parancsértelmező-parancsok vagy argumentumtömbök.
- A háttérben futó segédprogram parancsnevei.
- Tetszőleges fájlrendszer-olvasási vagy -írási műveletek.
- Natív függvénytárak, ioctl-számok vagy bináris adatblokkok.
- APK-URL-ek, aláírói hash-értékek vagy új frissítési csomagok.
- Hálózathoz, fájlrendszerhez, folyamatokhoz, reflexióhoz vagy órához hozzáférő végrehajtható kifejezések.
- Hitelesítő adatok, Home Assistant-tokenek vagy MQTT-beállítások.

A deklarált képesség csak jelölt mindaddig, amíg az illesztőprogram nem igazolja. A felületen és a diagnosztikában érdemes külön kezelni a **deklarált**, **elérhető**, **nem elérhető** és **hiányzó jogosultság** állapotot. A YAML önmagában nem bizonyíték.

<a id="compatibility-behaviour"></a>

## Kompatibilitási viselkedés

Kompatibilitási hiba esetén a ha-paneld inaktívként kezeli a hibás profilt, a panel indulása folytatódik.

- A dokumentumokhoz csak a `2`-es séma fogadható el. A tárolt, 1-es sémájú revíziók továbbra is listázhatók, exportálhatók és törölhetők, de nem aktiválhatók. Ha a kiválasztott revízió inkompatibilis, a rendszer egy kompatibilis, utolsó ismerten működő 2-es sémájú revízióra, illeszkedő beépített profilra vagy a beépített `generic.yaml` profilra tér vissza.
- Egy ismeretlen kötelező illesztőprogram vagy átalakítás megakadályozza az aktiválást.
- Az alkalmazás frissítése után a rendszer újra ellenőrzi a telepített helyi revíziókat.
- Az eredeti YAML és a tartalom hash-értéke az ellenőrzés és normalizálás után is azonosítható.
- Sikertelen aktiváláskor a rendszer visszatér az utolsó ismerten működő revízióhoz.
- Ha panelre szabott profil nem futtatható, a ha-paneld a beépített `generic.yaml` óvatos viselkedésével indul el. Ha ez a beépített tartalék hiányzik vagy sérült, a képességeket nem deklaráló vészmód elérhetően tartja a helyi kezelőfelületet, a panel hardverére vonatkozó állítások nélkül.

A tartalom hash-értéke és az esetleg külön közzétett aláírások különböző kérdésekre adnak választ. A panel natív aktiválási tranzakciójában a revízió hash-értéke pontosan azonosítja a mentett és kiválasztott YAML-t. Egy külső aláírás segíthet azonosítani a közzétevőt, de a profilbetöltő nem értelmezi jogosultságként. Egyik sem ad root jogosultságot, és egyik sem engedi az érvényesítés vagy a megerősítés megkerülését.

<a id="matching-precedence"></a>

## Az illesztés elsőbbségi sorrendje

A kiválasztási sorrend megakadályozza, hogy ismert terméken egy közösségi fájl magától aktívvá váljon.

1. Érvényes, kifejezett rendszergazdai választás, pontos beépített vagy helyi revízióhoz rögzítve.
2. Pontosan illeszkedő beépített profil automatikus kiválasztása.
3. Beépített kompatibilitási tartalék automatikus kiválasztása.
4. Generic.

A helyi és közösségi profilok illesztési szabályainak kiértékelése csak az előnézetet és az összehasonlítást szolgálja. Automatikus kiválasztásba soha nem kerülnek, így egy fájl importálása vagy mentése nem írhatja felül a beépített felismerést. Aktiválásukhoz mindig kifejezetten rögzíteni kell a kiválasztott revíziót.

<a id="compatibility-checklist-for-authors"></a>

## Kompatibilitási ellenőrzőlista szerzőknek

Egy új revízió megosztása előtt ellenőrizd a következőket.

- A `2`-es séma és minden mező átmegy az ellenőrzésen a fájlban támogatottként jelzett legrégebbi magverzióval.
- Ezen a verzión minden szükséges illesztőprogram elérhető.
- Pontos ujjlenyomatot tartalmazó tesztadat fedi le mindegyik támogatottként megjelölt modellt és firmware-családot.
- A majdnem egyező tesztadat nem illeszkedik másik, ugyanolyan SoC-t használó termékre.
- A nevesített stratégiák minden alkalmazható határát tesztelted közvetlenül az átmenet alatt, az átmenetnél és közvetlenül fölötte.
- Minden pontosan illeszkedő szabálycsoport ágprioritása nagyobb a tágabb tartalékénál, és ezt a profilok közötti ütközéseket vizsgáló tesztadatok igazolják.
- A profil opcionális hardver vagy szükséges jogosultság hiányában is működik, és nem akadályozza az indulást.
- Az előző aktív revízió továbbra is használható visszaállítási cél.
