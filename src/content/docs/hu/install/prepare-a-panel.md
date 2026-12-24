---
title: A panel előkészítése
description: Mire van szükség a Panel Assistant telepítéséhez, és melyik WebView-frissítésen múlik az első irányítópult helyes megjelenítése.
---

A panel hozzáadásának van egy előfeltétele, és egy másik feltételen múlik az első irányítópult helyes megjelenítése. A lépések a modelltől és a firmware-től függenek.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. A fejlesztői beállítások és a hibakeresés bekapcsolása

A telepítő az Android hibakeresési felületén kommunikál a panellel. A gyártó ezt letilthatja vagy korlátozhatja. A panel saját beállításaiban kapcsolhatja be, a számítógépre nem kell semmit telepítenie. A legtöbb panelen nyissa meg a **Beállítások** (**Settings**), majd a **Névjegy** (**About**) menüt. Koppintson hétszer a **Buildszám** (**Build number**) elemre, amíg a panel nem jelzi, hogy Ön fejlesztő. Ekkor a **Fejlesztői beállítások** (**Developer options**) megjelennek a Beállításokban. Egyes gyártók elrejtik vagy átnevezik ezt. A [hardveroldalakon](/hu/hardware/) megtalálja az ismert lépéseket és az ellenőrizetlen eljárások jelölését. A fejlesztői beállításokban kapcsolja be az **USB-hibakeresést** (**USB debugging**) az [USB-s telepítéshez](/hu/install/install-over-usb/), illetve a **hálózati ADB-t az 5555-ös TCP-porton** a hálózati telepítéshez. A modell hardveroldalán ellenőrizheti, van-e külön kapcsoló a hálózati ADB-hez. Ha nincs, válassza az USB-s utat, amikor elérhető az USB-hibakeresés. Ha az USB-hozzáférés sem ellenőrzött, a telepítési mód kiválasztása előtt kérjen útmutatót az eladótól az adott modellhez és firmware-hez. A root hozzáférés ettől független, és a Panel Assistant telepítéséhez nincs rá szükség. Az Android párosítást igénylő **Vezeték nélküli hibakeresés** (**Wireless debugging**) funkciója külön csatlakozási mód, amelyet ez a telepítő nem támogat.

Ha a panel engedélyt kér a kapcsolathoz, azt a panel saját kijelzőjén kell jóváhagyni. Távolról nem engedélyezhető. Jelölje be a **Mindig engedélyezze erről a számítógépről** (**Always allow from this computer**) jelölőnégyzetet, majd koppintson az **Engedélyezés** (**Allow**) gombra. Így a Home Assistant telepítheti és frissítheti a panel alkalmazását.

A panel a visszavonásig megjegyzi az engedélyt, akkor is, ha eltávolítja az alkalmazást. Az Android újabb verziói akkor is törölhetik az engedélyt, ha hét napig nem használják. A legtöbb panelen a visszavonáshoz nyissa meg a **Fejlesztői beállítások** (**Developer options**) menüt, majd válassza az **USB-hibakeresési engedélyek visszavonása** (**Revoke USB debugging authorizations**) lehetőséget. Ezzel minden olyan számítógép engedélyét visszavonja, amelyet a panel korábban jóváhagyott. Ha a Home Assistantnak újra szüksége lesz az engedélyre, kérni fogja Öntől.

Nincs szükség fix címre. A Panel Assistant akkor is követi a panelt, ha megváltozik a címe.

## 2. Naprakész rendszer-WebView

Az irányítópultot a panel rendszer-WebView-ja, más néven böngészőmotorja rajzolja ki. Elavult WebView esetén az irányítópult üres maradhat, vagy csak részben jelenik meg.

A hálózati és az USB-s telepítő egyaránt kérhet ellenőrzött, kompatibilis böngészőmotor-frissítést a támogatott paneleken. Ha a frissítés nem tud befejeződni, továbbra is elvégezhető a beállítás és a párosítás. Befejezetlen frissítés folytatásához nyissa meg a panel frissítési javítását a Home Assistant felületén, és válassza a **Próbálja újra** (**Try again**) lehetőséget. A rendszer újabb próbálkozás előtt ellenőrzi az addigi eredményt. A sikertelen frissítéseket nem ismétli meg ütemezetten.

A beállítási varázsló jelzi, ha a beépített böngészőmotor túl régi. A beállítás és a párosítás befejezhető, de előfordulhat, hogy az irányítópult így sem jelenik meg. Ha a panel nem tudja telepíteni a frissítést, kövesse [a rendszer-WebView frissítésének útmutatóját](/hu/hardware/guides/update-the-webview/).

## Visszafordíthatatlan változtatások előtt

A Panel Assistant nem írja újra a firmware-t, és nem szerez root hozzáférést. Egyes modelleken ez kézzel megtehető, de a művelet nem minden esetben fordítható vissza. Ha erre készül, először olvassa el a [firmware mentésének és visszaállításának útmutatóját](/hu/hardware/guides/firmware-backup-and-restore/). A [Frissítések és helyreállítás](/hu/manage/updates-and-recovery/) leírja, mely adatok menthetők és melyek nem.
