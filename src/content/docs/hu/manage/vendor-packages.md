---
title: Gyártói csomagok
description: Így akadályozhatod meg, hogy egy zavaró gyártói alkalmazás a panellel együtt elinduljon és az irányítópult fölött jelenjen meg. A változtatás visszavonható, és csak az általad kiválasztott csomagokat érinti.
---

Firmware-frissítés után maradhat a panelen olyan gyártói alkalmazás, amely rendszerindításkor magától elindul, és lebegő widgetet jelenít meg az irányítópult fölött. A Sonoff NSPanel Pro 120 készüléken például egy firmware-frissítés után a `com.eWeLinkControlPanel` a panellel együtt elindult, és vezérlőwidgetet helyezett az éppen megjelenített tartalom fölé. A panelalkalmazás képes korlátozni az ilyen csomagokat, de csak azokat, amelyeket megadsz.

<a id="what-it-does"></a>

## Hogyan működik?

A panelalkalmazás három, emelt jogosultságot igénylő műveletet végez a háttérben. A kijelöléseket csak a kezdeti beállítás befejezése után alkalmazza. Induláskor újra alkalmazza a mentett kijelöléseket az arra alkalmas csomagokra, ha elérhető a root hozzáférés vagy a root segédprogram.

| Lépés                         | Mechanizmus                                 | Hatás                                                                                                                            |
| ----------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Kényszerített leállítás       | `am force-stop <pkg>`                       | Leállítja az alkalmazást, és eltávolítja az alkalmazás lebegő widgetjét, ha van ilyen.                                           |
| Induláskori elindulás tiltása | `pm disable-user --user 0 <pkg>`            | Megakadályozza, hogy az alkalmazás a panel következő indulásakor újból elinduljon. A `pm enable <pkg>` paranccsal visszavonható. |
| Átfedések blokkolása          | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Megvonja az alkalmazás engedélyét, hogy lebegő ablakot helyezzen az irányítópult fölé.                                           |

Mindháromhoz emelt jogosultság szükséges, ezért a funkcióhoz **root hozzáférés vagy a [root segédprogram](https://github.com/panel-assistant/android/blob/main/helper/README.md)** kell. Az olyan paneleken, mint a [Tuya TPA10](/hu/hardware/panels/tuya/tpa10/) (angolul), ahol az alkalmazás számára közvetlenül nem érhető el a root hozzáférés, egy működő segédprogram futtatja a `STOP`, `DISABLE` és `OVERLAY` parancsokat.

<a id="using-it"></a>

## Használat

A gyártói csomagokat a panel saját webes felületének **Telepítés** lapján kezelheted. A panel beállításakor vagy firmware-frissítés után lehet rá szükséged.

Nyisd meg közvetlenül a panel címét, az alapértelmezett porttal például a `http://<panel-ip>:8888/install` címet. A Home Assistantban a panel eszközoldalán az **Eszköz kezelőfelülete** gomb a panel webes felületét vagy a Panel Assistant oldalsávjában a panel oldalát nyithatja meg. A panel webes felületén nyisd meg a **Telepítés** lapot, és keresd a **Gyártói csomagok** kártyát.

A **Csomag keresése…** gomb megnyitja a panel azon alkalmazásainak listáját, amelyeket érdemes lehet kezelni. A csoportosítás megkönnyíti a választást:

- **Ajánlott ennél a panelnél**: a hardverprofilban megjelölt firmware-alkalmazások. Az NSPanel Pro profilja tartalmazza a `com.eWeLinkControlPanel` csomagot, amely akkor jelenik meg, ha telepítve van és a művelet engedélyezett rajta. Minden bejegyzéshez **címkék** tartoznak, például `vendor` a panel gyártójának alkalmazásaihoz, `chipset` a chipgyártó gyári és tesztalkalmazásaihoz, valamint `overlay` vagy `boot`. A profilból származó rövid **megjegyzés** elmondja, miért szerepel a csomag a listán.
- **Egyéb alkalmazások**: a panelen található, az Android alaprendszeréhez nem tartozó alkalmazások. Ismert profil nélküli panelen itt keresd az indítóban megjelenő vagy átfedési engedéllyel rendelkező gyártói kiegészítőket. Ha egy csomag nincs a listán, közvetlenül is megadhatod a nevét.
- **Legnagyobb CPU-terhelés**: az éppen legtöbb processzoridőt használó csomagok. A védett csomagok tájékoztatásul jelennek meg, műveletgomb nélkül. Csak olyan csomagot korlátozz, amelyet felismersz.

Válaszd a **Korlátozás** gombot egy arra alkalmas csomagnál, vagy írd be a csomag nevét, ha ismered. Ha látható a **Minden ajánlott csomag korlátozása** gomb, az kiválasztja a panelre telepített, korlátozható ajánlott csomagokat. Külön mentés nincs. A kártya felsorolja a kiválasztott csomagokat, mindegyik mellett egy **Újraengedélyezés** gombbal. A csomagválasztó a már letiltott csomagoknál is felajánlja az **Újraengedélyezés** műveletet, ha az engedélyezett.

Új beállításnál egyetlen csomag sincs kiválasztva. Root hozzáférés és segédprogram híján a kártya látható marad, de zárolva van, és jelzi a hiányzó hozzáférést. A panelalkalmazás 1.0.7-es verziójában a vezérlők angolul jelennek meg. A **Find a package…** gomb az **Install** lap **Vendor packages** kártyáján található. Ha a **Hardened** mód be van kapcsolva, és a panel webcímét másik eszközről nyitod meg, a **Tame**, a **Tame all recommended** vagy a **Re-enable** műveletet magán a panelen hagyd jóvá.

<a id="safety"></a>

## Biztonság

- **A művelet visszavonható.** A módosítás visszavonásához használd az **Újraengedélyezés** gombot. Korlátozás után a csomag telepítve marad, és az alkalmazás adatai érintetlenek maradnak. Az alkalmazás vagy a firmware frissítése változtathat a telepített csomagok körén. Ha a panelalkalmazás megtartja a beállításait, a kijelöléseidet is megtartja.
- **A kritikus csomagok védettek.** Az alkalmazás védi a rendszer kezelőfelületét, a Beállításokat, a telefonszolgáltatásokat, az Android-keretrendszert és magát a Panel Assistantot. A root segédprogram is megtagadja ezeknek a csomagoknak a leállítását és letiltását.
- **A visszaállítás megőrzi a mentett jogosultságot.** A panelalkalmazás által korlátozott csomag újraengedélyezésekor az alkalmazás megpróbálja visszaállítani a korlátozás előtt rögzített átfedési engedélyt. Ha a visszaállítás nem sikerül, megtartja a mentett engedélyt, hogy később újra próbálkozhasson. Ha a csomagot a panelalkalmazáson kívül tiltották le, és nincs mentett átfedési engedélye, az **Újraengedélyezés** csak a csomag engedélyezését kísérli meg.

:::caution
A kiválasztott csomagokat letiltod, ezért csak olyan gyártói alkalmazást jelölj ki, amelyet felismersz. Ha letiltod az általad használt gyártói indítóalkalmazást, nehézzé válhat a navigáció a panel saját képernyőjén. Ha a panel webes felületét még eléred, válaszd az **Újraengedélyezés** gombot a **Gyártói csomagok** kártyán. Ha bizonytalan vagy, hagyd a csomagot változatlanul.
:::
