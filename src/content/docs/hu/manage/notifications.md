---
title: 'Értesítések'
description: 'Jelenítsd meg a Home Assistant értesítéseit a panelen kártyákon, képekkel, élő kameraképekkel, gombokkal és visszaszámlálással. Ugyanazokat a beállításokat használhatod, mint a Companion alkalmazásban.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ehhez a Panel Assistant 1.1-es verziója, a panelalkalmazás 1.1-es verziója és a [beépített megjelenítő](/hu/manage/built-in-renderer/) szükséges.

1. A panel **Konfigurálás** oldalán nyisd meg a speciális beállításokat, és a Rendszer szakaszban kapcsold be a **Panelértesítések** lehetőséget.
2. A Home Assistantban nyisd meg az **Eszközök → Műveletek** menüpontot, és írd be a `panel_assistant` kifejezést. Keresd meg a panelhez tartozó műveletet. A neve a `notify.panel_assistant_` előtaggal kezdődik, amelyet a panel neve és egy kód követ.
3. Használd ezt a műveletet egy automatizálásban. Ha már van automatizálásod a Companion alkalmazáshoz, átveheted belőle az üzenetet és a beállításokat. A nem támogatott beállítások, például a videó, a melléklet vagy a válaszgomb miatt a művelet sikertelen lesz.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Időérzékeny értesítési kártya „Nyitva a garázskapu” szöveggel, „Bezárás”, „Nyitva hagyás” és „Elvetés” gombokkal egy sötét irányítópult felett">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Időérzékeny értesítési kártya „Nyitva a garázskapu” szöveggel, „Bezárás”, „Nyitva hagyás” és „Elvetés” gombokkal egy világos irányítópult felett">

<a id="example-with-buttons"></a>

## Példa gombokkal

Cseréld le a `notify.panel_assistant_living_room_panel` értéket a saját paneledhez tartozó műveletre. A második automatizálás bezárja a garázskaput, amikor valaki a **Bezárás** gombra koppint.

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

<a id="choose-how-much-it-interrupts"></a>

## Válaszd ki, mennyire legyen feltűnő az értesítés

A `push` alatt állítsd be az `interruption-level` értékét.

| Szint                                    | A panelen                           |
| ---------------------------------------- | ----------------------------------- |
| `passive`, `active` vagy nincs beállítva | Kártya                              |
| `time-sensitive`                         | Kártya hangjelzéssel                |
| `critical`                               | Piros szegélyű kártya hangjelzéssel |

Csak a `time-sensitive` és a `critical` szintű üzenetek kapcsolják be a sötét képernyőt. A többi üzenet akkor jelenik meg, ha a képernyő az üzenet `ttl` értékével megadott időn belül bekapcsol. Ez az idő alapértelmezés szerint 60 másodperc.

A kártya addig marad látható, amíg valaki nem reagál rá, le nem jár a `timeout` értékével megadott idő, vagy a Home Assistant el nem távolítja az üzenetet. Ha azt szeretnéd, hogy egy hétköznapi üzenet magától eltűnjön, állítsd be a `timeout` értékét.

Az értesítések nem kapcsolnak be LED-et. Csak az értesítési hangot támogató panelek tudnak hangjelzést adni.

<a id="show-a-live-doorbell-camera"></a>

## Élőkép megjelenítése a kapucsengő kamerájáról

Ehhez az 1.1.0-rc2 vagy újabb verzió szükséges. Add meg a kamerát az `entity_id` mezőben, és a kártya lejátssza az élőképet.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Sötét irányítópult felett megjelenő, „Valaki van az ajtónál” című sürgős értesítési kártya. A kártyát az élő kamerakép tölti ki, amelyen egy csomagot tartó látogató látható. A képen a Zár nyitása és az Elvetés gomb is megjelenik.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Világos irányítópult felett megjelenő, „Valaki van az ajtónál” című sürgős értesítési kártya. A kártyát az élő kamerakép tölti ki, amelyen egy csomagot tartó látogató látható. A képen a Zár nyitása és az Elvetés gomb is megjelenik.">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Someone is at the door'
      message: 'The doorbell rang.'
      data:
        entity_id: camera.front_door
        tag: doorbell
        timeout: 180
        push:
          interruption-level: time-sensitive
        actions:
          - action: UNLOCK_DOOR
            title: 'Unlock'
```

A kamera élőképe legfeljebb két percig látható hang nélkül, és közben a képernyő bekapcsolva marad. Ezután, vagy ha a panel nem tudja lejátszani az élőképet, a kártyán egy rendszeresen frissülő állókép jelenik meg **Nem élő** felirattal.

Ha a kamera képes hangot lejátszani, és a panelen van mikrofon, a kártyán egy **Beszélgetés** gomb is megjelenik, amellyel legfeljebb 10 percig beszélgethetsz kihangosítva.

<a id="options"></a>

## Beállítások

Ezeket a példában a `tag` mellé írd.

| Beállítás      | Funkció                                                                                                                                                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Legfeljebb három gombot ad a kártyához. Egy gomb megérintése kiváltja a `mobile_app_notification_action` eseményt, majd eltávolítja az üzenetet. Az `action: URI` egy Home Assistant-oldalt nyit meg, például a `/lovelace/cameras` oldalt. |
| `sticky: true` | A gomb megérintése után is megtartja az üzenetet.                                                                                                                                                                                           |
| `timeout: 300` | 300 másodperc után eltávolítja a kártyát. Az **Elvetés** gombon visszaszámlálás látható. Az üzenet megmarad az Értesítések listájában.                                                                                                      |
| `tag`          | Az azonos címkével érkező új üzenet felváltja a kártyát.                                                                                                                                                                                    |
| `entity_id`    | Lejátssza a kártyán egy kamera, például a `camera.front_door` élőképét.                                                                                                                                                                     |
| `image`        | Képet jelenít meg a cím mellett, például ezt: `/api/image_proxy/image.north_camera_fox`.                                                                                                                                                    |

A képnek a saját Home Assistant-példányodból kell származnia, és JPEG vagy PNG formátumúnak kell lennie. A kép nem jelenik meg, ha bármelyik oldala meghaladja az 1024 képpontot, vagy a fájlmérete meghaladja a 2 MiB-ot.

A kártya a szöveget úgy jeleníti meg, ahogy megírtad, Markdown-formázás nélkül. A hosszú szöveg a kártyán rövidítve jelenhet meg, az Értesítések listájában viszont teljes egészében látható.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Üzenet elvetése

Az **Elvetés** minden irányítópultról eltávolítja az üzenetet. Ha gombokat is adtál hozzá, a `mobile_app_notification_cleared` eseményt is kiváltja.

Előfordulhat, hogy a panel nem kapta meg a listán szereplő valamelyik üzenetet, amíg nem volt hálózati kapcsolata.
