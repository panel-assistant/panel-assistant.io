---
title: Meghibásodott panel cseréje
description: Cseréld le a meghibásodott fali panelt úgy, hogy megmaradjanak az entitásazonosítók, az előzmények és a legtöbb automatizálás.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Az új panel használhatja a régi entitásazonosítóit. Így az irányítópultok és a legtöbb automatizálás tovább működnek, az előzmények pedig megmaradnak.

:::caution
Még ne töröld a régi panelt. A Panel Assistant 1.0-s verziójában a panel törlésével a biztonsági mentései is törlődnek.
:::

Nem vagy biztos benne, hogy elromlott? Először próbáld meg [helyreállítani a lefagyott panelt](/hu/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Hagyd, hogy az új panel átvegye a régi helyét

A Panel Assistant 1.1.0-rc2 verziójától az új panel átveheti a régi panel nevét, területét, entitásait, előzményeit és automatizálásait.

1. Kapcsold ki a régi panelt. Ha közvetlenül az elektromos hálózatra van kötve, a panelek cseréje előtt kapcsold le a kismegszakítót.
2. Várd meg, amíg a régi panel elérhetetlenként jelenik meg a Home Assistantban.
3. [Add hozzá az új panelt](/hu/install/installing-ha-paneld/) a hálózaton keresztül. Az **Ez a panel egy másik panelt vált fel?** kérdésnél válaszd ki a régi panelt, majd erősítsd meg a választást.
4. A Panel Assistant oldalsávján nyisd meg az **Összes panel**, majd a **Biztonsági mentések** menüpontot. A panel kártyáján állíts vissza egy csere előtt készült biztonsági mentést. A [6. lépés](#6-restore-the-settings) ismerteti, mikor hagyd ki ezt a lépést.

Ha a Home Assistant nem teszi fel ezt a kérdést, vagy USB-n keresztül telepítesz, kövesd inkább az alábbi számozott szakaszok útmutatását.

<a id="1-write-down-its-details"></a>

## 1. Jegyezd fel a panel adatait

A Home Assistantban a régi panel eszközoldalán jegyezd fel a következőket:

- a panel nevét, területét és a használt entitásazonosítókat, amelyeket az egyes entitások saját beállításaiban találsz
- az ott felsorolt automatizálásokat, szkripteket és jeleneteket
- az átnevezett, elrejtett vagy engedélyezett entitásokat, a világításként, zárként vagy ventilátorként megjelenő reléket és a segédeket

Már törölted a panelt? Nyisd meg szerkesztésre az automatizálásokat, a szkripteket és az irányítópultok kártyáit, hogy megtaláld az entitásazonosítóit. Jegyezd fel azokat is, amelyeknél ismeretlen eszköz jelenik meg.

<a id="2-save-its-last-backup"></a>

## 2. Mentsd el a legutóbbi biztonsági mentést

A Panel Assistant 1.1-es verziójában hagyd ki ezt a lépést. A biztonsági mentések a panel törlése után még 30 napig megmaradnak.

Az 1.0-s verzióban másold át a `panel_assistant/backups` mappát a Home Assistant konfigurációs mappájából a számítógépedre. Ehhez használhatsz egy fájlmegosztó alkalmazást a **Beállítások**, **Alkalmazások** menüből. A másolatot kezeld bizalmasan, mert bejelentkezési adatokat tartalmaz.

Nincs biztonsági mentésed? Kézzel is megadhatod újra a beállításokat.

<a id="3-delete-the-old-panel"></a>

## 3. Töröld a régi panelt

Lépj a **Beállítások**, **Eszközök és szolgáltatások**, **Panel Assistant** menübe. Nyisd meg a régi panel hárompontos menüjét, és válaszd a **Törlés** lehetőséget.

<a id="4-add-the-new-panel"></a>

## 4. Add hozzá az új panelt

Ha a panel közvetlenül a villamos hálózatra van kötve, a csere előtt kapcsold le a kismegszakítót. Ezután [add hozzá az új panelt](/hu/install/installing-ha-paneld/). A beállítóvarázslóban a következőket add meg:

- **Megjelenített név:** használd a régi entitásazonosítókban szereplő nevet. A `sensor.hallway_wall_panel_temperature` esetében a terület Hallway, a név pedig Wall Panel.
- **Terület:** csak akkor válaszd ki a régi területet, ha a régi azonosítókban a teljes név előtt szerepel. A `sensor.porch_panel_temperature` esetében a név Porch Panel, terület nélkül. Ha a terület nem szerepel a teljes név előtt, hagyd üresen itt és a Home Assistant utolsó ablakában is, majd a 6. lépés után állítsd be.

<a id="5-check-the-entity-ids"></a>

## 5. Ellenőrizd az entitásazonosítókat

Ha eltérnek a feljegyzett azonosítóktól, nyisd meg az új panel eszközoldalát:

1. Ha hiányzik a terület, állítsd be, kivéve, ha a 4. lépés szerint üresen kell hagynod.
2. Nyisd meg a hárompontos menüt, és válaszd az **Entitásazonosítók újbóli létrehozása** lehetőséget. A módosítás előtt megjelennek az új azonosítók.
3. Ha így több régi azonosítót kapsz vissza, válaszd a **Frissítés** lehetőséget. Ha nem, válaszd a **Mégse** lehetőséget.
4. A még mindig eltérő azonosítókat módosítsd az egyes entitások saját beállításaiban.

<a id="6-restore-the-settings"></a>

## 6. Állítsd vissza a beállításokat

Hagyd ki ezt a lépést, ha az új panel más modell, és kézzel választottad ki a régi panel hardverprofilját.

- **1.1:** a Panel Assistant oldalsávján nyisd meg az **Összes panel**, majd a **Biztonsági mentések** menüpontot. Az új panel kártyáján válaszd a **Visszaállítás másik panelről** lehetőséget. Ha ez a lehetőség vagy a régi panel hiányzik, kézzel add meg a beállításokat.
- **1.0:** a Panel Assistant oldalsávján válaszd ki az új panelt, majd a **Telepítés** lehetőséget. A **Biztonsági mentés és visszaállítás** részen válaszd ki a legújabb olyan fájlt, amelynek előnézetében a régi panel látható, majd válaszd a **Csomag visszaállítása most** lehetőséget.

<a id="7-redo-the-rest"></a>

## 7. Állítsd be újra a többit

A Home Assistant a régi panellel együtt a következőket is törli:

- az entitásoknak adott neveket, ikonokat és címkéket, valamint azt a beállítást, hogy mely entitásokat rejtettél el vagy engedélyeztél
- annak beállítását, hogy mit használhat az Assist, ezért győződj meg róla, hogy semmi bizalmas nem vált újra elérhetővé
- a világításként, zárként vagy ventilátorként megjelenő reléket és néhány segédet

A panelt eszközként használó automatizálások és szkriptek is leállnak, némelyik **figyelmeztetés nélkül**. Nyisd meg mindegyiket, válaszd ki az új panelt, és mentsd a módosításokat.
