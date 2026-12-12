---
title: Értesítések
description: Home Assistant-értesítések a panelen képet, gombokat és visszaszámlálót tartalmazó kártyákon, a Companion alkalmazás beállításaival.
---

Ez a funkció a Panel Assistant 1.1-es verziójával érkezik.

Ha egy Home Assistant-automatizálásból értesítést küldesz a panelre, az az irányítópult fölött, a panel stílusához illő kártyán jelenik meg. Sötét irányítópulton világos, világoson sötét kártyát látsz. Ugyanazokat a beállításokat használhatod, mint a Home Assistant Companion telefonos alkalmazásban. Egy meglévő telefonos automatizálásban elég kicserélned az értesítési műveletet.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Sürgős értesítési kártya a nyitva maradt garázsajtóról, az ajtó becsukására, nyitva hagyására és az értesítés elvetésére szolgáló gombokkal, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Sürgős értesítési kártya a nyitva maradt garázsajtóról, az ajtó becsukására, nyitva hagyására és az értesítés elvetésére szolgáló gombokkal, világos irányítópulton">

<a id="turn-it-on"></a>

## Bekapcsolás

A panel **Beállítás** oldalán nyisd meg a speciális beállításokat, és a **Rendszer** csoportban kapcsold be a **Panelértesítések** beállítást. Az irányítópult egyszer újratöltődik.

A Home Assistantban minden panelnek saját értesítési művelete van. A neve `notify.panel_assistant_` előtaggal kezdődik, ezt a panel neve és egy kód követi. A **Beállítások → Eszközök → Műveletek** alatt keress rá a `panel_assistant` kifejezésre. Az alábbi példákban `notify.panel_assistant_living_room_panel` szerepel. Helyette a saját paneled műveletét használd.

<a id="how-a-message-appears"></a>

## Hogyan jelenik meg az üzenet?

Minden üzenet bekerül a Home Assistant **Értesítések** listájába, ahol később elolvashatod vagy elvetheted. A lista közös, így egy elvetett üzenet minden irányítópultról eltűnik.

Akárcsak a telefonon, a megszakítási szint szabja meg, mennyire feltűnően jelenik meg az értesítés.

| Szint                        | A panelen                                                |
| ---------------------------- | -------------------------------------------------------- |
| `passive` vagy nincs megadva | Gombok nélkül csak az Értesítések listájában jelenik meg |
| `active`                     | Kis értesítés 5 másodpercig, képpel kártya               |
| `time-sensitive`             | Kártya 10 másodpercig                                    |
| `critical`                   | Piros szegélyű kártya 20 másodpercig                     |

A gombot tartalmazó üzenet mindig kártyán jelenik meg, és addig marad a panelen, amíg valaki nem reagál rá. Az értesítések nem ébresztik fel a kijelzőt és nem gyújtanak fel LED-et. Az 1.1-es panelalkalmazással és integrációval az értesítési hangot támogató panelek beépített jelzőhangot játszhatnak le a `time-sensitive` és `critical` üzeneteknél. Érvényes `push.sound` értékkel bármely megszakítási szinten ugyanez a jelzőhang kérhető. A panel a saját hangbeállításait használja.

A **Bezárás** eltünteti a kártyát, az üzenet pedig az Értesítések listájában marad. Az **Elvetés** eltávolítja az üzenetet a Home Assistantból. Az **Értesítések megtekintése** megnyitja a listát.

<a id="buttons"></a>

## Gombok

A Companion alkalmazáshoz hasonlóan legfeljebb három gombot adhatsz hozzá. A kártya addig marad, amíg valaki meg nem nyom egy gombot vagy az **Elvetés** gombot, le nem jár a `timeout` ideje, vagy el nem távolítják az üzenetet a Home Assistantból.

- A gombnyomás `mobile_app_notification_action` eseményt küld, így a telefon gombjaira reagáló automatizálások a panel gombjaira is reagálnak. Az üzenet ezután eltűnik, kivéve, ha megadtad a `sticky: true` beállítást.
- Az **Elvetés** gomb `mobile_app_notification_cleared` eseményt küld.
- Az `action: URI` beállítású gomb a Home Assistant egyik oldalát nyitja meg, például a `/lovelace/cameras` oldalt.
- Az azonos `tag` értékkel érkező új üzenet lecseréli a megjelenített kártyát.

Ha egy kis panelen a gombok nem férnek el egymás mellett, soronként kettő jelenik meg. Ha az üzenet így sem fér el, a panel csak a teljes sorokat mutatja, három ponttal a végükön. A teljes szöveg az Értesítések listájában marad.

<a id="examples"></a>

## Példák

<a id="garage-door-left-open"></a>

### Nyitva maradt a garázsajtó

Sürgős kártya két gombbal. Az első gomb az elsődleges művelet. Egy második automatizálás az ajtó becsukásával reagál rá.

```yaml
automation:
  - alias: 'Garage left open'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Garage door open'
          message: 'The garage door has been open for 15 minutes.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Close it'
              - action: LEAVE_GARAGE
                title: 'Leave open'

  - alias: 'Close the garage from the panel'
    triggers:
      - trigger: event
        event_type: mobile_app_notification_action
        event_data:
          action: CLOSE_GARAGE
    actions:
      - action: cover.close_cover
        target:
          entity_id: cover.garage_door
```

<a id="water-leak"></a>

### Vízszivárgás

A kritikus kártya szegélye piros. A `sticky` beállítás gombnyomás után is megtartja a kártyát, így a **Silence** gomb megnyomása nem rejti el a még meg nem szüntetett szivárgást. Az **Elvetés** eltávolítja a kártyát.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Piros szegélyű kritikus kártya vízszivárgásról, a víz elzárására, a riasztás elnémítására és az értesítés elvetésére szolgáló gombokkal, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Piros szegélyű kritikus kártya vízszivárgásról, a víz elzárására, a riasztás elnémítására és az értesítés elvetésére szolgáló gombokkal, világos irányítópulton">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Water leak'
      message: 'The sensor under the kitchen sink is wet.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Shut off water'
          - action: LEAK_SILENCE
            title: 'Silence'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Kártya, amely magától eltűnik

A másodpercben megadott `timeout` értékkel az **Elvetés** gombon látható a kártya hátralévő ideje. Nullánál a kártya eltűnik a panelről, az üzenet pedig az Értesítések listájában marad.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Sürgős kártya a záratlan bejárati ajtóról, az ajtó kulcsra zárására szolgáló gombbal és 4:59-től visszaszámláló elvetésgombbal, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Sürgős kártya a záratlan bejárati ajtóról, az ajtó kulcsra zárására szolgáló gombbal és 4:59-től visszaszámláló elvetésgombbal, világos irányítópulton">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Front door unlocked'
      message: 'The front door has been unlocked for 10 minutes.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Lock it'
```

<a id="a-camera-picture"></a>

### Kamerakép

A kép a cím melletti csempén jelenik meg. A példában a kamera észleléskor készült pillanatképe látható.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Értesítési kártya a kint észlelt rókáról, a cím mellett a kamera rókáról készült képével, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Értesítési kártya a kint észlelt rókáról, a cím mellett a kamera rókáról készült képével, világos irányítópulton">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Fox outside'
      message: 'The north camera saw a fox.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

A képnek a saját Home Assistantodból kell származnia. Egyik oldala sem lehet hosszabb 1024 képpontnál, és a fájl legfeljebb 2 MiB lehet. Nagyobb képnél, például egy nagy felbontású kamera teljes képkockájánál csak a szöveg jelenik meg. A fentihez hasonló észlelési pillanatképek beleférnek a korlátba.

<a id="a-reminder-with-a-button"></a>

### Emlékeztető gombbal

A legtöbb telefonos automatizáláshoz hasonlóan itt sincs megadva megszakítási szint. A kártya mégis megjelenik, mert van rajta gomb. A nyugtázó gomb vagy az **Elvetés** megnyomásáig marad a képernyőn.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Kártya a másnapi szemétszállításról, nyugtázó és elvetésgombbal, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Kártya a másnapi szemétszállításról, nyugtázó és elvetésgombbal, világos irányítópulton">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Bin day tomorrow'
      message: 'Put the green bin out tonight.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Done'
```

<a id="plain-text"></a>

### Egyszerű szöveg

A kép vagy gomb nélküli aktív üzenet kis értesítésként látható a képernyő alján 5 másodpercig. Koppints rá az Értesítések listájának megnyitásához.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Kis értesítés a képernyő alján arról, hogy kész a mosás, bezárógombbal, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Kis értesítés a képernyő alján arról, hogy kész a mosás, bezárógombbal, világos irányítópulton">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Laundry ready'
      message: 'The washing machine has finished.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## Nagyobb panelen

A kártya 10 hüvelykes panelen is ugyanúgy néz ki. Szélessége legfeljebb 600 képpont.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Vízszivárgásról szóló kártya egy 10 hüvelykes panelen, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Vízszivárgásról szóló kártya egy 10 hüvelykes panelen, világos irányítópulton">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Záratlan bejárati ajtóról szóló kártya egy 10 hüvelykes panelen, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Záratlan bejárati ajtóról szóló kártya egy 10 hüvelykes panelen, világos irányítópulton">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Kint észlelt rókáról szóló kártya egy 10 hüvelykes panelen, sötét irányítópulton">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Kint észlelt rókáról szóló kártya egy 10 hüvelykes panelen, világos irányítópulton">

<a id="what-a-panel-does-not-do"></a>

## A paneles megjelenítés korlátai

Az üzenet akkor is bekerülhet az Értesítések listájába, ha a panel nincs kapcsolatban a Home Assistanttal. A listában szereplő üzenet ettől még nem feltétlenül jelent meg a panelen. A kártya az eredeti szöveget jeleníti meg, Markdown-formázás nélkül. Ha a panelen fel szeretnéd olvastatni az üzenetet, használj [szövegfelolvasást](/hu/manage/text-to-speech/).
