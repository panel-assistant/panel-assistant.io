---
title: A panel fiókjának és hálózatának biztonsága
description: Válaszd ki, melyik Home Assistant-fiókot használja a panel, és tervezd meg a hálózati hozzáférését.
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## Melyik Home Assistant-fiókot használja a panel?

Amikor új panelt adsz hozzá a Panel Assistantból, a böngészős bejelentkezés általában azzal a Home Assistant-fiókkal indul, amellyel már bejelentkeztél a számítógépeden. A fiók a jogosultságainak megfelelően tölthet be irányítópultokat és kommunikálhat a Home Assistanttal.

Új hálózati telepítésnél a Panel Assistant 1.1 és egy kompatibilis panelalkalmazás használata esetén a panel átválthat a közös, csak helyben használható Panel Assistant-fiókra, ha Home Assistant-rendszergazdaként végzed a beállítást, és a panel megbízható tanúsítvánnyal védett HTTPS-kapcsolaton éri el a Home Assistantot. A Panel Assistant szükség esetén létrehozza ezt a rendszergazdai jogosultság nélküli felhasználót. Az USB-n telepített és a HTTP-t használó panelek megtartják a beállításkor használt bejelentkezést. A meglévő panelek bejelentkezése addig marad érvényben, amíg meg nem változtatod. Ha az irányítópultokhoz hozzáférést szeretnél adni a Home Assistant beállításaihoz való hozzáférés nélkül, használhatsz külön, már létező, rendszergazdai jogosultság nélküli felhasználót.

A Home Assistant felhasználónként menti az alapértelmezett irányítópultot és témát is. A panel felhasználójának saját irányítópultja és megjelenése lehet a falra szerelt panelen anélkül, hogy a telefonodon vagy a számítógépeden megadott beállítások változnának. A beépített megjelenítő akkor használja az alapértelmezett irányítópultot, ha a **Home dashboard** (Kezdő irányítópult) beállítása **Auto** (Automatikus). A panel beállításaiban kiválasztott irányítópult elsőbbséget élvez. Az **Dashboard theme** (Irányítópult témája) beállításnál a **Follow Home Assistant** (Home Assistant követése), a **Light** (Világos) vagy a **Dark** (Sötét) lehetőséget választhatod ehhez a panelhez, a Home Assistant-profilban mentett világos vagy sötét mód módosítása nélkül. Ha egy névvel ellátott Home Assistant-témának csak egy módja van, továbbra is a saját módját használja.

A **Home Assistant → Felhasználói profil → Általános** részen megadhatod a panel felhasználójának oldalsávmenüpontjait és azok sorrendjét, valamint a nyelvét, az időzónáját és a szám-, dátum- és időformátumát. Az oldalsáv beállításai akkor számítanak, amikor az oldalsáv látható. A beépített megjelenítő az első indításkor elrejti a rögzített oldalsávot. Egy oldalsávmenüpont elrejtése nem korlátozza a hozzáférést az adott menüponthoz. A fiók beállításairól a [Home Assistant felhasználói profilról szóló útmutatója](https://www.home-assistant.io/docs/configuration/user-configuration/) ad részleteket.

<a id="change-the-panels-sign-in"></a>

### Válts fiókot a panelen

A Home Assistantban nyisd meg a **Panel Assistant** oldalt, válaszd ki a panelt, majd nyisd meg a **Configure** (Beállítás) lapot. A **Browser sign-in** (Bejelentkezés böngészőben) szakaszban válaszd a **Reconnect** (Újracsatlakozás), majd a **Copy link** (Hivatkozás másolása) lehetőséget. Nyisd meg a hivatkozást egy privát böngészőablakban, jelentkezz be a Home Assistantba azzal a meglévő felhasználóval, amelyet a panelhez szeretnél használni, majd hagyd, hogy a böngésző visszatérjen a panelhez. A privát ablak akkor hasznos, ha a szokásos böngészőben már rendszergazdaként vagy bejelentkezve. A **Configure** (Beállítás) lapot közvetlenül a panelen is megnyithatod, és onnan indíthatod a böngészős bejelentkezést. Ha ezután a Home Assistant a **Beállítások → Javítások** alatt eltérést jelez a panel felhasználójánál, erősítsd meg, hogy a megnevezett új felhasználó az, akit kiválasztottál.

A bejelentkezés befejezéséhez a böngészőnek a Home Assistantot és a panel helyi címét is el kell érnie. A panelnek is el kell érnie a Home Assistantot. Ha a **Configure** (Beállítás) lapot távolról, a Home Assistanton keresztül nyitottad meg, de a böngésző nem éri el a panel helyi címét, a panel hálózatához csatlakozva vagy közvetlenül a panelen fejezd be a bejelentkezést.

<a id="put-the-panel-on-a-separate-network"></a>

## Csatlakoztasd a panelt külön hálózathoz

A panel internetelérés nélküli VLAN-on is működhet, ha a tűzfal továbbra is engedi, hogy a panel és a Home Assistant elérjék egymást, és a hálózatodon futó böngészőből elérhető a panel, amikor valakinek be kell jelentkeznie. A panel a Home Assistant helyi címét használja a bejelentkezéshez és az irányítópulthoz. A kezeléshez és frissítéshez a Home Assistantnak is el kell érnie a panelt.

A Panel Assistant letöltheti a panelalkalmazás ellenőrzött frissítését a Home Assistantot futtató gépre, majd a helyi hálózaton elküldheti a panelnek. A Home Assistantnak továbbra is el kell érnie a frissítés forrását. Támogatott paneleknél a Panel Assistant ellenőrzött WebView-frissítést is letölthet, majd a panel hitelesített kapcsolatán küldheti el, akár a panelalkalmazás frissítése közben is. Ehhez a panelnek nincs szüksége internetelérésre. Ha a Home Assistant nem tudja átadni a WebView-fájlt, a panel közvetlenül próbálja letölteni. Az első hálózati telepítés felügyelt WebView-lépése szintén közvetlenül a panelre tölti le a fájlt. A közvetlen letöltéshez a panelnek internetelérésre van szüksége. A hálózat tervezésekor vedd figyelembe a panel által támogatott [WebView-frissítési módot](/hu/hardware/guides/update-the-webview/) is.

A hálózati elkülönítés korlátozza, hogy mely eszközök érhetik el a panel webes felületét és API-ját. A panelen már bejelentkezett Home Assistant-fiók jogosultságait nem csökkenti. Ha a panel rendszergazdai fiókot használ, a bejelentkezés elkülönített VLAN-on is rendszergazdai jogosultságú marad. A fiókot és a tűzfalszabályokat annak megfelelően válaszd meg, hogy mennyire bízol a falra szerelt panelben és a helyi hálózat eszközeiben.

A panel webes felülete és mindennapi vezérlői megbízható helyi hálózatot feltételeznek. A hálózati hozzáférésről és a panel bizalmi modelljéről a [biztonsági dokumentációban](/hu/reference/security/) olvashatsz.
