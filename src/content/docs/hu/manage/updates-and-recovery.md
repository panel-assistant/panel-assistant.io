---
title: Frissítés és helyreállítás
description: A panelen futó alkalmazás frissítése és a helyreállítási lehetőségek, ha valami elromlik.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## A panel frissítése

1. Hogy biztosan legyen biztonsági mentésed, először [készíts egyet](#make-a-backup).
2. A Home Assistantban nyisd meg a **Beállítások → Rendszer → Frissítések** menüpontot, és keresd meg a panel frissítési entitását.
3. Ha újabb verziót kínál fel, telepítsd. A Panel Assistant ellenőrzi, hogy a panel ismét rendben működik-e.

A támogatott paneleken a frissítés az irányítópultot megjelenítő System WebView kompatibilis verzióját is telepítheti. Ha ez a lépés nem fejeződik be, válaszd a panel frissítéséhez tartozó [javításban](/hu/home-assistant/repairs/) az **Újrapróbálkozás** lehetőséget. Más panelek esetén lásd [a rendszer WebView-jának frissítését](/hu/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automatikus frissítések

A Panel Assistant 1.0 csak akkor frissíti a panelt, ha kéred. A Panel Assistant 1.1-ben nyisd meg az **Összes panel → Beállítások** menüpontot, és a **Rendszer** szakaszban keresd meg a **Panelek automatikus frissítése** beállítást.

- **Bekapcsolva:** a Panel Assistant frissítésekor a panelalkalmazás megfelelő verziója is települ minden panelre, egyenként. A kikapcsolt panelek a következő bekapcsoláskor kapják meg a frissítést.
- **Kikapcsolva:** a frissítések csak akkor indulnak el, ha kéred.

Új telepítéskor ez a beállítás alapértelmezés szerint be van kapcsolva. Ha már az 1.1 előtt is voltak paneljeid, ki van kapcsolva.

<a id="panels-that-need-adb"></a>

### ADB-t igénylő panelek

Egyes panelek önállóan nem tudják telepíteni az alkalmazásfrissítéseket. Ezeket a Panel Assistant az Android hibakeresési kapcsolatán, az ADB-n keresztül frissíti.

Ha egy panel jóváhagyást igényel, a Home Assistant megjelenít egy javítást, amely megnevezi a panelt. Kövesd a javítás utasításait, és hagyd jóvá a kérést az adott panelen.

Az [engedélyt később visszavonhatod](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

<a id="a-panel-that-cannot-be-updated"></a>

### Ha egy panel nem frissíthető

Ha az ADB leáll egy olyan panelen, amelynek szüksége van rá, a panel továbbra is a jelenlegi verziót futtatja. Amikor a Home Assistant ezt észleli, megjelenít egy javítást, amely megnevezi a panelt. A Panel Assistant 1.1-ben csatlakoztatott panel esetén ez általában egy sikertelen frissítés után történik.

A gyártói firmware frissítése, a gyári visszaállítás vagy az eredetileg mellékelt szoftvert visszaállító gyártói beállítás egyaránt kikapcsolhatja az ADB-t. A legtöbb panelen a fejlesztői beállítások és az USB-hibakeresés újbóli bekapcsolása helyreállítja a frissítési lehetőséget. Lásd [a panel előkészítését](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Ha a javítás továbbra is látható, vagy a panel magától kikapcsolja a hálózati hibakeresést, használj USB-kábelt. Ez például a Meta Portal újraindítása vagy a Shelly Wall Display alaphelyzetbe állítása után fordulhat elő.

A Sonoff NSPanel Pro 120P esetén az USB-s csatlakozás törölheti a panel alkalmazásait és beállításait, ezért [először próbálkozz a hálózaton keresztül](/hu/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Ha a panel közvetlenül az elektromos hálózatba van bekötve, kapcsold le a kismegszakítót, mielőtt leveszed a panelt a falról. Hagyd lekapcsolva, amíg a panel számítógéphez csatlakozik.
2. Csatlakoztasd a panelt USB-kábellel a számítógépedhez.
3. Indítsd el az USB-s telepítőt a Home Assistantból az [USB-s telepítés](/hu/install/install-over-usb/#it-starts-inside-home-assistant) útmutatója szerint. Előtte nem kell eltávolítanod az alkalmazást.
4. Ha a panel engedélyt kér, jelöld be a **Mindig engedélyezze erről a számítógépről** négyzetet, majd koppints az **Engedélyezés** gombra. Várd meg, amíg a telepítő jelzi, hogy a Panel Assistant ismét eléri a panelt.
5. Telepítsd a panel frissítését a Home Assistantból. A panel beállításai és előzményei megmaradnak.

Ha a Home Assistant a **Frissítések engedélyezése ezen a panelen: …** javítást is megjeleníti, a panel még nem adott engedélyt ennek a Home Assistant-példánynak:

1. Nyisd meg a javítást. Vagy lépj a **Beállítások**, **Eszközök és szolgáltatások**, **Panel Assistant** menüpontra, válaszd a panelnél a **Konfigurálás** lehetőséget, majd a **Frissítések engedélyezése** lehetőséget.
2. Amikor a panel engedélyt kér, jelöld be a **Mindig engedélyezze erről a számítógépről** négyzetet, majd koppints az **Engedélyezés** gombra.

<a id="what-an-update-protects"></a>

## Mit véd a frissítés?

Mielőtt a Home Assistantból frissíti a panelalkalmazást, a Panel Assistant megpróbál biztonsági mentést készíteni a panel beállításairól, és ellenőrizni a mentést. Ha a mentés sikertelen:

- A **Panel Assistant 1.0** leállítja a frissítést.
- A **Panel Assistant 1.1** leállítja a frissítést, ha a panel továbbra is foglalt. A legtöbb más esetben friss biztonsági mentés nélkül folytatja a frissítést, és megjeleníti a **Sikertelen biztonsági mentés a frissítés előtt** értesítést.

Lásd, [mit tartalmaznak a biztonsági mentések, és hogyan állíthatod vissza őket](/hu/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Biztonsági mentés készítése

Minden olyan módosítás előtt készíts biztonsági mentést, amelynek a hatásában nem vagy biztos.

1. A Panel Assistant oldalsávján válaszd ki a panelt, és nyisd meg a **Telepítés** lapot.
2. A **Biztonsági mentés és visszaállítás** szakaszban válaszd a **Biztonsági mentés letöltése** lehetőséget. Titkosított `.hpb` fájlhoz adj meg egy jelmondatot, vagy válassz titkosítatlan `.zip` fájlt. Őrizd meg a letöltött fájlt.

Ha egy másik panelen szeretnéd használni a biztonsági mentést, lásd a [Meghibásodott panel cseréje](/hu/manage/replace-a-panel/) útmutatót.

<a id="if-a-restore-does-not-complete"></a>

### Ha a visszaállítás nem fejeződik be

A Panel Assistant 1.1-ben a panelen bekapcsol a **REST API**, ha a visszaállítás sikertelen, csak részben sikerül vagy megszakad. Így a hálózaton keresztül továbbra is eléred a panelt, és újra próbálkozhatsz.

Ha a visszaállítás megszakad, a beállítás az alkalmazás következő indításakor kapcsol be. Ha a panel nem tudja menteni a módosítást, ez megjelenik a visszaállítás eredményében. Az alkalmazás a következő indításakor újra megpróbálja a mentést.

A kikapcsoláshoz nyisd meg a **Konfigurálás** menüpontot a panelen vagy a Panel Assistant oldalsávjáról elérhető paneloldalon. A **REST API** a **Rendszer** szakasz speciális beállításai között található. Ha egy másik eszközön nyitod meg a panel címét, az így megnyitott oldalon nem módosíthatod ezt a beállítást.

<a id="recovery"></a>

## Helyreállítás

- **Az irányítópult frissítés után nem töltődik be:** lásd a [Hibaelhárítás](/hu/manage/troubleshooting/) oldalt.
- **Fekete képernyő, lefagyott indítóalkalmazás vagy újraindítási ciklus egy gomb nélküli fali panelen:** lásd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.
- **Firmware:** a Panel Assistant soha nem nyúl hozzá. Egyes rootolt paneleken kézzel is [készíthetsz biztonsági mentést a firmware-ről, és visszaállíthatod](/hu/hardware/guides/firmware-backup-and-restore/).

:::danger
A firmware visszaállítása kísérleti eljárás, amelyet még nem teszteltek működésképtelenné vált eszközön. A partíciókon végzett bármilyen művelet használhatatlanná teheti a panelt. Mielőtt nekilátnál, olvasd el a teljes útmutatót.
:::
