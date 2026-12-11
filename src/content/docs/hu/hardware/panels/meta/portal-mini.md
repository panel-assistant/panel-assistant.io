---
title: Meta Portal Mini
description: A 8 hüvelykes, második generációs Meta Portal Mini műszaki adatai és a Panel Assistant várható működése. A tesztelt, 10 hüvelykes második generációs Portalhoz hasonlóan Qualcomm QCS605 platformra épül.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 hüvelyk, 1280 × 800
support: Teszteletlen
root: Nincs rootjog. A Meta ADB-kapcsolója várhatóan elegendő.
webview_ships_with: 'Ezen a modellen nem ismert'
webview_can_reach: 'Nem ismert. Azt, hogy gyári firmware-en csak a Meta WebView-ja használható, a 10 hüvelykes, második generációs Portalon ellenőriztük. Ezen a modellen nincs ilyen ellenőrzés.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Teszteletlen.** A Panel Assistant még nem futott Portal Mini készüléken. Egy tulajdonos szerint a készülék `omni` néven azonosítja magát, ugyanazon az androidos platformon, mint a [10 hüvelykes, második generációs Portal](/hu/hardware/panels/meta/portal-10-gen2/). Így a Meta Portal családprofilt kapja.
:::

A Portal Mini a második generáció legkisebb Portal modellje, 8 hüvelykes kijelzővel. Egy közzétett szétszerelés szerint ugyanaz a Qualcomm **QCS605** processzor van benne, mint a vizsgált 10 hüvelykes, második generációs modellben, ugyanannyi memóriával. A kijelzőtől eltekintve ezért hasonló működés várható.

|            | Portal Mini                                            | 10 hüvelykes Portal (2. generáció), mért adatok |
| ---------- | ------------------------------------------------------ | ----------------------------------------------- |
| Kijelző    | 8 hüvelyk, 1280×800                                    | 10,1 hüvelyk, 1280×800                          |
| SoC        | Qualcomm QCS605 (a TechInsights szétszerelése alapján) | Qualcomm QCS605                                 |
| RAM        | 3 GB LPDDR4X                                           | Kb. 3 GB                                        |
| Tárhely    | 8 GB                                                   | 6,7 GB az alkalmazásokhoz és adatokhoz          |
| Android    | 10                                                     | 10                                              |
| Kapcsolat  | Wi-Fi 5, Bluetooth 5.0, USB-C a hangszórórács mögött   | Wi-Fi, Bluetooth LE, USB-C                      |
| Megjelenés | 2019                                                   | 2019                                            |

<a id="setup-and-use"></a>

## Beállítás és használat

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/hu/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Ezen a modellen ezt nem ellenőriztük. A részletek az alábbi szakaszokban olvashatók.

- [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy), a bejelentkezve hagyandó Meta-fiókról és az újraindítás után megszakadó ADB-hozzáférésről.
- [Az ADB engedélyezése](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb) és [a Panel Assistant telepítése](/hu/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Mi működik?](/hu/hardware/panels/meta/portal-10-gen2/#what-works) és [Jelenlegi korlátok](/hu/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Frissítések](/hu/hardware/panels/meta/portal-10-gen2/#updates), [adatvédelem](/hu/hardware/panels/meta/portal-10-gen2/#privacy) és [gyári visszaállítás](/hu/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Az első indításkor a panelalkalmazás a Portal által jelentett adatok alapján választ profilt. Lásd, [hogyan ismeri fel a Portal modellt](/hu/hardware/panels/meta/#how-to-tell-which-model-you-have). A tulajdonosok a legtöbbet azzal segíthetnek, ha [beküldik](https://github.com/panel-assistant/android/issues) az adott modell által jelentett eszközkódnevet.

<a id="firmware"></a>

## Firmware-verziók

A közösségi vizsgálat a Portal Mini `omni` eszközkódnevű, `3051355900018050` firmware-t és `4.9.227-perf+` kernelt futtató változatát a CVE-2026-43499 tesztelt célpontjaként említi. A lehetséges előnyökről, a korlátokról és a forrásról lásd [a család biztonsági és üzembe helyezési tudnivalóit](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). A Panel Assistant saját vizsgálatban nem ellenőrizte a sérülékenység kihasználását.

A [Portal Mini firmware-katalógusában](/hu/hardware/firmware/builds/meta-portal-mini-8/) megtalálod az indexelt buildeket, az eredeti Meta-letöltési címeket és az Internet Archive másolatait.

<a id="sources"></a>

## Források

- [TechInsights, a Facebook Portal Mini DT90GB szétszerelése](https://www.techinsights.com/products/ddt-2007-804) a QCS605 processzorról.
- [Wikipédia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) a kijelzőről, memóriáról, tárhelyről, Android-verzióról, csatlakozásról és megjelenésről.
