---
title: Panel hozzáadása
description: Panel hozzáadása a Home Assistantból a hálózaton vagy USB-kábelen keresztül.
---

A panelt a Home Assistantból adhatod hozzá, parancssor nélkül. Két lehetőség közül választhatsz. A végén mindkét esetben eszközként jelenik meg a panel.

Bármelyiket választod, először végezd el [a panel előkészítését](/hu/install/prepare-a-panel/).

Új Sonoff NSPanel Pro panelen bármelyik telepítő elindítása előtt legalább egyszer nyisd meg a panel beépített eWeLink alkalmazását.

## Hálózaton keresztül

Ezt akkor válaszd, ha a panel már a hálózatodon van. A **Beállítások** → **Eszközök és szolgáltatások** alatt add hozzá a **Panel Assistant** integrációt, és add meg a panel címét. Az integráció ellenőrzi, mi van a panelen. Szükség esetén kéri, hogy a panel saját képernyőjén engedélyezd a hibakeresést, majd jóváhagyást kér a telepítéshez. Telepíti és elindítja a panel alkalmazását, és csak ezután hozza létre az eszközt. Ha az alkalmazás már fut a panelen, gyorsabban végez, mert meglévő állapotában veszi át.

## USB-n

Ezt akkor válaszd, ha a panel még a dobozában van, vagy a gyártói szoftver megnehezíti a hálózati elérést. Csatlakoztasd a laptopodhoz, és telepítsd az alkalmazást a böngészőből, az USB-kábelen keresztül. A böngésző kapcsolódva marad a Home Assistanthoz, amely az ellenőrzött kiadást biztosítja. A panelen nincs szükség hálózati ADB-re. A **Beállítások** → **Eszközök és szolgáltatások** → **Integráció hozzáadása** útvonalon válaszd a **Panel Assistant**, majd a **Telepítés USB-n erről a számítógépről** lehetőséget. Ehhez Chromium-alapú böngésző kell. Részletek a [Telepítés USB-n](/hu/install/install-over-usb/) oldalon.

A támogatott paneleken mindkét telepítő kérheti a böngészőmotor ellenőrzött, kompatibilis frissítését. Ha a frissítés nem fejeződik be, attól még beállíthatod és párosíthatod a panelt. A helyreállítás lépéseit [a panel előkészítésénél](/hu/install/prepare-a-panel/) találod.

## Mit ellenőriz a telepítő?

Mindkét telepítési mód ellenőrzi a panelt, mielőtt bármit módosítana. A hálózati telepítés a már meglévő alkalmazást veszi használatba, és nem telepíti újra. Az USB-telepítő nem ír felül másik telepítést. Ha pontosan a kiválasztott build van már telepítve, annak beállítását fejezi be. Az USB-telepítő folytathatja a mentett folyamatot ugyanazon a panelen, ugyanazzal a kiadással, ha az ellenőrzések sikeresek. Az alkalmazás frissítése előtti biztonsági mentésről lásd: [Frissítés és helyreállítás](/hu/manage/updates-and-recovery/).

## Mit változtat a beállítás?

### A panelen

A Panel Assistant ezeket a változtatásokat csak az általad indított telepítés vagy frissítés közben végzi el, vagy amikor a **Javítások** alatt jóváhagyod az azt befejező műveletet. A Home Assistant rendszeres ellenőrzéskor, újracsatlakozáskor vagy újraindításkor nem végzi el őket újra, kivéve az általad indított telepítés befejezéséhez. Így a panelen visszaállított beállítás a következő frissítésig úgy marad, ahogy hagytad. A kisegítő szolgáltatás és a rootolt paneleken használt hálózati hibakeresés kivétel. Ezekről alább olvashatsz.

- **Kezdőképernyő.** Az alkalmazás lesz a panel kezdőképernyője. Ezt minden telepítés és frissítés újra beállítja.
- **Engedélyek.** A kamera és a mikrofon használata az ezekkel rendelkező paneleken, értesítések Android 13-tól, valamint a rendszerbeállítások módosítása, a más alkalmazások fölötti megjelenítés, a saját frissítések telepítése és a védett beállítások módosítása. Ha kikapcsoltál egy engedélyt, az kikapcsolva marad.
- **Hálózati hibakeresés.** A Panel Assistant hálózati hibakeresésen keresztül frissíti az alkalmazást (ADB az 5555-ös porton). Új USB-s telepítéskor a telepítő megpróbálja bekapcsolni a hálózati hibakeresést. A panel firmware-étől és a bekapcsolás módjától függ, hogy újraindítás után is bekapcsolva marad-e. A panelalkalmazás 1.0.5-ös verziójától a rootolt panel a firmware által beállított állapotban hagyja a hálózati hibakeresést. Ha bekapcsolod a panel saját **ADB kikapcsolva tartása** beállítását (alapból ki van kapcsolva), a panel Home Assistant-kapcsolatának létrejöttekor bezárja a portot, és zárva tartja, mert a Panel Assistant az alkalmazás saját kapcsolatán keresztül működik.
- **Eszközadminisztrátor.** A beállítás után a Panel Assistant engedélyezheti a panelalkalmazásnak a képernyő lezárását. Az alkalmazásnak csak akkor kell ez az engedély, ha a panel az Android képernyőzárával is ki tudja kapcsolni a képernyőt, akár csak tartalék megoldásként.
- **Kisegítő szolgáltatás.** A szolgáltatás bekapcsol, és az alkalmazás minden indításkor újra bekapcsolja. Az alkalmazás a következőkre használja.
  - Jelzi a panel fizikai gombjainak lenyomását a Home Assistantnak.
  - Megjeleníti a Vissza és a Legutóbbi alkalmazások gombot, ha a panelen nincsenek navigációs gombok.
  - Képernyőképeket készít (Android 11-től), és a paneloldalról érintéseket küld a root hozzáférés nélküli paneleken.
  - Saját magát választja, amikor az Android megkérdezi, melyik alkalmazás legyen a kezdőképernyő.
  - Megnyomja a Telepítés gombot, amikor az Android az alkalmazás saját frissítésének megerősítését kéri.
  - Meta Portal eszközön bezárja induláskor a Meta más alkalmazások fölötti megjelenítésre vonatkozó kérését, és beállítja az eszköz nevét.
- **Böngészőmotor.** Azokon a paneleken, ahol erre szükség van, a telepítés vagy frissítés a fent leírt módon frissítheti az Android WebView-t, amely az irányítópultot megjeleníti.
- **Kijelző- és szövegméret.** Azon modelleken, amelyeknél erre szükség van, egyszer állítja be őket.
- **Meta Portal.** A Meta képernyőkímélője kikapcsol, és a Meta vezérlőközpontja többé nem jeleníti meg a felhúzható sávját más alkalmazások fölött. Az Android csomagellenőrzője kikapcsol, hogy az alkalmazás telepíthesse a saját frissítéseit. Ez utóbbi biztonsági változás. A Portal telepítés előtt többé nem ellenőrzi, hogy a Meta írta-e alá az új alkalmazásokat.
- **Shelly Wall Display.** A Shelly kezdőképernyő-alkalmazása többé nem jeleníti meg a sarokban lévő fedőelemet más alkalmazások fölött.

Két művelet automatikusan fut. Egy rootolt panel újraindulása után a Home Assistant újra elindítja az alkalmazás root segédprogramját, ha az leállt. Ez gondoskodik a hálózati hibakeresésről. A Shelly Wall Display minden újracsatlakozásakor a Home Assistant hálózati hibakereséssel ellenőrzi a panelt. Ha a Shelly firmware-e leállította az alkalmazást, a Home Assistant egyszer megnyomja a Kezdőlap gombot, hogy az alkalmazás újra megjelenjen.

Első indításkor az alkalmazás a csengés és az értesítések hangerejét is lenémítja, így az indítási hang sem szólal meg. Az Android képernyő-időtúllépését a legnagyobb értékre állítja, hogy a firmware ne halványítsa el a kijelzőt. Mindkét művelet kikapcsolható az alkalmazás beállításaiban.

A beállítás visszavonásához a Panel Assistant panelhez tartozó beállításai között válaszd az **Eltávolítás erről a panelről** lehetőséget. Ez visszaállítja a kezdőképernyőt, a kijelző- és szövegméretet, valamint azokat a gyártói beállításokat, amelyeket módosított. A hálózati hibakeresés és a frissített böngészőmotor a jelenlegi állapotában marad.

### A hálózatodon és az interneten

- **Hálózati hibakeresést hirdető eszközök.** Az ilyen jelzést küldő Android-eszközök mind megjelennek telepíthető panelként.
- **Más alkalmazások által ismert panelek.** A Panel Assistant csak a **Panel hozzáadása** megnyitásakor keresi azokat a paneleket, amelyeket a Fully Kiosk, a Shelly, az ESPHome vagy a Companion alkalmazás már ismer. Ilyenkor röviden ellenőrzi a hálózati hibakeresés és az alkalmazás portjait.
  - A Panel Assistant 1.1-ben bekapcsolhatod a _Keresés a Home Assistant indulása után_ beállítást is (oldalsáv → **Összes panel** → **Beállítások** → _Más alkalmazások által ismert panelek_; alapból ki van kapcsolva). A Panel Assistant ekkor egyszer a háttérben is elvégzi ugyanezt az ellenőrzést.
    - Leghamarabb 15 perccel a Home Assistant indulása után, és csak akkor, amikor már nem foglalt. Ha ezután is foglalt marad egy órán át, az ellenőrzés elmarad a Home Assistant következő indulásáig.
    - Egyszerre négy eszközt ellenőriz, eszközönként legfeljebb hét másodpercig.
    - A már hozzáadott címeket nem keresi fel.
    - A megtalált paneleket a **Felfedezve** alatt jeleníti meg. Leáll, ha a Home Assistant leáll, vagy ha kikapcsolod a beállítást.
- **Internetes kapcsolatok.** Az USB-telepítő oldala az install.panel-assistant.io címről töltődik be. A Home Assistant hatóránként ellenőrzi a panel-assistant.io oldalon, illetve az ottani lista hiányában a GitHubon, hogy van-e új kiadás a panel alkalmazásából. A WebView-frissítések a panel-assistant.io oldalról töltődnek le.

## A telepítés után

A panel eszközként, állapotérzékelővel és diagnosztikával jelenik meg. Az oldalsáv Panel Assistant oldalán is megtalálod. Ezután a panel saját beállítóvarázslójában adj nevet a panelnek, és válaszd ki az irányítópultját. A beállítás végéig a panel képernyőjén látható egy QR-kód és egy **Beállítás** gomb, így telefonról vagy magán a panelen is befejezheted. Az irányítópult későbbi cseréjéhez nyisd meg a panel eszközoldalát a Home Assistantban, és válaszd az **Eszköz kezelőfelülete** (**Visit**) lehetőséget. Ha közvetlenül a panel címét nyitod meg, a panel által jelzett HTTP-portot használd. Az alapértelmezett port a 8888.

Folytasd [a panel csatlakoztatásával](/hu/home-assistant/connect-a-panel/).
