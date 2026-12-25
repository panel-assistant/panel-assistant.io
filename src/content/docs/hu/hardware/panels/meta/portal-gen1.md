---
title: Meta Portal (1. generáció) és Portal+ (1. generáció)
description: Az Android 9-et futtató 2018-as Facebook Portal és Portal+ különbségei és a Panel Assistant kipróbálása.
vendor: Meta
model: Portal (1. generáció), Portal+ (1. generáció)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 hüvelyk, 1280 × 800; Portal+ 15,6 hüvelyk, 1920 × 1080
support: Nem tesztelt
root: Nincs dokumentált rootjog; a Meta dokumentál egy ADB-kapcsolót, a telepítést még nem tesztelték
webview_ships_with: 'Ennél a modellnél nem állapították meg'
webview_can_reach: 'Csak a gyártóé: a firmware kizárólag a Meta WebView-verzióját fogadja el. Ez a firmware-ből derül ki, készüléken még nem ellenőrizték. Nem állapították meg, melyik a Meta által ehhez a modellhez kínált legújabb verzió'
released: '2018'
sold_as_note: '10,1 hüvelykes, 1280×800-as fekvő kijelző; két szélessávú hangszóró'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 hüvelykes, 1920×1080-as kijelző, amely fekvő és álló tájolás között forgatható; két magassugárzó és egy 4 hüvelykes mélysugárzó'
evidence: [documented]
sidebar:
  label: Portal (1. generáció)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nem tesztelt.** Első generációs (2018-as) Portalon vagy Portal+-on még senki sem futtatta a Panel Assistantot. A telepítést és a hardvervezérlést még tesztelni kell.

<a id="if-you-want-to-try-one"></a>

## Ha kipróbálnád valamelyiket

1. Vásárlás előtt ellenőrizd a [megjelenés évét és a kijelzőt](/hu/hardware/panels/meta/#models-and-support). A 10 hüvelykes (2. generációs) modell kijelzője ugyanekkora, de a címkéjén **WD50JM** szerepel, és háromállású adatvédelmi csúszkája van.
2. Olvasd el a [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) részben a Meta-fiókra és az újraindítás utáni ADB-re vonatkozó tudnivalókat, valamint a [gyári visszaállítás](/hu/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) lépéseit. Ezek a 10 hüvelykes (2. generációs) modellre vonatkoznak, amelynek más a hardvere, ezért mindegyiket ellenőrizd a saját készülékeden.
3. Ahhoz, hogy a számítógépedről telepíthesd az alkalmazást, kapcsold be a **Beállítások › Hibakeresés › ADB engedélyezése** kapcsolót, amelyet a Meta mindkét modellhez dokumentál. Kövesd az [ADB engedélyezésének lépéseit](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb), amelyeket egy második generációs készüléken ellenőriztek.
4. Próbáld ki az [USB-s telepítést](/hu/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), amelyet ezeken a modelleken még nem teszteltek.
5. [Küldj be hardverjelentést](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) a panelalkalmazás diagnosztikájában látható eszközkódnévvel és Android-verzióval.

<a id="how-the-two-differ"></a>

## Miben különbözik a kettő?

|             | Portal (1. generáció)                                                             | Portal+ (1. generáció)                                           |
| ----------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Kijelző     | 10,1 hüvelyk, 1280×800, fekvő                                                     | 15,6 hüvelyk, 1920×1080, fekvő és álló tájolás között forgatható |
| Hangszórók  | Két szélessávú hangszóró, 10 W                                                    | Két magassugárzó és egy 4 hüvelykes mélysugárzó                  |
| Kamera      | 12 MP, 140°-os látómező                                                           | Ugyanaz                                                          |
| Mikrofonok  | Négy                                                                              | Ugyanaz                                                          |
| Adatvédelem | A kamerát és mikrofonokat leválasztó gomb, valamint felcsíptethető objektívtakaró | Ugyanaz                                                          |
| Rádiók      | Wi-Fi és Bluetooth                                                                | Ugyanaz                                                          |
| Processzor  | Qualcomm Snapdragon 835 (MSM8998)                                                 | Ugyanaz                                                          |

A Portal+ talpa rögzített, ezért íróasztalra vagy polcra való, nem falra.

<a id="what-to-expect"></a>

## Mire számíthatsz?

- **Android.** Mindkét modellen Android 9 fut, ami meghaladja a Panel Assistant által megkövetelt Android 8.0-s minimumot.
- **Érzékelők.** A tulajdonosok szerint van környezeti fényérzékelő, de nincs mozgásérzékelő, így ne számíts arra, hogy a készülék mozgásra felébred.
- **Profilok.** A Panel Assistant 1.1-ben mindkét modellnek saját profilja van, de ezeket még nem ellenőrizték készüléken. A tulajdonosok szerint mindkét modell `aloha` néven azonosítja magát, ezért a panelalkalmazás a hardver nevét is ellenőrzi:

| Az Android által jelentett adatok                    | Profil                 |
| ---------------------------------------------------- | ---------------------- |
| Hardver: `ohana`                                     | Portal (1. generáció)  |
| Eszköz és hardver: `aloha`                           | Portal+ (1. generáció) |
| Első generációs Portalon egyik feltétel sem teljesül | Meta Portal család     |

## Firmware

Az egyes modellek buildjei és letöltései:

- [Portal (1. generáció)](/hu/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1. generáció)](/hu/hardware/firmware/builds/meta-portal-plus-gen1/)

A közösségi kutatók beszámolója szerint a CVE-2026-43499 jelű sérülékenység kihasználását mindkét modellen tesztelték a `1041515800015050` firmware-rel. A Panel Assistantnak erre nincs szüksége, nem használja, és a fejlesztői sem tesztelték. Lásd az [érintett buildeket, a kockázatokat és a forrást](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Források

- [TechCrunch, 2018. október](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrain-teszt](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: a Portal beállítása Android-alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
