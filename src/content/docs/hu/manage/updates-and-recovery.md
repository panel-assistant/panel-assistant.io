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

Ha a javítás továbbra is látható, vagy a panel magától kikapcsolja a hálózati hibakeresést, csatlakoztasd a panelt USB-kábellel a számítógépedhez. Ez például a Meta Portal újraindítása vagy a Shelly Wall Display alaphelyzetbe állítása után fordulhat elő. Indítsd el az USB-s telepítőt a Home Assistantból az [USB-s telepítés](/hu/install/install-over-usb/#it-starts-inside-home-assistant) útmutatója szerint. Előtte semmit sem kell eltávolítanod. Ha az alkalmazás már rajta van a panelen, a telepítő semmit sem telepít. Ha a panel engedélyt kér, jelöld be az **Always allow from this computer** (Mindig engedélyezze erről a számítógépről) négyzetet, majd koppints az **Allow** (Engedélyezés) gombra. A telepítő ezután újra bekapcsolja a hálózati hibakeresést, és jelzi, hogy a Panel Assistant ismét eléri a panelt. A Home Assistant ekkor felajánlja a panel frissítését. A frissítés megőrzi a panel beállításait és előzményeit.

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
