---
title: Firmware
description: Böngéssz a Sonoff, a Shelly és a Meta Portal nyilvántartott firmware-buildjei között modell és verzió szerint. Az elérhetőségi adatokat és az archivált példányok hivatkozásait is megtalálod.
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Keress firmware-buildet modell és verzió szerint](/hu/hardware/firmware/builds/). Ha a gyártó hivatkozása már nem működik, használd az archivált példányt, ha szerepel a nyilvántartásban. Mielőtt bármely panelen firmware-t cserélsz, olvasd el a [Firmware biztonsági mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/) útmutatót.

:::danger[Shelly Wall Display: maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Egyelőre ne frissítsd az X2i, XL, X1i, U1 vagy D1 modellt a 2.8.6-os vagy 2.8.7-es firmware-re.** Mindkét verzióban a Shelly saját kezdőképernyője váltja fel az általad választottat, valahányszor elindul vagy megváltozik a kezdőképernyőként használt alkalmazás. A Shelly Beállítások menüjéből egyik frissítést sem vonhatod vissza, mert a 2.8.6-os verzióban eltávolították az **Összes frissítés eltávolítása** menüpontot.

Az eredeti Wall Display és az X2 (1. generáció, `WallDisplay`) kezdőképernyőjén ez a probléma nem jelentkezik. Lásd a [Shelly firmware-figyelmeztetését](/hu/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware gyártónként

- **Sonoff NSPanel Pro:** [letöltési címek, frissítési útvonal és a firmware írásának lépései](/hu/hardware/firmware/nspanel-pro/). A buildnyilvántartásban a 86P és a 120P külön szerepel.
- **Shelly Wall Display:** [build kiválasztása és telepítése](/hu/hardware/panels/shelly/#firmware-ota-mechanism). A buildnyilvántartás megmutatja, hogy az egyes dokumentált modellek mely frissítési fájlokat használják.
- **Meta Portal:** [buildek modellenként](/hu/hardware/panels/meta/#firmware), archivált gyártói letöltésekkel.
- **Smatek S9E:** [az általunk elemzett két gyártói verzió](/hu/hardware/panels/smatek/s9e/#firmware-versions). Az eredeti letöltési hivatkozások már nem működnek.

Ha a paneled még nem szerepel a dokumentációban, [küldd el nekünk a firmware másolatát](/hu/hardware/firmware/submit/), hogy segíthess a panel támogatásának bevezetésében.

A nyilvántartás csak a megtalált buildeket sorolja fel, így egy hiányzó build is létezhet. A nyilvántartásba vétel nem jelenti azt, hogy értékeltük a buildet.

<a id="firmware-updates-and-capabilities"></a>

## Firmware-frissítések és funkciók

Egy frissítés kijavíthat egy biztonsági hibát, és egyúttal megszüntetheti a Panel Assistant funkcióihoz szükséges hozzáférést. Frissítés előtt ellenőrizd a pontos modellt és buildet [a paneled oldalán](/hu/hardware/#panels). Ha elhalasztod a frissítést, a benne lévő biztonsági javítások is kimaradnak, ezért mérlegeld a jelentőségüket az elvesző hozzáféréshez képest.

Ha egy adott frissítés elhalasztását javasoljuk, az nem jelenti azt, hogy érdemes visszatérned egy korábbi verzióra vagy megtartanod minden régi firmware-t.

Ha a paneled oldala nem tér ki a buildedre, tekintsd ismeretlennek, hogy milyen hozzáférést veszítenél el, és hogy kijavították-e a biztonsági hibát. [A kernel verziója önmagában](/hu/hardware/guides/root-access/#potential-routes-on-other-firmware) nem mutatja meg, hogy kijavítottak-e egy hibát.
