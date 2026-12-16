---
title: Sunworld YC-SM55P
description: Tulajdonosi beszámoló a Sunworld YC-SM55P irányítópultjának kompatibilitásáról és az egyes próbák eredményeiről.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 hüvelyk, 1280 × 720
support: Közösség által tesztelt
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: A tulajdonos szerint Generic eszközként működött, és a beépített megjelenítő sikeres megjelenítést jelzett. Az érintéses vezérlést külön nem igazolták.
      - behavior: proximity
        outcome: not-fitted
        notes: A tulajdonos megerősítette, hogy nincs beépített közelségérzékelő.
      - behavior: leds
        outcome: not-fitted
        notes: A tulajdonos szerint nincsenek színes LED-ek.
    limitations:
      - A beszámoló a Generic profilra vonatkozik. Egy később közzétett közösségi profil nem igazolja az aktiválást vagy a hardver támogatását.
      - A panelt Sunworld YC-SM55P néven árulják, az alaplapja Portworld P76S01. Az Android nyers modellazonosítója rk3576s_u.
      - A tulajdonos megerősítette, hogy a panelben nincs kamera. A firmware-ben szereplő deklarációk önmagukban nem igazolják a fizikai hardver jelenlétét.
---

Egy tulajdonos az irányítópult alapvető működéséről számolt be a Generic profillal. Az egyes vezérlők és érzékelők eredményei külön szerepelnek alább. A beszámoló egyetlen eszközről készült, műszeres vizsgálat nélkül, és nem terjed ki minden firmware-verzióra.

<a id="initial-debugging-access"></a>

## Kezdeti hibakeresési hozzáférés

A vizsgált Android 14-es builden (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) gyári Android 14 fut (`Launcher3QuickStep` és a gyári Beállítások alkalmazás, gyártói kioszkkorlátozás nélkül). **Az USB-hibakeresés és a hálózati ADB az 5555-ös TCP-porton már gyárilag be van kapcsolva.** Csatlakoztasd a panelt Wi-Fi- vagy Ethernet-hálózathoz, nézd meg az IP-címét a beállításokban, és add meg a Panel Assistantnak a `<ip>:5555` címet. Adatátvitelre alkalmas USB-kábelt is csatlakoztathatsz az [USB-telepítő](/hu/install/install-over-usb/) használatához. Az Android 14 szabványos **Beállítások → A táblagépről → Buildszám** (koppints hétszer) → **Rendszer → Fejlesztői beállítások** útvonala is elérhető.

Az eladók Android 11-es vagy 13-as változatokat is hirdetnek. Ezeket firmware alapján nem ellenőriztük, ezért rendelés előtt ellenőrizd, melyik Android-verziót vásárolod. Ha elakad a panel, lásd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.

<a id="published-specifications"></a>

## Közzétett műszaki adatok

Egy AliExpress-hirdetésben Sunworld márkanéven szerepel a panel 5,5 hüvelykes, 1280 × 720-as IPS-kijelzővel, két mikrofonnal, 1 W-os hangszóróval, kamera nélkül, RJ45-csatlakozóval, 12 V-os egyenáramú vagy Etherneten keresztüli tápellátással. A hirdetés címében az RS485 is szerepel. Az eladók Android 11-gyel vagy 13-mal hirdetik a panelt, a fenti tulajdonosi beszámoló viszont egy Android 14-es példányról szól. Ezek a 2026 novemberében olvasott eladói állítások, mérések nem támasztják őket alá. [Hirdetés](https://www.aliexpress.com/item/1005012430488902.html).
