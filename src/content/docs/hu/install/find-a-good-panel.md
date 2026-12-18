---
title: Jó panel keresése
description: Vásárlási útmutató azoknak, akiknek még nincs fali paneljük. Tudja meg, miért éri meg gyakran inkább egy kevésbé ismert gyártó paneljét választani egy nagy márka okoskijelzője helyett, mely aggályok jogosak, és mit érdemes ellenőrizni fizetés előtt.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**A mindennapokban gyakran egy olyan gyártó paneljét a legegyszerűbb használni, amelynek még a nevét sem hallotta.** A hirdetés szűkszavú, ugyanazt a készüléket több márkanéven árulják, és rendszerint dokumentáció sem jár hozzá. Viszont falra készült, és gyakran hagyományos Android fut rajta, amelyen gyárilag elérhető a Panel Assistant telepítéséhez szükséges hibakeresés.

Egy ismert márka okoskijelzőjénél fordított a helyzet. A hardver jó minőségű, a szoftvert viszont úgy tervezték, hogy a készülék a gyártó saját rendszeréhez kötődjön. Egyes modellekhez feltételekkel lehet hozzáférni. Másokon a Panel Assistant egyáltalán nem fut a gyári firmware-rel.

<a id="two-kinds-of-panel"></a>

## Kétféle panel

|                | Kevésbé ismert gyártó panelje                                                                                                                                                                                         | Ismert márka okoskijelzője                                                                                                                                                                                                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Vásárlás előtt | Kevés az információ. A [hardveroldalakon](/hu/hardware/) leírjuk, mi van az általunk ismert panelekben, és milyen [egyéb néven](/hu/install/supported-panels/#paneltámogatás-és-tulajdonosi-beszámolók) árulják őket. | A gyártótól és a tesztekből bőven lehet tájékozódni.                                                                                                                                                                                                                                                   |
| Telepítés      | A [Panel kiválasztása](/hu/install/supported-panels/) oldalon szereplő panelek többségére a gyári firmware-rel is telepíthető a Panel Assistant.                                                                      | Az [Aqara Panel Hub S1 Plus](/hu/hardware/panels/aqara/panel-hub-s1-plus/), a Fire OS-t futtató [Echo Show](/hu/hardware/panels/amazon/echo-show-5-gen2/) és a [Lenovo ThinkSmart View](/hu/hardware/panels/lenovo/thinksmart-view/) zárolva érkezik. A tulajdonosnak kell előkészítenie az Androidot. |
| Feltételek     | Telepítés után a gyártó nem szab feltételeket.                                                                                                                                                                        | A [Meta Portalra](/hu/hardware/panels/meta/) telepíthető a Panel Assistant, de ehhez folyamatosan bejelentkezve kell maradni egy Meta-fiókkal, és a hibakeresési kapcsolat minden újraindításkor megszűnik.                                                                                            |
| Mire készült?  | Falra, fali szerelődobozba. Egyes modelleken relék, LED-ek, gombok és környezeti érzékelők is vannak.                                                                                                                 | Asztalra, a gyártó asszisztensével és videóhívásokhoz.                                                                                                                                                                                                                                                 |
| Böngészőmotor  | Gyakran már érkezéskor régi verziójú. Sok modellen [frissíthető](/hu/hardware/guides/update-the-webview/).                                                                                                            | A gyártótól függ. A 10 hüvelykes, második generációs Portalon Chromium 138 fut, amely már nem kap biztonsági javításokat.                                                                                                                                                                              |
| Hol kapható?   | Újonnan, online piacterek kereskedőitől.                                                                                                                                                                              | Gyakran csak használtan. A Meta 2022-ben leállította a Portal értékesítését.                                                                                                                                                                                                                           |

<a id="panels-that-run-on-their-own-firmware"></a>

## Panelek, amelyeken működik a gyári firmware-rel

A Panel Assistant az alábbi panelek mindegyikén futott a gyártó saját firmware-ével. A csoportosítás alapja, hogy az adott hardveroldal leírja-e az első lépést, a hibakeresés bekapcsolását. A támogatási szint megegyezik a [hardveroldalakon](/hu/hardware/#panels) szereplő besorolással.

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Beállítás gyári firmware-rel, dokumentált lépésekkel

| Panel                                                                                                                         | Támogatás                  | Mit ellenőrizzen először?                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/) és [120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/) | Teljes                     | Az 1.4-es és újabb firmware-ek beállításaiból kivették a fejlesztői módot. A [verziótáblázat](/hu/hardware/panels/sonoff/#firmware-quirks-by-version) megmutatja, mit engednek az egyes verziók.                                                      |
| [Tuya TPA10](/hu/hardware/panels/tuya/tpa10/)                                                                                 | Teljes                     | A hibakeresési hozzáférés és a böngészőmotor egyaránt a firmware verziójától függ. A hardveroldal felsorolja a tulajdonosok által jelentett verziókat.                                                                                                |
| [Shelly Wall Display X2i](/hu/hardware/panels/shelly/wall-display-x2i/)                                                       | Teljes                     | A fejlesztői mód feloldhatósága [a firmware-től függ](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                                                         |
| [Meta Portal 10 hüvelyk (2. generáció)](/hu/hardware/panels/meta/portal-10-gen2/)                                             | Előzetes                   | Bejelentkezve kell maradni egy Meta-fiókkal, és a hibakeresést minden újraindítás után újra be kell kapcsolni. Lásd a [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) szakaszt.                                             |
| [Smatek S9E](/hu/hardware/panels/smatek/s9e/)                                                                                 | Közösség által tesztelt    | Mindkét vizsgált builden induláskor be van kapcsolva a hálózati hibakeresés az 5555-ös porton. Ellenőrizze, melyik tápellátású változatot vásárolja (hálózati vagy PoE/DC).                                                                           |
| [Electron WF2489T](/hu/hardware/panels/electron/wf2489t/), Apolosign WF2489T és ZHICAI SMT1019 néven is                       | Közösség által tesztelt    | A gyári V1.0A-n az Android 14 szabványos fejlesztői beállításai érhetők el. A szállítói V2.0-n az USB-hibakeresés és az 5555-ös porton elérhető hibakeresés már induláskor be van kapcsolva. A gyári és a szállítói build rootjog tekintetében eltér. |
| [Sunworld YC-SM55P](/hu/hardware/panels/sunworld/yc-sm55p/)                                                                   | Közösség által tesztelt    | A vizsgált Android 14-es builden az USB-hibakeresés és az 5555-ös porton elérhető hibakeresés már induláskor be van kapcsolva. A hirdetésekben Android 11-es és 13-as változatok is szerepelnek. Ellenőrizze, melyik változatot vásárolja.            |
| [Sonoff NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Csak tulajdonosi beszámoló | A vizsgált 4.8.0–4.9.6 firmware-verziókon ugyanazok a lépések az eWeLink fejlesztői módjának bekapcsolásához. A készülékeken tapasztalt működésről továbbra is két, 4.6.0-s és 4.7.0-s verziójú tulajdonosi példányról van beszámoló.                 |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Működik, de az első lépés még nincs dokumentálva

Kérdezze meg az eladót, hogyan kapcsolható be az USB-hibakeresés a panel gyári firmware-én, és ellenőrizze, hogy az USB-port adatátvitelre is alkalmas-e.

| Panel                                                                                     | Támogatás                  | Mit ellenőrizzen először?                                                                          |
| ----------------------------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/hu/hardware/panels/electron/wf1589t/)                                 | Teljes                     | A hibakeresés bekapcsolását. Minden további lépés dokumentálva van.                                |
| [Electron SMT156](/hu/hardware/panels/electron/smt156/)                                   | Közösség által tesztelt    | A hibakeresés bekapcsolását.                                                                       |
| [Portworld YC-SM10P](/hu/hardware/panels/portworld/yc-sm10p/), Sunworld YC-SM10P néven is | Közösség által tesztelt    | Ezen a néven két változatot árulnak. A beszámolók az RK3566-os, Android 11-es változatról szólnak. |
| [Electron SMT97T](/hu/hardware/panels/electron/smt97t/)                                   | Csak tulajdonosi beszámoló | Egy tulajdonos beszámolója.                                                                        |

<a id="where-you-live"></a>

## Ami lakóhelytől függ

Három dolog függ attól, hol él.

- **Fali szerelődoboz.** A dobozok mérete országonként eltér. A [Sonoff NSPanel Pro](/hu/hardware/panels/sonoff/) két változata, a 86P és a 120P, a 86 mm-es és a 120 mm-es dobozról kapta a nevét. Az [NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) az EU-s 86 mm-es dobozhoz készült. Ellenőrizze, hogy a panel hátulja belefér-e a dobozba.
- **Tápellátás és relék.** Ugyanabból a modellből készülhet hálózati, Etherneten keresztül táplált és kisfeszültségű változat. A [Smatek S9E](/hu/hardware/panels/smatek/s9e/) 100–240 V váltakozó feszültségről, az S9PE-NZ pedig PoE-ról vagy 9–24 V egyenfeszültségről működik. Ellenőrizze a relék névleges terhelhetőségét a kapcsolni kívánt terheléshez. Az NSPanel Pro Gen2 86 megadott értéke ohmos terhelésnél relénként 5 A, összesen 10 A. Másféle terheléseknél kisebb határértékre lehet szükség. A relék működéséhez a panelt a villamos hálózatról kell táplálni. A [Shelly Wall Display X2i](/hu/hardware/panels/shelly/wall-display-x2i/) reléi USB-táplálás mellett nem működnek.
- **A hirdetésben szereplő név.** Az [Aqara Panel Hub S1 Plus](/hu/hardware/panels/aqara/panel-hub-s1-plus/) Európában, az Egyesült Államokban, Ausztráliában és Koreában az egyik modellazonosítóval, Kínában egy másikkal kapható. A [Tuya T6E](/hu/hardware/panels/tuya/t6e/) Smatek, Zemismart, Avatto és MOES néven is kapható. A [Panel kiválasztása](/hu/install/supported-panels/) oldalon minden ismert név megtalálható. Mindegyik ugyanarra az oldalra mutat az adott hardverhez.

<a id="what-about-a-tablet"></a>

## Mi a helyzet a táblagépekkel?

Továbbra sem javasoljuk a táblagép falra szerelését. A tápkábelt oda kell vezetni, és nehéz elrejteni. Az akkumulátor éveken át a töltőn marad, a lítiumakkumulátor pedig tűzveszélyt jelenthet. Egy régi táblagép olcsó megoldásnak tűnik, de gyakran már nem kap biztonsági frissítéseket, és nehezen boldogul egy korszerű irányítópulttal. A fali panel beleillik a szerelődobozba, a falból kapja az áramot, nincs benne töltendő akkumulátor, és rendezett a megjelenése.

<a id="the-fears-honestly"></a>

## Mely aggályok jogosak?

A legtöbb rossz tapasztalat néhány problémára vezethető vissza. Néhány még valós gond, a többségükre azonban már van megoldás.

<a id="real-so-check-before-you-buy"></a>

### Valós kockázatok, amelyeket vásárlás előtt ellenőrizzen

- **Egyes 4 hüvelykes Tuya panelek ugyanúgy néznek ki, de Linuxot futtatnak.** A „4-inch Tuya Smart Control Panel” hirdetésekben keverednek az Android 8.1-es Rockchip PX30-as panelek (például [Tuya T6E](/hu/hardware/panels/tuya/t6e/), [Smatek S6E](/hu/hardware/panels/smatek/s6e/), illetve Sznaner 86M, FX és F7, 1–2 GB RAM-mal és 8 GB eMMC-vel) az azonos külsejű Rockchip RK3308-as `TPP01-Z` és Smatek `P6EL` Linux-változatokkal (256 MB RAM, 256 MB SPI NAND, Linux 5.10). A Panel Assistant csak az Android 8.1-es PX30-as paneleken fut. Az RK3308-as linuxos `TPP01-Z` készülékek nem futtatnak Android-alkalmazásokat. Megrendelés előtt a konkrét hirdetésben ellenőrizd az Android 8.1-et, a PX30-at és a legalább 1 GB RAM / 8 GB tárhely meglétét.
- **A pénztári terminálok jónak tűnnek, de ezekkel a legkisebb az esély.** Egy pénztári vagy rendelésfelvevő terminál (EPOS) úgy nézhet ki, mint egy mutatós fali panel. Ezek azonban szinte biztosan a legszigorúbban zárolt megvásárolható Android-eszközök, és ezeken valószínű a legkevésbé, hogy futni fog a Panel Assistant.
- **Egyes panelek zárolva érkeznek.** Néhányon gyárilag ki van kapcsolva a hibakeresés, és nincs beállítás, amellyel bekapcsolható. Ezek a Panel kiválasztása oldalon a [A tulajdonos által előkészített Android szükséges](/hu/install/supported-panels/) csoportban szerepelnek, mert az Androidot a tulajdonosnak kell előkészítenie. A gyári firmware-re nem telepíthető a Panel Assistant. A más célra készült eszközöknél a legvalószínűbb, hogy zárolva vannak. Ilyen például a tárgyalókba szánt [Lenovo ThinkSmart View](/hu/hardware/panels/lenovo/thinksmart-view/).
- **A hozzáférés a firmware-től függ.** A [Sonoff NSPanel Pro egyes firmware-verziói](/hu/hardware/panels/sonoff/) elrejtik a hibakeresési kapcsolót, a Shelly Wall Display X2i-n pedig [a firmware-től függ a feloldás](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Minden hardveroldal megadja, melyik firmware-rel végezték az ellenőrzést.
- **A gyártó később változtathat a feltételeken.** Egy frissítés megváltoztathatja, hogy mit enged a panel. Az NSPanel Pro oldala [az egyes firmware-verziókról is nyilvántartást vezet](/hu/hardware/panels/sonoff/#firmware-quirks-by-version). A Meta nem tesz közzé módszert a Portal frissítésének visszavonására, ezért [a készülék oldala](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) azt javasolja, hogy a beállításkor utasítsa el a letöltést.
- **Egyes böngészőmotorok nem frissíthetők.** A 10 hüvelykes, második generációs Portal motorját csak a Meta frissítheti. A gyártó 2026 novemberében emelte a verziót Chromium 138-ra. Az Android 8-as és 9-es panelek felső határa a Chromium 138, amely már nem kap biztonsági javításokat. Újabb Android-verzióval több lehetőség marad a frissítésre.
- **A kis panelek korlátja a memória.** A 2 GB RAM korlátozza az erőforrás-igényes irányítópultok használatát. A [teljesítmény-összehasonlítás](/hu/hardware/#performance-comparison) egymás mellé tesz egy belépőszintű, egy középkategóriás és egy felsőkategóriás panelt.

<a id="mostly-solved"></a>

### Nagyrészt megoldott problémák

- **„Üres az irányítópult” vagy „A böngésző nem támogatott”.** Rendszerint a régi rendszer-WebView az ok. A támogatott paneleken a Panel Assistant a beállítás során ellenőrzött WebView-t tud telepíteni. A többi esetről [A rendszer-WebView frissítése](/hu/hardware/guides/update-the-webview/) útmutató ad tájékoztatást.
- **„A modellem egyik listán sem szerepel.”** A Panel Assistant listán nem szereplő panelen is fut, ha teljesülnek [a követelmények](/hu/install/supported-panels/#a-panel-követelményei): ARM, Android 8.0 vagy újabb, valamint hibakeresési hozzáférés. A Generic profil az irányítópultot, a fényerő szabályozását, a képernyő kikapcsolását, a hangfunkciókat és az alapérzékelőket biztosítja.
- **„Senki sem dokumentálja ezeket a paneleket.”** A [hardveroldalak](/hu/hardware/) megmutatják, mi van az egyes panelekben, honnan származnak az adatok, és milyen neveken árulják őket.
- **„Rootolnom kell a készüléket.”** A telepítéshez USB-n vagy hálózaton elérhető Android-hibakeresés kell, rootjog nem. Rootjog csak néhány modell egyes kiegészítő funkcióihoz szükséges. A hardveroldalak megadják, melyekhez.
- **„A panelnek fix IP-cím kell a hálózaton.”** Nincs szükség fix IP-címre. A Panel Assistant akkor is megtalálja a panelt, ha megváltozik a címe.

<a id="check-before-you-buy"></a>

## Mit ellenőrizzen vásárlás előtt?

1. **Android 8.0 vagy újabb, ARM-on.** A hirdetés rendszerint megadja az Android verzióját. A 4 hüvelykes Tuya paneleknél (`T6E`, `S6E`, `86M`) a PX30-at és az 1–2 GB RAM / 8 GB tárhely adatait is ellenőrizd, nehogy egy azonos külsejű, RK3308-as linuxos `TPP01-Z` készüléket kapj.
2. **Keresse meg a [Panel kiválasztása](/hu/install/supported-panels/) oldalon** bármelyik forgalmazott nevén. Ha szerepel a listán, olvassa el a hardveroldalát, és nézze meg, melyik firmware-rel ellenőrizték. Ha a tulajdonos által előkészített Androidot igénylő csoportban van, a gyári firmware-rel nem telepíthető a Panel Assistant.
3. **Ha nincs a listán,** kérdezze meg az eladótól, hogy a panel gyári firmware-én bekapcsolható-e az USB-s vagy a hálózati hibakeresés (ADB). A Fejlesztői beállítások megjelenése a Beállításokban önmagában kevés, mert a gyártó korlátozhatja a telepítő által használt hibakeresési kapcsolatot.
4. **Ellenőrizze a méretet és a tápellátást.** Nézze meg a szerelődoboz méretét, a tápellátás típusát (hálózati, PoE vagy egyenfeszültség), valamint a relék névleges terhelhetőségét, ha terhelést szeretne kapcsolni.
5. **Az irányítópulthoz válasszon panelt.** Egy kis négyzetes képernyő néhány vezérlőhöz megfelelő. Egy 10 hüvelykes, több RAM-mal rendelkező kijelző teljes irányítópulthoz való.
6. **Ismert márkájú kijelzőt vesz használtan?** Előbb a hardveroldalon nézze meg a gyártó feltételeit. Meta Portalon például folyamatosan bejelentkezve kell maradni egy Meta-fiókkal.

Ha megérkezett a készülék, [A panel előkészítése](/hu/install/prepare-a-panel/) végigvezeti azon a két ellenőrzésen, amelyet a hozzáadás előtt kell elvégeznie.
