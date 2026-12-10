---
title: Első lépések
description: Néhány perc alatt eljuthatsz a még beállítatlan androidos falipaneltől a Home Assistant-irányítópultig. A Home Assistant végigvezet a lépéseken.
---

Ha már állítottál be falipanelt vagy kioszkot, valószínűleg emlékszel az alkalmazások kézi telepítésére, az irányítópultot megjeleníteni képes böngészőmotor keresésére, a beállítások találgatására és arra, hogy sosem bíztál egészen a következő újraindításban. A Panel Assistanttal kellemes meglepetés lesz a beállítás. Pár perc alatt végezhetsz, és még akkor sem kell felállnod a székből, ha a panel már a falon van. Na jó, talán egyszer ;-)

Egy panel beüzemelésében az első óra a nehéz. Ezt a munkát a Panel Assistant elvégzi a Home Assistanton belül. Ha a panel már a hálózatodon van, add meg a címét az integrációnak, a többit az intézi. Ha még a dobozban van, csatlakoztasd a laptopodhoz USB-kábellel, és telepítsd közvetlenül a böngészőből, mielőtt a falra szerelnéd. Ha a panel a hibakeresés engedélyezését kéri, hagyd jóvá a saját képernyőjén, majd várd meg a telepítés végét.

## 1. Telepítsd az integrációt

A Home Assistant **2026.11-es vagy újabb verzióján** a **Beállítások** → **Közösségi tár** (**Marketplace**) alatt telepítsd a Panel Assistantot. A támogatott régebbi verziókon, **2026.8.3-tól 2026.10-ig**, a HACS-ból telepítsd, majd indítsd újra a Home Assistantot. Előfordulhat, hogy a Közösségi tár rögtön felajánlja a beállítást. Ha újraindítást kér, előbb azt végezd el. Csak ezt kell kézzel telepítened. Mindkét eljárást és a frissítés menetét [az integráció telepítéséről](/hu/home-assistant/custom-integration/) szóló oldalon találod.

## 2. Kapcsold be a hibakeresést a panelen

Nyisd meg a fejlesztői beállításokat a panelen. A legtöbb panelen nyisd meg a **Beállítások**, majd a **Névjegy** részt, és koppints hétszer a **Buildszám** elemre. Ezután kábeles csatlakoztatáshoz kapcsold be az **USB-hibakeresést**, hálózati telepítéshez pedig a **hálózati ADB-t az 5555-ös TCP-porton**. Nem minden panelen van kapcsoló a hálózati ADB-hez. A [hardveroldalak](/hu/hardware/) ismertetik az ismert eljárásokat, és jelzik, ha a kezdeti hozzáférés még nincs igazolva. Ha hálózaton nem éred el a panelt, használd az USB-t, miután ellenőrizted, hogy a modellen működik az USB-hibakeresés, és van USB-adatportja. Részletek [a panel előkészítéséről](/hu/install/prepare-a-panel/) szóló oldalon.

## 3. Add hozzá a panelt

A Home Assistantban a **Beállítások** → **Eszközök és szolgáltatások** → **Integráció hozzáadása** útvonalon válaszd a **Panel Assistant** integrációt. Ezután válaszd ki, hogyan csatlakozik a panel.

### Számítógéphez csatlakoztatva

Az új panelt még a felszerelése előtt beállíthatod. Csatlakoztasd USB-kábellel a számítógépedhez, és telepítsd az alkalmazást közvetlenül a böngészőből. Ehhez Chrome vagy Edge kell. A **Telepítés USB-n erről a számítógépről** menüpont után válaszd **Az USB-telepítő megnyitása** lehetőséget, hagyd kiválasztva az ajánlott verziót, majd kattints a **Tovább** gombra. A telepítő új ablakban nyílik meg. A beállítás befejezéséhez a panelnek továbbra is Wi-Fi-re van szüksége. Csatlakoztasd a saját hálózatodhoz a panel **Beállítások** alkalmazásában a telepítés előtt vagy után.

<div class="pa-steps" role="region" aria-label="Telepítés USB-n, lépésről lépésre" tabindex="0">
<figure>
<figcaption><span>1</span> Válaszd a Telepítés USB-n lehetőséget</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="A Home Assistant Panel beállítása lépése a Hálózati panel hozzáadása és a Telepítés USB-n erről a számítógépről lehetőséggel">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="A Home Assistant Panel beállítása lépése a Hálózati panel hozzáadása és a Telepítés USB-n erről a számítógépről lehetőséggel">
</figure>
<figure>
<figcaption><span>2</span> Csatlakoztasd a panelt, kattints a Panel keresése gombra, majd válaszd ki a böngésző listájából</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="Az USB-telepítő a panel csatlakoztatását és a Panel keresése gomb megnyomását kéri">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="Az USB-telepítő a panel csatlakoztatását és a Panel keresése gomb megnyomását kéri">
</figure>
<figure>
<figcaption><span>3</span> Ha a panel kéri, engedélyezd rajta a hibakeresést</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="Az USB-telepítő arra vár, hogy a panel képernyőjén az Engedélyezés gombra koppints">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="Az USB-telepítő arra vár, hogy a panel képernyőjén az Engedélyezés gombra koppints">
</figure>
<figure>
<figcaption><span>4</span> Kattints a Telepítés gombra</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="A telepítésre kész USB-telepítő egyetlen Telepítés gombbal">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="A telepítésre kész USB-telepítő egyetlen Telepítés gombbal">
</figure>
<figure>
<figcaption><span>5</span> Kövesd a telepítés menetét</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="Az USB-telepítő folyamatjelzője az alkalmazás telepítése közben">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="Az USB-telepítő folyamatjelzője az alkalmazás telepítése közben">
</figure>
<figure>
<figcaption><span>6</span> Kész</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Az USB-telepítő megerősíti a telepítést, és megnyitja a panel beállítását">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Az USB-telepítő megerősíti a telepítést, és megnyitja a panel beállítását">
</figure>
</div>

### A hálózatodon

Ha a panel már a falon van, a Home Assistantnak csak a címére van szüksége.

<div class="pa-steps" role="region" aria-label="Hálózati panel hozzáadása, lépésről lépésre" tabindex="0">
<figure>
<figcaption><span>1</span> Válaszd a Hálózati panel hozzáadása lehetőséget</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="A Home Assistant Panel beállítása lépése a Hálózati panel hozzáadása és a Telepítés USB-n erről a számítógépről lehetőséggel">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="A Home Assistant Panel beállítása lépése a Hálózati panel hozzáadása és a Telepítés USB-n erről a számítógépről lehetőséggel">
</figure>
<figure>
<figcaption><span>2</span> Add meg a panel címét</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="A Panel hozzáadása lépés a panel beírt IP-címével">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="A Panel hozzáadása lépés a panel beírt IP-címével">
</figure>
<figure>
<figcaption><span>3</span> Ha több verzió jelenik meg, válassz közülük</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="A Verzió kiválasztása lépés, a lista élén az ajánlott kiadással">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="A Verzió kiválasztása lépés, a lista élén az ajánlott kiadással">
</figure>
<figure>
<figcaption><span>4</span> Ha a panel kéri, engedélyezd rajta a hibakeresést</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="A Home Assistant arra vár, hogy bejelöld a Mindig engedélyezze erről a számítógépről lehetőséget, és az Engedélyezés gombra koppints a panelen. Ezután automatikusan továbblép.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="A Home Assistant arra vár, hogy bejelöld a Mindig engedélyezze erről a számítógépről lehetőséget, és az Engedélyezés gombra koppints a panelen. Ezután automatikusan továbblép.">
</figure>
</div>

Ha a panel a hibakeresés engedélyezését kéri, jelöld be a **Mindig engedélyezze erről a számítógépről** (**Always allow from this computer**) lehetőséget, majd koppints az **Engedélyezés** (**Allow**) gombra a panelen. A Home Assistant magától továbblép. Ezután hagyd jóvá a telepítést.

Mindkét telepítő ellenőrzi, mi van már a panelen. Új telepítésnél telepíti a kiválasztott kiadást, elindítja az alkalmazást, és ellenőrzi, hogy válaszol-e. A hálózati telepítő újratelepítés nélkül is csatlakoztathat olyan panelt, amelyen már fut az alkalmazás. Ha az alkalmazás felismeri a modellt, betöltheti a hozzá illő hardverprofilt. Részletek [a panel hozzáadásáról](/hu/install/installing-ha-paneld/) szóló oldalon.

## 4. Fejezd be a panel beállítóvarázslójában

Ha a panelt még be kell állítani, fejezd be a beállítást a panel képernyőjén, vagy nyisd meg a beállítási oldalát egy böngészőben, a panellel azonos hálózaton. Hálózati telepítés után a Home Assistant hivatkozást ad a beállításhoz, és általában továbblép, amikor a panel jelzi, hogy elkészült. Ha a Home Assistant újabb ellenőrzést kér, a beállítás befejezése után válaszd ott a **Mehet** (**Submit**) gombot. USB-s telepítés után kövesd a telepítőablak beállítási útmutatását.

A varázsló nevet kér a panelnek, bejelentkezteti a Home Assistantba, majd megkérdezi, melyik irányítópultot jelenítse meg, és melyik területhez tartozik a panel. A panel azzal a Home Assistant-fiókkal csatlakozik, amellyel bejelentkezel. Ha a böngészőben már be vagy jelentkezve, a panel a te fiókoddal is csatlakozhat. Ha külön fiókot szánsz a panelnek, azzal jelentkezz be. Bekapcsolt entitásszűrésnél a panel csak az irányítópult által használt entitásokat tölti be, így gyors marad. Részletek [a panel csatlakoztatásáról](/hu/home-assistant/connect-a-panel/) szóló oldalon.

A beállítás akkor is befejeződhet, ha a panel böngészőmotorja túl régi ahhoz, hogy a beépített megjelenítő egy aktuális Home Assistant-irányítópultot megjelenítsen. A varázsló figyelmeztet, ha ezzel foglalkozni kell. Az irányítópult használata előtt kövesd a [WebView-útmutatót](/hu/hardware/guides/update-the-webview/). A beállítás befejezése önmagában nem igazolja, hogy az irányítópult betölthető.

<div class="pa-steps pa-steps--panel" role="region" aria-label="A panel beállítóvarázslója, lépésről lépésre" tabindex="0">
<figure>
<figcaption><span>1</span> Adj nevet a panelnek</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Az Adjon nevet a panelnek lépés Panel ID és Megjelenített név mezőkkel, valamint példa-entitásazonosítókkal">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Az Adjon nevet a panelnek lépés Panel ID és Megjelenített név mezőkkel, valamint példa-entitásazonosítókkal">
</figure>
<figure>
<figcaption><span>2</span> Jelentkezz be a Home Assistantba</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="A varázsló felajánlja a bejelentkezést ebben a böngészőben vagy magán a panelen, azzal a Home Assistant-fiókkal, amellyel a panel majd csatlakozik">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="A varázsló felajánlja a bejelentkezést ebben a böngészőben vagy magán a panelen, azzal a Home Assistant-fiókkal, amellyel a panel majd csatlakozik">
</figure>
<figure>
<figcaption><span>3</span> Válaszd ki az irányítópultot és a területet</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="A varázsló a panelhez kiválasztott irányítópulttal és Home Assistant-területtel">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="A varázsló a panelhez kiválasztott irányítópulttal és Home Assistant-területtel">
</figure>
<figure>
<figcaption><span>4</span> Kapcsold be az entitásszűrőt, ha a varázsló kéri</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="A varázsló entitásszűrőt ajánl ehhez a panelhez, és megmutatja a Home Assistant-entitások számát">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="A varázsló entitásszűrőt ajánl ehhez a panelhez, és megmutatja a Home Assistant-entitások számát">
</figure>
<figure>
<figcaption><span>5</span> Már majdnem kész</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="A varázsló arra vár, hogy a panel elkészítse a szűrt entitáslistát, és betöltse az irányítópultot">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="A varázsló arra vár, hogy a panel elkészítse a szűrt entitáslistát, és betöltse az irányítópultot">
</figure>
<figure>
<figcaption><span>6</span> Elkészültél</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="A varázsló visszajelzést ad arról, hogy a panel beállítása kész, és megmutatja az irányítópultot">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="A varázsló visszajelzést ad arról, hogy a panel beállítása kész, és megmutatja az irányítópultot">
</figure>
</div>

## Amire szükséged lesz

- Home Assistant 2026.8.3 vagy újabb. A 2026.11-es vagy újabb verziókon használd a beépített Közösségi tárat, a támogatott régebbi verziókon pedig a HACS-ot.
- ARM-alapú falipanel Android 8.0-val vagy újabb verzióval és elérhető hibakereséssel. A [panelútmutatóban](/hu/install/supported-panels/) megtalálod a firmware-követelményeket és a modellenként rendelkezésre álló ellenőrzési eredményeket.
- Az USB-s telepítéshez Chromium-alapú böngésző, például Chrome vagy Edge.

## Hol találsz további részleteket?

Az **Üzemeltetés** oldalai részletesen bemutatják a panelalkalmazás funkcióit. A referenciarészben az [API](/hu/reference/api/), a [hardverprofilok](/hu/reference/profiles/) és a [biztonsági modell](/hu/reference/security/) leírását találod. A [hardveroldalak](/hu/hardware/) az egyes támogatott paneleket mutatják be.
