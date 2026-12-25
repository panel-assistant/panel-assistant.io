---
title: Aqara Panel Hub S1 Plus
description: Az Aqara Panel Hub S1 Plus gyári firmware-rel zárolt és nem támogatott. Hardveradatok azoknak a tulajdonosoknak, akik már saját Androidot futtatnak rajta.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Kutatás
root: Gyári firmware-rel nincs roothozzáférés; zárolt rendszerbetöltő és éles, user típusú Android-kiadás
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, 4.5.80_0016.0017 firmware)'
webview_can_reach: 'A tulajdonos által előkészített Androidon korszerű, 32 bites armeabi-v7a WebView-ra kell frissíteni'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A Panel Assistant nem támogatja ezt a panelt az Aqara gyári firmware-ével. Ha még vásárlás előtt állsz, [válassz támogatott panelt](/hu/install/supported-panels/).

Ezek az adatok azoknak a tulajdonosoknak szólnak, akik már saját Androidot futtatnak a panelen. A `4.5.80_0016.0017` firmware-ből származnak, működő panelen nem teszteltük őket. Nincs mellékelt profil, így a panelalkalmazás a Generic profilt használná, a relék és a Zigbee rádió vezérlése nélkül.

<a id="stock-firmware"></a>

## Gyári firmware

A panel rendszerbetöltője és az Android 10 éles kiadása is zárolt. A `LumiSettings` beállítási alkalmazásban a felhasználó számára sem a Fejlesztői beállítások, sem az ADB-kapcsoló nem érhető el, és rootjog nélkül nincs lehetőség ADB-n keresztüli telepítésre. Nem adunk útmutatást a zárolás feloldásához, a firmware cseréjéhez vagy emelt jogosultságú hozzáféréshez.

<a id="models"></a>

## Modellek

| Adat                                       | Érték                                                |
| ------------------------------------------ | ---------------------------------------------------- |
| Modellazonosító, globális (EU, US, AU, KR) | `lumi.switch.agl003`                                 |
| Modellazonosító, Kína                      | `lumi.switch.acn034`                                 |
| Termékkód, Wi-Fi                           | `JYMKP01LM`                                          |
| Termékkód, USB Ethernet (`eth0`)           | `JYMKP02LM`                                          |
| Alaplap                                    | `Allwinner/peony_evb2/peony-perf1`, platform `peony` |

<a id="apps-webview-and-https"></a>

## Alkalmazások, WebView és HTTPS

- **Alkalmazások:** csak a 32 bites `armeabi-v7a` kiadások futnak, az `arm64-v8a` kiadások nem.
- **WebView:** a gyári Chromium `74.0.3729.186` túl régi a mai Home Assistant-irányítópultokhoz. Cseréld le [a panel sorában](/hu/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements) szereplő korszerű `armeabi-v7a` kiadásra, amelynek működését ezen a panelen még nem ellenőriztük. A Panel Assistant beépített megjelenítőjének is szüksége van rá.
- **HTTPS:** a gyári tanúsítványtárolóban szerepel az `ISRG Root X1`, az `ISRG Root X2` viszont hiányzik. Ha Let's Encryptet használsz, a tanúsítványláncnak közvetlenül vagy keresztaláíráson keresztül az `ISRG Root X1`-hez kell kapcsolódnia. [Tanúsítványhiba javítása](/hu/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Az Aqara alkalmazásainak lecserélése

A `com.lumi.systemmanager` minden rendszerindításkor lefuttatja a `setprop sys.gateway.config 3` parancsot a közelségérzékelő elindításához. Csak akkor tiltsd le az alkalmazást, ha valami más lefuttatja ezt a parancsot rendszerindításkor, különben az érzékelő soha nem indul el.

Hagyd engedélyezve a `com.lumi.settings` csomagot, mert hiányzik az Android szokásos Beállítások alkalmazása.

A firmware statikus elemzése alapján az alábbi alkalmazások letiltása jöhet szóba. Egyik letiltását sem teszteltük működő panelen. A `com.lumi.ota` a frissítőalkalmazás.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Egyéb:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relék és teljesítménymérés

Először állítsd le a gyártói `ha_*` démonokat (`sys.svc.gateway=100`), mert ezek is használni próbálják a soros portot. A levehető fali alap a `/dev/ttyS3` porton keresztül vezérli a reléket `115200 8N1` beállítással. Nincsenek közvetlen GPIO- vagy sysfs-csomópontok.

Parancs: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Erőforrás-azonosító          | Funkció                                                                     |
| ---------------------------- | --------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | 1–3. relé                                                                   |
| `0.12.85`                    | Terhelési teljesítmény (W)                                                  |
| `0.13.85`                    | Összesített energia                                                         |
| `8.0.2014`                   | Védelem: `0` normál, `1` túlmelegedés (`85 °C`), `2` túlterhelés (`2200 W`) |
| `8.0.2022`                   | A fali alap firmware-verziója                                               |

<a id="zigbee-and-thread-radio"></a>

## Zigbee- és Thread-rádió

A rádió közvetlen használata előtt állítsd le a gyártói `zigbee_*` démonokat (`sys.zigbee.ota=21`). A rádió egy Silicon Labs EFR32MG Multi-PAN rádiós társprocesszor (RCP).

| Csatlakozás   | Érték                                                          |
| ------------- | -------------------------------------------------------------- |
| SPI           | `/dev/spidev2.0`, `4 MHz` működés közben, `2 MHz` frissítéskor |
| Megszakítás   | `PH19` / `gpio243`                                             |
| Ébresztés     | `PB8` / `gpio40`                                               |
| Visszaállítás | `PB7` / `gpio39`                                               |

<a id="sensors-sound-and-screen"></a>

## Érzékelők, hang és kijelző

- **Közelség:** `VI5300`, Android `TYPE_PROXIMITY`, **fordított bináris jel** (`1.0` = közel, `0.0` = távol). Újraindítás után inaktív marad, amíg le nem fut a `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Távolság milliméterben:** `/dev/vi5300`. Az `ioctl` `0x8010700c` kiolvassa a 16 bájtos távolságadat-struktúrát, a `0x4004700f` pedig beállítja az érzékelési küszöböt.
- **Környezeti fény:** `MK6212`, `TYPE_LIGHT`.
- **Hang:** hangszóró és 4 csatornás digitális mikrofontömb (`AudioRecord`, az `1`-es ALSA-kártyán a `0`–`3` sorszámú mikrofonvezérlők).
- **Kijelző:** `720x1440` álló vagy `1440x720` fekvő tájolásban, képpontsűrűség `240`.
- **Háttérvilágítás:** `Settings.System.screen_brightness`, `0`–`255`. A `/sys/class/leds/lcd-backlight/brightness` csak a `system` számára érhető el.
- **A processzor hőmérséklete:** `/sys/class/thermal/thermal_zone0/temp`, ezred Celsius-fokban.
- **Nincs beépítve:** kamera, gyorsulásmérő, giroszkóp, magnetométer, hőmérséklet- vagy páratartalom-érzékelő.
