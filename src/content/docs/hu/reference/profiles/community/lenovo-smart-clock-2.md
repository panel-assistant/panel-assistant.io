---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Hardver- és beállítási tudnivalók a gyári Android 10 Go rendszert futtató Lenovo Smart Clock 2 (CD-24502F, Helios) kizárólag importálható közösségi profiljához.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Ez a kizárólag importálható közösségi profil a Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`) gyári firmware-ének statikus elemzésén alapul. A projekt nem mellékeli, nem választja ki automatikusan és nem ellenőrizte hardveren. A Panel Assistant nem biztosít rendszerbetöltő-feloldó, BROM/EDL- vagy firmware-író eszközöket.
:::

A Lenovo Smart Clock 2 (`LenovoCD-24502F`, `Helios` alaplap) egy 4,0 hüvelykes asztali okosóra, amely gyári Android 10 Go rendszert (`QP1A.190711.020`, `ro.config.low_ram=true`) futtat 1 GB RAM-mal és kizárólag 32 bites `armeabi-v7a` felhasználói környezettel. A készülékházon nincs USB-port, az USB-adatvonal a hátoldali mágneses dokkoló rugós érintkezőire fut, a gyári `user/release-keys` firmware pedig nem biztosít `su` parancsot. A profil ezért kizárólag a tulajdonos által előkészített, rootjog nélküli indítóalkalmazásos vagy kioszküzemhez készült.

|                              |                                                                                                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | `lenovocd-24502f` modell                                                                                                                             |
| SoC                          | MediaTek MT8167S (`mt8167s-som`)                                                                                                                     |
| Android                      | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                             |
| Felhasználói ABI             | Kizárólag 32 bites `armeabi-v7a` (a `ro.product.cpu.abilist64` üres)                                                                                 |
| Kijelző                      | 480×800 WVGA, 4,0 hüvelyk, `ro.sf.lcd_density=240`                                                                                                   |
| RAM                          | 1 GB (`low_ram`)                                                                                                                                     |
| Rootjog                      | Nincs (`su_form: none`, `app_can_su: false`)                                                                                                         |
| Érzékelők                    | Kétféle Android környezetifény- és közelségérzékelő (`stk3x1x` / `ltr559`), valamint koppintás- és szundiérzékelő gyorsulásmérő (`mc3416` / `da213`) |
| Fizikai kezelőszervek        | Hangerő fel/le és hátoldali, aktív alacsony szintű mikrofonnémító csúszka (`KEY_MICMUTE`, 248-as billentyűkód)                                       |
| Kamera, relék és rádiók      | Nincs előlapi kamera (`camera: false`), beépített relé, Zigbee- vagy Thread-rádió                                                                    |
| Képernyő kikapcsolása        | `brightness-zero` (óvatos alapbeállítás, a gyári Android 10 Go támogatja a szokásos Android-alvó módot is)                                           |

<a id="memory-webview-and-tls-trust"></a>

## Memória, WebView és megbízható TLS-tanúsítványok

Az 1 GB RAM és az Android 10 Go alacsony memóriahatárai miatt a nagy erőforrásigényű Home Assistant-irányítópult vagy a WebView és egy kamera-adatfolyam egyidejű használata esetén a rendszer memóriahiány miatt leállíthatja a folyamatokat. Válassz könnyű irányítópultot, például éjjeliszekrényre szánt órát vagy a 480×800-as képernyőre méretezett kompakt csempekártyákat.

Minden APK-nak, beépített megjelenítőcsomagnak és natív segédprogramnak `armeabi-v7a` binárisokat kell biztosítania, mert a 64 bites `arm64-v8a` binárisok nem futnak. Az API 29 gyári AOSP `com.android.webview` csomagja elavult. A rendszerszintű tanúsítványtárban az `ISRG Root X1` (`6187b673.0`) jelen van, az `ISRG Root X2` (`8794b4e3.0`) hiányzik. Frissítsd az `armeabi-v7a` `com.android.webview` csomagot (kerüld a fordított proxykkal hibás régebbi Bromite-buildeket), vagy használd az `armeabi-v7a` beépített megjelenítőt.

<a id="vendor-packages"></a>

## Gyártói csomagok

Ha a tulajdonos a Panel Assistantot választotta indítóalkalmazásnak, a következő gyári csomagok biztonságosan letilthatók, vagy a működésük korlátozható:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-vevő)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` és `AsseccoryOTA` (a dokkoló OTA-frissítése)

Hagyd engedélyezve a `com.google.oem` csomagot, kivéve, ha igazoltad, hogy az adott készülék nem használja.

<a id="first-activation"></a>

## Első aktiválás

A [közösségi katalógus útmutatója](/hu/reference/profiles/community/) alapján importáld a Panel Assistant 1.1-hez tervezett `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` fájlt. Ellenőrizd és aktiváld úgy, hogy valaki lássa és meg tudja érinteni az órát. Újraindítás után:

1. Ellenőrizd, hogy a Profilok oldalon az `Unofficial Lenovo Smart Clock 2 (CD-24502F)` aktív, és a rendszer nem váltott vissza a Generic profilra.
2. Próbáld ki a fényerő csökkentését, a képernyő kikapcsolását és az ébresztést a panel kezelőfelületén és a Home Assistantból is.
3. Ellenőrizd, hogy a mért környezeti fény és közelség követi a tényleges változásokat, valamint hogy működnek a hangerőgombok és a hátoldali mikrofonnémító csúszka.
4. Próbáld ki a <span lang="en">**Rollback**</span> (Visszagörgetés) műveletet, mielőtt felügyelet nélkül használod a profilt.
