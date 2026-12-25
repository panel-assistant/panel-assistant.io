---
title: Melyik panelt érdemes megvenni?
description: Mit ellenőrizzen fali panel vásárlása előtt, és mely paneleken fut a Panel Assistant a gyári firmware-rel?
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Olyan ARM-alapú fali panelt keressen, amelyen Android 8.0 vagy újabb verzió fut, és bekapcsolható a hibakeresés.** Egyes ismert márkák okoskijelzői zárolva vannak.

<a id="check-before-you-buy"></a>

## Mit ellenőrizzen vásárlás előtt?

1. **Keresse meg a [Támogatott a panelem?](/hu/install/supported-panels/) oldalon** bármelyik nevén. Nézze meg a hardveroldalán, melyik firmware-rel ellenőrizték. Egy későbbi frissítés megváltoztathatja, hogy mit enged a panel.
   - A **Tulajdonos által előkészített Android szükséges** csoportban szereplő panelekre a gyári firmware-rel nem telepíthető a Panel Assistant.
2. **Ellenőrizze, hogy a hirdetésben Android 8.0 vagy újabb verzió és ARM processzor szerepel-e.**
3. **Ha a panel nincs a listán, kérdezze meg az eladót a hibakeresésről.** Bekapcsolható az USB-s vagy a hálózati hibakeresés (ADB) azzal a firmware-rel, amellyel a panel érkezik?
   - A Fejlesztői beállítások megjelenése a Beállításokban önmagában kevés, mert a gyártó ettől még korlátozhatja a hibakeresést.
4. **Ellenőrizze a fali szerelődobozt.** A dobozok mérete (például 86 mm vagy 120 mm) országonként eltér. Ellenőrizze, hogy a panel hátulja belefér-e a dobozba.
5. **Ellenőrizze a tápellátást.** Ugyanabból a modellből készülhet hálózati, Etherneten keresztül táplált (PoE) és kisfeszültségű változat.
6. **Ha terhelést szeretne kapcsolni, ellenőrizze a relék névleges terhelhetőségét.** Az [NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) megadott értéke ohmos terhelésnél relénként 5 A, összesen 10 A.
   - Másféle terheléseknél kisebb határértékre lehet szükség. A relék működéséhez a panelt a villamos hálózatról kell táplálni.
7. **Az irányítópulthoz válasszon panelt.** Egy kis négyzetes képernyő néhány vezérlőhöz megfelelő. A 2 GB RAM korlátozza az erőforrás-igényes irányítópultok használatát.

Ha megérkezett a készülék, [készítse elő a panelt](/hu/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Panelek, amelyeken a Panel Assistant gyári firmware-rel is fut

A Panel Assistant az alábbi panelek mindegyikén futott. A hardveroldal ismerteti a [támogatási szinteket](/hu/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Beállítás gyári firmware-rel, dokumentált lépésekkel

| Panel                                                                                                                         | Támogatás                  | Mit ellenőrizzen először?                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Sonoff NSPanel Pro 86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/) és [120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/) | Teljes                     | Próbálja bekapcsolni a fejlesztői módot az eWeLink telefonos alkalmazásban. Ha nincs ilyen lehetőség, az [alternatív lépésekhez](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access) számítógép és USB-kábel kell.                    |
| [Tuya TPA10](/hu/hardware/panels/tuya/tpa10/)                                                                                 | Teljes                     | A hibakeresési hozzáférés és a böngészőmotor egyaránt a firmware verziójától függ. A hardveroldal felsorolja a bejelentett verziókat.                                                                                                      |
| [Shelly Wall Display X2i](/hu/hardware/panels/shelly/wall-display-x2i/)                                                       | Teljes                     | A fejlesztői mód feloldhatósága [a firmware-től függ](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). A relék USB-táplálás mellett nem működnek.                                                                   |
| [Meta Portal 10" (2nd gen)](/hu/hardware/panels/meta/portal-10-gen2/)                                                         | Előzetes                   | Olvassa el alább a Meta Portalra vonatkozó figyelmeztetést.                                                                                                                                                                                |
| [Smatek S9E](/hu/hardware/panels/smatek/s9e/)                                                                                 | Közösség által tesztelt    | Mindkét vizsgált builden induláskor be van kapcsolva a hálózati hibakeresés az 5555-ös porton. Ellenőrizze, melyik tápellátású változatot vásárolja (hálózati vagy PoE/DC).                                                                |
| [Electron WF2489T](/hu/hardware/panels/electron/wf2489t/), Apolosign WF2489T és ZHICAI SMT1019 néven is                       | Közösség által tesztelt    | A gyári V1.0A-n az Android 14 fejlesztői beállításai érhetők el. A szállítói V2.0-n az USB-hibakeresés és az 5555-ös porton elérhető hibakeresés már induláskor be van kapcsolva. A két build rootjog tekintetében eltér.                  |
| [Sunworld YC-SM55P](/hu/hardware/panels/sunworld/yc-sm55p/)                                                                   | Közösség által tesztelt    | A vizsgált Android 14-es builden az USB-hibakeresés és az 5555-ös porton elérhető hibakeresés már induláskor be van kapcsolva. Ellenőrizze, melyik változatot vásárolja. A hirdetésekben Android 11-es és 13-as változatok is szerepelnek. |
| [Sonoff NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Csak tulajdonosi beszámoló | A vizsgált 4.8.0–4.9.6 firmware-verziókon ugyanazok a lépések az eWeLink fejlesztői módjának bekapcsolásához. A tulajdonosok két készüléken számoltak be a működéséről. Az egyiken 4.6.0-s, a másikon 4.7.0-s firmware fut.                |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Működik, de az első lépés még nincs dokumentálva

Kérdezze meg az eladót, hogyan kapcsolható be az USB-hibakeresés a panellel szállított firmware-en, és hogy az USB-port adatátvitelre is alkalmas-e.

| Panel                                                                                     | Támogatás                  | Mit ellenőrizzen először?                                                                          |
| ----------------------------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/hu/hardware/panels/electron/wf1589t/)                                 | Teljes                     | A hibakeresés bekapcsolását. Minden további lépés dokumentálva van.                                |
| [Electron SMT156](/hu/hardware/panels/electron/smt156/)                                   | Közösség által tesztelt    | A hibakeresés bekapcsolását.                                                                       |
| [Portworld YC-SM10P](/hu/hardware/panels/portworld/yc-sm10p/), Sunworld YC-SM10P néven is | Közösség által tesztelt    | Ezen a néven két változatot árulnak. A beszámolók az RK3566-os, Android 11-es változatról szólnak. |
| [Electron SMT97T](/hu/hardware/panels/electron/smt97t/)                                   | Csak tulajdonosi beszámoló | Egy tulajdonos beszámolója.                                                                        |

<a id="think-twice-about-these"></a>

## Ezek vásárlását jól gondolja meg

- **4 hüvelykes Tuya panelek.** Az azonos külsejű linuxos változatokon nem futtathatók Android-alkalmazások. A konkrét hirdetésben ellenőrizze, hogy Android 8.1 vagy újabb verzió, PX30, legalább 1 GB RAM és legalább 8 GB tárhely szerepel-e.
  - Az androidos változatok közé tartozik a [Tuya T6E](/hu/hardware/panels/tuya/t6e/), a [Smatek S6E](/hu/hardware/panels/smatek/s6e/) és a Sznaner 86M. A Panel Assistant működését még egyiken sem erősítették meg.
  - Kerülje a linuxos `TPP01-Z` és Smatek `P6EL` modelleket (RK3308, 256 MB RAM, 256 MB tárhely).
- **Zárolt okoskijelzők.** Az [Aqara Panel Hub S1 Plus](/hu/hardware/panels/aqara/panel-hub-s1-plus/), a Fire OS-t futtató [Echo Show](/hu/hardware/panels/amazon/echo-show-5-gen2/) és a [Lenovo ThinkSmart View](/hu/hardware/panels/lenovo/thinksmart-view/) esetében a tulajdonosnak kell előkészítenie az Androidot.
- **A [Meta Portalon](/hu/hardware/panels/meta/) folyamatosan bejelentkezve kell maradni egy Meta-fiókkal.** A hibakeresés minden újraindításkor kikapcsol. A panelalkalmazás **USB-s ADB bekapcsolva tartása** beállítása újra bekapcsolhatja az USB-hibakeresést, a hálózati hibakeresést viszont nem.
  - A Meta nem tesz közzé módszert a frissítés visszavonására, ezért ha teheti, [a beállításkor utasítsa el a letöltést](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb).
- **Pénztári terminálok (EPOS).** Úgy nézhetnek ki, mint a fali panelek, de szinte biztosan zárolva vannak, és ezeken a legkisebb az esély arra, hogy futni fog a Panel Assistant.
- **Android 8-as és 9-es panelek.** A böngészőmotorjuk legfeljebb a Chromium 138-ig frissíthető, amely már nem kap biztonsági javításokat. A Portal 10" (2nd gen) modellen is Chromium 138 fut, és csak a Meta frissítheti.
- **Táblagépek.** Nem javasoljuk a táblagép falra szerelését. Az éveken át töltőn hagyott lítiumakkumulátor tűzveszélyt jelenthet.

<a id="common-worries"></a>

## Gyakori aggályok

- **Üres az irányítópult, vagy „A böngésző nem támogatott” üzenet jelenik meg.** Ezt általában a rendszer elavult WebView-verziója okozza. A támogatott paneleken a Panel Assistant a beállítás során ellenőrzött WebView-t tud telepíteni. Sok más modellen [saját maga is frissítheti](/hu/hardware/guides/update-the-webview/).
- **A modell nincs a listán.** A Panel Assistant ilyen panelen is fut, ha teljesülnek [a követelmények](/hu/install/supported-panels/#what-a-panel-needs).
- **Rootjog.** A telepítéshez nincs rá szükség. Egyes modelleken [néhány kiegészítő funkcióhoz](/hu/hardware/guides/root-access/) viszont igen.
