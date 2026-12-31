---
title: Shelly Wall Display X2i
description: Állítsd be a Shelly Wall Display X2i panelt a Panel Assistanttal, és nézd meg, mi működik ezen a 6,9 hüvelykes, Android 11-et futtató panelen.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 hüvelyk, 1440 × 720
support: Teljes
root: 'Nem kell rootjog; a beállításhoz USB-hibakeresés szükséges, amelynek feloldása firmware-függő'
webview_ships_with: 'Chromium 131.0.6778.200 a 2.5.4-es firmware-en'
webview_can_reach: 'Chromium 131 – a 2.8.5 előtti mérések szerint csak gyártói szolgáltató; újabb Shelly-aláírású szolgáltató nem volt elérhető. A 2.8.5-től a tulajdonos választhat WebView-t, de a szolgáltatókat ezen az X2i-n nem ellenőriztük. A Chromium 131 már nem kap biztonsági javításokat a Chromium fejlesztőitől'
released: '2025-12 (becsült)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Egyelőre ne frissítsd az X2i panelt a 2.8.6-os vagy újabb firmware-re.** A 2.8.6-os és a 2.8.7-es verzióban a Panel Assistant helyét a Shelly saját kezdőképernyő-alkalmazása, az alkalmazásindító veszi át. Ezeket a frissítéseket a Beállításokból nem lehet visszavonni, az X2i pedig elutasítja a régebbi verziók telepítését.

Lásd a [firmware-rel kapcsolatos figyelmeztetést](/hu/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## A Panel Assistant telepítése

1. [Oldd fel a fejlesztői módot](#unlocking-developer-mode), és kapcsold be az USB-hibakeresést. Ha asztalon állítod be a panelt, a 2. lépésben használt USB-kábel biztosíthatja a tápellátást, így nincs szükség hálózati áramra.
2. Csatlakoztasd a panelt a számítógéphez adatátvitelre alkalmas **USB-A–USB-C** kábellel. Az USB-C–USB-C kábel nem működik.
3. Indítsd el az [USB-s telepítőt](/hu/install/install-over-usb/) a Home Assistantból. Ha a panel a számítógép kulcsának elfogadását kéri, fogadd el.
4. Csatlakozz a Wi-Fi-hez, amikor a telepítő megnyitja a panelen a Wi-Fi-beállításokat. Ha nem nyitja meg őket, vagy kihagyod ezt a lépést, később használd a panelen a **Hálózati beállítások** menüpontot.
5. Ha a panel kezdőalkalmazás kiválasztását kéri, kövesd a képernyőn megjelenő utasítást.
6. Végezd el a beállítás során kért kézmozdulatokat. Ezekből tanulja meg a panel felismerni, ha valaki a közelében van.

Ha a telepítő nem találja a panelt, [próbálj ki egy másik kábelt](/hu/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Az 1.0-s verziótól a Panel Assistant beállítja a kijelző- és szövegméretet. Kikapcsolja a minden alkalmazás fölött megjelenő kis Shelly-vezérlőt is.

A Shelly saját alkalmazásának megnyitásához jelenítsd meg a navigációs sávot, és a **Konfigurálás** oldalon hagyd az **Indítóalkalmazás** beállítást automatikus módban. Ezután nyisd meg az **Alkalmazásindítót**, és válaszd ki a Shelly alkalmazását, ha szerepel a listában.

<a id="unlocking-developer-mode"></a>

## A fejlesztői mód feloldása

Ez a rejtett feloldási mód a korábbi firmware-verziókon, köztük a 2.5.4-en is működött. Egy [tulajdonos beszámolója szerint a 2.8.4-en már nem működik](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Nyisd meg a **Beállítások → Általános → Az eszköz névjegye** oldalt.
2. Érintsd meg a következő két sor jobb oldalán látható **értékeket** az alábbi sorrendben. Egyenletes ütemben érints, mert néhány másodperc tétlenség után a képernyő visszatér a kezdőnézethez.

   > **Firmware-verzió:**, **Hardverrevízió:**, **Firmware-verzió:**, **Firmware-verzió:**, **Hardverrevízió:**, **Firmware-verzió:**, **Hardverrevízió:**, **Hardverrevízió:**

   ![Az X2i „Az eszköz névjegye” képernyője. A Hardverinformációk kártyán a sorozatszám, az eszközazonosító, a numerikus eszközazonosító és a hardverrevízió látható. Az első három érték ezen a képen ki van takarva. Az alatta lévő Szoftverinformációk kártyán a firmware verziója és dátuma, a WebView és a WebView verziója szerepel. A felső kártya Hardverrevízió és az alsó kártya Firmware-verzió sorában a jobb oldali értéket folytonos, a bal oldali feliratot szaggatott vonal keretezi. A kártyák alatt az összeomlási jelentések kapcsolója és a Frissítés keresése gomb látható.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Ha semmi sem nyílik meg, ismételd meg ugyanezt a sorozatot a szaggatott vonallal keretezett két **feliraton**.
4. Kapcsold be az USB-hibakeresést a Beállításokban most már elérhető **Fejlesztői beállítások** menüpontban.

Ha a feloldás nem működik, kérd el a Shellytől a pontos modelledhez és firmware-verziódhoz tartozó eljárást a fejlesztői mód feloldásához. Nem ismerünk olyan módszert, amellyel számítógép nélkül bekapcsolható a hálózati ADB, ezért az első telepítéshez USB szükséges.

<a id="screen-off-and-waking"></a>

## A képernyő kikapcsolása és ébresztése

A Panel Assistant 1.0-s verziójától a panelalkalmazás rootjog nélkül is teljesen kikapcsolhatja a háttérvilágítást. A képernyőt így ébresztheted fel:

- **Érintés:** érintsd meg egyszer a képernyőt.
- **Közeledés:** legyints a panel előtt, vagy lépj közelebb hozzá. Ehhez el kell végezned a beállítás során kért kézmozdulatokat.
- **Home Assistant:** kapcsold be a képernyőt kézzel vagy automatizálással.

Az 1.1.0-rc2 verziótól, ha a Shelly jelszóvédelme be van kapcsolva, a panel ehelyett az Android képernyő-kikapcsolási időkorlátját vagy képernyőzárát használja. Ha egyik sem működik, csak a képernyő fényerejét tudja csökkenteni.

Beállított Shelly-jelszó mellett a szimulált érintés nem ébresztette fel a panelünket. Valódi érintéssel nem teszteltük. A jelszó eltávolítása után a Home Assistant visszakapcsolta a képernyőt.

<a id="relays"></a>

## Relék

A panelalkalmazás 1.0.1-es verziójától a Panel Assistant rootjog nélkül is kapcsolhatja a tápellátást biztosító alapegység reléit. A kapcsolás az általunk tesztelt X2i-n működött. A vezérlők akkor jelennek meg a Home Assistantban, ha a panel profilja és firmware-e támogatja őket.

- **USB-táplálás mellett a panel reléi nem működnek.** Az alapegységen keresztül hálózati áramot kell kapniuk.
- A Shelly firmware-ének frissítése letilthatja a relévezérlést.
- Az 1.1.0-rc2 verziótól az SW kapocsra kötött nyomógomb a Home Assistant nélkül is be- vagy kikapcsolja az 1. relét. A Shelly 2.8.6-os vagy újabb firmware-ével ez csak bekapcsolt képernyő mellett működik. Ezt a funkciót nem lehet kikapcsolni.

<a id="what-this-panel-does-not-have"></a>

## Mi hiányzik erről a panelről?

- **Legutóbbi alkalmazások:** a firmware-ben nincs feladatváltó.
- **Hardver:** nincs kamera, hőmérséklet- vagy páratartalom-érzékelő, sem fizikai gomb.
- **Rootjog:** a gyári firmware nem kínál támogatott módot a megszerzésére. A panelalkalmazásból végzett újraindításhoz rootjog kell.

Az akadálymentesítési szolgáltatáson keresztül a képernyőképek készítése és a távoli érintések rootjog nélkül is működhetnek. A távoli érintések a biztonsági beállításaidtól is függenek.

A közösség által kidolgozott rooteljárás módosítja a rendszerindítási partíciót, és nincs ellenőrzött lemezképünk a visszaállításához. Soha ne írd felül a `security` vagy a `trust` partíciót egy másik készülékről származó tartalommal. Mielőtt bármelyik partíciót lemásolnád, olvasd el a [firmware biztonsági mentésére vonatkozó Shelly-megjegyzéseket](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware: miért számít a gyári verzió?

Ezek az eredmények egyetlen X2i-ről származnak, amely gyárilag a 2.5.4-es verzióval érkezett.

| Firmware                | Mit tapasztaltunk ezen a panelen                                                                                                                                                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                   | Nincs eszköztulajdonos vagy eszközadminisztrátor                                                                                                                                                                                              |
| 2.7.4                   | A Shelly alkalmazásindítója átveszi az Android „eszköztulajdonos” szerepét, és többé nem tiltható le. Más alkalmazásokat nem korlátozott. A Panel Assistant maradt a kezdőképernyő, és tovább futott                                          |
| 2.8.2                   | A Home Assistanton keresztül végzett alkalmazásfrissítés megőrizte a beállításokat és a kezdőképernyőt                                                                                                                                        |
| 2.8.3                   | A hálózaton keresztüli új telepítés sikeresen befejeződött. Ezen a verzión nem teszteltük a Home Assistanton keresztüli alkalmazásfrissítést                                                                                                  |
| 2.8.2 és 2.8.3          | Működött a beállítások visszaállítása, újraindítás után megmaradt a fényerő, és a képernyőt is ki lehetett kapcsolni (Shelly-jelszó nélkül). A visszaállítás kihagyja az indítóhang elnémítására és a hálózati ADB-re vonatkozó beállításokat |
| 2.8.4 és 2.8.5          | Részben teszteltük. Lásd a [termékcsalád oldalát](/hu/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                                             |
| 2.8.5 biztonsági csomag | A külön letölthető biztonsági csomag hatására a panel a számítógép kulcsának képernyőn történő elfogadását kérte. A szokásos 2.8.5-ös frissítésnél erre nem volt szükség                                                                      |

A 2.8.2-es és 2.8.3-as verzión nem teszteltük a valódi ujjal történő ébresztést, és nem végeztünk méréseket a közelség- és fényérzékelővel.

A 2.8.0-s firmware-től a 2.8.5-ösig elérhető az **Összes frissítés eltávolítása** lehetőség, amely visszaállítja a Shelly alkalmazásának gyári verzióját. **Ha a panel gyárilag a 2.6.2-esnél régebbi firmware-rel érkezett, ez a művelet a gyári alapbeállításokat is visszaállítja.** Nem ellenőriztük, hogy a Panel Assistant megmarad-e a művelet után.

Először készíts külön biztonsági mentést a Panel Assistant és a Shelly beállításairól. Egyik sem teljes Android-mentés. Ezután olvasd el a [helyreállítási megjegyzéseket](/hu/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Műszaki adatok

A firmware kódneve **Jenna**, frissítési ága **WallDisplayV2**. A panel használhatja a Shelly beépített AppStore-ját.

|            |                                                                                                                                                                                                                                                                                                                                         |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | A Shelly specifikációja szerint RK3326-S; a chip saját adatai szerint az RK3326 családba tartozik, és négy Cortex-A35 magja van                                                                                                                                                                                                         |
| Kijelző    | **1440×720**, 6,9 hüvelyk, 240 dpi                                                                                                                                                                                                                                                                                                      |
| Android    | 11 (API 30), arm64-v8a, `user` build                                                                                                                                                                                                                                                                                                    |
| WebView    | A gyári 2.5.4-es firmware-en Chromium **131.0.6778.200**, a Panel Assistant által megkövetelt minimum fölött. A 2.8.5 előtt csak a gyártó szolgáltatója volt elérhető. A 2.8.5-ös firmware-től választható a WebView, de ezt ezen az X2i-n nem ellenőriztük. A Chromium 131 már nem kap biztonsági javításokat a Chromium fejlesztőitől |
| Érzékelők  | Közelség- és környezetifény-érzékelő (Sensortek STK3A5x), egyikhez sem kell engedély                                                                                                                                                                                                                                                    |
| Mikrofon   | Beépített. A hangvezérlés a panel közelében működik, de a szoba túloldaláról gyenge a vétel                                                                                                                                                                                                                                             |
| Hangszóró  | Beépített                                                                                                                                                                                                                                                                                                                               |
| Relé       | Cserélhető alapegység, alapkivitelben 1 kimenettel, választható 2 kimenetes alapegységgel                                                                                                                                                                                                                                               |
| Megjelenés | Európában 2025. december 22. körül (becslés, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                                  |

Forrás: [Shelly Wall Display X2i tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
