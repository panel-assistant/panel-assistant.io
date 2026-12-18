---
title: Meta Portal termékcsalád
description: Mely Meta Portal modelleken és hogyan működik a Panel Assistant, hogyan ismeri fel őket a panelalkalmazás, és mit érdemes tudni, mielőtt használt vagy bontatlan Portalt vennél Home Assistant falipanelnek.
vendor: Meta
panelIndex: true
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
---

Az indexben szereplő Portal-buildszámokhoz nem találtunk gyártói kiadási megjegyzéseket. A firmware-katalógus a csomagok metaadatait és a megőrzött letöltéseket tartalmazza. A Meta termékbejelentéseiből nem derül ki, hogy egy adott buildben mi változott.

:::note
**Egyetlen modellt vizsgáltunk meg fizikai eszközön, a [2. generációs, 10 hüvelykes Portalt](/hu/hardware/panels/meta/portal-10-gen2/).** A saját oldalán találod a méréseket, a működő és a nem működő funkciókat, valamint a fontos beállítási lépéseket. A panelalkalmazás az 1.0-s verziótól támogatja a Portalt, mindkét Portal-profillal együtt. A korábbi verziók a Generic profilt használják. A Panel Assistant 1.1 saját profilt ad az 1. generációs Portalhoz, az 1. generációs Portal+-hoz és a Portal Go-hoz. Az oldal többi modellről szóló információi a Meta fejlesztői dokumentációjából és nyilvános tulajdonosi beszámolókból származnak. Ezeket még nem ellenőriztük fizikai eszközön.
:::

A Meta (korábban Facebook) 2018-tól videóhívásra szánt okoskijelzőként árulta a Portalt, majd 2022-ben megszüntette a lakossági modellek értékesítését ([MobileSyrup, 2022. június](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). A Meta saját felülete alatt minden Portal Androidot futtat. A Meta fejlesztői dokumentációja minden modellnél leírja a **Settings › Debug** menüben található **ADB Enabled** kapcsolót ([Meta: a Portal beállítása Android-alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Ez a kapcsoló teszi lehetővé, hogy a Panel Assistant telepítse a panelalkalmazást. A Portal így egyike annak a kevés olcsó és könnyen beszerezhető okoskijelzőnek, amely root nélkül is használható Home Assistant panelként.

Használtan gyakran kevés pénzért kapsz igényes, 10 hüvelykes kijelzőt kamerával, mikrofonokkal, hangszóróval és a magánszférát védő csúszókapcsolóval. A Portal használatának olyan feltételei is vannak, amelyekkel egy erre tervezett falipanelnél nem kell számolni. Különösen fontos, hogy a Meta-fióknak bejelentkezve kell maradnia, a hibakeresési kapcsolat pedig újraindításkor megszakad. Vásárlás előtt olvasd el a [10 hüvelykes, 2. generációs modell oldalát](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy).

<a id="also-sold-as"></a>

## Más elnevezések

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, WD50JM modellszám (10 hüvelykes, 2. generációs modell), `omni`, `aloha`, `ohana`, `cipher` és `terry` eszközkódnév, a Meta `com.facebook.aloha` csomagnévi előtagja.

<a id="models-and-support"></a>

## Modellek és támogatás

| Modell                                                               | Megjelenés | Kijelző                               | Android | Eszközkódnév                        | Panel Assistant-támogatás                                                                                                                                                                                                |
| -------------------------------------------------------------------- | ---------- | ------------------------------------- | ------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Portal (2. generáció)**                                            | 2019       | 10,1 hüvelyk, 1280×800, fekvő         | 10      | `omni` (mérve)                      | **[Előzetes](/hu/hardware/panels/meta/portal-10-gen2/)**, egy tesztelt készülék, saját hardverprofillal                                                                                                                  |
| [Portal Mini](/hu/hardware/panels/meta/portal-mini/)                 | 2019       | 8 hüvelyk, 1280×800                   | 10      | `omni` (egy tulajdonos beszámolója) | Családprofil, teszteletlen                                                                                                                                                                                               |
| [Portal+ (2. generáció)](/hu/hardware/panels/meta/portal-plus-gen2/) | 2021       | 14 hüvelyk, 2160×1440                 | 10      | `cipher` (közösségi beszámoló)      | Teszteletlen. Családprofil.                                                                                                                                                                                              |
| [Portal Go](/hu/hardware/panels/meta/portal-go/)                     | 2021       | 10,1 hüvelyk, 1280×800, akkumulátoros | 10      | `terry` (közösségi beszámoló)       | Teszteletlen. A Panel Assistant 1.1-ben saját profilja van, amelyet még nem ellenőriztünk készüléken.                                                                                                                    |
| [Portal (1. generáció)](/hu/hardware/panels/meta/portal-gen1/)       | 2018       | 10,1 hüvelyk, 1280×800                | 9       | `aloha` (tulajdonosi beszámolók)    | Teszteletlen. A Panel Assistant 1.1-ben saját profilja van, amelyet még nem ellenőriztünk készüléken. Régebbi platform kevesebb érzékelővel. A beszámolók szerint van környezetifény-érzékelője, mozgásérzékelője nincs. |
| [Portal+ (1. generáció)](/hu/hardware/panels/meta/portal-gen1/)      | 2018       | 15,6 hüvelyk, 1920×1080, elforgatható | 9       | `aloha` (tulajdonosi beszámolók)    | Teszteletlen. A Panel Assistant 1.1-ben saját profilja van, amelyet még nem ellenőriztünk készüléken.                                                                                                                    |
| Portal TV                                                            | 2019       | Nincs, televízióhoz csatlakozik       | 9       | `ripley` (tulajdonosi beszámolók)   | **Nem támogatott**, mivel nincs sem saját kijelzője, sem érintéses bevitele                                                                                                                                              |

Az Android-verziók a Meta fejlesztői dokumentációjából származnak. A 2. generációs család, a Mini és a Go Android 10-et, az 1. generációs modellek Android 9-et futtatnak. Mindkét verzió újabb a Panel Assistant által megkövetelt Android 8.0-nál.

<a id="how-to-tell-which-model-you-have"></a>

## A modell azonosítása

A **10 hüvelykes, 2. generációs** készülék címkéjén a **WD50JM** modellszám szerepel. Használt készülék hirdetésében ezt a számot keresd. Az eladók gyakran minden generációt egyszerűen „Portal” néven hirdetnek, az 1. generáció viszont más, régebbi platformra épül.

Automatikus profilválasztásnál a panelalkalmazás az Android által jelentett eszközadatok alapján azonosítja a Portalt. A dobozra nyomtatott név nem befolyásolja a választást.

- Ha a jelentett modell **Portal**, az eszközkódnév pedig **`omni`**, az alkalmazás 10 hüvelykes, 2. generációs modellként ismeri fel, és a [saját profilját](/hu/hardware/panels/meta/portal-10-gen2/) választja. A mérések alapján engedélyezi a kamerát, a mikrofonokat és a fényérzékelőt.
- A Panel Assistant 1.1-ben a `terry` kódnevű Portal a Portal Go saját profilját kapja. Az első generációs Portal az `ohana` hardverazonosítóval a Portal (1. generáció) profilt kapja. Ha az eszköz- és a hardverazonosító egyaránt `aloha`, akkor a Portal+ (1. generáció) profilt kapja. Ezt a három profilt még nem ellenőriztük fizikai készüléken.
- Minden egyéb Portal a **Meta Portal családprofilt** kapja, ha a kódneve **`omni`** (Android 10-es platform, a beszámolók szerint a Mini is ezt használja), **`aloha`** vagy **`ohana`** (az 1. generációs Portal és Portal+ Android 9-es platformja), illetve **`cipher`** (a beszámolók szerint a 2. generációs Portal+ kódneve). Ez megtartja a kijelző tényleges kikapcsolását és a Meta alkalmazásindítójának kezelését. A kamerát és a mikrofont a panel saját ellenőrzéseire bízza. Fényérzékelőt és képpontsűrűséget nem feltételez, mert ezeket a többi modellen még nem mértük.
- Más kódnévnél, így a Portal TV `ripley` kódnevénél is, az alkalmazás a [Generic profilt](/hu/install/supported-panels/#every-other-android-panel) használja.

A panelalkalmazás diagnosztikájában látható a kiválasztott profil. Ha Portal Minit, Portal+-t vagy Portal Gót használsz, [elküldheted](https://github.com/panel-assistant/android/issues) az eszközkódnevet és a kiválasztott profilt, hogy ellenőrizhessük a modell bejegyzését a [panelek listáján](/hu/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## A teljes családra vonatkozó tudnivalók

Az alábbiak a Meta dokumentációjából vagy a modellek közös szoftveréből következnek. A 10 hüvelykes, 2. generációs készüléken igazoltuk őket. A többi modellen várhatóan ugyanez érvényes, de ellenőrzés még nem történt.

- **Az ADB a Meta saját beállítása.** Az Android fejlesztői beállításai helyett a **Settings › Debug › ADB Enabled** menüpontban találod. A Meta dokumentációja szerint kérésre meg kell adni a PIN-kódot. A tesztelt készülék a Meta-fiókhoz a beállítás során megadott PIN-kódot kérte.
- **A beállítás során be kell jelentkezni a Meta-fiókba**, különben nem lehet megnyitni a Settings menüt. A Meta Facebook- és WhatsApp-bejelentkezést kínál. A tesztünkben csak a Facebook működött. A fiók maradjon bejelentkezve mindaddig, amíg panelként használod a Portalt. Az okot a [10 hüvelykes, 2. generációs modell oldala](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) ismerteti.
- **A gyári firmware nem ad rootjogot.** A kereskedelmi forgalomba kerülő Portalokon zárolt éles build fut `su` nélkül. A bootloader feloldására nincs ismert módszer. A közösség egyes buildeken ideiglenes emelt jogosultságú beüzemelésről számolt be, lásd a [CVE-2026-43499](#cve-2026-43499-and-community-provisioning) szakaszt. A Panel Assistant használatához nem kell rootjog a Portalon. A rootot igénylő önfrissítés és a képernyőképen alapuló távoli vezérlés nem érhető el. A tesztelt Portal Android 10-et futtat. Root nélküli képernyőképhez a kisegítő lehetőségeken keresztül legalább Android 11 kell.
- **A Panel Assistant beállításkor megpróbálja kikapcsolni a csomagellenőrzőt az `omni` vagy `aloha` kódnevű Portalokon.** Kikapcsolt ellenőrzőnél az Android telepítője kihagyja a Meta aláírás-ellenőrzését az alkalmazások és frissítéseik telepítésekor, a panelalkalmazás frissítéseit is beleértve. A beállítás rögzíti, milyen állapotot kell később visszaállítani. Ha az ellenőrző az első rögzítéskor már ki van kapcsolva, a gyári, bekapcsolt állapotot rögzíti. A Panel Assistant **Eltávolítás erről a panelről** művelete hálózati ADB-n keresztül megpróbálja visszaállítani a rögzített állapotot. Az alkalmazás eltávolítása a visszaállítás sikertelensége esetén is folytatódhat.
- **A Meta saját WebView-ja.** Az ellenőrzött gyári firmware csak a Meta WebView-szolgáltatóját fogadja el, így csak a Meta frissítheti. A tesztelt, 10 hüvelykes, második generációs Portal gyári böngészőmotorja a Chromium **131** volt. A Meta saját frissítője 2026 novemberében a WebView 16.0.1-et, vagyis a Chromium **138**-at telepítette. A Chromium 138 már nem kap Chromium-biztonsági javításokat, bár irányítópulthibát eddig nem vezettek vissza rá. Az alább ismertetett közösségi kutatás nem igazolt használható WebView-frissítési módszert. Más Portal modelleken sem a verziókat, sem az elérhető felső verzióhatárt nem ellenőriztük.
- **A Meta fokozatosan megszünteti a Portalt.** A Meta 2022-ben leállította a Portal értékesítését, azóta több funkciót megszüntetett. Idővel várhatóan további Meta-szolgáltatások, esetleg egyes bejelentkezési módok is megszűnnek. A panelalkalmazás működése ezektől független, a Meta-fiók és az általa elérhetővé tett ADB-kapcsoló azonban a Meta ellenőrzése alatt áll.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 és közösségi beüzemelési kutatás

**2026. október 29-i állapot.** A 2026. május 21-én közzétett [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) a Linux kernel rtmutex/futex zárolási hibája. A már helyben futó kód magasabb jogosultságokat szerezhet vele. A [hivatalos CVE-bejegyzés](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) besorolása magas, CVSS 3.1 szerint **7,8**. Nem megbízható helyi kód, például egy rosszindulatú alkalmazás, átveheti az eszköz irányítását. A hiba arra is lehetőséget ad a tulajdonosoknak, hogy egyébként korlátozott beállításokat módosítsanak.

A [Portal közösségi beüzemelését vizsgáló projekt](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) a GhostLock sérülékenységkihasználást a Portal firmware-éhez igazítja. A szerző beszámolója szerint pontosan [ezeket a konfigurációkat tesztelte](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Modell                    | Kódnév   | Android | Firmware-build     | Kernel          |
| ------------------------- | -------- | ------- | ------------------ | --------------- |
| Portal (1. generáció)     | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal+ (1. generáció)    | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal 10" (2. generáció) | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal Mini               | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal+ (2. generáció)    | `cipher` | 10      | `4051355900018050` | `4.9.227-perf+` |
| Portal Go                 | `terry`  | 10      | `5051355900018050` | `4.9.227-perf+` |

A táblázatban szereplő konfigurációkról a sérülékenység kihasználását vizsgáló projekt szerzője számolt be. Ez nem független Panel Assistant-ellenőrzés, és nem igazolja minden firmware-build támogatását. A hivatkozott forrás a firmware-ek teljes ujjlenyomatát is megadja. A projekt a Portal TV-t is felsorolja, amelyet a Panel Assistant továbbra sem támogat.

A projekt beszámolója szerint ideiglenes emelt jogosultsággal megőrizhető a vezeték nélküli ADB újraindítás után, módosíthatók korlátozott hangbeállítások, illetve korlátozott feladatú segédprogramok telepíthetők tartós `su` vagy rootjogú háttérszolgáltatás nélkül. A projekt által ajánlott `kiosk` beállítás másik alkalmazást állít be kezdőképernyőként és eszköztulajdonosként (Device Owner), eltávolítja a Meta-fiókokat és letilt szolgáltatásokat. Ez másik alkalmazásra cseréli a Panel Assistantot, így az a beállítás nem alkalmas a panel előkészítésére a Panel Assistanthoz.

A Panel Assistant továbbra is a meglévő [gyári firmware-es USB-s telepítést](/hu/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant) használja. A sérülékenység kihasználására nincs benne integráció. A kihasználási kísérletek lefagyaszthatják vagy újraindíthatják az eszközt, és a tartós beállításmódosítások nem javítják ki a sérülékenységet. A gyári firmware-en végzett mérések és az oldalakon ismertetett modellszintű támogatás továbbra is érvényes.

## Firmware

A katalógusok az indexelt buildeket, az eredeti Meta-letöltési URL-eket és az Internet Archive másolatait sorolják fel. Az eredeti URL-ek aláírt CDN-hivatkozások, amelyek lejárhatnak.

- [Portal (1. generáció)](/hu/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generáció)](/hu/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generáció)](/hu/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/hu/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generáció)](/hu/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/hu/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/hu/hardware/firmware/builds/meta-portal-tv/), Panel Assistant panelként nem támogatott.

<a id="sources"></a>

## Források

- [Meta for Developers: a Portal beállítása Android-alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/). A **Settings › Debug › ADB Enabled** beállítás menete, a támogatott modellek és Android-verzióik.
- [MobileSyrup, 2022. június](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). A Meta leállítja a lakossági Portal modellek értékesítését.
