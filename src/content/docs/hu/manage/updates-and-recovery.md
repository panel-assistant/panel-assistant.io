---
title: Frissítés és helyreállítás
description: A panelen futó alkalmazás frissítése és a helyreállítási lehetőségek, ha valami elromlik.
---

## A panel frissítése

**A Home Assistantból.** Minden panelhez tartozik egy frissítési entitás. Amikor újabb verzió jelenik meg, az entitás felkínálja, és egy gombnyomással telepítheted. A Panel Assistant telepíti a frissítést, és ellenőrzi, hogy a panel ismét rendben működik-e. Ezt a módszert használd. A [kiadási megjegyzések](/hu/release-notes/) felsorolják az egyes verziók változásait.

A frissítés akkor indul el, amikor a Panel Assistant vagy te külön kéred. A panelalkalmazás nem telepít ütemezett frissítéseket. A panelalkalmazás frissítéseit a Home Assistantból telepítsd. A panel **Install** (Telepítés) lapján már nem lehet külön verziót választani az alkalmazáshoz.

A Home Assistantból indított alkalmazásfrissítés a támogatott paneleken egy ellenőrzött, kompatibilis System WebView-verziót is telepíthet. Ha a böngészőmotor frissítése nem fejeződött be, válaszd a frissítéshez tartozó javítás **Try again** (Újrapróbálkozás) műveletét. Ez újabb próbálkozás kérése előtt ellenőrzi az eddig elvégzett műveleteket. Nincs ütemezett újrapróbálkozás. Más paneleken továbbra is a Play Store-on, a gyártói firmware-en vagy a [rendszer WebView frissítése](/hu/hardware/guides/update-the-webview/) útmutatóban leírt kézi módszerrel lehet frissíteni.

A panelalkalmazás 1.0.5-ös verziójától a támogatott, rootolt panelek a firmware által beállított állapotban hagyják a hálózati ADB-t. A tulajdonos a panel saját beállítási oldalán bekapcsolhatja a **Keep ADB off** (ADB kikapcsolva tartása) beállítást, hogy az ADB kikapcsolva maradjon. A Panel Assistant mindkét esetben az alkalmazás hitelesített kapcsolatán keresztül kezeli a panelt. Az alkalmazásfrissítések és a támogatott karbantartási műveletek ezt a kapcsolatot és a panel emelt jogosultságú telepítőjét használják. A helyi helyreállító szolgáltatás újra megnyithatja a hálózati ADB-t, ha az alkalmazás kapcsolata már nem újul meg, vagy ha ez a helyreállításhoz szükséges.

### ADB-t igénylő panelek

Ha a Home Assistantból telepítesz egy frissítést, a Panel Assistant automatikusan ADB-t használ azoknál a paneleknél, amelyek egyedül nem tudják telepíteni a frissítést. Ha a panel a képernyő megérintése nélkül elfogadja a kapcsolatot, a Panel Assistant telepítéséhez adott eredeti hozzájárulás kiterjed a későbbi frissítésekhez használt ADB-kulcs létrehozására és tárolására is. Ha a panel jóváhagyást kér a képernyőjén, a Home Assistant megjelenít egy javítást, amely megnevezi a panelt, és elindítja az engedélyezést. Kövesd a javítás utasításait, és hagyd jóvá a kérést az adott panelen.

<a id="a-panel-that-cannot-be-updated"></a>

### Ha egy panel nem frissíthető

Egyes panelek csak ADB-n keresztül frissíthetők, mert önállóan nem tudnak alkalmazást telepíteni. Ezeknél az ADB az egyetlen frissítési lehetőség. Ha az ADB nem működik, a panel továbbra is rendben működik, de észrevétlenül a jelenlegi verzión marad. Ilyenkor a Home Assistant megjelenít egy javítást, amely megnevezi a panelt.

A hibát rendszerint a panelen végzett módosítás okozza, nem a Home Assistantban végzett változtatás. A gyártói firmware frissítése, a gyári visszaállítás vagy az eredetileg mellékelt szoftvert visszaállító gyártói beállítás egyaránt kikapcsolhatja az Android fejlesztői beállításait, és velük együtt az ADB-t is. Ilyenkor nem jelenik meg figyelmeztetés, mert a panel szempontjából minden rendben működik.

A legtöbb panelen a fejlesztői beállítások és az USB-hibakeresés újbóli bekapcsolása helyreállítja a frissítési lehetőséget. Ugyanazokat a lépéseket kövesd, mint a panel első előkészítésekor. Lásd [a panel előkészítését](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Ezek a beállítások panelenként eltérő helyen érhetők el. Egyes gyártóknál az eszköz névjegyét megjelenítő képernyőn kell egymás után többször koppintani.

<span lang="en">If the Repair stays, or the panel switches network debugging off by itself, such as a Meta Portal after a restart or a Shelly Wall Display after a reset, plug the panel into your computer by USB and start the USB installer from Home Assistant, as in [install over USB](/hu/install/install-over-usb/#it-starts-inside-home-assistant). Nothing has to be removed first: on a panel that already has the app the installer installs nothing. If the panel asks, tick **Always allow from this computer** and tap **Allow**; the installer then turns network debugging back on and says Panel Assistant can reach the panel again. Home Assistant offers the panel's update from there, and the update keeps its settings and history.</span>

Ha a Home Assistant a panelhez az **Allow updates on …** (Frissítések engedélyezése ezen a panelen: …) javítást is megjeleníti, a panel elérhető, de ennek a Home Assistant-példánynak még nem adott engedélyt. Nyisd meg a javítást, vagy lépj a **Beállítások** → **Eszközök és szolgáltatások** → **Panel Assistant** menüpontra, válaszd a panel **Konfigurálás** műveletét, majd az **Allow updates** (Frissítések engedélyezése) lehetőséget. Amikor a panel rákérdez, koppints az **Allow** (Engedélyezés) gombra.

## Mit véd a frissítés?

A Panel Assistant ellenőrzi a panelt, mielőtt bármit módosítana. Mielőtt a Home Assistantból frissíti a panelalkalmazást, a Panel Assistant ellenőrzi a panel beállításairól készült biztonsági mentést. A Panel Assistant 1.0.3 panelenként legfeljebb öt biztonsági mentést tart meg. Az 1.1 a mentéseket a koruk alapján őrzi meg, és panelenként a frissítés előtt készült legutóbbi pillanatképekből is megtart legfeljebb ötöt.

Ha nem vagy biztos egy módosítás hatásában, készíts kézzel biztonsági mentést. A panel webes felületén nyisd meg az **Install** (Telepítés) lapot, a **Backup & restore** (Biztonsági mentés és visszaállítás) szakaszban válaszd a **Download backup** (Biztonsági mentés letöltése) lehetőséget, és őrizd meg a letöltött fájlt. Ha jelmondatot adsz meg, titkosított `.hpb` fájl készül. Ha kifejezetten titkosítatlan mentést választasz, `.zip` fájlt kapsz.

A Panel Assistant 1.1-ben a panelen bekapcsol a **REST API**, ha a visszaállítás nem fejeződik be. Így a hálózaton keresztül továbbra is eléred a panelt, amíg ellenőrzöd az eredményt, és újra próbálkozol. Ez akkor is érvényes, ha a visszaállítás sikertelen, vagy csak a biztonsági mentés egy része áll vissza. Ha a visszaállítás megszakad, a panelalkalmazás a következő indításakor kapcsolja be a beállítást. A panel beállítási oldalán a **Beállítás** → **Rendszer** → **REST API** menüpontban ismét kikapcsolhatod. A sikeres visszaállítás megőrzi a REST API aktuális beállítását. Ha a panel nem tudja menteni a módosítást, ez megjelenik a visszaállítás eredményében, és a panelalkalmazás a következő indításakor újra megpróbálja a mentést.

## Helyreállítás

Ha egy irányítópult a frissítés után nem töltődik be, a hiba oka általában a rendszer WebView-ja vagy maga az irányítópult. A panel ilyenkor a saját [indítási és helyreállítási eljárását](/hu/manage/built-in-renderer/#startup-and-recovery) követi. A gyakoribb okokat a [Hibaelhárítás](/hu/manage/troubleshooting/) oldalon találod.

Ha egy gomb nélküli falipanel képernyője elsötétült, lefagyott az indítóalkalmazása vagy a panel újraindítási ciklusba került, kezdd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatóval. Ez ismerteti a biztonsági ellenőrzéseket, az adatvesztés nélküli helyreállítást és az egyes panelek gyártói eljárását.

Az alkalmazásnál mélyebb szintű helyreállítás külön művelet. A Panel Assistant soha nem módosítja a panel firmware-ét, de egyes rootolt paneleken kézzel menthetők és visszaállíthatók a firmware-partíciók. A lépéseket a [firmware mentésének és visszaállításának útmutatója](/hu/hardware/guides/firmware-backup-and-restore/) ismerteti.

:::danger
A firmware visszaállítása kísérleti eljárás, amelyet még nem teszteltek működésképtelenné vált eszközön. A partíciókon végzett műveletek használhatatlanná tehetik a panelt. Mielőtt nekilátnál, olvasd el a teljes útmutatót.
:::
