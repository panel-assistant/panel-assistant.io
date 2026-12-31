---
title: Meta Portal Go
description: Mire számíthatsz, ha a Panel Assistantot a 2021-es, akkumulátoros, 10,1 hüvelykes Meta Portal Go készüléken futtatod? Még nem teszteltük.
vendor: Meta
model: Portal Go
soc: Nem tették közzé
android: '10'
screen: 10,1 hüvelyk, 1280 × 800
support: Teszteletlen
root: Nincs rootjog. A Meta ADB-kapcsolója várhatóan elegendő.
webview_ships_with: 'Ezen a modellen nem ismert'
webview_can_reach: 'Nem ismert. A firmware csak a Meta WebView-ját fogadja el, így csak a Meta frissítheti újabb verzióra. Ezt a firmware-ből állapítottuk meg, készüléken még nem ellenőriztük.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Teszteletlen:** a Panel Assistant még egyetlen Portal Go készüléken sem futott. Az alábbi hivatkozások az általunk tesztelt [10 hüvelykes Portal (2. generáció)](/hu/hardware/panels/meta/portal-10-gen2/) útmutatójára mutatnak. Az utasítások többsége várhatóan itt is érvényes, mivel mindkét modellen ugyanaz a Meta-szoftver fut Android 10 alatt.

A Portal Go két dologban térhet el:

- **Az 1.1.0-rc2 előtti verziók használatakor a készülék elutasíthatja az alkalmazásfrissítéseket.** A korábbi verziók a `terry` kódnevű készülékeken nem kapcsolják ki a Meta alkalmazásellenőrzését, képernyővédőjét és a felfelé húzható sávot. A közösségi kutatás szerint ez a modell kódneve.
- **Előfordulhat, hogy a gyári visszaállítás nem működik.** Az első lépés a tápkábel kihúzása, de ebben a modellben akkumulátor is van. A visszaállítás mindent töröl, és az újbóli beállításhoz be kell jelentkezned a Meta-fiókodba.

<a id="setup"></a>

## Beállítás

1. Olvasd el a [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) című részt. A Meta-fiókodban bejelentkezve kell maradnod, különben előfordulhat, hogy nem tudod újra bekapcsolni az ADB-t.
2. [Kapcsold be az ADB-t](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb), hogy a számítógépedről USB-C-adatkábelen keresztül telepíthesd az alkalmazást. Az USB-C-port gumifedél mögött található.
3. [Telepítsd a Panel Assistantot](/hu/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opcionálisan kapcsold be az **USB-s ADB bekapcsolva tartása** beállítást a panel **Konfigurálás** oldalán, a **Rendszer** speciális beállításai között. Újraindítás után ez visszakapcsolhatja az USB-s hibakeresést, a hálózati hibakeresést viszont nem.

Lásd még a [Mi működik?](/hu/hardware/panels/meta/portal-10-gen2/#what-works), a [Jelenlegi korlátok](/hu/hardware/panels/meta/portal-10-gen2/#current-limitations), a [Frissítések](/hu/hardware/panels/meta/portal-10-gen2/#updates), az [Adatvédelem](/hu/hardware/panels/meta/portal-10-gen2/#privacy) és a [Gyári visszaállítás](/hu/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) című részeket.

<a id="camera-voice-and-battery"></a>

## Kamera, hangasszisztens és akkumulátor

Az alábbiak egyikét sem ellenőriztük még Portal Go készüléken.

- **Kamera és hangasszisztens:** kezdetben mindkettő ki van kapcsolva. A **Konfigurálás** oldalon kapcsolhatod be őket, ha az Android kamerát és mikrofont is jelez.
- **Akkumulátor:** a Home Assistantban várhatóan megjelennek az akkumulátor töltöttségét, töltési állapotát, hőmérsékletét és általános állapotát jelző érzékelők, valamint a **Külső tápellátás csatlakoztatva** bináris érzékelő. Ehhez a Panel Assistant 1.1 és olyan panel szükséges, amely a `terry` kódnevet jelenti.

Ha van ilyen készüléked, kérjük, [küldd be](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) az [általa jelentett kódnevet](/hu/hardware/panels/meta/#how-to-tell-which-model-you-have).

<a id="hardware"></a>

## Hardver

|            | Portal Go                                     |
| ---------- | --------------------------------------------- |
| Kijelző    | 10,1 hüvelyk, 1280×800                        |
| SoC        | Nem tették közzé                              |
| Kamera     | 12 MP, ultraszéles látószög                   |
| Hang       | Négy mikrofon, két hangszóró és egy mélynyomó |
| Tápellátás | 44 Wh-s akkumulátor, töltődokkoló             |
| Android    | 10                                            |
| Megjelenés | 2021                                          |

<a id="firmware"></a>

## Firmware-verziók

[Portal Go firmware-verziók és letöltések](/hu/hardware/firmware/builds/meta-portal-go/).

A közösségi kutatás a `terry` kódnevű, `5051355900018050` firmware-t és `4.9.227-perf+` kernelt futtató készüléket a CVE-2026-43499 tesztelt célpontjaként említi. A Panel Assistantnak nincs szüksége a sérülékenység kihasználására, nem használja ki, és nem is tesztelte. Lásd a [biztonsági megjegyzést](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Források

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) és [a Meta műszaki adatai](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): kijelző, kamera, hang és akkumulátor.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-verzió, ADB és USB-C-port.
