---
title: A panel fiókjának és hálózatának biztonsága
description: Válaszd ki, melyik Home Assistant-fiókot használja a panel, és tervezd meg a hálózati hozzáférését.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ha azt szeretnéd, hogy a panel hozzáférjen az irányítópultokhoz, de a Home Assistant beállításaihoz ne, jelentkezz be rajta rendszergazdai jogosultság nélküli felhasználóként. Ha szükséges, [előbb hozd létre ezt a felhasználót](https://www.home-assistant.io/docs/configuration/user-configuration/). Ha elrejtesz egy menüpontot az oldalsávon, azzal nem korlátozod a hozzáférést.

<a id="change-the-panels-sign-in"></a>

## Válts fiókot a panelen

1. A Home Assistantban nyisd meg a **Panel Assistant** oldalt, válaszd ki a panelt, majd nyisd meg a **Beállítás** lapot.
2. A **Home Assistant-kapcsolat** szakaszban válaszd az **Újracsatlakozás**, majd a **Hivatkozás másolása** lehetőséget.
3. Nyisd meg a hivatkozást egy privát böngészőablakban.
4. Jelentkezz be azzal a meglévő Home Assistant-felhasználóval, amelyet a panelhez szeretnél használni. Hagyd, hogy a böngésző visszatérjen a panelhez.
5. Ha a **Beállítások → Rendszer → Javítások** alatt megjelenik a **Home Assistant-felhasználó megerősítése ehhez a panelhez: &lt;panel&gt;** üzenet, válaszd az **Ellenőrzés és megerősítés** lehetőséget. Csak akkor küldd el az űrlapot, ha az általad kiválasztott felhasználó szerepel rajta.

Ha a böngésző nem éri el a panelt, csatlakozz a panel hálózatához. Ha a panel nem csatlakozik a Home Assistanthoz, jelentkezz be a panel saját képernyőjén. Nyisd meg a **Beállítás** lapot, majd a **Home Assistant-kapcsolat** szakaszt.

<a id="which-account-a-new-panel-uses"></a>

## Melyik fiókot használja az új panel?

Az új panel általában azzal a Home Assistant-fiókkal indul, amellyel be vagy jelentkezve a számítógépeden, és annak a jogosultságait használja. Az USB-n telepített és a HTTP-t használó panelek a beállításkor használt fiókkal maradnak bejelentkezve. A meglévő panelek megtartják a fiókjukat, amíg meg nem változtatod.

Az új panel átválthat a közös, csak helyben használható, rendszergazdai jogosultság nélküli Panel Assistant-fiókra, ha az alábbi feltételek mindegyike teljesül:

- hálózaton keresztül telepítesz a Panel Assistant 1.1 és egy kompatibilis panelalkalmazás használatával;
- Home Assistant-rendszergazdaként végzed a beállítást;
- a panel megbízható HTTPS-kapcsolaton keresztül éri el a Home Assistantot.

<a id="give-the-panel-its-own-dashboard"></a>

## Állíts be saját irányítópultot a panelnek

A Home Assistant felhasználónként menti az alapértelmezett irányítópultot és témát. Ha a panelnek saját felhasználója van, ezeket a telefonod beállításainak módosítása nélkül változtathatod meg.

A [beépített megjelenítővel](/hu/manage/built-in-renderer/) a panel **Beállítás** lapján is megadhatod ezeket az adott panelhez:

- **Kezdő irányítópult**: válassz egy irányítópultot, vagy válaszd az **Automatikus** lehetőséget a panel felhasználójának alapértelmezett irányítópultjához.
- **Irányítópult témája**: válaszd a **Világos**, a **Sötét** vagy a **Home Assistant követése** lehetőséget. Ha egy témának csak egy módja van, [továbbra is azt használja](/hu/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Csatlakoztasd a panelt külön hálózathoz

A panel internetelérés nélküli VLAN-on is működhet, ha a tűzfal továbbra is engedi, hogy:

- a panel és a Home Assistant elérjék egymást;
- a hálózatodon futó böngésző elérje a panelt a bejelentkezéshez;
- a Home Assistant elérje a frissítés forrását.

A biztonsági dokumentáció felsorolja [a panel által megnyitható portokat](/hu/reference/security/#what-the-panel-opens).

Ezzel a hozzáféréssel a Panel Assistant elküldheti a panelalkalmazás frissítéseit, támogatott panelek esetén pedig a WebView-frissítéseket is.

A panelnek internetelérésre van szüksége a WebView letöltéséhez az első hálózati telepítéskor, illetve akkor, ha a Home Assistant [nem tudja biztosítani a WebView-t](/hu/hardware/guides/update-the-webview/).

A külön hálózat nem csökkenti a panel fiókjának jogosultságait. A panel webes felülete és a szokásos vezérlési funkciók [megbízható helyi hálózatot](/hu/reference/security/) feltételeznek.
