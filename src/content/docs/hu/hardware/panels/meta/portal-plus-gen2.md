---
title: Meta Portal+ (2. generáció)
description: A 2021-es, 14 hüvelykes Meta Portal+ (2. generáció) műszaki adatai, valamint a Panel Assistant várható működése a 10 hüvelykes, második generációs Portalon mért eredmények alapján.
vendor: Meta
model: Portal+ (2. generáció)
soc: Nem tették közzé
android: '10'
screen: 14 hüvelyk, 2160 × 1440
support: Teszteletlen
root: Nincs rootjog. A Meta ADB-kapcsolója várhatóan elegendő.
webview_ships_with: 'Ezen a modellen nem ismert'
webview_can_reach: 'Nem ismert. Azt, hogy gyári firmware-en csak a Meta WebView-ja használható, a 10 hüvelykes, második generációs Portalon ellenőriztük. Ezen a modellen nincs ilyen ellenőrzés.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. generáció)
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Teszteletlen.** A Panel Assistant még nem futott második generációs Portal+ készüléken, <span lang="en">and the Android codename it reports has not been seen.</span> A panelalkalmazás csak akkor rendeli hozzá a Meta Portal családprofilt, ha az eszköz az `omni` vagy az `aloha` nevet jelenti. Egyébként az általános (Generic) profilt használja.
:::

A második generációs Portal+ a 2021-es nagykijelzős Portal. A 14 hüvelykes, fekvő kijelző dönthető állványon van. A forgatható, 15,6 hüvelykes [első generációs Portal+](/hu/hardware/panels/meta/portal-gen1/) helyébe lépett. A Meta nem tette közzé a processzor adatait, de a készüléken ugyanaz az Android 10-es Portal-szoftver fut, mint a 10 hüvelykes második generációs modellen. Panelként használva a nagyobb és élesebb kijelző, valamint a kamera az érdemi eltérés.

|             | Portal+ (2. generáció)                                              | 10 hüvelykes Portal (2. generáció), mért adatok |
| ----------- | ------------------------------------------------------------------- | ----------------------------------------------- |
| Kijelző     | 14 hüvelyk, 2160×1440, fekvő, dönthető állvány                      | 10,1 hüvelyk, 1280×800                          |
| SoC         | Nem tették közzé                                                    | Qualcomm QCS605                                 |
| Kamera      | 12 MP, 131°-os látómező                                             | 13 MP-es érzékelő                               |
| Adatvédelem | Gomb a kamera és a mikrofon kikapcsolásához, beépített kameratakaró | Háromállású csúszka                             |
| Hálózat     | Kétsávos Wi-Fi, Bluetooth 5.1                                       | Wi-Fi, Bluetooth LE                             |
| Android     | 10                                                                  | 10                                              |
| Megjelenés  | 2021                                                                | 2019                                            |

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

A közösségi vizsgálat a Portal+ (2. generáció) `cipher` eszközkódnevű, `4051355900018050` firmware-t és `4.9.227-perf+` kernelt futtató változatát a CVE-2026-43499 tesztelt célpontjaként említi. A lehetséges előnyökről, a korlátokról és a forrásról lásd [a család biztonsági és üzembe helyezési tudnivalóit](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). A Panel Assistant saját vizsgálatban nem ellenőrizte a sérülékenység kihasználását.

A [Portal+ (2. generáció) firmware-katalógusában](/hu/hardware/firmware/builds/meta-portal-plus-gen2/) megtalálod az indexelt buildeket, az eredeti Meta-letöltési címeket és az Internet Archive másolatait.

<a id="sources"></a>

## Források

- [A Reviewed gyakorlati tesztje](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) és [a Stuff tesztje](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) a kijelzőről, kameráról, adatvédelmi kezelőszervekről és rádiós kapcsolatokról.
- [Meta for Developers, a Portal beállítása androidos alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) az Android-verzióról és az ADB-eljárásról.
