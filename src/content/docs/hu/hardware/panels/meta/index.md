---
title: Meta Portal termékcsalád
description: Mely Meta Portal modelleken működik a Panel Assistant, hogyan különböztetheted meg őket, és mit érdemes tudni, mielőtt használt Portalt vennél.
vendor: Meta
panelIndex: true
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ha Portalt vennél, a **Portal 10" (2. generáció)** modellt keresd **WD50JM** modellszámmal. Csak ezt a Portalt teszteltük. Bejelentkezve kell maradnod a Meta-fiókodba. Először olvasd el a [Vásárlás előtt](/hu/hardware/panels/meta/portal-10-gen2/#before-you-buy) szakaszt, mert a beállításhoz használt hibakeresési kapcsolat (ADB) alapértelmezés szerint újraindítás után nem áll helyre.

<a id="models-and-support"></a>

## Modellek és támogatás

| Modell                                                                    | Megjelenés | Kijelző                               | Android | Eszközkódnév                        | Panel Assistant-támogatás                                                        |
| ------------------------------------------------------------------------- | ---------- | ------------------------------------- | ------- | ----------------------------------- | -------------------------------------------------------------------------------- |
| **[Portal 10" (2. generáció)](/hu/hardware/panels/meta/portal-10-gen2/)** | 2019       | 10,1 hüvelyk, 1280×800                | 10      | `omni` (mérve)                      | **Előzetes**, egy készüléket teszteltünk                                         |
| [Portal Mini](/hu/hardware/panels/meta/portal-mini/)                      | 2019       | 8 hüvelyk, 1280×800                   | 10      | `omni` (egy tulajdonos beszámolója) | Teszteletlen. Családprofil                                                       |
| [Portal+ (2. generáció)](/hu/hardware/panels/meta/portal-plus-gen2/)      | 2021       | 14 hüvelyk, 2160×1440                 | 10      | `cipher` (közösségi beszámoló)      | Teszteletlen. Családprofil                                                       |
| [Portal Go](/hu/hardware/panels/meta/portal-go/)                          | 2021       | 10,1 hüvelyk, 1280×800, akkumulátoros | 10      | `terry` (közösségi beszámoló)       | Teszteletlen                                                                     |
| [Portal (1. generáció)](/hu/hardware/panels/meta/portal-gen1/)            | 2018       | 10,1 hüvelyk, 1280×800                | 9       | `aloha` (tulajdonosi beszámolók)    | Teszteletlen. A beszámolók szerint van fényérzékelője, de mozgásérzékelője nincs |
| [Portal+ (1. generáció)](/hu/hardware/panels/meta/portal-gen1/)           | 2018       | 15,6 hüvelyk, 1920×1080, elforgatható | 9       | `aloha` (tulajdonosi beszámolók)    | Teszteletlen                                                                     |
| Portal TV                                                                 | 2019       | Nincs, televízióhoz csatlakozik       | 9       | `ripley` (tulajdonosi beszámolók)   | **Nem támogatott**, mivel nincs sem saját kijelzője, sem érintéses bevitele      |

A Portal-profilokhoz a panelalkalmazás 1.0-s vagy újabb verziója szükséges. Az 1.1-es verzió profiljait még nem ellenőriztük fizikai készüléken. A teszteletlen modellek adatai a Metától és nyilvános beszámolókból származnak.

<a id="set-up-a-portal"></a>

## A Portal beállítása

:::caution
**Maradj bejelentkezve a Meta-fiókodba, és ne tiltsd le a Meta beállítóalkalmazását.** Amikor eltávolítottuk a fiókot és letiltottuk az alkalmazást, a tesztelt Portalról eltűnt az ADB-kapcsoló. Csak [hardveres visszaállítással](/hu/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) tudtuk visszahozni, ami mindent töröl.
:::

Ezek a lépések a 10 hüvelykes, 2. generációs modellen működtek. Más modelleken még nem ellenőriztük őket. [A Meta minden modellnél ismerteti az ADB-kapcsolót](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/).

A 3. lépésben a Panel Assistant megpróbálja kikapcsolni az Android csomagellenőrzőjét az `omni` vagy `aloha` kódnevet jelentő Portalokon. Az 1.1.0-rc2 verziótól ezt a `cipher` és a `terry` esetén is megpróbálja. Korábbi verziók használatakor ezek a modellek elutasíthatják az alkalmazásfrissítéseket. Az Android ezután kihagyja a Meta aláírás-ellenőrzését az alkalmazások és frissítéseik telepítésekor.

Az **Eltávolítás erről a panelről** művelet hálózati ADB-n keresztül megpróbálja visszaállítani a beállítást, de az eltávolítás akkor is folytatódhat, ha ez nem sikerül.

1. A beállítás során a Facebookkal jelentkezz be a Meta-fiókodba, mert nálunk a WhatsApp nem működött. Ha teheted, utasítsd el a firmware letöltését, mert a Meta nem tesz közzé módszert a korábbi verzió visszaállítására.
2. Nyisd meg a **Beállítások › Hibakeresés** menüt, és koppints az [**ADB engedélyezve**](/hu/hardware/panels/meta/portal-10-gen2/#enabling-adb) kapcsolóra. Ha a készülék kéri, add meg a Meta-fiókodhoz a beállítás során megadott PIN-kódot.
3. Telepítsd a panelalkalmazást a Home Assistantból az [USB-s telepítővel](/hu/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## A modell azonosítása

A 10 hüvelykes, 2. generációs készülék címkéjén a **WD50JM** modellszámot keresd. Az eladók gyakran minden generációt egyszerűen „Portal” néven hirdetnek. A régebbi, 1. generációs Portal kijelzője ugyanakkora, de nincs rajta háromállású adatvédelmi csúszókapcsoló.

Más modelleknél hasonlítsd össze a kijelzőt a [fenti táblázat](#models-and-support) adataival.

Telepítés után a panelalkalmazás [diagnosztikájában](/hu/manage/troubleshooting/) láthatod, melyik profilt választotta. A kódnév a `Device=` sor végén, zárójelben szerepel. A tulajdonosok beszámolói szerint mindkét 1. generációs modell kódneve `aloha`, ezért az alkalmazás a hardver nevét is ellenőrzi.

| Az Android által jelentett adatok                         | Profil                                                                |
| --------------------------------------------------------- | --------------------------------------------------------------------- |
| A modell **Portal**, az eszközkódnév `omni`               | [Portal 10" (2. generáció)](/hu/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                                   | Portal Go, az 1.1-es verziótól                                        |
| A hardver neve `ohana`                                    | Portal (1. generáció), az 1.1-es verziótól                            |
| Az eszközkódnév és a hardver neve egyaránt `aloha`        | Portal+ (1. generáció), az 1.1-es verziótól                           |
| Minden más `omni`, `aloha` vagy `ohana`, illetve `cipher` | Meta Portal családprofil                                              |
| Minden más, a `ripley` is                                 | [Általános](/hu/install/supported-panels/#every-other-android-panel)  |

A családprofil támogatja a kijelző teljes kikapcsolását. A panelalkalmazás maga ellenőrzi, hogy van-e kamera, mikrofon és fényérzékelő.

Ha teszteletlen modelled van, [küldd el](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) a kódnevét és a profilját.

<a id="limits-to-expect"></a>

## Várható korlátok

- **Nincs szükség rootjogra.** A gyári Portalokon nincs rootjog. Ha a panelalkalmazás [frissítésekor](/hu/hardware/panels/meta/portal-10-gen2/#updates) az Android telepítési párbeszédablaka a képernyőn marad, koppints a **Telepítés** gombra.
- **Távoli nézet:** az 1.1-es verziótól a Home Assistantból láthatod a beépített irányítópultot, és koppinthatsz az elemeire, amíg a panelen az irányítópult látható. Más képernyőkhöz rootjog vagy Android 11 kell. A tesztelt Portalon egyik sincs.
- **Csak a Meta frissítheti a WebView-t** az ellenőrzött gyári firmware-en. A tesztelt Portal gyárilag Chromium **131**-gyel érkezett. A Meta 2026 novemberében **138**-ra frissítette.
- **A Chromium 138 már nem kap Chromium-biztonsági javításokat.** Nem tudunk olyan irányítópulthibáról, amelyet ez okozott volna. Más modelleken nem ellenőriztük a WebView verzióját.
- [A Meta 2022-ben leállította a Portal értékesítését](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Számíts rá, hogy idővel a Meta további szolgáltatásai és esetleg a bejelentkezés sem fog működni. A panelalkalmazás működése ezektől a szolgáltatásoktól független.
- **A fiók felett kizárólag a Meta rendelkezik**, és a fióktól függ az ADB-kapcsoló elérhetősége. A gyári visszaállítás utáni beállítás is ettől függ.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 és közösségi beüzemelés

A Panel Assistantnak nincs szüksége erre a módszerre, és nem is használja. A próbálkozások lefagyaszthatják vagy újraindíthatják az eszközt.

A [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) a Linux kernel hibája, amely lehetővé teheti, hogy egy rosszindulatú alkalmazás átvegye az eszköz irányítását. [Magas súlyosságú besorolást kapott](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), a CVSS 3.1 szerinti pontszáma **7,8**.

Egy [közösségi kutatás](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) a hibát kihasználva ideiglenesen emelt jogosultságot szerez a Portalokon. A szerző 2026. október 29-i beszámolója szerint [a következő buildeket tesztelte](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Modell                                 | Firmware-build     |
| -------------------------------------- | ------------------ |
| Portal és Portal+ (1. generáció)       | `1041515800015050` |
| Portal 10" (2. generáció), Portal Mini | `3051355900018050` |
| Portal+ (2. generáció)                 | `4051355900018050` |
| Portal Go                              | `5051355900018050` |

Ezeket mi nem teszteltük. Más buildeken előfordulhat, hogy a módszer nem működik.

- **A projekt által ajánlott `kiosk` beállítás másik alkalmazásra cseréli a Panel Assistantot.** Másik alkalmazást telepít kezdőképernyőként és eszköztulajdonosként (Device Owner), eltávolítja a Meta-fiókokat és letilt szolgáltatásokat.
- **A módszer nem javítja ki a hibát.** A kutatás során nem találtak igazolt módszert a WebView frissítésére.

## Firmware

Buildek, letöltések a Metától és az Internet Archive másolatai. A Meta hivatkozásai lejárhatnak.

- [Portal (1. generáció)](/hu/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generáció)](/hu/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generáció)](/hu/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/hu/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generáció)](/hu/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/hu/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/hu/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Más elnevezések

Facebook Portal, Portal Plus.
