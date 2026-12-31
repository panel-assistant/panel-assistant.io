---
title: A panel előkészítése
description: A panel hozzáadása előtt kapcsolja be a hibakeresést, és ellenőrizze, hogy a WebView meg tudja-e jeleníteni az irányítópultot.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Először nézze meg a panel [hardveroldalát](/hu/hardware/). A lépések a modelltől és a firmware-től függenek.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. A fejlesztői beállítások és a hibakeresés bekapcsolása

1. A legtöbb panelen nyissa meg a **Beállítások**, majd a **Névjegy** menüt. Koppintson hétszer a **Buildszám** elemre, amíg a panel nem jelzi, hogy Ön fejlesztő.
2. A Beállításokban nyissa meg a **Fejlesztői beállítások** menüt.
3. Ha kábellel telepít (az [USB-s telepítést](/hu/install/install-over-usb/) választja), kapcsolja be az **USB-hibakeresést**. Ha hálózaton keresztül telepít, kapcsolja be a **hálózati ADB-t az 5555-ös TCP-porton**.
4. Ha a panel a saját kijelzőjén engedélyt kér a kapcsolathoz, jelölje be a **Mindig engedélyezze erről a számítógépről** jelölőnégyzetet, majd koppintson az **Engedélyezés** gombra. Így a Home Assistant telepítheti és frissítheti a panel alkalmazását.

Egyes gyártók elrejtik vagy átnevezik ezeket a beállításokat. A Sonoff NSPanel Pro egyes firmware-verzióinál először [az eWeLink telefonos alkalmazásra vagy egy adb-vel felszerelt számítógépre](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access) van szükség.

A modell hardveroldalán ellenőrizheti, van-e külön kapcsoló a hálózati ADB-hez. Ha a hálózati hozzáférés nem érhető el, válassza az USB-s telepítést. Ha az oldal szerint az USB-hozzáférést sem ellenőrizték, telepítés előtt kérjen útmutatást a szállítótól.

A Sonoff NSPanel Pro 120P esetében az USB használata törölheti a panel alkalmazásait és beállításait, ezért [először hálózaton keresztül próbálkozzon](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access).

Az Android párosítást igénylő Vezeték nélküli hibakeresés funkciója külön csatlakozási mód, amelyet ez a telepítő nem támogat.

A telepítéshez nincs szükség root hozzáférésre vagy fix címre. A Panel Assistant akkor is követi a panelt, ha megváltozik a címe.

<a id="withdraw-the-approval"></a>

### Az engedély visszavonása

A panel akkor is megjegyzi az engedélyt, ha eltávolítja az alkalmazást. Az Android újabb verziói törölhetik az engedélyt, ha hét napig nem használják. Ha a Home Assistantnak újra szüksége lesz az engedélyre, kérni fogja Öntől.

A legtöbb panelen a visszavonáshoz nyissa meg a **Fejlesztői beállítások** menüt, majd válassza az **USB-hibakeresési engedélyek visszavonása** lehetőséget. Ezzel minden számítógép engedélyét visszavonja.

<a id="2-the-system-webview-is-current"></a>

## 2. Naprakész rendszer-WebView

Az irányítópultot a rendszer-WebView rajzolja ki. Elavult WebView esetén az irányítópult üres maradhat, vagy csak részben jelenik meg. A beállítási varázsló figyelmezteti, ha a WebView túl régi.

A hálózati és az USB-s telepítő egyaránt kérhet ellenőrzött, kompatibilis frissítést a támogatott paneleken. Ha a frissítés nem fejeződik be, a panel varázslóját akkor is végigviheti. A Home Assistant ezután megvárja, amíg a panel meg tudja jeleníteni az irányítópultot. Az újrapróbálkozáshoz a Home Assistantban a **Beállítások**, **Rendszer**, **Javítások** menüpont alatt nyissa meg a panel frissítéséhez tartozó javítást, majd válassza a **Próbálja újra** lehetőséget.

Ha a frissítés nem telepíthető, kövesse [a rendszer-WebView frissítésének útmutatóját](/hu/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Mielőtt root hozzáférést szerez vagy újraírja a panel firmware-ét

A Panel Assistant nem szerez root hozzáférést a paneleken, és nem írja újra a firmware-üket. Ha ezt kézzel végzi el, egyes változtatások nem vonhatók vissza. Először olvassa el a [firmware mentésének és visszaállításának útmutatóját](/hu/hardware/guides/firmware-backup-and-restore/), és nézze meg, [miről készíthető biztonsági mentés](/hu/manage/updates-and-recovery/).
