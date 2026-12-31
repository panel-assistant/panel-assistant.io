---
title: Amazon Fire HD 10 (11. generáció)
description: Az Amazon Fire HD 10 (11. generáció, 2021, KFTRWI / trona) beállítása fali panelként Fire OS 7.3.3.1 rendszeren és a táblagép hardveradatai.
vendor: Amazon
model: Fire HD 10 (11. gen.), KFTRWI
soc: MediaTek MT8183
android: '9'
screen: 10,1 hüvelyk, 1200 × 1920
support: Nem tesztelt
root: Nincs a gyári Fire OS alatt (zárt bootloader, SELinux kényszerítő módban), a beállításhoz elegendő az USB ADB
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 Fire OS 7.3.3.1 alatt'
webview_can_reach: 'Csak a com.amazon.webview.chromium használható, frissítések kizárólag az Amazon OTA-n vagy az Amazon Appstore-on keresztül érkeznek (a verzió elmarad a Home Assistant 2026.12 modern felületéhez szükséges Chromium 132-től)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: Fire HD 10 (11. gen.)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

A táblagép felszerelése előtt végezze el az alábbi lépéseket. **Nem tesztelt:** ezt a táblagépet még nem próbáltuk ki. Az adatok a gyári Fire OS 7.3.3.1 firmware-ből és a közzétett műszaki leírásokból származnak.

A Panel Assistant 1.1 automatikusan felismeri a `KFTRWI` modellt, és az `amazon-fire-hd-10-trona` profilt használja hozzá. Ez a profil nem használható sem a Fire HD 10 Plus (`KFTRPWI`) modellel, sem más Fire-generációkkal.

<a id="set-up-the-tablet"></a>

## A táblagép beállítása

<a id="1-install-panel-assistant-over-usb"></a>

### 1. A Panel Assistant telepítése USB-n keresztül

1. Nyissa meg a **Beállítások › Eszközbeállítások › A Fire táblagép névjegye** menüt, és koppintson hétszer a **Sorozatszám** elemre.
2. Nyissa meg a **Beállítások › Eszközbeállítások › Fejlesztői beállítások** menüt, és kapcsolja be az **ADB engedélyezése** (USB-hibakeresés) beállítást.
3. Csatlakoztassa a táblagépet a számítógéphez egy USB-C adatkábellel, és hagyja jóvá a hibakeresési kérelmet.
4. Telepítse a Panel Assistant alkalmazást az [USB-telepítővel](/hu/install/install-over-usb/).

Az újraindítás kikapcsolja a hálózati hibakeresést. Ha ezután nem sikerül frissíteni az alkalmazást, [csatlakozzon újra USB-n keresztül](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. A Smart Suspend kikapcsolása

Kapcsolja ki a **Beállítások › Akkumulátor › Smart Suspend** funkciót. Ez a funkció tétlenség esetén és éjszaka megszakítja a táblagép Wi-Fi-kapcsolatát.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. A Panel Assistant mentesítése az akkumulátor-optimalizálás alól

Ellenkező esetben a Fire OS gyorsan mélyalvó módba kapcsolhatja a táblagépet. Módosítsa ezt a Fire OS beállításaiban, vagy futtassa az alábbi parancsot USB-n keresztül. Előbb [telepítse az `adb` eszközt a számítógépére](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. A zárolási képernyő és a rajta megjelenő hirdetések eltávolítása

1. Távolítsa el a Special Offers szolgáltatást (a hirdetéseket) az Amazon-fiókjában vagy az eszköz beállításaiban.
2. Állítsa a **Képernyőzár** beállítást **Nincs** értékre. A Fire OS nem engedi, hogy más alkalmazások a zárolási képernyő fölött jelenjenek meg.

Ha nem tudja eltávolítani a hirdetéseket, állítsa a fényerőt a minimumra (`3` a `255`-ből), és tartsa bekapcsolva a képernyőt. A [beépített megjelenítő](/hu/manage/built-in-renderer/#setting-it-up) bekapcsolva tartja a képernyőt, amíg a **Tétlenség miatti elsötétítés megakadályozása** be van kapcsolva, az **Automatikus alvás** pedig ki van kapcsolva. Ezek az alapértelmezett beállítások.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. A Show Mode, az Alexa és a képernyővédő kikapcsolása

A Fire OS beállításaiban kapcsolja ki az **Alexa Hands-Free**, a **Show Mode** és a **Képernyővédő / Dreams** funkciót. A tápellátás be- vagy kikapcsolásakor a Show Mode és a képernyővédő eltakarhatja a vezérlőpultot.

<a id="6-limit-charging-to-80"></a>

### 6. A töltés korlátozása 80%-ra

Ha az akkumulátort folyamatosan 100%-os töltöttségen tartja, hamarabb felpuffad. A Panel Assistant a gyári Fire OS alatt nem tudja korlátozni a töltést.

1. Csatlakoztassa a töltőt egy, a Home Assistant által vezérelt okoskonnektorhoz.
2. A Panel Assistant 1.1 **Akkumulátor töltöttsége** entitásával állítsa be, hogy az okoskonnektor **80%**-nál kikapcsoljon, **20%**-nál pedig bekapcsoljon.
3. Ha a táblagép zárt keretben van, figyelje az **Akkumulátor hőmérséklete** entitást.

<a id="7-check-the-mount"></a>

### 7. A tartó ellenőrzése

- A tokérzékelő közelébe helyezett mágnes kikapcsolja a képernyőt. Használjon mágnes nélküli keretet, vagy bekapcsolt képernyővel próbálja ki a mágnesek helyzetét.
- Tartsa szárazon az USB-C csatlakozót, és gondoskodjon a megfelelő szellőzéséről. A csatlakozóba kerülő nedvesség leállíthatja a töltést.

<a id="return-to-the-dashboard-automatically"></a>

## Automatikus visszatérés a vezérlőpultra

Használja a [beépített megjelenítőt](/hu/manage/built-in-renderer/#setting-it-up), amely megjeleníti a Home Assistant vezérlőpultját. Az útmutatóból megtudhatja, hogyan jelentkezhet be, hogyan választhat vezérlőpultot, és hogyan nyithatja meg a **Konfigurálás** oldalt.

A **Konfigurálás** oldalon a **Viselkedés** speciális beállításai között kapcsolja be az **Alkalmazásfelügyelet** funkciót. Ha egy másik alkalmazás nyitva marad, a funkció körülbelül öt perc múlva visszavált a vezérlőpultra.

Az **Android zárolása a vezérlőpultra** funkcióhoz rootjogosultság szükséges. A gyári Fire OS ezt nem biztosítja, így a funkció itt nem működik.

<a id="webview-and-https"></a>

## WebView és HTTPS

Soha ne telepítse kézzel a `com.android.webview` vagy a `com.google.android.webview` csomagot. Az Android figyelmen kívül hagyja, a Panel Assistant pedig elutasítja ezeket. Frissítések csak a Fire OS-en vagy az Amazon Appstore-on keresztül érkeznek.

A Fire OS 7.3.3.1 a Chromium 120-at tartalmazza, amely jelenleg megjeleníti a Home Assistant irányítópultjait. Ez a verzió elmarad a Home Assistant 2026.12 által [minimumként előírt Chromium 132-től](/hu/hardware/guides/home-assistant-frontend-floor/), ezért a Home Assistant a régebbi, lassabb változatot szolgálja ki.

Az 1.1.0-rc2 verziótól a Panel Assistant ehelyett [saját böngészőmotort](/hu/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) telepít, ha van elég szabad tárhely. Ha a táblagépen még az alkalmazás 1.0-s verziója fut, a böngészőmotort egy frissítéssel később kapja meg.

Ha HTTPS-t használ Let's Encrypt-tanúsítvánnyal, a tanúsítványláncnak az **ISRG Root X1** gyökértanúsítványhoz kell vezetnie. A Fire OS 7.3.3.1 nem tartalmazza az **ISRG Root X2** gyökértanúsítványt.

<a id="disable-amazon-apps-optional"></a>

## Amazon-alkalmazások letiltása (opcionális)

Ezek a parancsok USB-n keresztül futtathatók a Fire OS 7.3.2.2 és újabb verzióin. Egy letiltás visszavonásához futtassa az `adb shell pm enable <package>` parancsot.

Windows PowerShellben az alábbi parancsblokk nem működik. Helyette minden csomagnévhez külön futtassa a `.\adb.exe shell pm disable-user --user 0 <package>` parancsot.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```

Hagyja engedélyezve a következőket:

- **A táblagép működéséhez szükséges:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **A WebView Appstore-on keresztüli frissítéséhez szükséges:** `com.amazon.venezia`
- **A Fire OS által védett csomagok:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Ezek letiltása sikertelen lesz.

<a id="hardware"></a>

## Hardver

|             |                                                                                                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell      | `KFTRWI`, kódnév: `trona`                                                                                                                                                        |
| Processzor  | MediaTek **MT8183**, 8 mag (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` és `armeabi-v7a`                                                                                          |
| Memória     | **3 GB** RAM, **32 GB** eMMC tárhely (24 GiB az alkalmazások és adatok számára), microSD-foglalat                                                                                |
| Kijelző     | 10,1 hüvelykes IPS LCD, álló helyzetben **1200×1920**, 240 dpi, 60 Hz, álló vagy fekvő helyzetben szerelhető fel                                                                 |
| Fényerő     | Az Android beállításaiban `3` és `255` között állítható, alapértelmezett értéke `77`                                                                                             |
| Android     | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                             |
| Érzékelők   | Környezetifény-érzékelő, gyorsulásmérő, Hall-kapcsoló a mágneses tokhoz. **Nincs közelségérzékelő, giroszkóp vagy iránytű**. Érintéssel vagy a Home Assistantból ébresztheti fel |
| Kamerák     | 2 MP-es előlapi kamera (opcionális élőkép, alapértelmezés szerint kikapcsolva, nincs mozgásérzékelés), 5 MP-es hátlapi kamera, amelyet a falhoz simuló felszerelés eltakar       |
| Hang        | Két mikrofon, hangszórók, 3,5 mm-es jackcsatlakozó, USB-C- és Bluetooth-hangátvitel, 25 hangerőfokozat                                                                           |
| Akkumulátor | 6300 mAh Li-ion                                                                                                                                                                  |
| Hálózat     | Kétsávos Wi-Fi, Bluetooth / BLE, vezetékes Ethernet USB-C-s Ethernet- és tápelosztóval használható                                                                               |
| Gombok      | Bekapcsoló, hangerő fel, hangerő le. Nincs rezgőmotor                                                                                                                            |
| Root        | Nincs a gyári Fire OS alatt (zárt bootloader, SELinux kényszerítő módban)                                                                                                        |
