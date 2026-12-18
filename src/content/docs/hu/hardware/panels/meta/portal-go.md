---
title: Meta Portal Go
description: A 2021-es, akkumulátoros, 10,1 hüvelykes Meta Portal Go műszaki adatai, valamint a Panel Assistant várható működése a 10 hüvelykes, második generációs Portalon mért eredmények alapján.
vendor: Meta
model: Portal Go
soc: Nem tették közzé
android: '10'
screen: 10,1 hüvelyk, 1280 × 800
support: Teszteletlen
root: Nincs rootjog. A Meta ADB-kapcsolója várhatóan elegendő.
webview_ships_with: 'Ezen a modellen nem ismert'
webview_can_reach: 'Nem ismert. Azt, hogy gyári firmware-en csak a Meta WebView-ja használható, a 10 hüvelykes, második generációs Portalon ellenőriztük. Ezen a modellen nincs ilyen ellenőrzés.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Teszteletlen.** A Panel Assistant még nem futott Portal Go készüléken, és a projekt még nem látta, milyen Android-kódnevet jelent. A Panel Assistant 1.1-ben a Portal Go saját profilt kap. A panelalkalmazás akkor választja ki, ha a készülék a közösségi kutatásban szereplő `terry` kódnevet jelenti. A profil működését még nem igazoltuk készüléken. A kamera és a mikrofon ki van kapcsolva benne, amíg nem ellenőrizzük őket ezen a modellen. Mivel a profil megadja az akkumulátort, a panel a Home Assistantban közzéteszi az akkumulátor töltöttségének, töltési állapotának, hőmérsékletének és állapotának érzékelőit, valamint a **Külső tápellátás csatlakoztatva** bináris érzékelőt.
:::

A Portal Go a 2021-es hordozható Portal. Kijelzője ugyanúgy 10,1 hüvelykes és 1280×800 képpontos, mint a második generációs, 10 hüvelykes modellé. 44 Wh-s akkumulátorral és töltődokkolóval érkezik. Falipanelként általában a dokkolón marad. Az akkumulátor azért számít, mert egy folyamatosan bekapcsolt panel teljesen feltöltve tartja. A Meta ADB-dokumentációja erre a modellre is kiterjed. Az USB-C-port gumifedél mögött található.

|            | Portal Go                                     | 10 hüvelykes Portal (2. generáció), mért adatok |
| ---------- | --------------------------------------------- | ----------------------------------------------- |
| Kijelző    | 10,1 hüvelyk, 1280×800                        | 10,1 hüvelyk, 1280×800                          |
| SoC        | Nem tették közzé                              | Qualcomm QCS605                                 |
| Kamera     | 12 MP, ultraszéles látószög                   | 13 MP-es érzékelő                               |
| Hang       | Négy mikrofon, két hangszóró és egy mélynyomó | Két mikrofon, egy hangszóró                     |
| Tápellátás | 44 Wh-s akkumulátor, töltődokkoló             | Hálózati adapter                                |
| Android    | 10                                            | 10                                              |
| Megjelenés | 2021                                          | 2019                                            |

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

A közösségi vizsgálat a Portal Go `terry` eszközkódnevű, `5051355900018050` firmware-t és `4.9.227-perf+` kernelt futtató változatát a CVE-2026-43499 tesztelt célpontjaként említi. A lehetséges előnyökről, a korlátokról és a forrásról lásd [a család biztonsági és üzembe helyezési tudnivalóit](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). A Panel Assistant saját vizsgálatban nem ellenőrizte a sérülékenység kihasználását.

A [Portal Go firmware-katalógusában](/hu/hardware/firmware/builds/meta-portal-go/) megtalálod az indexelt buildeket, az eredeti Meta-letöltési címeket és az Internet Archive másolatait.

<a id="sources"></a>

## Források

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) és [Meta, a Portal Go műszaki adatai](https://www.meta.com/gb/portal/products/portal-go/tech-specs/) a kijelzőről, kameráról, hangról és akkumulátorról.
- [Meta for Developers, a Portal beállítása androidos alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) az Android-verzióról, az ADB-eljárásról és az USB-C-portról.
