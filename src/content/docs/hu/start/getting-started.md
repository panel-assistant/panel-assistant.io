---
title: Első lépések
description: Néhány perc alatt beállíthatod a Home Assistant irányítópultját egy még beállítatlan androidos falipanelen. A Home Assistant minden lépésen végigvezet.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

A Home Assistant 2026.8.3-as vagy újabb verziójára és egy Android 8.0-t vagy újabb verziót futtató ARM-alapú falipanelre van szükséged, amelyen elérhető a hibakeresés. Először nézd meg a modelledet a [panelútmutatóban](/hu/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Telepítsd az integrációt

- **2026.11 vagy újabb:** nyisd meg a **Beállítások**, majd a **Piactér** menüpontot, és telepítsd a Panel Assistantot. Ha a rendszer újraindítást kér, indítsd újra.
- **2026.8.3-tól 2026.10-ig:** [telepítsd a HACS-ból](/hu/home-assistant/custom-integration/), majd indítsd újra a Home Assistantot.

<a id="2-switch-on-debugging"></a>

## 2. Kapcsold be a hibakeresést

1. A legtöbb panelen nyisd meg a **Beállítások**, majd a **Névjegy** részt, és koppints hétszer a **Buildszám** elemre.
2. A **Beállítások** alatt nyisd meg a **Fejlesztői beállítások** menüpontot.
3. USB-s csatlakoztatáshoz kapcsold be az **USB-hibakeresést**. Hálózati telepítéshez ehelyett kapcsold be a **hálózati ADB-t az 5555-ös TCP-porton**.
4. Új Sonoff NSPanel Pro esetén a telepítés előtt legalább egyszer nyisd meg a panelen a beépített eWeLink alkalmazást.

Nem minden panelen van kapcsoló a hálózati ADB-hez, ezért nézd meg a modelled [hardveroldalán](/hu/hardware/), milyen más lehetőség van. Ha hálózaton nem éred el a panelt, használd az USB-t, miután ellenőrizted, hogy a modellen működik az USB-hibakeresés, és van USB-adatportja. Részletek [a panel előkészítéséről](/hu/install/prepare-a-panel/) szóló oldalon.

<a id="3-add-the-panel"></a>

## 3. Add hozzá a panelt

A Home Assistantban a **Beállítások** → **Eszközök és szolgáltatások** → **Integráció hozzáadása** útvonalon válaszd a **Panel Assistant** integrációt.

<a id="over-usb"></a>

### USB-n keresztül

Az új panelt még a felszerelése előtt beállíthatod. Ha a panel be van kötve az elektromos hálózatba, kapcsold le a kismegszakítót, mielőtt leveszed a falról. Hagyd lekapcsolva, amíg a panel számítógéphez csatlakozik.

Használj Chrome, Edge vagy más Chromium-alapú böngészővel ellátott számítógépet és USB-adatkábelt. A Sonoff NSPanel Pro 120P esetén az USB-s telepítés törölheti a panel alkalmazásait és beállításait, ezért [először próbálkozz hálózaton keresztül](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access).

A telepítés előtt vagy után csatlakoztasd a panelt Wi-Fi-re a Beállítások alkalmazásában. Segítséget a [Telepítés USB-n keresztül](/hu/install/install-over-usb/) oldalon találsz.

Válaszd a **Telepítés USB-n erről a számítógépről**, majd az **USB-telepítő megnyitása** lehetőséget. Hagyd kiválasztva az ajánlott verziót, majd kattints a **Tovább** gombra.

<div class="pa-steps" role="region" aria-label="Telepítés USB-n, lépésről lépésre" tabindex="0">
<figure>
<figcaption><span>1</span> Válaszd a Telepítés USB-n lehetőséget</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="A Home Assistant „Panel beállítása” lépésében a „Panel hozzáadása a hálózaton” és a „Telepítés USB-n erről a számítógépről” lehetőség közül választhatsz">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="A Home Assistant „Panel beállítása” lépésében a „Panel hozzáadása a hálózaton” és a „Telepítés USB-n erről a számítógépről” lehetőség közül választhatsz">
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
<figcaption><span>5</span> Kész</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Az USB-telepítő megerősíti a telepítést, és megnyitja a panel beállítását">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Az USB-telepítő megerősíti a telepítést, és megnyitja a panel beállítását">
</figure>
</div>

<a id="on-your-network"></a>

### A hálózatodon

Ezt a módszert használd, ha a panel már a falon van. Csatlakoztasd a hálózatodhoz a panel Beállítások alkalmazásában. A címét is ott találod, ha megjelenik, vagy az útválasztódon a csatlakoztatott eszközök listájában.

<div class="pa-steps" role="region" aria-label="Panel hozzáadása a hálózaton, lépésről lépésre" tabindex="0">
<figure>
<figcaption><span>1</span> Válaszd a Panel hozzáadása a hálózaton lehetőséget</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="A Home Assistant „Panel beállítása” lépésében a „Panel hozzáadása a hálózaton” és a „Telepítés USB-n erről a számítógépről” lehetőség közül választhatsz">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="A Home Assistant „Panel beállítása” lépésében a „Panel hozzáadása a hálózaton” és a „Telepítés USB-n erről a számítógépről” lehetőség közül választhatsz">
</figure>
<figure>
<figcaption><span>2</span> Add meg a panel címét</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="A Panel hozzáadása lépés a panel beírt IP-címével">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="A Panel hozzáadása lépés a panel beírt IP-címével">
</figure>
<figure>
<figcaption><span>3</span> Ha a rendszer kéri, válassz verziót</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="A Verzió kiválasztása lépés, a lista élén a legújabb verzióval">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="A Verzió kiválasztása lépés, a lista élén a legújabb verzióval">
</figure>
<figure>
<figcaption><span>4</span> Ha a panel kéri, engedélyezd rajta a hibakeresést</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="A Home Assistant arra vár, hogy bejelöld a Mindig engedélyezze erről a számítógépről lehetőséget, és az Engedélyezés gombra koppints a panelen. Ezután automatikusan továbblép.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="A Home Assistant arra vár, hogy bejelöld a Mindig engedélyezze erről a számítógépről lehetőséget, és az Engedélyezés gombra koppints a panelen. Ezután automatikusan továbblép.">
</figure>
</div>

Ha a panel a hibakeresés engedélyezését kéri, jelöld be a **Mindig engedélyezze erről a számítógépről** lehetőséget, majd koppints az **Engedélyezés** gombra. Ezután hagyd jóvá a telepítést.

<a id="4-finish-the-setup-wizard"></a>

## 4. Fejezd be a beállítást a varázslóban

Hálózati telepítés után fejezd be a beállítást a panelen, vagy nyisd meg a Home Assistant által felajánlott beállítási hivatkozást. A hivatkozást a panellel azonos hálózaton lévő böngészőben nyisd meg. Ha a Home Assistant újabb ellenőrzést kér, a beállítás befejezése után válaszd ott a **Mehet** gombot.

USB-s telepítés után kövesd a telepítőablak útmutatását.

A panel azzal a Home Assistant-fiókkal csatlakozik, amellyel bejelentkezel. Ha a böngészőben a saját fiókoddal vagy bejelentkezve, a panel a te fiókoddal is csatlakozhat. Ha külön fiókot szánsz a panelnek, azzal jelentkezz be.

<div class="pa-steps pa-steps--panel" role="region" aria-label="A panel beállítóvarázslója, lépésről lépésre" tabindex="0">
<figure>
<figcaption><span>1</span> Adj nevet a panelnek</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="Az „Adj nevet a panelnek” lépés a „Panelazonosító” és a „Megjelenített név” mezővel, valamint néhány példa-entitásazonosítóval">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="Az „Adj nevet a panelnek” lépés a „Panelazonosító” és a „Megjelenített név” mezővel, valamint néhány példa-entitásazonosítóval">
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
<figcaption><span>5</span> Elkészültél</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="A varázsló visszajelzést ad arról, hogy a panel beállítása kész, és megmutatja az irányítópultot">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="A varázsló visszajelzést ad arról, hogy a panel beállítása kész, és megmutatja az irányítópultot">
</figure>
</div>

Ha a varázsló figyelmeztetést jelenít meg a panel böngészőmotorjáról, kövesd a [WebView-útmutatót](/hu/hardware/guides/update-the-webview/). A varázslót végigviheted, de a Home Assistant megvárja, amíg a panel meg tudja jeleníteni az irányítópultodat.
