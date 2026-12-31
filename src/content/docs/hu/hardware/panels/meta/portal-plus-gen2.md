---
title: Meta Portal+ (2. generáció)
description: A 2021-es, 14 hüvelykes Meta Portal+ (2. generáció) műszaki adatai és a beállítási útmutatókra mutató hivatkozások. A készüléket még nem teszteltük a Panel Assistanttal.
vendor: Meta
model: Portal+ (2. generáció)
soc: Nem tették közzé
android: '10'
screen: 14 hüvelyk, 2160 × 1440
support: Teszteletlen
root: Nincs szükség rootjogra. A Meta ADB-kapcsolója várhatóan elegendő.
webview_ships_with: 'Ezen a modellen nem ismert'
webview_can_reach: 'Nem ismert. A firmware csak a Meta WebView-ját fogadja el, így csak a Meta emelheti a verziószámot. Ezt a firmware-ből olvastuk ki, készüléken még nem ellenőriztük.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. generáció)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**A Panel Assistanttal még nem teszteltük.**

Kövesd a tesztelt [Portal 10" (2. generáció)](/hu/hardware/panels/meta/portal-10-gen2/) beállítási lépéseit. Várhatóan itt is működnek, mert mindkét készüléken ugyanaz a Meta-szoftver fut Android 10-en.

<a id="setup-and-use"></a>

## Beállítás és használat

1. Olvasd el a [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) című részt. A Meta-fióknak bejelentkezve kell maradnia, és alapértelmezés szerint újraindításkor megszűnik az ADB-hozzáférés.
2. [Engedélyezd az ADB-t](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Telepítsd a Panel Assistantot](/hu/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Ha a Meta Portal készülékcsalád profilját használod, igény szerint kapcsold be az **USB-s ADB bekapcsolva tartása** lehetőséget a **Konfigurálás** oldalon, a **Rendszer** speciális beállításai között. Újraindítás után ez visszakapcsolhatja az USB-s hibakeresést, a hálózati hibakeresést viszont nem.
5. [Küldd be a készülék kódnevét](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md), amelyet a Portalod jelent. Ennél a modellnél még nem láttuk, milyen kódnevet jelent a készülék.

Az alkalmazás automatikusan [választ profilt](/hu/hardware/panels/meta/#how-to-tell-which-model-you-have). Ha a Portal+ a `cipher` vagy az `omni` kódnevet jelenti, az alkalmazás a Meta Portal készülékcsalád profilját használja. Egyébként az Általános profilt használja.

A közösségi kutatás szerint ennek a modellnek a kódneve `cipher`. A Panel Assistant 1.1.0-rc2 előtti verziói a `cipher` kódnevű készülékeken nem kapcsolják ki a Meta alkalmazásellenőrzését, így a rendszer elutasíthatja az alkalmazásfrissítéseket.

Végső megoldásként várhatóan itt is működik a 10 hüvelykes modellnél leírt [gyári visszaállítás](/hu/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Ez mindent töröl, és az újbóli beállításhoz be kell jelentkezned a Meta-fiókodba.

<a id="hardware"></a>

## Hardver

|             | Portal+ (2. generáció)                                              |
| ----------- | ------------------------------------------------------------------- |
| Kijelző     | 14 hüvelyk, 2160×1440, fekvő, dönthető állvány                      |
| SoC         | Nem tették közzé                                                    |
| Kamera      | 12 MP, 131°-os látómező                                             |
| Hang        | Négy mikrofon, két hangszóró és egy mélynyomó                       |
| Adatvédelem | Gomb a kamera és a mikrofon kikapcsolásához, beépített kameratakaró |
| Hálózat     | Kétsávos Wi-Fi, Bluetooth 5.1                                       |

Összehasonlításként lásd a [10 hüvelykes modell műszaki adatait](/hu/hardware/panels/meta/portal-10-gen2/#specifications). A forgatható, 15,6 hüvelykes modell a [Portal+ (1. generáció)](/hu/hardware/panels/meta/portal-gen1/).

<a id="firmware"></a>

## Firmware-verziók

A [firmware-katalógusban](/hu/hardware/firmware/builds/meta-portal-plus-gen2/) megtalálod a buildeket és a letöltési hivatkozásokat.

A közösségi kutatás a `4051355900018050` firmware-t a `4.9.227-perf+` kernellel a CVE-2026-43499 tesztelt célpontjaként említi. A Panel Assistantnak nincs szüksége a sérülékenység kihasználására, és mi sem teszteltük. Lásd [a korlátokat és a forrást](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Források

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) és [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): kijelző, kamera, adatvédelmi kezelőszervek és rádiós kapcsolatok.
- [Meta for Developers: A Portal beállítása androidos alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-verzió és az ADB beállításának menete.
