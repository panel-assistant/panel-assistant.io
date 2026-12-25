---
title: Lenovo Smart Clock 2 (CD-24502F)
description: A gyári Android 10 Go rendszert futtató Lenovo Smart Clock 2 (CD-24502F, Helios) közösségi profiljának kipróbálása.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ezt a közösségi profilt olyan Lenovo Smart Clock 2 órán (`LenovoCD-24502F`, `Helios` alaplap) használd, amelyet már magad előkészítettél. A profil a gyári `1.2.2` firmware-en alapul. A projekt még nem tesztelte valódi órán.

A Panel Assistant nem biztosít eszközöket az óra zárolásának feloldásához vagy a firmware írásához. Az USB-adatátvitel a mágneses dokkoló érintkezőin keresztül történik, USB-port nincs. Az órán nincs rootjog, előlapi kamera, relé, Zigbee- vagy Thread-rádió.

<a id="first-activation"></a>

## Első aktiválás

1. Maradj az óra közelében, hogy elérd, és a [közösségi katalógus útmutatója](/hu/reference/profiles/community/#trying-a-community-profile-safely) alapján importáld, ellenőrizd és aktiváld a `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` fájlt. Ehhez a Panel Assistant 1.1 szükséges. A fájl mappájára mutató hivatkozást a [katalógusban](/hu/reference/profiles/community/#catalogue) találod.
2. Újraindítás után ellenőrizd, hogy a Profilok oldalon az `Unofficial Lenovo Smart Clock 2 (CD-24502F)` profil aktív, nem az Általános.
3. Próbáld ki a fényerő csökkentését, a képernyő kikapcsolását és az ébresztést a panel kezelőfelületén és a Home Assistantból is.
4. Ellenőrizd, hogy változnak-e a fény- és közelségérzékelők által mért értékek, majd próbáld ki a hangerőgombokat és a hátoldali mikrofonnémító csúszkát.
5. Mielőtt felügyelet nélkül hagyod az órát, gyakorold a visszaváltást. A Profilok oldalon a **Saját panelek** alatt válaszd az **Automatikus** lehetőséget, ellenőrizd, hogy megváltozik-e a profil, majd válaszd ki újra ezt a profilt.

A **Helyreállítás** alatt a **Visszaállítás az utolsó működő profilra** lehetőség nem érhető el, amíg az órához ki van választva egy profil. Válaszd helyette az **Automatikus** lehetőséget.

<a id="webview-and-memory"></a>

## WebView és memória

Frissítsd a rendszer WebView-csomagját (`com.android.webview`) egy 32 bites `armeabi-v7a` verzióra. A gyári verzió elavult. Kerüld a régebbi Bromite-verziókat, mert azokban ismét jelentkeznek a fordított proxykat érintő hibák.

A beépített megjelenítő ugyanezt a WebView-t használja, így ahhoz is szükséges a frissítés. A projekt még egyetlen verzióról vagy telepítési módszerről sem erősítette meg, hogy működik ezen az órán.

Válassz kis erőforrásigényű irányítópultot, például éjjeliszekrényre szánt órát vagy a 480×800-as képernyőre méretezett kompakt csempekártyákat. Az 1 GB RAM miatt az Android alkalmazásokat zárhat be, ha nagy erőforrásigényű irányítópultot használsz, vagy az irányítópult mellett egy kamera élőképét is megjeleníted.

<a id="vendor-packages"></a>

## Gyártói csomagok

Ha a Panel Assistantot használod indítóalkalmazásként, a következő gyári csomagokat biztonságosan letilthatod:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-vevő)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) és `com.tonly.helios.ota` (`AsseccoryOTA`, a dokkoló OTA-frissítése)

Hagyd engedélyezve a `com.google.oem` csomagot, kivéve, ha ellenőrizted, hogy az órád nem használja.

<a id="hardware-and-software"></a>

## Hardver és szoftver

|                              |                                                                                                                                                                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | `lenovocd-24502f` modell                                                                                                                                                                            |
| SoC                          | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                                                    |
| Android                      | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                                                            |
| A felhasználói tér ABI-ja    | Kizárólag 32 bites `armeabi-v7a` (a `ro.product.cpu.abilist64` üres), az `arm64-v8a` alkalmazások nem futnak                                                                                        |
| Kijelző                      | 480×800 WVGA, 4,0 hüvelyk, `ro.sf.lcd_density=240`                                                                                                                                                  |
| RAM                          | 1 GB (`low_ram`)                                                                                                                                                                                    |
| Rootjog                      | Nincs (`su_form: none`, `app_can_su: false`)                                                                                                                                                        |
| Érzékelők                    | Két forrásból származó környezetifény- és közelségadatok az Androidban (`stk3x1x` / `ltr559`), valamint a koppintás érzékelésére és a szundi funkcióhoz használt gyorsulásmérő (`mc3416` / `da213`) |
| Fizikai kezelőszervek        | Hangerő fel/le és hátoldali, alacsony jelszinten aktív mikrofonnémító csúszka (`KEY_MICMUTE`, 248-as billentyűkód)                                                                                  |
| Kamera, relék és rádiók      | Nincs előlapi kamera (`camera: false`), beépített relé, Zigbee- vagy Thread-rádió                                                                                                                   |
| Képernyő kikapcsolása        | Alapértelmezés szerint `brightness-zero` (a gyári Android 10 Go a szokásos alvó módot is támogatja)                                                                                                 |

A rendszerszintű tanúsítványtárban az `ISRG Root X1` (`6187b673.0`) jelen van, az `ISRG Root X2` (`8794b4e3.0`) hiányzik.
