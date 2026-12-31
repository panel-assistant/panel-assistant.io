---
title: A ha-paneld eltávolítása előtt
description: Mi történik a ha-paneld eltávolításakor, mely paneleknél és firmware-verzióknál veszítheted el a hozzáférést az Android beállításaihoz, és mit ellenőrizz előtte.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Nem működik a panel? Ehhez az eltávolításhoz működő panel kell. Mielőtt törlöd a bejegyzését, olvasd el [A meghibásodott panel cseréje](/hu/manage/replace-a-panel/) útmutatót.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>A paneled:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Egyes paneleken az eltávolítás után a kezdőképernyőről már nem nyithatók meg az Android beállításai, és a hálózati hibakeresés sem kapcsolható vissza onnan. Az újratelepítéshez ilyenkor helyreállításra lehet szükség, például gyártói fiókkal vagy USB-n csatlakoztatott számítógéppel.
:::

1. Olvasd el a paneledre vonatkozó részt: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) vagy [egyéb panelek](#other-panels).
2. [Tölts le egy biztonsági mentést](/hu/manage/install-safety/#backed-up-before-app-updates). Az eltávolítás törli a panelről a ha-paneld beállításait.
3. A Home Assistantban nyisd meg a **Beállítások → Eszközök és szolgáltatások → Panel Assistant** menüpontot, majd a panelnél válaszd a **Konfigurálás** lehetőséget. Válaszd az **Eltávolítás erről a panelről** lehetőséget (a 0.9-es verzióban **A ha-paneld eltávolítása erről a panelről**).
4. Olvasd el a figyelmeztetést, majd küldd el az űrlapot.

Sikeres eltávolításkor a panel törlődik a Home Assistantból. Ha a Panel Assistantot is el szeretnéd távolítani, lásd [Az integráció eltávolítása](#removing-the-integration) című részt.

Az eltávolítás után ne indítsd újra a panelt, amíg még szükséged van a hibakeresésre, például az újratelepítéshez. A panel firmware-e kikapcsolhatja a hibakeresést.

A panel eszközoldalán is van egy **Eltávolítás erről a panelről** gomb. Semmi sem változik, amíg a **Beállítások → Rendszer → Javítások** alatt [meg nem erősíted a javítást](/hu/home-assistant/repairs/#remove-panel-assistant-from-panel).

Az 1.0.7-es verzióban a javítás címe **A Panel Assistant eltávolítása a(z) &lt;panel&gt; panelről**. Az 1.1-es előzetes verzióban a címe **Erősítsd meg a Panel Assistant eltávolítását a(z) &lt;panel&gt; panelről**.

Ha törlöd a panel bejegyzését a Home Assistantból, a ha-paneld telepítve marad. A bejegyzés törlése előtt a fent leírt eltávolítási lehetőséggel távolítsd el az alkalmazást.

Ha már törölted a bejegyzést, add hozzá ismét a panelt a Home Assistanthoz, majd használd a fent leírt eltávolítási lehetőséget.

<a id="find-your-firmware-version"></a>

## A firmware-verzió megkeresése

A Home Assistantban a panel eszközoldalán válaszd a **Megtekintés** lehetőséget, majd nyisd meg az **Irányítópult** oldalt, és keresd meg a _Firmware_ mezőt. Sonoff panelen az itt látható számot használd, például a 4.0.12-t, ne a _Termékverzió_ értékét.

A Shelly Wall Display panelen a panelalkalmazás 1.1.0-rc2 verziójától a _Firmware_ mezőben a Shelly verziószáma látható. A korábbi verziókban nem a Shelly verziószáma szerepel itt. X2i modellen a Shelly saját Beállítások alkalmazásában nyisd meg a **Beállítások → Általános → Az eszköz névjegye** menüpontot, és nézd meg a **Firmware-verzió** értékét.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Az eWeLink kezdőképernyőjéről nem érhetők el az Android beállításai. A teendők a [firmware-verziótól](/hu/hardware/panels/sonoff/#firmware-quirks-by-version) függnek.

**4.0.0-s vagy újabb firmware**

1. A panel menüjéből nyisd meg az F-Droidot, és telepíts egy alkalmazásindítót. Ez olyan alkalmazás, amely kilistázza a panel többi alkalmazását.
2. Ugyanebből a menüből nyisd meg az indítót, és ellenőrizd, hogy meg tudod-e nyitni vele az Android beállításait. Ha nem sikerül, próbálj ki egy másik indítót, mielőtt eltávolítod a ha-paneldet.

**4.0.0-nál régebbi firmware**

Nincs alkalmazásbolt, és a panelről nem érhetők el az Android beállításai.

- **Ha a panel össze van kapcsolva az eWeLinkkel:** eltávolítás előtt frissítsd a panelt az eWeLinkben a 4.0.0-s vagy újabb verzióra, majd kövesd a fenti lépéseket. Ha frissítés nélkül távolítottad el a ha-paneldet, az eWeLink telefonos alkalmazásával kapcsold vissza a hibakeresést. A panel eszközbeállításainál koppints az _Eszközazonosító_ elemre addig, amíg meg nem jelenik a _Fejlesztői mód_, majd ott kapcsold be az ADB-t.
- **Ha a panel nincs összekapcsolva az eWeLinkkel, vagy a _Fejlesztői mód_ soha nem jelenik meg:** az egyetlen lehetőség a panel helyreállítási módban való indítása USB-n csatlakoztatott számítógéppel. **Ez törli a panel alkalmazásait és beállításait.** A helyreállítási partíción lévő firmware-t is visszaállítja, ami gyakran egy régebbi verzió.

Előfordulhat, hogy a panelt utólag már nem tudod fiókhoz kapcsolni. A helyreállítás lépéseit lásd [Az adb és a rootjog elérése](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access) szakaszban.

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

A Shelly kezdőképernyőjéről nem érhetők el az Android beállításai.

- **X2i:** korábbi firmware-verziókon a Shelly Beállítások alkalmazásában lehetett feloldani a fejlesztői beállításokat. Egy tulajdonos beszámolója szerint ez a 2.8.4-es verzióban már nem működik. Lásd [A fejlesztői mód feloldása](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) szakaszt.
- **Egyéb Wall Display modellek:** ezeknél még nem igazolták, hogy így elérhetők a fejlesztői beállítások. Tekintsd az eltávolítást visszafordíthatatlannak, ha nem tudod, hogyan kapcsolhatod vissza a hibakeresést.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

A fejlesztői beállításokat a panel Beállítások alkalmazásában érheted el, ha hétszer a verziószámra koppintasz. Az USB-hibakeresés a diagnosztikai alkalmazáson keresztül működik. Lásd [Az adb és a rootjog elérése](/hu/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) szakaszt. Ha a hálózati hibakeresést kikapcsolták, a visszakapcsolásához meg kell ismételned az USB-s lépést.

</div>

<a id="other-panels"></a>

## Egyéb panelek

<div class="removal-make" data-make="other">

A ha-paneld eltávolítása előtt ellenőrizd, hogyan kapcsolható vissza a hibakeresés. Ha ehhez az Android beállításai kellenek, győződj meg róla, hogy meg tudod nyitni őket a panel saját kezdőképernyőjéről vagy egy másik indítóból.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Az Android beállításainak megnyitása a ha-paneldből

Amíg a ha-paneld telepítve van, akkor is megnyithatod belőle az Android beállításait, ha a gyártó kezdőképernyőjéről nem éred el őket. A ha-paneld eltávolítása után erre már nincs lehetőség.

1. Ha a ha-paneld navigációs sávja rejtve van, húzd felfelé az ujjad a képernyő alsó szélétől a megjelenítéséhez.
2. Ha nincs navigációs sáv vagy **Indító** gomb, a ha-paneld saját oldalán nyisd meg a **Konfigurálás** menüpontot. A **Navigációs sáv módja** beállításnál válaszd a **Mindig bekapcsolva** lehetőséget.
3. Koppints az Android-robotot ábrázoló **Indító** gombra.
4. Koppints a **Beállítások** elemre. Ha egy másik indító nyílt meg, ott keresd a Beállításokat.

Ha a gyártó kezdőképernyője nyílik meg, a **Konfigurálás** oldalon állítsd vissza az **Indítóalkalmazás** beállítást automatikusra.

Ha az irányítópult magától visszatér, a **Konfigurálás** oldalon nyisd meg a speciális beállításokat. Kapcsold ki az **Android zárolása az irányítópultra** beállítást (a 0.9.6 előtti verziókban **Kioszkzár**).

Shelly Wall Display panelen ehhez a ha-paneld 0.9.9-es vagy újabb verziója kell. Ezt csak X2i modellen ellenőriztük.

Ha így nem éred el az Android beállításait, ne távolítsd el kézzel a ha-paneldet.

<a id="what-removal-does"></a>

## Mi történik eltávolításkor

1. A Panel Assistant megpróbálja visszaállítani a panel saját indítóját, és újra engedélyezni az általa korábban kikapcsolt gyártói alkalmazásokat.
2. Ha a kezdőképernyőt még nem vette át egy másik indító, a Panel Assistant leáll, mielőtt eltávolítaná az alkalmazást. Ekkorra már módosulhattak egyes gyártói alkalmazások vagy beállítások.
3. Megpróbálja visszaállítani a telepítéskor módosított gyártói és kijelzőbeállításokat. Ha ez nem sikerül, attól még eltávolíthatja a ha-paneldet.
4. Még egyszer ellenőrzi a kezdőképernyőt, majd eltávolítja a ha-paneldet.

Az 1.1.0-rc2 verziótól az eltávolítás a panelalkalmazás 1.1.0-rc2 vagy újabb verziójával telepített böngészőmotor-frissítést is visszavonja. Minden más böngészőmotor-frissítés a panelen marad. A panel saját firmware-e később kikapcsolhatja a hálózati hibakeresést, akár újraindítás után is.

Ha az eltávolítás félbeszakad, kövesd a hibaüzenet utasításait, mielőtt újra próbálkozol.

<a id="reinstalling-this-panel"></a>

## A panel újratelepítése

1. Kapcsold vissza a hibakeresést a fenti, paneledre vonatkozó rész és [A panel előkészítése](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) útmutató alapján.
2. Kövesd a [Panel hozzáadása](/hu/install/installing-ha-paneld/) útmutatót.
3. [Állítsd vissza a beállításaidat](/hu/manage/install-safety/#backed-up-before-app-updates) a letöltött biztonsági mentésből.

A Panel Assistant 1.0 a panel eltávolításakor törli a mentéseit. A Panel Assistant 1.1 az eltávolított panel biztonsági mentéseit 30 napig megőrzi.

Az 1.1-es verzióban egy rendszergazda visszaállíthat egy mentést, miután újra hozzáadtad a panelt. A Panel Assistant oldalsávjában nyisd meg az **Összes panel**, majd a **Biztonsági mentések** menüpontot, és válaszd a **Visszaállítás egy másik panel mentéséből** lehetőséget.

<a id="removing-the-integration"></a>

## Az integráció eltávolítása

1. Először távolítsd el a ha-paneldet minden panelről. Az integráció eltávolítása nem törli az alkalmazást a panelekről.
2. A Panel Assistant 1.1 oldalsávjában nyisd meg a **Biztonsági mentések** menüpontot, és töröld azokat a mentéseket, amelyeket nem szeretnél megtartani. Ha már nincs egyetlen panel sem, ez a menüpont újraindítás után eltűnik az oldalsávból.
3. A Home Assistant 2026.11-es vagy újabb verziójában nyisd meg a Panel Assistantot a **Beállítások** → **Piactér** alatt, majd a hárompontos menüben válaszd az **Eltávolítás** lehetőséget. Régebbi verziókban nyisd meg a Panel Assistantot a HACS-ban, és a hárompontos menüben válaszd az **Eltávolítás** lehetőséget.
4. Indítsd újra a Home Assistantot.

Néhány beállításfájl a megtartott mentésekkel együtt a Home Assistant konfigurációs mappájában marad. Törölheted a **Panel Assistant** nevű felhasználót, amelyet az 1.1-es verzió hozhatott létre.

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
          : 'Ezzel a firmware-rel a panelről nem érhetők el az Android beállításai. A hibakeresést az eWeLink telefonos alkalmazásával kapcsolhatod vissza, ha a panel már össze van kapcsolva egy fiókkal. A másik lehetőség, hogy számítógéppel helyreállítási módban indítod el a panelt. Ez minden adatot töröl a panelről. Ha a panel fiókhoz van kapcsolva, előbb frissítsd a firmware-t 4.0.0-s vagy újabb verzióra.';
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
