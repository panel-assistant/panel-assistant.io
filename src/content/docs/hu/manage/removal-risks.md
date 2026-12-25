---
title: A ha-paneld eltávolítása előtt
description: Mi történik a ha-paneld eltávolításakor, mely paneleknél és firmware-verzióknál veszítheted el a hozzáférést az Android beállításaihoz, és mit ellenőrizz előtte.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>A paneled:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

A ha-paneld eltávolításához nyisd meg a panel **Konfigurálás** (**Configure**) menüjét a Home Assistantban, válaszd az **Eltávolítás erről a panelről** lehetőséget (az 1.0.7-es verzióban **Remove from this panel**), majd az űrlap elküldése előtt olvasd el a figyelmeztetést. A Panel Assistant 0.9-ben a lehetőség neve **Remove ha-paneld from this panel**. Egyes paneleken az eltávolítás után a kezdőképernyőről már nem nyithatók meg az Android beállításai, és a hálózati hibakeresés sem kapcsolható vissza onnan. Előfordulhat, hogy a Panel Assistant újratelepítése előtt a gyártó helyreállítási eljárását kell követned. Ehhez például be kell jelentkezned egy gyártói fiókba vagy csatlakoztatnod kell egy számítógépet USB-n.

Sikeres eltávolításkor a panel törlődik a Home Assistantból. A panel eszközoldalán is van egy **Eltávolítás erről a panelről** gomb (az 1.0.7-es verzióban **Remove from this panel**). Ha megnyomod, függőben lévő eltávolítási kérés jön létre a **Beállítások → Rendszer → Javítások** alatt, a panel pedig változatlan marad. A Panel Assistant 1.0.7-ben a javítás címe **Remove Panel Assistant from &lt;panel&gt;**. Az 1.1-es előzetes verzióban a címe **Erősítsd meg a Panel Assistant eltávolítását a(z) &lt;panel&gt; panelről**. A kérés visszavonásához válaszd a javítás menüjében **A Panel Assistant megtartása** lehetőséget (az 1.0.7-es verzióban **Keep Panel Assistant**). A folytatáshoz válaszd **A Panel Assistant eltávolítása** lehetőséget (az 1.0.7-es verzióban **Remove Panel Assistant**), olvasd el a figyelmeztetést, majd válaszd a **Mehet** (**Submit**) gombot. Ha a javítás arra kér, hogy engedélyezd a Home Assistant hozzáférését a panelen, kövesd a megjelenő utasításokat, majd a megerősítő űrlap újbóli megjelenésekor erősítsd meg ismét az eltávolítást.

Ha törlöd a panel bejegyzését a Home Assistantból, a ha-paneld telepítve marad. A bejegyzés törlése előtt a fent leírt eltávolítási lehetőséggel távolítsd el az alkalmazást.

Ha már törölted a bejegyzést, add hozzá ismét a panelt a Home Assistanthoz, majd használd a fent leírt eltávolítási lehetőséget.

A megerősítés előtt olvasd el a paneledre vonatkozó részt.

<a id="what-removal-does"></a>

## Mi történik eltávolításkor

1. A Panel Assistant megpróbálja visszaadni a kezdőképernyőt a panel saját indítójának, és újra engedélyezni a korábban kikapcsolt gyártói alkalmazásokat.
2. Az eltávolítás előtt a Panel Assistant ellenőrzi, hogy egy másik indító kezeli-e a kezdőképernyőt. Ha az átadás nem sikerül, a Panel Assistant leáll, mielőtt eltávolítaná az alkalmazást. Ekkorra már módosulhattak egyes gyártói alkalmazások vagy beállítások.
3. A Panel Assistant megpróbálja visszaállítani a telepítéskor módosított gyártói és kijelzőbeállításokat. Ha ez nem sikerül, figyelmeztetést naplóz, és ettől még eltávolíthatja a ha-paneld alkalmazást. Közvetlenül az eltávolítás előtt még egyszer ellenőrzi, hogy egy másik indító kezeli-e a kezdőképernyőt. Az alkalmazás eltávolítása törli a ha-paneld panelen tárolt beállításait.
4. Sikeres eltávolításkor a panel bejegyzése is törlődik a Home Assistantból.

A Panel Assistant változatlanul hagyja a hálózati hibakeresést és a böngészőmotor esetleges frissítéseit. A panel firmware-e azonban később kikapcsolhatja a hibakeresést. Ha a Panel Assistantot is el szeretnéd távolítani a Home Assistantból, lásd [Az integráció eltávolítása](#az-integráció-eltávolítása) című részt.

Ha az eltávolítás félbeszakad, kövesd a hibaüzenet utasításait, mielőtt újra próbálkozol. A következő próbálkozáskor a Panel Assistant ellenőrzi a panel aktuális állapotát.

<a id="reinstalling-this-panel"></a>

## A panel újratelepítése

Először állítsd vissza a hibakeresést az alábbi, a paneledre vonatkozó szakasz és [A panel előkészítése](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) útmutató alapján. Ezután telepítsd újra a Panel Assistantot a [Panel hozzáadása](/hu/install/installing-ha-paneld/) útmutató szerint. Az eltávolítás törli az alkalmazás beállításait. Az újratelepítés önmagában nem állítja vissza őket. Mielőtt eltávolítod az alkalmazást, [tölts le magadnak egy biztonsági mentést](/hu/manage/install-safety/#backed-up-before-app-updates).

A Panel Assistant 1.1 a panel eltávolítása után még 30 napig megőrzi a panelről nála tárolt biztonsági mentéseket. Miután újra hozzáadtad a panelt, egy rendszergazda a Panel Assistant oldalsávjában megnyithatja az **Összes panel** → **Biztonsági mentések** menüpontot, és kiválaszthat egy mentést a **Visszaállítás egy másik panel mentéséből** résznél. A Panel Assistant 1.0 a panel eltávolításakor törli a mentéseit.

<a id="why-a-panel-can-get-stuck"></a>

## Miért válhat elérhetetlenné a hibakeresés

Ha a panel támogatja a hálózati ADB megőrzését, és ez be van kapcsolva, a ha-paneld újraindítás után vissza tudja állítani a hálózati ADB-t. Az eltávolítás után ez a funkció már nem érhető el, a gyártói firmware pedig kikapcsolhatja a hibakeresést, akár újraindítás után is.

Ha a hálózati hibakeresés kikapcsol, a paneltől és a firmware-től függ, hogyan kapcsolhatod vissza. Előfordulhat, hogy ehhez meg kell nyitnod az Android beállításait. Egyes panelekhez gyártói alkalmazás vagy USB-kapcsolat szükséges.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Az eWeLink kezdőképernyőjéről nem érhetők el az Android beállításai. A firmware-verziótól függ, mennyire nehéz visszakapcsolni a hibakeresést.

- **4.0.0-s vagy újabb firmware.** A Sonoff F-Droid menüpontot adott a panel menüjéhez. Az innen telepített alkalmazásokat ugyanebből a menüből nyithatod meg. A ha-paneld eltávolítása előtt telepíts az F-Droidból egy alkalmazásindítót. Ez az alkalmazás kilistázza a panel többi alkalmazását. Nyisd meg, és ellenőrizd, hogy el tudod-e érni belőle az Android beállításait, hogy később visszakapcsolhasd a hibakeresést. Ha nem sikerül, próbálj ki egy másik indítót, mielőtt eltávolítod a ha-paneldet.
- **4.0.0-nál régebbi firmware.** Nincs alkalmazásbolt, és a panelről nem érhetők el az Android beállításai. Ha a panelt már összekapcsoltad egy eWeLink-fiókkal, az eWeLink telefonos alkalmazásból kapcsolhatod vissza a hibakeresést. A panel eszközbeállításainál koppints az _Device ID_ elemre addig, amíg megjelenik a _Developer mode_, majd ott kapcsold be az ADB-t. Előfordulhat, hogy a panelt utólag már nem tudod fiókhoz kapcsolni. Egy panelen a párosítási kód szürkén maradt, várakozó állapotban. Ha a panel nincs fiókhoz kapcsolva, vagy a _Developer mode_ soha nem jelenik meg, csak az marad, hogy USB-n csatlakoztatott számítógéppel helyreállítási módban indítsd el a panelt. **Ez törli a panel alkalmazásait és beállításait**, és újratelepíti a panel helyreállítási partícióján lévő firmware-t. Ez gyakran az a régebbi verzió, amellyel a panelt szállították. Lásd [Az adb és a rootjog elérése](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access) szakaszt. Ha a panel össze van kapcsolva az eWeLinkkel, a ha-paneld eltávolítása előtt frissítsd a firmware-t ott a 4.0.0-s vagy újabb verzióra.

Az eWeLink alkalmazásban és a Panel Assistantban megjelenő firmware-verziót hasonlítsd össze, például a 4.0.12-t. A belső `ro.product.version` más érték. Lásd a [firmware-verziónkénti sajátosságokat](/hu/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

A Shelly kezdőképernyőjéről nem érhetők el az Android beállításai. Az X2i modellen a Shelly Beállítások alkalmazásában oldhatod fel a fejlesztői beállításokat. Lásd [A fejlesztői mód feloldása](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) szakaszt. A többi Wall Display modellnél nincs igazolt ilyen eljárás. Tekintsd az eltávolítást visszafordíthatatlannak, ha nem tudod, hogyan kapcsolhatod vissza a hibakeresést.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

A fejlesztői beállításokat a panel Beállítások alkalmazásában érheted el, ha hétszer a verziószámra koppintasz. Az USB-hibakeresés a diagnosztikai alkalmazáson keresztül működik. Lásd [Az adb és a rootjog elérése](/hu/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) szakaszt. Ha a hálózati hibakeresés ki lett kapcsolva, a visszakapcsolásához ismét el kell végezned az USB-s lépést.

</div>

<a id="other-panels"></a>

## Egyéb panelek

<div class="removal-make" data-make="other">

A ha-paneld eltávolítása előtt ellenőrizd, hogyan kapcsolható vissza a hibakeresés az adott panelen és firmware-verzióval. Ha ehhez az Android beállításai kellenek, győződj meg róla, hogy továbbra is meg tudod nyitni őket a panel saját kezdőképernyőjéről vagy egy másik indítóból.

</div>

<a id="check-before-you-remove"></a>

## Mit ellenőrizz eltávolítás előtt

- **Keresd meg a firmware-verziót.** Ha a Panel Assistant erre az oldalra irányít, a verzió az oldal tetején látható. A Home Assistantban a panel eszközoldalán válaszd az **Eszköz kezelőfelülete** (**Visit**) lehetőséget a ha-paneld saját oldalának megnyitásához (az alapértelmezett porttal például `http://<panel>:8888`). Ott a _Firmware_ sorban találod a verziót.
- **Tudd, hogyan állíthatod vissza a hibakeresést** a paneleden és a firmware-eden. Ehhez olvasd el a megfelelő fenti szakaszt.
- **Tarts meg egy indítót, amellyel megnyithatod az Android beállításait**, ha ezt a gyártó kezdőképernyője nem teszi lehetővé.
- **Ne indítsd újra a panelt** a ha-paneld eltávolítása és az olyan műveletek befejezése között, amelyekhez még szükséged van a hibakeresésre.

## Az integráció eltávolítása

1. Először távolítsd el a ha-paneldet minden panelről az oldal elején leírtak szerint. Az integráció eltávolítása nem törli az alkalmazást a panelekről.
2. A Panel Assistant 1.1 oldalsávjában nyisd meg a **Biztonsági mentések** menüpontot, és töröld azokat a mentéseket, amelyeket nem szeretnél megtartani. Ezt a Home Assistant újraindítása előtt tedd meg. Ha már nincs egyetlen panel sem, az oldalsáv bejegyzése újraindítás után nem jelenik meg újra. Az integráció az eltávolítása után már nem tudja törölni helyetted a régi mentéseket.
3. A Home Assistant 2026.11-es vagy újabb verziójában nyisd meg a Panel Assistantot a **Beállítások** → **Közösségi tár** (**Marketplace**) alatt, majd a hárompontos menüben válaszd az **Eltávolítás** lehetőséget. Régebbi verziókban nyisd meg a HACS-t, és a Panel Assistant hárompontos menüjében válaszd az **Eltávolítás** lehetőséget.
4. Indítsd újra a Home Assistantot.

A Panel Assistant néhány beállításfájlja a megtartott mentésekkel együtt a Home Assistant konfigurációs mappájában marad. A Panel Assistant 1.1 egy **Panel Assistant** nevű felhasználót is létrehozhatott a Home Assistantban. Ez a felhasználó megmarad, de törölheted.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Ismeretlen panel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, firmware-verzió: ${fw}` : name;
    let verdict = 'Lásd alább a paneledre vonatkozó szakaszt.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Ennél a firmware-nél az F-Droid elérhető a menüből. A ha-paneld eltávolítása előtt telepíts belőle egy alkalmazásindítót, és ellenőrizd, hogy meg tudod-e nyitni vele az Android beállításait.'
          : 'Ezzel a firmware-rel a panelről nem érhetők el az Android beállításai. A hibakeresés visszakapcsolásához az eWeLink telefonos alkalmazás kell, ha a panel már egy fiókhoz van kapcsolva, vagy helyreállítási indítás szükséges egy számítógéppel. A helyreállítási indítás törli a panel alkalmazásait és beállításait. Ha a panel fiókhoz van kapcsolva, előbb frissítsd a firmware-t 4.0.0-s vagy újabb verzióra.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
