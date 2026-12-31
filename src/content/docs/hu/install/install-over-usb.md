---
title: Telepítés USB-n
description: A panel alkalmazásának telepítése a böngészőből, USB-kábellel, még a falra szerelés előtt.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Telepítsd a panel alkalmazását a böngészőből USB-kábellel. Ehhez nem kell bekapcsolnod a panelen a hálózati hibakeresést (ADB).

Ha a panel közvetlenül a villamos hálózatra van bekötve, kapcsold le a hozzá tartozó kismegszakítót, mielőtt leveszed a falról. Hagyd lekapcsolva, amíg a panel számítógéphez csatlakozik.

A Sonoff NSPanel Pro 120P esetén az USB-s telepítés törölheti a panel alkalmazásait és beállításait, ezért [először próbálkozz hálózaton keresztül](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Amire szükséged lesz

- A [Panel Assistant integráció](/hu/home-assistant/custom-integration/) és egy Home Assistant-rendszergazdai fiók.
- Chrome, Edge vagy más Chromium-alapú böngésző. A Firefox és a Safari nem használható erre.
- Adatátvitelre alkalmas USB-kábel. Egyes kábelek csak áramot továbbítanak.
- [Bekapcsolt **USB-hibakeresés**](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) a panel fejlesztői beállításaiban.
- Hozzáférés az USB-porthoz, amely a burkolaton belül is lehet. Nézd meg a modelled [hardveroldalát](/hu/hardware/), vagy kérdezd meg az eladót. Ha az oldalon az szerepel, hogy az USB-hozzáférést még nem ellenőrizték, telepítés előtt kérj útmutatást a szállítótól.

<a id="it-starts-inside-home-assistant"></a>

## A telepítés a Home Assistantban indul

1. Ha a panel közvetlenül a villamos hálózatra van bekötve, ellenőrizd, hogy le van-e kapcsolva a kismegszakító. A panelt a böngészőt futtató számítógéphez csatlakoztasd, ne a Home Assistant-kiszolgálóhoz.
2. A Home Assistantban a **Beállítások** → **Eszközök és szolgáltatások** → **Integráció hozzáadása** útvonalon válaszd a **Panel Assistant** lehetőséget.
3. Válaszd a **Telepítés USB-n erről a számítógépről**, majd **Az USB-telepítő megnyitása** lehetőséget.
4. Hagyd kiválasztva az ajánlott verziót, majd kattints a **Tovább** gombra.
5. Új ablak nyílik meg. Amíg a telepítő nem jelzi a telepítés végét, hagyd nyitva az ablakot, ne húzd ki a kábelt, és ügyelj rá, hogy a Home Assistant elérhető maradjon.
6. Kattints a **Panel keresése** gombra, majd válaszd ki a panelt a listából.
7. Ha a panel az USB-hibakeresés engedélyezését kéri, jelöld be a **Mindig engedélyezze erről a számítógépről** jelölőnégyzetet, majd hagyd jóvá a kérést.
8. Amikor a telepítő kéri, erősítsd meg a telepítést.
9. Ha a panel nem csatlakozik Wi-Fi-hálózathoz, válaszd ki a hálózatodat a telepítőben. Ha a telepítő ehelyett a panel Wi-Fi-beállításait nyitja meg, ott csatlakozz. Ezt a lépést kihagyhatod, és később is csatlakozhatsz, de a beállításhoz szükség lesz a kapcsolatra.

Ha a számítógép és a panel ugyanazon a hálózaton van, a telepítő automatikusan megnyitja a panel beállítóvarázslóját. Ha a telepítő megáll, vagy azt jelzi, hogy a panel egy másik Home Assistant-rendszerbe van bejelentkezve, kövesd az utasításait. Ha erre kér, fejezd be a beállítást a panel képernyőjén.

<a id="if-something-goes-wrong"></a>

## Ha valami nem működik

- **A panel nincs a listában:** ellenőrizd, hogy be van-e kapcsolva az USB-hibakeresés, majd próbálj ki egy másik kábelt. Kattints újra a **Panel keresése** gombra.
  - Windows alatt egy hiányzó USB-illesztőprogram miatt is kimaradhat a panel a listából. Mac és Linux rendszerű számítógépeken általában nincs szükség külön illesztőprogramra.
- **Kihúzódott a kábel:** csatlakoztasd újra, és várd meg, amíg a panel elindul. Ha a telepítő újrapróbálkozást kér, kattints a **Próbáld újra**, majd a **Panel keresése** gombra.
- **Bezárult a telepítőablak:** nyisd meg újra a Home Assistantból ugyanabban a böngészőben, és válaszd ki ugyanazt a verziót. Ha az ellenőrzések sikeresek, a telepítő a mentett állapottól folytatja a telepítést.

<a id="afterwards"></a>

## A telepítés után

Ha kihagytad a Wi-Fi beállítását, nyisd meg a panel képernyőjén a **Hálózati beállítások** menüpontot vagy a panel saját Beállítások alkalmazását. Ott csatlakozz a hálózatodhoz.

Ha a beállítás után a panel nem jelenik meg a Home Assistantban, válaszd újra az **Integráció hozzáadása**, majd a **Panel Assistant** lehetőséget. Ezután válaszd a **Panel hozzáadása a hálózatodról** lehetőséget, és add meg a [panel címét](/hu/install/installing-ha-paneld/#over-the-network).

Az USB-telepítő újra futtatható olyan panelen is, amelyen már telepítve van az alkalmazás, de nem frissíti azt. A frissítés menetét a [Frissítés és helyreállítás](/hu/manage/updates-and-recovery/) oldalon találod.
