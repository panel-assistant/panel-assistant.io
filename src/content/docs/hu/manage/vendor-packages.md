---
title: Gyártói csomagok
description: Így akadályozhatod meg, hogy egy gyártói alkalmazás a panellel együtt újra elinduljon és az irányítópult fölött jelenjen meg. A változtatás visszavonható, és csak az általad kiválasztott csomagokat érinti.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ha egy gyártói alkalmazás rendszerindításkor elindul, vagy lebegő widgetet jelenít meg az irányítópult fölött, korlátozd. Ilyen például a `com.eWeLinkControlPanel` a Sonoff NSPanel Pro 120 készüléken egy firmware-frissítés után.

A panelen **root-hozzáférés vagy a [root segédprogram](https://github.com/panel-assistant/android/blob/main/helper/README.md)** szükséges. Ezek híján a **Gyártói csomagok** kártya zárolva marad, és jelzi, milyen hozzáférés hiányzik.

<a id="tame-a-package"></a>

## Csomag korlátozása

:::caution
Csak olyan gyártói alkalmazást korlátozz, amelyet ismersz. Ha bizonytalan vagy, hagyd változatlanul. Ha letiltod az általad használt gyártói indítóalkalmazást (a kezdőképernyőt kezelő alkalmazást), nehézzé válhat a navigáció a panelen.

Ha ez megtörténik, és még meg tudod nyitni a **Gyártói csomagok** kártyát, használd rajta az **Újraengedélyezés** gombot.
:::

Tuya TPA10 esetén [először gondoskodj az adb működéséről és a hardveres gombok kiváltásáról](/hu/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), különben kizárhatod magad a panelről.

1. A Home Assistant oldalsávjában nyisd meg a **Panel Assistant** felületét, és válaszd ki a panelt.
2. Nyisd meg a **Telepítés** lapot, és keresd meg a **Gyártói csomagok** kártyát.
3. Nyomd meg a **Csomag keresése…** gombot, és először az **Ehhez a panelhez ajánlott** csoportot nézd meg. Minden alkalmazásnál rövid megjegyzés ismerteti, miért szerepel a listán.
4. Ha az alkalmazás nincs ott, keresd az **Egyéb alkalmazások** vagy a **Legtöbb CPU-t használó alkalmazások** csoportban, vagy írd be a csomag nevét.
5. Nyomd meg az alkalmazás melletti **Korlátozás** gombot. A **Minden ajánlott csomag korlátozása** gomb, ha látható, csak az **ajánlott** jelvénnyel ellátott, korlátozható alkalmazásokra vonatkozik.

A választásaid a kezdeti beállítás befejezése után lépnek érvénybe. A panelalkalmazás minden induláskor újra alkalmazza őket a korlátozható alkalmazásokra.

A korlátozás leállítja az alkalmazást, megakadályozza, hogy rendszerindításkor elinduljon, és letiltja a megjelenését az irányítópult fölött. Az alkalmazás és az adatai a panelen maradnak.

Nem korlátozhatod a rendszer kezelőfelületét, a Beállításokat, a telefonszolgáltatásokat, az Android-keretrendszert és magát a Panel Assistantot.

<a id="undo-it"></a>

## Korlátozás visszavonása

A **Gyártói csomagok** kártyán nyomd meg az alkalmazás melletti **Újraengedélyezés** gombot. Ha az alkalmazásnak a korlátozás előtt volt engedélye az irányítópult fölötti megjelenésre, a panelalkalmazás ezt is megpróbálja visszaállítani.

<a id="open-the-panels-address-directly"></a>

## A panel címének közvetlen megnyitása

A panelalkalmazás 1.0-s verziójával a `http://<panel-ip>:8888/install` címet is használhatod (alapértelmezett port). Ha a megerősített mód be van kapcsolva, és másik eszközt használsz, minden módosítást hagyj jóvá a panelen.

Amint a Panel Assistant 1.1 kezeli az 1.1-es panelalkalmazást futtató panelt, használd inkább az oldalsávot. Másik eszközről ezen a címen csak akkor listázhatod, korlátozhatod vagy engedélyezheted újra a csomagokat, ha a panelen be van kapcsolva a **REST API** beállítás.
