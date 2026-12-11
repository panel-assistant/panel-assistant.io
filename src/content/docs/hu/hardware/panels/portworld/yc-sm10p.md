---
title: Portworld YC-SM10P
description: Egy tulajdonos beszámolója az irányítópult működéséről és a Portworld YC-SM10P készüléken végzett próbákról.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566. A 2026-os, Android 14-es változatot RK3576-tal hirdetik
android: '11'
screen: 10,1 hüvelyk, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Egyes eladók Sunworld néven hirdetik'
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: A tulajdonos szerint a beépített megjelenítő jól működött a Generic profillal. Az érintéses vezérlést külön nem ellenőrizték.
    limitations:
      - Az irányítópultról szóló beszámoló a közösségi profil későbbi tesztjei előtt készült. Az érzékelőkre vonatkozó helyesbítéseket a későbbi jelentés tartalmazza.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: A fényerő szabályozása a WRITE_SETTINGS engedély megadása után működött.
      - behavior: sleep-wake
        outcome: works
        notes: A tulajdonos alváskor és ébredéskor 4 / 0 értéket figyelt meg a háttérvilágítás tápellátásánál és 0 / 120 értéket a fényerőnél.
      - behavior: light
        outcome: fails
        notes: 'Helyesbítés: a korábban működőnek mondott érzékelő nem reagált. A napló csak az érzékelők elindulását jelezte, mérési eredményt nem igazolt.'
      - behavior: proximity
        outcome: fails
        notes: 'Helyesbítés: a megadott érzékelő nem reagált. A tulajdonos visszavonta a működéséről szóló korábbi állítását.'
      - behavior: buttons
        outcome: not-fitted
        notes: A tulajdonos nem számolt be fizikai gombokról.
      - behavior: leds
        outcome: not-fitted
        notes: A tulajdonos nem számolt be LED-ekről.
      - behavior: relays
        outcome: not-fitted
        notes: A tulajdonos nem számolt be relékről.
    limitations:
      - Az aktív közösségi profil verziója 0.1.1 volt. A pontos revízió hashértéke ismeretlen.
      - A közvetlen su-hozzáférés működött. A rootsegéd tartós működését nem sikerült igazolni.
      - A tulajdonos korábban a Generic profillal számolt be az irányítópult működéséről. Ezzel a profillal a jelentés külön nem erősítette meg az irányítópult működését.
sourceCommit: 161663cc1017c4c51696b7e49bd7749771910b78
---

Egy tulajdonos szerint az irányítópult működött a Generic profillal. Az egyes vezérlők és érzékelők eredményeit alább külön találod. Ezek tulajdonosi megfigyelések, műszeres vizsgálat nélkül, és nem igazolják az összes firmware-verzió kompatibilitását.

<a id="published-specifications"></a>

## Közzétett műszaki adatok

Az AliExpress hirdetései 10,1 hüvelykes, 1280 × 800 képpontos kijelzőt adnak meg. Két változat kapható azonos modellnéven. Az egyik hirdetés Rockchip RK3566-os, Android 11-et futtató változatot ír le. A fenti tulajdonosi beszámolók erre vonatkoznak. Egy másik hirdetés egy 2026-os változatot mutat be RK3576-tal, Android 14-gyel, 4 GB RAM-mal, IPS-kijelzővel, valamint RJ45-, RS485- és USB Type-C-csatlakozóval. Egy harmadik hirdetés Sunworld YC-SM10P néven kínálja a panelt.

Az adatok a kereskedők 2026 novemberében olvasott hirdetéseiből származnak, saját mérések nélkül. A hirdetésben feltüntetett márka nem azonosítja az eladót. Lásd az [RK3566-os hirdetést](https://www.aliexpress.com/item/1005011952795896.html), az [RK3576-os hirdetést](https://www.aliexpress.com/item/1005012371267912.html) és a [Sunworld néven megjelent hirdetést](https://www.aliexpress.com/item/1005012467458518.html).
