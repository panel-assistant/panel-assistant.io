---
title: Biztonságos telepítés
description: Hogyan készíthetsz biztonsági mentést a panelről, miről készül mentés frissítés előtt, és mi a teendő, ha a telepítés félbeszakad.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Biztonsági mentés az alkalmazásfrissítések előtt

Mindig készíts teljes biztonsági mentést, mielőtt eltávolítod az alkalmazást vagy törlöd az adatait. Az alkalmazás frissítése előtt is készíts mentést, mert az automatikus mentés sikertelen lehet.

1. A Home Assistantban válaszd ki a panelt a Panel Assistant oldalsávján.
2. Nyisd meg a **Telepítés** lapot. A **Biztonsági mentés és visszaállítás** szakaszban válaszd a **Biztonsági mentés letöltése** lehetőséget.
3. Titkosított `.hpb` fájlhoz adj meg egy jelmondatot. Az elveszett jelmondat nem állítható helyre. A titkosítatlan mentés `.zip` fájl.
4. Ellenőrizd, hogy a letöltött fájl nem üres-e, és tárold biztonságos helyen. Mindkét formátum tartalmazhat hitelesítési adatokat.

A mentés visszaállításához nyisd meg a **Telepítés** lapot, majd válaszd a **Visszaállítás** lehetőséget. Az eredmény ugyanazon a kártyán jelenik meg.

A Panel Assistant 1.1-ben az oldalsáv **Összes panel → Biztonsági mentések** menüpontjából automatikus mentést is visszaállíthatsz.

A mentés tartalmazza a beállításokat, a panel mentett állapotát és a profilkatalógust. Ha a **Home Assistant Companion bejelentkezési adatainak mentése** jelölőnégyzet elérhető és be van jelölve, a mentés ezeket a bejelentkezési adatokat is tartalmazza. Visszaállítás után a panel újra összeállítja az entitáskatalógusát, és újra gyűjti a közelségre és a környezeti fényre vonatkozó előzményeket.

A Panel Assistant minden, a Home Assistantból indított alkalmazásfrissítés előtt megpróbál biztonsági mentést készíteni a beállításokról. Ha a mentés sikertelen:

- A **Panel Assistant 1.0** leállítja a frissítést. Panelenként legfeljebb öt biztonsági mentést tart meg.
- A **Panel Assistant 1.1** leállítja a frissítést, ha a panel továbbra is foglalt. A legtöbb más esetben friss mentés nélkül végzi el a frissítést, és megjeleníti a **Sikertelen a frissítés előtti biztonsági mentés** értesítést. A mentéseket a koruk alapján őrzi meg, és panelenként a frissítés előtt készült legutóbbi pillanatképekből is megtart legfeljebb ötöt.

<a id="if-an-install-stops-part-way"></a>

## Ha a telepítés félbeszakad

A telepítést újra elindíthatod, de előbb nézd meg, hogy megjelent-e üzenet.

- **Hálózaton keresztül:** ha a Home Assistant üzenetet jelenít meg, [keresd meg a Hibaelhárításban](/hu/manage/troubleshooting/#a-network-install-stopped-partway), és kövesd az ott leírt lépéseket. Ha nincs üzenet, add hozzá újra a panelt ugyanazzal a címmel. A Home Assistant ellenőrzi a panelt, mielőtt bármit módosítana.
- **USB-n keresztül:** kövesd a telepítőben megjelenő utasításokat. Ha bezártad a telepítőt, nyisd meg újra a Home Assistantból ugyanabban a böngészőben. A telepítő ellenőrzi a megszakadt lépést, majd folytatja a telepítést.

<a id="if-the-panel-app-is-already-installed"></a>

## Ha a panelalkalmazás már telepítve van

- **Hálózaton keresztül:** a Home Assistant csatlakoztatja a panelt, és nem telepít semmit.
- **USB-n keresztül:** ha a panelen pontosan a kiválasztott verzió van, a telepítő befejezi a beállítást. Más verzió esetén újra csatlakoztatja a panelt anélkül, hogy [frissítené az alkalmazást](/hu/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Amihez a Panel Assistant nem nyúl

A telepítő az alkalmazást állítja be a panel kezdőképernyőjeként, és módosít néhány Android-beállítást. Mielőtt elkezded, olvasd el, [mit módosít a beállítás](/hu/install/installing-ha-paneld/#on-the-panel).

A Panel Assistant soha nem rootolja a panelt, és nem módosítja a firmware-ét. Egyes rootolt paneleken [magad is készíthetsz biztonsági mentést a firmware-ről](/hu/hardware/guides/firmware-backup-and-restore/).
