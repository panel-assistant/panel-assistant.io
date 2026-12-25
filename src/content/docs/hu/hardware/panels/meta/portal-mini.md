---
title: Meta Portal Mini
description: A Panel Assistant beállítása a még nem tesztelt, 8 hüvelykes Meta Portal Mini készüléken és a készülék műszaki adatai.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 hüvelyk, 1280 × 800
support: Teszteletlen
root: Nem kell rootjog. A Meta ADB-kapcsolója várhatóan elegendő.
webview_ships_with: 'Ezen a modellen nem ismert'
webview_can_reach: 'Nem ismert. A firmware csak a Meta WebView-ját fogadja el, így csak a Meta frissítheti újabb verzióra. Ez a firmware-ből derül ki, készüléken még nem ellenőriztük.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Teszteletlen.** A Panel Assistant még nem futott Portal Mini készüléken.

Kövesd a [10 hüvelykes, második generációs Portal](/hu/hardware/panels/meta/portal-10-gen2/) beállítási lépéseit. Várhatóan itt is működnek.

<a id="set-it-up"></a>

## Beállítás

1. Olvasd el a [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) szakaszt. Maradj bejelentkezve a Facebook-fiókodba, különben előfordulhat, hogy nem tudod újra bekapcsolni az ADB-t.
2. [Kapcsold be az ADB-t](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB-hibakeresés). Alapértelmezés szerint újraindításkor kikapcsol.
3. [Telepítsd a Panel Assistant alkalmazást](/hu/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). A **Nagyítás (%)** kezdőértéke a Portal Minin 100, nem 85. Csak akkor módosítsd, ha az irányítópult nem megfelelően jelenik meg.
4. Igény szerint kapcsold be a panelalkalmazásban az **USB-s ADB bekapcsolva tartása** beállítást. Újraindítás után ez vissza tudja kapcsolni az USB-hibakeresést, a hálózati hibakeresést viszont nem.

A szokásos [frissítésekhez](/hu/hardware/panels/meta/portal-10-gen2/#updates) sem USB-s, sem hálózati hibakeresés nem szükséges.

Ezután nézd meg, [mi működik](/hu/hardware/panels/meta/portal-10-gen2/#what-works), mik a [jelenlegi korlátok](/hu/hardware/panels/meta/portal-10-gen2/#current-limitations), és mit érdemes tudni az [adatvédelemről](/hu/hardware/panels/meta/portal-10-gen2/#privacy).

Csak végső esetben használd a [gyári visszaállítást](/hu/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Ez mindent töröl, a panelalkalmazást és a beállításait is. Az újbóli beállításhoz be kell jelentkezned a Metánál.

Egy tulajdonos szerint a Portal Mini `omni` néven azonosítja magát, így a [Meta Portal családprofilt](/hu/hardware/panels/meta/#how-to-tell-which-model-you-have) kapja. Ha van ilyen készüléked, kérjük, [küldd be az eszköz kódnevét](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="hardware"></a>

## Hardver

|            | Portal Mini                                          |
| ---------- | ---------------------------------------------------- |
| Kijelző    | 8 hüvelyk, 1280×800                                  |
| SoC        | Qualcomm QCS605                                      |
| RAM        | 3 GB LPDDR4X                                         |
| Tárhely    | 8 GB                                                 |
| Android    | 10                                                   |
| Hang       | Hangszóró, a mikrofonok megléte nincs megerősítve    |
| Kapcsolat  | Wi-Fi 5, Bluetooth 5.0, USB-C a hangszórórács mögött |
| Megjelenés | 2019                                                 |

## Firmware

A [Portal Mini firmware-katalógusában](/hu/hardware/firmware/builds/meta-portal-mini-8/) megtalálod az egyes verziókat.

A közösségi kutatások szerint a [CVE-2026-43499](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) kihasználását a `3051355900018050` firmware-verzión tesztelték. A Panel Assistant működéséhez nincs szükség a sérülékenység kihasználására, és a Panel Assistant csapata ezt nem is tesztelte.

<a id="sources"></a>

## Források

- [TechInsights, a Facebook Portal Mini DT90GB szétszerelése](https://www.techinsights.com/products/ddt-2007-804): a QCS605 processzor.
- [Wikipédia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): kijelző, memória, tárhely, Android-verzió, csatlakozási lehetőségek és megjelenés.
