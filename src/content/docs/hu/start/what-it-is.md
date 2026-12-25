---
title: Hogyan működik?
description: Mit telepít a Panel Assistant a panelre, és mi marad a Home Assistantban?
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

A Panel Assistant két részből áll: egy integrációból a Home Assistantban és egy alkalmazásból minden panelen. Az alkalmazást az integráció telepíti helyetted. Kezdésként kövesd az [Első lépések](/hu/start/getting-started/) útmutatót.

<a id="in-home-assistant-the-integration"></a>

## Az integráció a Home Assistantban

Ha a Home Assistant 2026.11-es vagy újabb verzióját használod, telepítsd az integrációt a Marketplace-ről. A 2026.8.3-as verziótól a 2026.10-esig [használd a HACS-t](/hu/home-assistant/custom-integration/).

Add meg az integrációnak az új panel hálózati címét, vagy csatlakoztasd a panelt a laptopodhoz. Az integráció ellenőrzi a panelt, telepíti és elindítja az alkalmazást, majd létrehozza az eszközt.

Ha a panelen már fut az alkalmazás, az integráció újratelepítés nélkül hozzáadja a panelt.

Minden panel önálló eszközként jelenik meg, saját állapottal és diagnosztikai adatokkal. A rendszergazdák a Panel Assistant oldalsávjából a panel saját webes felületét is megnyithatják.

<a id="on-the-panel-the-app"></a>

## Az alkalmazás a panelen

- **Megjeleníti a meglévő Home Assistant-irányítópultodat.** Ha a beállítás során felkínált lehetőségek között szerepel az entitásszűrés, és bekapcsolod, az alkalmazás csak az irányítópult által használt entitásokat kéri le. Egy olcsó panelnél leginkább ezen múlik, hogy akadozik-e a felület, vagy késés nélkül reagál.
- **Vezérli a panel hardverét.** A modelled kijelzője, LED-jei, gombjai, reléi és érzékelői entitásokként jelennek meg a Home Assistantban. Ha egy funkció hiányzik, az alkalmazás kihagyja, vagy elérhetetlenként jeleníti meg, és megadja az okát.
- **A kezdőképernyőt is kezeli.** Az alkalmazás átveszi a gyári kezdőképernyő helyét, amelyet [eltávolításkor](/hu/manage/removal-risks/#what-removal-does) a rendszer megpróbál visszaállítani. A gomb nélküli paneleken képernyőn megjelenő navigációs elemeket biztosít, a hálózatodon pedig elérhetővé tesz egy állapotoldalt.
- **Magától helyreáll**, ha valami elromlik.

Egyes modellekhez saját [hardverprofil](/hu/reference/profiles/) tartozik. Ez egy egyszerű szövegfájl, amelyet a böngésződben szerkeszthetsz.

A saját profil nélküli [kompatibilis panel](/hu/install/supported-panels/#what-a-panel-needs) a Generic profillal indul. Ez támogatja az irányítópultot, a fényerő-szabályozást, a hangot, a navigációt és a szabványos Android-érzékelőket, például a fény- és közelségérzékelőt. A LED-ekhez, a gombokhoz és a relékhez a modelledhez készült profil kell, amelyet [kérhetsz vagy magad is megírhatsz](/hu/install/supported-panels/#every-other-android-panel).

A webhely egyes oldalain az alkalmazás ha-paneld néven szerepel. Ez ugyanaz az alkalmazás, így semmi mást nem kell telepítened.

<a id="where-the-pieces-live"></a>

## Hol találhatók az egyes részek?

Az [integráció](https://github.com/panel-assistant/ha-integration) és az [alkalmazás](https://github.com/panel-assistant/android) egyaránt ingyenes és nyílt forráskódú. Egyik sem tartalmaz gyártói kódot.

<a id="what-it-is-not"></a>

## A projekt határai

A Panel Assistant külön erre a célra használt, hálózati áramról működő fali panelekhez készült. Tableten és telefonon is futhat, de nem ezekre az eszközökre tervezték. A meglévő irányítópultjaidat futtatja. Új irányítópultot nem lehet vele létrehozni.

A Panel Assistant még nincs kész, és a hardvertámogatás modellenként eltér. A saját modelledet a [Támogatott a panelem?](/hu/install/supported-panels/) oldalon ellenőrizheted.
