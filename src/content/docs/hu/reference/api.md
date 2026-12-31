---
title: Vezérlés és Home Assistant-referencia
description: A panel automatizálására szolgáló Home Assistant-entitások és szolgáltatások, a panel saját oldalai és a REST API kivezetése.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

A panel automatizálásához és felügyeletéhez használd a hozzá tartozó Home Assistant-entitásokat és szolgáltatásokat. [A REST API elavult](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Panel automatizálása a Home Assistantból

- **Hanglejátszás vagy bemondás.** Hívd meg a `media_player.play_media` szolgáltatást a Médialejátszó entitáson egy URL-lel vagy médiaforrással. Az `announce: true` beállítással a bemondás az éppen lejátszott hang fölött szólal meg.
- **Lejátszás vezérlése.** Használd a `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` és `media_player.volume_mute` szolgáltatásokat.
- **Hangerő beállítása.** Hangszóróval felszerelt panelen használd a `media_player.volume_set` szolgáltatást. Hangszóró nélküli panelen a Hangerő szám típusú entitáson hívd meg a `number.set_value` szolgáltatást.
- **Képernyő és irányítópult vezérlése.** Használd a Képernyő világításentitást, a Navigálás és a Kezdő irányítópult szöveges entitásokat, valamint az Irányítópult újratöltése gombot. Egy irányítópult megnyitásához hívd meg a `text.set_value` szolgáltatást a Navigálás entitáson az irányítópult útvonalával, például `/lovelace/cameras`.
- **Panel felügyelete.** A panel szkriptből történő rendszeres lekérdezése helyett figyeld az Állapot érzékelőt és a [diagnosztikai érzékelőket](#diagnostic-sensors).

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Ha több panelen szeretnél lejátszani hangot, sorold fel az összes Médialejátszó entitást az `entity_id` alatt.

A hanganyag HTTPS-címéhez olyan tanúsítvány kell, amely megfelel a címnek, és amelyben a panelen futó Android megbízik. Az önaláírt tanúsítványt a rendszer csak akkor fogadja el, ha a panelre telepítve van a hitelesítésszolgáltató (CA) tanúsítványa. A saját hálózatodon lévő megbízható forrásokhoz a titkosítatlan HTTP is használható.

A Panel Assistant 1.1 és az 1.1-es panelalkalmazás használatakor a panel a saját Home Assistantod tanúsítványában is megbízik.

<a id="home-assistant-entities"></a>

## Home Assistant-entitások

A panelnek nincs entitása olyan hardverhez, amellyel az eszközprofilja szerint nem rendelkezik.

A legtöbb beállítási entitás letiltva jön létre. A szükségeseket a Home Assistantban, a panel eszközoldalán engedélyezd. Számos érzékelő mérési adatait megoszthatod vagy elrejtheted a panel Beállítás oldalán.

Az alábbi azonosítók az angol nyelvű Home Assistantra vonatkoznak, a `<panel>` pedig a panel ottani neve. Ha a panel egy területhez tartozik, a terület neve kerül előre. A korábban hozzáadott entitások megtartják az azonosítójukat, ezért használat előtt ellenőrizd az azonosítót.

| Entitás                                                            | Működés                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | A képernyő be- és kikapcsolása, valamint fényerejének beállítása (`0` és `255` között) a Home Assistant JSON-világítássémájával. A profiltól függően a kikapcsolás lekapcsolja a háttérvilágítást, alvó módba helyezi az Androidot (mint a Meta Portal esetében), vagy elhalványítja a képernyőt. Előfordulhat, hogy a PIN-kóddal, mintával vagy jelszóval védett panelt ébredés után fel kell oldani. A `keyevent` útvonalat használó profil az ilyen panel képernyőjét inkább elhalványítja. |
| `light.<panel>_led`                                                | A panel RGB LED-je vagy csak állítható fényerejű LED-je, egyes paneleken fényeffektusokkal.                                                                                                                                                                                                                                                                                                                                                                                                    |
| `light.<panel>_button_backlight`                                   | Szabályozható fényerejű gomb-háttérvilágítás, ha a profil megadja.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `light.<panel>_button_led_1` – `button_led_4`                      | Gomb-LED-ek, ha a profil megadja őket.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `switch.<panel>_relay_1` – `relay_4`                               | Relék, ha a profil megadja őket.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `text.<panel>_navigate`                                            | Elküldi az irányítópult útvonalát az aktív megjelenítőnek. Ez lehet a beépített megjelenítő vagy egy külön irányítópult-alkalmazás, amely közvetlen hivatkozásként kapja meg az útvonalat.                                                                                                                                                                                                                                                                                                     |
| `text.<panel>_home_dashboard`                                      | Az irányítópultra visszatérő műveletek által használt útvonal.                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `number.<panel>_volume`                                            | A bemondások hangereje `0` és `100` százalék között az Android zenei hangcsatornáján, csak hangszóró nélküli panelen.                                                                                                                                                                                                                                                                                                                                                                          |
| `event.<panel>_button`                                             | Hardvergomb-események, ha az Android kisegítő szolgáltatásában engedélyezett az eseményrögzítés, vagy a profil igazolt gombútvonalat ad meg.                                                                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_illuminance`                                       | A környezeti megvilágítás luxban, szabványos Android-fényérzékelő alapján.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Az Android által elérhetővé tett érzékelő klímaadatai.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | A fenti két entitás helyébe lépnek, ha a profil beépített klímaérzékelőt ad meg.                                                                                                                                                                                                                                                                                                                                                                                                               |
| `binary_sensor.<panel>_proximity`                                  | Kalibrált közeli vagy távoli jelenléti állapot. Ismeretlen, amíg a panel kalibrálása nem ad megbízható eredményt.                                                                                                                                                                                                                                                                                                                                                                              |
| `sensor.<panel>_proximity_level`                                   | Közelségérték `0` (kalibrált távoli érték) és `100` (kalibrált közeli érték) között.                                                                                                                                                                                                                                                                                                                                                                                                           |
| `sensor.<panel>_zigbee_gateway_health`                             | Az átjáró állapota és az érzékeny adatoktól megtisztított diagnosztikai attribútumok a Zigbee-képes paneleken.                                                                                                                                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_storage_health`                                    | A tárhely és az SQLite állapota a szabad területet, az adatbázis növekedését és integritását jelző attribútumokkal.                                                                                                                                                                                                                                                                                                                                                                            |
| `camera.<panel>_camera`                                            | Élőkép és állóképek RTSP-n keresztül. Alapértelmezés szerint ki van kapcsolva. A Home Assistantból kért bekapcsolást a panelen jóvá kell hagyni. A kikapcsoláshoz nem kell jóváhagyás. Az Android kameraengedélye és működő kameraaktivitás-jelző is szükséges.                                                                                                                                                                                                                                |
| `button.<panel>_reload_dashboard`                                  | Újratölti a beépített megjelenítőt, vagy újraindítja a kiválasztott irányítópult-alkalmazást.                                                                                                                                                                                                                                                                                                                                                                                                  |
| `button.<panel>_reboot`                                            | Újraindítja a panelt, ha az alkalmazásnak van erre emelt jogosultságú útvonala. PIN-kóddal, mintával vagy jelszóval védett panelen megtagadja az újraindítást, mert az alkalmazás nem tudna újra elindulni, amíg valaki fel nem oldja a panelt.                                                                                                                                                                                                                                                |
| `media_player.<panel>_media_player`                                | A panel hangszórója. Lejátszás, bemondás, szüneteltetés, folytatás, leállítás, hangerőállítás és némítás.                                                                                                                                                                                                                                                                                                                                                                                      |
| `sensor.<panel>_status`                                            | A panel állapota az alábbi értékek egyikével. Attribútumai a `reachable`, `connected`, `build`, `config_hash` és `home_assistant_state`.                                                                                                                                                                                                                                                                                                                                                       |
| `assist_satellite.<panel>`                                         | A [hangasszisztens](/hu/manage/voice-assistant/) mikrofonos panelen. Le van tiltva, amíg a hangasszisztens ki van kapcsolva. Ha csatlakoztatott panelen engedélyezed az entitást, a hangasszisztens bekapcsol. Ha magad tiltod le az entitást, letiltva marad, amíg újra nem engedélyezed.                                                                                                                                                                                                     |

<a id="status-values"></a>

### Állapotértékek

- `online`
- `connected`: a munkamenet él, de a panel tárolt címe nem válaszol.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: a panel egy másik Home Assistantba van bejelentkezve.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: a Panel Assistant 1.1-től azt jelzi, hogy a panel nem bízik meg a Home Assistant tanúsítványában.

<a id="diagnostic-sensors"></a>

### Diagnosztikai érzékelők

Ezek az érzékelők letiltva jönnek létre. Engedélyezd a kívánt érzékelőt a Home Assistantban, a panel eszközoldalán. Ezután a mérési adatok megosztásához válaszd ki a mellette lévő ikont a panel Beállítás oldalán.

Közéjük tartoznak az alábbiak:

- Utolsó rendszerindítás ideje
- CPU-használat, Memóriahasználat és SoC-hőmérséklet
- IP-cím, Wi-Fi-hálózat, Wi-Fi-jelerősség és Wi-Fi-kimaradások (24 óra)

A Panel Assistant 1.1 az 1.1-es panelalkalmazással együtt további kettőt kínál. Ikonjaik a Beállítás oldalon, a **Diagnosztika** szakaszban láthatók, ha megjeleníted a speciális beállításokat.

- **Az alkalmazás indulási ideje** a panelalkalmazás minden indításakor változik. Ha az **Utolsó rendszerindítás ideje** változatlan, az Android folyamatosan futott.
- **Az alkalmazás legutóbbi leállásának oka** Android 11 vagy újabb rendszert igényel. Lehetséges értékei az **Összeomlás**, a **Kevés memória** és a **Nem válaszol**, Android 14 vagy újabb rendszeren pedig az **Alkalmazásfrissítés** is. Az **Ismeretlen** azt jelenti, hogy a bejegyzés hiányzik, nem egyértelmű, vagy nem rendelhető hozzá ismert ok.

<a id="added-in-panel-assistant-11"></a>

### Újdonságok a Panel Assistant 1.1-ben

Ezekhez az 1.1-es panelalkalmazás is szükséges.

| Entitás                                                                                                               | Működés                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mikrofon némítása**                                                                                                 | Alapértelmezés szerint közzétett kapcsoló mikrofonos panelen. Lásd a [hangasszisztens beállításait](/hu/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                                         |
| **Helyiség zajszintje**                                                                                               | Alapértelmezés szerint közzétett érzékelő. Csak akkor küld mérési adatokat, ha a **Helyiség zajérzékelője** be van kapcsolva.                                                                                                                                                                                                                                                                                                                      |
| **Helyiség zajérzékelője**, **Adaptív beszédhangerő**                                                                 | Letiltva létrejövő kapcsolók.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Adaptív hangerő csendes szobában**                                                                                  | Letiltva létrejövő, szám típusú entitás.                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Akkumulátor töltöttsége**, **Akkumulátor töltési állapota**, **Akkumulátor hőmérséklete**, **Akkumulátor állapota** | Érzékelők, csak tényleges akkumulátorral rendelkező paneleken.                                                                                                                                                                                                                                                                                                                                                                                     |
| **Külső tápellátás csatlakoztatva**                                                                                   | Bináris érzékelő, csak tényleges akkumulátorral rendelkező paneleken.                                                                                                                                                                                                                                                                                                                                                                              |
| **Szabad tárhely a panelen**                                                                                          | A szabad tárhelyet jelző diagnosztikai érzékelő. Attribútumai megmutatják, mi foglalja a helyet.                                                                                                                                                                                                                                                                                                                                                   |
| **Naponta a tárhelyre írt adat**                                                                                      | Diagnosztikai érzékelő, amely MiB-ban mutatja, hogy a panel mennyi adatot írt a tárhelyére az elmúlt 24 órában. Egy nap elteltével jelenik meg, és csak azokon a paneleken, amelyek képesek jelenteni ezt az adatot. Lásd: [A panel tárhelyére írt adatmennyiség](/hu/home-assistant/repairs/#panel-storage-writes).                                                                                                                               |
| **Azonosítás**                                                                                                        | Gomb, amely rövid időre teljes képernyőn megjeleníti a panel nevét, és villogtatja a LED-jét. A jelzés érintésre megszűnik.                                                                                                                                                                                                                                                                                                                        |
| **Gesztus**                                                                                                           | Eseményentitás azokhoz a gesztusokhoz, amelyekhez tartozó művelet a Home Assistantban fut. Lásd a [beépített megjelenítőt](/hu/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                         |
| **Bluetooth-proxy**                                                                                                   | Letiltva létrejövő, alapértelmezés szerint kikapcsolt kapcsoló, amely a Beállítás oldalon is elérhető. Továbbítja a panel által vett Bluetooth-hirdetéseket a Home Assistant Bluetooth-integrációjának. Az 1.1.0-rc2 verziótól a Home Assistant a panel közelében lévő eszközökhöz is csatlakozhat, kivéve azokat, amelyeket előbb párosítani kell. A funkció kikapcsolásakor vagy a panel eltávolításakor a szkenner eltűnik a Home Assistantból. |
| **Az Android rendszersávjainak elrejtése**                                                                            | Letiltva létrejövő beállítási kapcsoló.                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Érintés nélküli várakozási idő**                                                                                    | Letiltva létrejövő, szám típusú beállítási entitás másodpercben.                                                                                                                                                                                                                                                                                                                                                                                   |
| **Képernyőkép**, **Aktuális oldal**                                                                                   | Az 1.1.0-rc2 verziótól egy kamera a panel képernyőképét, egy érzékelő pedig az irányítópult megnyitott oldalát mutatja. Mindkettő letiltva jön létre. Aki látja a Képernyőképet, az a panel képernyőjét is látja.                                                                                                                                                                                                                                  |
| **Irányítópult nagyítása**, **Az automatikus fényerő felső határa**                                                   | Az 1.1.0-rc2 verziótól százalékban megadható számszerű beállítások, amelyek letiltva jönnek létre. A fényerő felső határának alkalmazásához az automatikus fényerő-szabályozásnak fényérzékelőre van szüksége.                                                                                                                                                                                                                                     |
| **Az irányítópult alkalmazás újraindítása**                                                                           | Az 1.1.0-rc2 verziótól elérhető gomb, amely letiltva jön létre. Lásd a [használat feltételeit](/hu/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                                    |

<a id="the-panels-own-pages-and-endpoints"></a>

## A panel saját oldalai és végpontjai

A panel oldalsávban való megnyitásához válaszd a **Megnyitás** lehetőséget a Home Assistantban, a panel eszközoldalán. Ha a Home Assistant nem éri el a panelt, a **Megnyitás** hivatkozás a panel saját címére mutat.

A panel címét böngészőben is megadhatod, például `http://<panel>:8888/`. Az alapértelmezett port `8888`.

| Útvonal                       | Cél                                                                                                                                                                                                                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                           | Állapot, képességek, diagnosztika és az irányítópult előnézete. Az eszköz `configuration_url` értéke csak akkor mutat ide, ha a Home Assistant nem éri el a panelt.                                                                                                                                    |
| `/setup`                      | Az első indítás és a visszaállítás lépései az azonosítás, a kapcsolat, a megjelenítő, a kezdő irányítópult és az entitásszűrő beállításához.                                                                                                                                                           |
| `/configure`                  | A megjelenítő és a panel működésének beállításai.                                                                                                                                                                                                                                                      |
| `/profiles`                   | Az 1.0-s panelalkalmazásban itt választhatsz és vizsgálhatsz meg eszközprofilt, illetve szerkeszthetsz YAML-t. Az 1.1-es panelalkalmazásban az oldalig eljutó közvetlen kérés `404` választ kap. A Panel Assistant 1.1-ben a Home Assistantban az **Összes panel** → **Profilok** menüpontot használd. |
| `/entities`                   | A beépített megjelenítő entitástanulása, szabályai és felülbírálásai. Ha a szűrőt a Panel Assistant 1.1 kezeli, `410` választ ad. A Home Assistantban az **Összes panel** → **Entitásszűrő** menüpontot használd.                                                                                      |
| `/install`                    | Szoftvertelepítési, mentési, visszaállítási és karbantartási műveletek.                                                                                                                                                                                                                                |
| `/logs`                       | Az 1.0-s panelalkalmazásban élő alkalmazásnapló az érzékeny adatok eltávolításával. A Panel Assistant 1.1-ben a Home Assistantban az **Összes panel** → **Naplók** menüpontot használd.                                                                                                                |
| `/health` és `/api/v1/health` | Az egysoros [állapotjelentés](#the-health-line).                                                                                                                                                                                                                                                       |
| `/diag` és `/api/v1/diag`     | Egyszerű szöveges diagnosztikai jelentés. Megosztás előtt nézd át.                                                                                                                                                                                                                                     |
| `/ui`                         | A panel saját oldalai által használt hálózati socket. Nem szkriptelési felület, és kiadásonként változhat.                                                                                                                                                                                             |

A panel HTTP-szolgáltatását tartsd megbízható hálózaton, és ne tedd ki közvetlenül az internetre. Lásd a [biztonsági referenciát](/hu/reference/security/).

Nyisd meg a Beállítás oldal bejelentkezési hivatkozását privát böngészőablakban, így nem kell a Home Assistant hitelesítő adatait a panelen begépelned. A bejelentkezésnek tíz percen belül ugyanarra a panelcímre kell visszairányítania.

<a id="the-health-line"></a>

### Az állapotsor

| Mező                                 | Jelentés                                                                                                                                                                                                                                                          |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` vagy `connection_lost`. A `connection_lost` azt jelzi, hogy a kapcsolat leállási értesítés nélkül szakadt meg.                                                                                               |
| `ha_reason=<reason>`                 | Mindig a `ha` mezővel együtt érkezik. Értéke `restart`, `host_reboot`, `core_update` vagy `unknown`.                                                                                                                                                              |
| `ha_net=<verdict>`                   | A Home Assistant-kapcsolat mért állapota lehet megfelelő, figyelmeztető vagy súlyos. Az alkalmazás indulását követő első három percben csak a `ha_net=settling` érték jelenik meg.                                                                                |
| `ha_resp=<healthy\|warning\|severe>` | A Home Assistant válaszidejét jelzi. Figyelmeztetést jelez, ha a válaszok több mint 5%-a, de legalább két válasz 250 ms-nál tovább tartott. Súlyos állapotnál ugyanez a szabály érvényes 1 000 ms-os határral. Ez a mező sosem vált ki figyelmeztetést a panelen. |
| `ha_net_p95=<ms>`                    | A WebSocket-próbák oda-vissza idejének 95. percentilise, vagy `-1`, ha egyetlen próbára sem érkezett válasz.                                                                                                                                                      |
| `ha_net_n=<count>`                   | Az időablakban indított próbák száma.                                                                                                                                                                                                                             |
| `ha_net_miss=<count>`                | A megválaszolatlan próbák száma.                                                                                                                                                                                                                                  |
| `ha_net_age=<ms>`                    | A legutóbbi megválaszolt próba óta eltelt idő, vagy `-1`, ha még nem érkezett válasz.                                                                                                                                                                             |

A `ha_net` és a `ha_resp` mező akkor jelenik meg, amikor a panel bejelentkezett a Home Assistantba, és újracsatlakozás közben is látható marad. A mezők hiányoznak, ha a panelen semmi nem igényli a kapcsolatot, vagy a panel feladta a csatlakozási kísérleteket.

A `ha_net` a legutóbbi hat ICMP-visszhangpróba-sorozat (ping) eredményét használja, a késleltetést és a csomagvesztést is figyelembe véve. Ha a ping nem támogatott, vagy még sosem érkezett rá válasz, a rendszer az előző öt perc WebSocket-próbáit értékeli:

- **Figyelmeztetés:** a próbák több mint 5%-a megválaszolatlan maradt, és legalább két válasz hiányzik.
- **Súlyos állapot:** két egymást követő próba válasz nélkül maradt.

A Home Assistant okozta hibák, például az újraindítás vagy a kiszolgáló leterheltsége miatt fellépő hibák nem számítanak csomagvesztésnek.

<a id="network-lines-in-the-diagnostics-report"></a>

### Hálózati sorok a diagnosztikai jelentésben

| Sor                                             | Jelentés                                                                                                                                                                                                                         |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                  | A `ha_net` és a `ha_resp` minősítése a Home Assistant címe, a hálózat neve és az egyedi minták nélkül.                                                                                                                           |
| `[ha-path-probe]`                               | A ping eredménye. A `state=unsupported` azt jelenti, hogy az Android nem engedélyezi az alkalmazásnak a pingelést. A `state=unproven` azt jelenti, hogy még egyetlen pingre sem érkezett válasz. Ez nem számít csomagvesztésnek. |
| `family=ipv4`, `family=ipv6` vagy `family=none` | A `[ha-path-probe]` sor része, amely a Home Assistant-kapcsolat címcsaládját jelzi. A `none` azt jelzi, hogy a címcsalád ismeretlen.                                                                                             |

<a id="the-rest-api-is-deprecated"></a>

## A REST API elavult

Az `/api/v1` alatti REST API elavult. Ha egy szkript ezeken a címeken hívja meg a panelt, használd helyettük a panel [Home Assistant-entitásait és -szolgáltatásait](#automating-a-panel-from-home-assistant).

| Válasz | JSON `error`   | Mikor                                      |
| ------ | -------------- | ------------------------------------------ |
| `410`  | `gone`         | Az útvonalat kivezették.                   |
| `403`  | `rest_api_off` | A **REST API** beállítás ki van kapcsolva. |

Az 1.1-es panelalkalmazásban a **REST API** alapértelmezés szerint ki van kapcsolva, amint a Panel Assistant 1.1 átveszi a panel kezelését. Az állapotjelentés és a diagnosztika a rájuk vonatkozó ellenőrzések mellett továbbra is elérhető. Ugyanez vonatkozik a panelről érkező kérésekre és a Panel Assistant számára engedélyezett olvasási műveletekre.

Amíg a **REST API** ki van kapcsolva, a beépített oldalak más eszközről csak olvashatók. A módosításokat magán a panelen vagy a Panel Assistant oldalsávján végezd el.

Ha a biztonsági mentés visszaállítása nem fejeződik be, bekapcsol a **REST API**. Ha a visszaállítás befejeződik, a beállítás változatlan marad. Lásd a [Ha a visszaállítás nem fejeződik be](/hu/manage/updates-and-recovery/#if-a-restore-does-not-complete) című részt.

<a id="pairing-and-discovery"></a>

## Párosítás és felderítés

A panel a hálózatodon a `_ha-paneld._tcp.local.` szolgáltatást hirdeti a verziójával, képességeivel, útvonalával és megjelenített nevével együtt. A diagnosztika figyelmeztet, ha a hirdetés eltűnik, és az újrapróbálkozások sikertelenek.
