---
title: 'Ilmoitukset'
description: 'Näytä Home Assistantin ilmoitukset paneelissa kortteina, joissa voi olla kuvia, reaaliaikaista kamerakuvaa, painikkeita ja lähtölaskenta. Käytettävissä ovat samat asetukset kuin Companion-sovelluksessa.'
sourceCommit: f6eac7abef67274b01beb3915459053418c53e8a
---

Tämä edellyttää Panel Assistantin versiota 1.1, paneelisovelluksen versiota 1.1 ja [sisäänrakennettua hahmonninta](/fi/manage/built-in-renderer/).

1. Avaa paneelin **Määritä**-sivulla lisäasetukset ja ota **Paneelin ilmoitukset** käyttöön Järjestelmä-osiossa.
2. Avaa Home Assistantissa **Työkalut → Toiminnot** ja kirjoita `panel_assistant`. Etsi paneelisi toiminto, jonka alussa on `notify.panel_assistant_` ja sen jälkeen paneelin nimi ja koodi.
3. Käytä toimintoa automaatiossa. Jos sinulla on Companion-sovelluksen automaatio, käytä sen viestiä ja asetuksia. Jos käytät asetuksia, joita ei tueta, kuten videota, liitettä tai vastauspainiketta, toiminto epäonnistuu.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Tumman kojelaudan päällä näkyy aikakriittinen ilmoituskortti ”Autotallin ovi on auki”. Kortissa on painikkeet Sulje ovi, Jätä auki ja Hylkää">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Vaalean kojelaudan päällä näkyy aikakriittinen ilmoituskortti ”Autotallin ovi on auki”. Kortissa on painikkeet Sulje ovi, Jätä auki ja Hylkää">

<a id="example-with-buttons"></a>

## Esimerkki painikkeiden käytöstä

Korvaa `notify.panel_assistant_living_room_panel` paneelisi toiminnolla. Toinen automaatio sulkee oven, kun joku napauttaa **Sulje ovi**.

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

## Valitse, miten ilmoitus herättää huomion

Määritä `interruption-level` kohdassa `push`.

| Taso                                  | Paneelissa                         |
| ------------------------------------- | ---------------------------------- |
| `passive`, `active` tai ei määritetty | Kortti                             |
| `time-sensitive`                      | Kortti ja merkkiääni               |
| `critical`                            | Punareunainen kortti ja merkkiääni |

Vain `time-sensitive`- ja `critical`-viestit sytyttävät sammuneen näytön. Muut viestit näkyvät, jos näyttö syttyy viestin `ttl`-ajan kuluessa. Oletusaika on 60 sekuntia, ellet määritä muuta arvoa.

Kortti pysyy näkyvissä, kunnes joku käsittelee sen, `timeout`-aika kuluu umpeen tai Home Assistant poistaa viestin. Jos haluat tavallisen viestin poistuvan itsestään, määritä `timeout`.

Ilmoitukset eivät sytytä LED-valoa. Vain ilmoitusääniä tukevat paneelit voivat toistaa merkkiäänen.

<a id="show-a-live-doorbell-camera"></a>

## Näytä ovikellokameran kuvaa suorana

Tämä edellyttää versiota 1.1.0-rc2 tai uudempaa. Määritä kamera `entity_id`-kentässä, niin kortti näyttää sen kuvaa.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Tumman kojelaudan päällä on kiireellisen ilmoituksen kortti, jonka otsikko on Ovella on joku. Kortin täyttää suora kamerakuva pakettia pitelevästä vierailijasta. Kortissa on painikkeet Avaa lukitus ja Kuittaa.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Vaalean kojelaudan päällä on kiireellisen ilmoituksen kortti, jonka otsikko on Ovella on joku. Kortin täyttää suora kamerakuva pakettia pitelevästä vierailijasta. Kortissa on painikkeet Avaa lukitus ja Kuittaa.">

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

Kamerakuvaa näytetään äänettömänä enintään kaksi minuuttia, ja näyttö pysyy sen ajan päällä. Sen jälkeen tai jos paneeli ei pysty toistamaan kamerakuvaa, kortissa näkyy päivittyvä pysäytyskuva, jossa on merkintä **Ei suoraa kuvaa**.

<a id="options"></a>

## Asetukset

Lisää nämä esimerkissä samalle tasolle kuin `tag`.

| Asetus         | Toiminta                                                                                                                                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Lisää enintään kolme painiketta. Painikkeen napautus laukaisee `mobile_app_notification_action`-tapahtuman ja poistaa sitten viestin. `action: URI` avaa Home Assistantin sivun, esimerkiksi `/lovelace/cameras`. |
| `sticky: true` | Säilyttää viestin painikkeen napautuksen jälkeen.                                                                                                                                                                 |
| `timeout: 300` | Poistaa kortin 300 sekunnin kuluttua. Jäljellä oleva aika näkyy **Kuittaa**-painikkeessa. Viesti säilyy Ilmoitukset-luettelossa.                                                                                  |
| `tag`          | Uusi viesti, jolla on sama tunniste, korvaa kortin.                                                                                                                                                               |
| `entity_id`    | Näyttää kortissa suoraa kuvaa kamerasta, esimerkiksi kamerasta `camera.front_door`.                                                                                                                               |
| `image`        | Näyttää otsikon vieressä kuvan, esimerkiksi `/api/image_proxy/image.north_camera_fox`.                                                                                                                            |

Kuvan on oltava JPEG- tai PNG-kuva omasta Home Assistantistasi. Kuvaa ei näytetä, jos sen leveys tai korkeus ylittää 1024 pikseliä tai tiedostokoko ylittää 2 MiB.

Kortissa teksti näkyy sellaisenaan ilman Markdown-muotoilua. Pitkää tekstiä saatetaan lyhentää kortissa, mutta Ilmoitukset-luettelossa se näkyy kokonaan.

<a id="close-or-dismiss-a-message"></a>

## Viestin sulkeminen tai kuittaaminen

- **Sulje** piilottaa kortin ja jättää viestin Home Assistantin **Ilmoitukset**-luetteloon. Jos olet lisännyt korttiin omia painikkeita, siinä ei ole **Sulje**-painiketta.
- **Kuittaa** poistaa viestin kaikilta kojelaudoilta. Jos olet lisännyt painikkeita, kuittaus laukaisee myös `mobile_app_notification_cleared`-tapahtuman.

Paneelilta on saattanut jäädä luettelossa oleva viesti vastaanottamatta, kun paneeli oli poissa verkosta.
