---
title: Meta Portal (1. generáció) és Portal+ (1. generáció)
description: A 2018-as Facebook Portal és Portal+ hardveradatai. Az első generációs Portalok a Meta Android 9 platformjára épülnek; itt megtalálod a különbségeiket és a Panel Assistant futtatásáról ismert adatokat.
vendor: Meta
model: Portal (1. generáció), Portal+ (1. generáció)
soc: Nem tették közzé
android: '9'
screen: 10,1 hüvelyk, 1280 × 800; Portal+ 15,6 hüvelyk, 1920 × 1080
support: Nem tesztelt
root: Nincs dokumentált rootjog; a Meta dokumentál ADB-kapcsolót, a telepítés nem tesztelt
webview_ships_with: 'Ennél a modellnél nem állapították meg'
webview_can_reach: 'Nem állapították meg – a gyári, kizárólag Meta-szolgáltatókat engedélyező korlátozást a Portal 10 hüvelykes (2. generáció) modelljén igazolták, nem ezen'
released: '2018'
sold_as_note: '10,1 hüvelykes, 1280×800-as fekvő kijelző; két szélessávú hangszóró'
covers:
  - name: 'Portal+ (1. generáció)'
    note: '15,6 hüvelykes, 1920×1080-as kijelző, amely fekvő és álló tájolás között forgatható; két magassugárzó és egy 4 hüvelykes mélysugárzó'
evidence: [documented]
sidebar:
  label: Portal (1. generáció)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Nem tesztelt.** Első generációs Portalon még nem futtattak Panel Assistantot. Tulajdonosok szerint mindkét modell `aloha` néven azonosítja magát, a Meta Android 9 platformján. A Panel Assistant 1.1-ben mindkét modell saját profilt kap, de ezeket még nem ellenőriztük fizikai készüléken. A panelalkalmazás a Portal (1. generáció) profilt választja, ha az Android `ohana` hardverazonosítót jelent, és a Portal+ (1. generáció) profilt, ha az eszköz- és a hardverazonosító egyaránt `aloha`. Ha egyik sem illik az első generációs Portalra, a Meta Portal családprofilt kapja. A telepítést és a hardvervezérlést ezeken a modelleken még tesztelni kell. A [Portal 10 hüvelykes (2. generáció)](/hu/hardware/panels/meta/portal-10-gen2/) más platformot használ.
:::

A Facebook 2018 októberében együtt jelentette be a Portalt és a Portal+-t első videohívásos okoskijelzőiként. Az Egyesült Államokban novemberben kezdték árulni őket, 199 és 349 dollárért. Kamerájuk, mikrofonjaik és adatvédelmi vezérlőik közösek, és ugyanazt az Androidra épülő Meta-szoftvert futtatják. Kijelzőjük és hangjuk eltér. Az eladók gyakran minden generációt egyszerűen „Portal” néven hirdetnek, ezért vásárlás előtt ellenőrizd a megjelenés évét és a kijelzőt.

<span id="how-the-two-differ"></span>

## Miben különbözik a kettő?

|             | Portal (1. generáció)                                                             | Portal+ (1. generáció)                                                   |
| ----------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Kijelző     | 10,1 hüvelyk, 1280×800, fekvő                                                     | 15,6 hüvelyk, 1920×1080 (1080p), fekvő és álló tájolás között forgatható |
| Hangszórók  | Két szélessávú hangszóró, 10 W                                                    | Két magassugárzó és egy 4 hüvelykes mélysugárzó                          |
| Kamera      | 12 MP, 140°-os látómező, automatikus képkivágás és nagyítás                       | Ugyanaz                                                                  |
| Mikrofonok  | Négy                                                                              | Ugyanaz                                                                  |
| Adatvédelem | A kamerát és mikrofonokat leválasztó gomb, valamint felcsíptethető objektívtakaró | Ugyanaz                                                                  |
| Rádiók      | Wi-Fi és Bluetooth                                                                | Ugyanaz                                                                  |
| Android     | 9                                                                                 | 9                                                                        |
| Processzor  | Nem tették közzé                                                                  | Nem tették közzé                                                         |
| Induló ár   | 199 dollár                                                                        | 349 dollár                                                               |

<span id="what-this-means-for-a-panel"></span>

## Mit jelent ez panelként használva?

- **ADB.** A Meta fejlesztői dokumentációja az első generációs modelleket is felsorolja a későbbiek mellett a **<span lang="en">Settings › Debug › ADB Enabled</span>** kapcsolónál. A kapcsoló dokumentált ezekhez a modellekhez, de a panelalkalmazás telepítése továbbra sem tesztelt rajtuk. Az [ADB engedélyezése](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb) rész a második generációs készüléken megmért lépéseket mutatja be.
- **Az Android 9** meghaladja a Panel Assistant minimális Android 8.0 követelményét.
- **Érzékelők.** A tulajdonosok környezeti fényérzékelőről és mozgásérzékelő hiányáról számolnak be, így nem várható a Meta szoftverének második generáción látott, mozgásra ébresztő működése.
- **A Portal+ állványa.** A Portal+ kijelzője rögzített talpon fordul el, ezért inkább íróasztalra vagy polcra való, nem falra.
- **Meta-fiók, újraindítás utáni ADB és gyári visszaállítás.** A [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) rész megfigyelései a 10 hüvelykes (2. generáció) modellből származnak. Első generációs készüléken külön ellenőrizd ezeket a viselkedéseket.

Ha van ilyen készüléked, a panelalkalmazás diagnosztikájából az általa jelentett eszközkódnév és Android-verzió a leghasznosabb [beküldhető adat](https://github.com/panel-assistant/android/issues).

## Firmware

A közösségi kutatás mindkét első generációs modellt az `aloha` platformon, `1041515800015050` firmware-rel és `4.4.153+` kernellel a CVE-2026-43499 tesztelt célpontjai között említi. A lehetséges előnyöket, korlátokat és a forrást a [termékcsalád biztonsági és előkészítési megjegyzése](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) ismerteti; a Panel Assistant ezt a sérülékenység-kihasználást nem tesztelte függetlenül.

Mindkét modellhez van firmware-katalógus nyilvántartott buildekkel, eredeti Meta-letöltési URL-ekkel és Internet Archive-másolatokkal:

- [Portal (1. generáció) firmware](/hu/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generáció) firmware](/hu/hardware/firmware/builds/meta-portal-plus-gen1/).

<span id="sources"></span>

## Források

- [TechCrunch, 2018. október](https://techcrunch.com/2018/10/08/facebook-portal/): megjelenés, árak, kamera, mikrofonok, a Portal+ forgatható kijelzője és mélysugárzója, az adatvédelmi gomb és takaró, valamint az Android-alap.
- [GearBrain-teszt](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): kijelzőméretek és felbontások, kamera, hangszórók és Bluetooth.
- [Meta for Developers: Portal beállítása Android-alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): az ADB-eljárás és az egyes modellek Android-verziója.
