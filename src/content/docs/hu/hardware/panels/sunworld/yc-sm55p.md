---
title: Sunworld YC-SM55P
description: Csatlakoztasd a Sunworld YC-SM55P panelt a Panel Assistanthoz, és nézd meg, mi működött egy tulajdonos beszámolója szerint.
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Kezdeti hibakeresési hozzáférés

1. Csatlakoztasd a panelt Wi-Fi- vagy Ethernet-hálózathoz, és nézd meg az IP-címét a Beállításokban.
2. A Panel Assistantban válaszd a **Panel hozzáadása a hálózaton** lehetőséget, és add meg az IP-címet portszám nélkül. Az alkalmazás automatikusan megpróbál csatlakozni az 5555-ös porton.

Használhatsz adatátvitelre alkalmas USB-kábelt és [USB-telepítőt](/hu/install/install-over-usb/) is. Arról nincs itt adat, hogy a készülékházon hol található az USB-port.

A vizsgált builden Android 14 fut: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. Az USB-hibakeresés és az 5555-ös TCP-porton elérhető hálózati ADB már gyárilag be van kapcsolva.

Ha a panelen ki van kapcsolva a hibakeresés, koppints hétszer a **Beállítások → A táblagépről → Buildszám** menüpontra. Ezután nyisd meg a **Rendszer → Fejlesztői beállítások** menüt, és [kapcsold be a hibakeresést](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Ha elakad a panel, lásd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.

<a id="what-works"></a>

## Mi működik?

Egy tulajdonos beszámolója szerint az irányítópult Android 14-en a Generic profillal működött. A vezérlők és érzékelők a fenti tulajdonosi beszámolóban szerepelnek. Más firmware-verzióknál eltérhetnek az eredmények.

<a id="before-you-buy"></a>

## Vásárlás előtt

Kérdezd meg az eladót, melyik Android-verzióval kapod meg a panelt. Egyes hirdetésekben Android 11 vagy 13 szerepel. Ezeket a változatokat nem ellenőriztük.

Egy 2026 novemberében olvasott [AliExpress-hirdetés](https://www.aliexpress.com/item/1005012430488902.html) szerint a panel jellemzői:

- IPS-kijelző, kamera nélkül
- két mikrofon, 1 W-os hangszóró
- RJ45-ös hálózati aljzat, az RS485 csak a hirdetés címében szerepel
- tápellátás 12 V-os egyenárammal vagy Etherneten keresztül
