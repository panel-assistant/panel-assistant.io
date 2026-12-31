---
title: Panel hozzáadása
description: Panel hozzáadása a Home Assistantból a hálózaton vagy USB-kábelen keresztül.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Meghibásodott panelt cserélsz? Először olvasd el a [Meghibásodott panel cseréje](/hu/manage/replace-a-panel/) című útmutatót.

Először [készítsd elő a panelt](/hu/install/prepare-a-panel/). Új Sonoff NSPanel Pro panelen legalább egyszer nyisd meg a panel beépített eWeLink alkalmazását is.

Ha a panel még a dobozában van, vagy a gyártói szoftver megnehezíti a hálózati elérést, [telepíts USB-n keresztül](/hu/install/install-over-usb/).

<a id="over-the-network"></a>

## Hálózaton keresztül

1. A Home Assistantban nyisd meg a **Beállítások** → **Eszközök és szolgáltatások** menüpontot, és add hozzá a **Panel Assistant** integrációt.
2. Add meg a panel címét. A routereden a csatlakoztatott eszközök listájában találod.
3. Ha a panel a hibakeresés engedélyezését kéri, jelöld be a **Mindig engedélyezze erről a számítógépről** jelölőnégyzetet, majd koppints az **Engedélyezés** gombra.
4. Erősítsd meg a telepítést a Home Assistantban.
5. Fejezd be a beállítást a panel képernyőjén megjelenő varázslóban, vagy olvasd be a QR-kódját, hogy telefonról fejezd be. Itt adhatsz nevet a panelnek, és kiválaszthatod az irányítópultját.

A Home Assistant ezután eszközként hozzáadja a panelt.

Ha a Panel Assistant azt jelzi, hogy a panelen még a régi alkalmazás fut, [először cseréld le azt](/hu/home-assistant/repairs/#old-app-needs-090). Ha a telepítés félbeszakad, lásd a [Hibaelhárítás](/hu/manage/troubleshooting/#a-network-install-stopped-partway) című útmutatót.

Ezután [csatlakoztasd a panelt](/hu/home-assistant/connect-a-panel/), hogy használhasd a hardverét a Home Assistantban.

<a id="what-setup-changes"></a>

## Mit változtat a beállítás?

<a id="on-the-panel"></a>

### A panelen

A Panel Assistant csak telepítés vagy frissítés közben végez módosításokat, illetve a telepítés vagy frissítés befejezéséhez általad jóváhagyott javítás során. Az 1.1-es verziótól a frissítések [automatikusak](/hu/manage/updates-and-recovery/#automatic-updates) is lehetnek.

Ha visszaállítasz egy beállítást, az a következő frissítésig úgy marad. A kisegítő szolgáltatás és a rootolt paneleken használt hálózati hibakeresés kivétel. Ezekről alább olvashatsz.

- **Kezdőképernyő.** Minden telepítés és frissítés az alkalmazást állítja be a panel kezdőképernyőjeként, kivéve, ha másik irányítópult-alkalmazást választottál.
- **Engedélyek.** Ha kikapcsoltál egy engedélyt, az kikapcsolva marad. Az alkalmazás a következő engedélyeket kapja:
  - a kamera és a mikrofon használata, ha van ilyen a panelen. A [kamera élőképe](/hu/reference/security/#what-the-panel-opens) alapértelmezés szerint ki van kapcsolva
  - értesítések küldése Android 13-tól
  - a rendszerbeállítások módosítása, a más alkalmazások fölötti megjelenítés, a saját frissítések telepítése és a védett beállítások módosítása
- **Hangasszisztens.** Sok mikrofonos panelen alapból bekapcsol, és az ébresztőszóra figyel. A leállításához a panel **Konfigurálás** oldalán, a **Hang** kártyán kapcsold ki a [**Hangasszisztens**](/hu/manage/voice-assistant/#turn-it-on) funkciót.
- **Hálózati hibakeresés.** A Panel Assistant ADB-n keresztül, az 5555-ös porton frissíti az alkalmazást. Új USB-s telepítéskor a telepítő megpróbálja bekapcsolni a hálózati hibakeresést. Egyes paneleken újraindítás után nem marad bekapcsolva.
  - A panelalkalmazás 1.0.5-ös verziójától a rootolt panel a firmware által beállított állapotban hagyja a hálózati hibakeresést.
  - A támogatott rootolt paneleken a panel saját beállításaiban bekapcsolhatod az **ADB kikapcsolva tartása** lehetőséget. Ez zárva tartja a portot, amíg a panel csatlakozik a Home Assistanthoz. A Panel Assistant ilyenkor az alkalmazás saját kapcsolatán keresztül működik.
- **Eszközadminisztrátor.** Ha az Android képernyőzára ki tudja kapcsolni a képernyőt, az alkalmazás engedélyt kaphat a képernyő lezárására.
- **Kisegítő szolgáltatás.** Az alkalmazás minden indításkor bekapcsolja, és ha kikapcsolod, általában néhány másodpercen belül újra bekapcsolja. Az alkalmazás a következőkre használja:
  - Jelzi a panel fizikai gombjainak lenyomását a Home Assistantnak.
  - Megjeleníti a Vissza és a Legutóbbi alkalmazások gombot, ha a panelen nincsenek navigációs gombok.
  - Roothozzáférés nélküli paneleken képernyőképeket készít (Android 11-től), és végrehajtja a panel oldaláról küldött koppintásokat.
  - Saját magát választja, amikor az Android megkérdezi, melyik alkalmazás legyen a kezdőképernyő.
  - Megnyomja a Telepítés gombot, amikor az Android az alkalmazás saját frissítésének megerősítését kéri.
  - Meta Portal eszközön induláskor bezárja a Meta más alkalmazások fölötti megjelenítésre vonatkozó kérését, és beállítja az eszköz nevét.
- **Böngészőmotor.** Azokon a támogatott paneleken, ahol erre szükség van, frissülhet az irányítópultot megjelenítő Android WebView. Ha ez nem sikerül, [akkor is befejezheted a beállítást](/hu/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Kijelző- és szövegméret.** Azon modelleken, amelyeknél erre szükség van, egyszer állítja be őket.
- **Képernyő-időtúllépés.** Első indításkor az alkalmazás a leghosszabb időtartamot állítja be. Ennek megakadályozásához kapcsold ki a **Halványítás megakadályozása tétlenségkor** lehetőséget az alkalmazás beállításaiban.
- **Indítási hang.** Rootolt panelen az alkalmazás az első indításkor elnémítja a csengőhangot és az értesítési hangokat. Ennek megakadályozásához kapcsold ki az **Indítási hang némítása** lehetőséget.
- **Meta Portal.**
  - A Meta képernyőkímélője kikapcsol.
  - A Meta vezérlőközpontja többé nem jeleníti meg a felhúzható sávját más alkalmazások fölött.
  - A Panel Assistant megpróbálja kikapcsolni az Android csomagellenőrzőjét, hogy az alkalmazás telepíthesse a saját frissítéseit. Ha ez sikerül, a Portal telepítés előtt többé nem ellenőrzi, hogy a Meta írta-e alá az új alkalmazásokat.
- **Shelly Wall Display.** A Shelly kezdőképernyő-alkalmazása többé nem jeleníti meg a sarokban lévő fedőelemet más alkalmazások fölött.

A Home Assistant önállóan is végez műveleteket:

- Egy rootolt panel újraindulása után újra elindítja az alkalmazás root jogosultságú segédprogramját, ha az leállt.
- Ha a Shelly firmware-e leállítja az alkalmazást egy Wall Display X2i panelen, a Home Assistant hálózati hibakeresésen keresztül megnyomja a Kezdőlap gombot, hogy újra megnyissa az alkalmazást.

A beállítás visszavonása előtt olvasd el a [Tudnivalók a ha-paneld eltávolítása előtt](/hu/manage/removal-risks/) című útmutatót. Az eltávolítás törli az alkalmazást és a beállításait. Egyes paneleken ezután már semmilyen módon nem érhetők el az Android beállításai.

Ezután a Home Assistantban nyisd meg a panel **Konfigurálás** menüjét, és válaszd az **Eltávolítás erről a panelről** lehetőséget. A Panel Assistant megpróbálja visszaállítani a kezdőképernyőt, a kijelző- és szövegméretet, valamint azokat a gyártói beállításokat, amelyeket módosított.

Az eltávolítás nem kapcsolja ki a hálózati hibakeresést. Az 1.1.0-rc2 verziótól az eltávolítás a panelalkalmazás 1.1.0-rc2 vagy újabb verziójával telepített böngészőmotor-frissítést is visszavonja. Minden más böngészőmotor-frissítés megmarad.

<a id="on-your-network-and-online"></a>

### A hálózatodon és az interneten

- **A jelenlétüket hirdető eszközök.** A Panel Assistant minden hálózati hibakeresést hirdető Android-eszközt felajánl panelként. Ugyanez vonatkozik minden olyan Shelly Wall Display eszközre is, amely hirdeti a jelenlétét.
- **Más alkalmazások által ismert panelek.** A Panel hozzáadása megnyitásakor a Panel Assistant megkeresi azokat a paneleket, amelyeket a Fully Kiosk, a Shelly, az ESPHome vagy a Companion alkalmazás már ismer. Ilyenkor röviden ellenőrzi a hálózati hibakeresés és az alkalmazás portjait.
- **Háttérbeli ellenőrzés.** Az 1.1-es verziótól ez az ellenőrzés a Home Assistant indulása után is lefut, legkorábban 15 perc elteltével, kivéve, ha a Home Assistant továbbra is foglalt. A megtalált panelek a Felfedezve szakaszban jelennek meg.
  - A kikapcsolásához az oldalsávon nyisd meg az **Összes panel**, majd a **Beállítások** menüpontot. A _Más alkalmazások által ismert panelek_ alatt kapcsold ki a _Keresés a Home Assistant indulása után_ lehetőséget.
- **Internetes kapcsolatok.**
  - Az USB-telepítő oldala az install.panel-assistant.io címről töltődik be.
  - A Home Assistant hatóránként ellenőrzi a panel-assistant.io oldalon, hogy van-e új kiadás a panel alkalmazásából. Ha ez nem sikerül, a GitHubon ellenőrzi.
  - A WebView-frissítések a panel-assistant.io oldalról töltődnek le.
