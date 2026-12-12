---
title: Biztonságos telepítés
description: Mit ellenőriz a Panel Assistant a panel módosítása előtt, miért indítható újra biztonságosan egy megszakadt telepítés, és miről készül mentés frissítés előtt.
---

A Panel Assistant a Home Assistantból telepíti és frissíti a paneleket. A telepítés ugyanazt az eredményt adja akkor is, ha egyszer fut le, és akkor is, ha megszakítás után újra elindítod. Itt olvashatsz arról, mit ellenőriz és mit őriz meg a telepítő.

<a id="checked-before-anything-changes"></a>

## Ellenőrzés minden módosítás előtt

Mindkét telepítő ellenőrzi a panelt, mielőtt változtatna rajta. A hálózati telepítő ellenőrzi, mi van már a panelen, és jóváhagyást kér a telepítéshez. Ha a panelen már fut a panelalkalmazás, csatlakoztatja a meglévő telepítést, és nem telepíti újra. Az USB-s telepítő nem ír felül egy meglévő, eltérő telepítést. Ha pontosan a kiválasztott build van telepítve, befejezi annak beállítását. Ha másik build van telepítve, frissítés telepítése nélkül csatlakoztatja újra a Panel Assistanthoz.

A kiadás a saját Home Assistant-rendszeredből érkezik. A Home Assistant ellenőrzi a kiadást, mielőtt átadja a telepítőnek, így a panelre csak ellenőrzött kiadás kerül. A két módszert a [Telepítés USB-n keresztül](/hu/install/install-over-usb/) és [A panel hozzáadása](/hu/install/installing-ha-paneld/) ismerteti.

<a id="safe-to-run-again"></a>

## A telepítés biztonságosan újraindítható

A megszakadt telepítést újra elindíthatod. USB-n keresztüli telepítésnél a telepítő a böngészőben menti az előrehaladást, először a megszakadt lépést ellenőrzi, majd onnan folytatja. Hálózati telepítésnél add hozzá újra a panelt ugyanazzal a címmel. A Home Assistant ismét ellenőrzi, mielőtt bármit módosítana. Ha a panelalkalmazás már telepítve van, a Home Assistant csatlakoztatja, és nem telepít semmit.

Ha a Home Assistant nem tudja megállapítani, meddig jutott a telepítés, leállítja a folyamatot, és ezt az üzenetben jelzi. A [Hibaelhárítás](/hu/manage/troubleshooting/#a-network-install-stopped-partway) elmagyarázza az egyes üzeneteket és a következő lépéseket.

<a id="backed-up-before-every-update"></a>

<a id="backed-up-before-app-updates"></a>

## Biztonsági mentés az alkalmazásfrissítések előtt

Mielőtt a Home Assistantból frissíti a panelalkalmazást, a Panel Assistant ellenőrzi a panel beállításairól készült biztonsági mentést. A Panel Assistant 1.0.3 panelenként legfeljebb öt biztonsági mentést tart meg. Az 1.1 a mentéseket a koruk alapján őrzi meg, és panelenként a frissítés előtt készült legutóbbi pillanatképekből is megtart legfeljebb ötöt. Az alkalmazás frissítése után ellenőrzi, hogy a panel ismét megfelelően működik-e.

Ha nem vagy biztos egy módosítás hatásában, és mindig, mielőtt eltávolítod az alkalmazást vagy törlöd az adatait, készíts kézzel teljes biztonsági mentést. A panel webes felületén nyisd meg az **Install** (Telepítés) lapot, a **Backup & restore** (Biztonsági mentés és visszaállítás) szakaszban válaszd a **Download backup** (Biztonsági mentés letöltése) lehetőséget, majd ellenőrizd, hogy a letöltött fájl nem üres-e. Ha jelmondatot adsz meg, titkosított `.hpb` fájl készül. Ha kifejezetten titkosítatlan mentést választasz, `.zip` fájlt kapsz. A mentés tartalmazza a beállításokat, a panel tartósan tárolt állapotát és a profilkatalógust. Ha a **Include Home Assistant Companion login** (Home Assistant Companion-belépés is) jelölőnégyzet elérhető és be van jelölve, a mentés ezeket a bejelentkezési adatokat is tartalmazza. Mindkét formátum tartalmazhat hitelesítési adatokat, ezért biztonságos helyen tárold a mentést. A tanult entitáskatalógust, valamint a közelség és a környezeti fény előzményeit a panel újra megtanulja, ezek nem állnak vissza a mentésből. A mentés visszaállításához ugyanazon az oldalon az **Install** (Telepítés) lapon válaszd a **Restore** (Visszaállítás) lehetőséget.

<a id="what-panel-assistant-leaves-alone"></a>

## Amihez a Panel Assistant nem nyúl

A Panel Assistant nem írja újra a firmware-t, nem szerez rootjogot a panelen, és soha nem módosítja a panel firmware-ét. Egyes rootolt paneleken a firmware mentése és visszaállítása külön, kézi művelet. A lépéseket [a firmware mentéséről és visszaállításáról szóló útmutató](/hu/hardware/guides/firmware-backup-and-restore/) ismerteti. A [Frissítések és helyreállítás](/hu/manage/updates-and-recovery/) bemutatja, mi állítható helyre, ha hiba történik.
