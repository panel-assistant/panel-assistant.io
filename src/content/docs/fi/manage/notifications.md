---
title: Ilmoitukset
description: Näytä Home Assistantin ilmoitukset paneelissa kortteina, joissa on kuvia, painikkeita ja ajastin. Käytä samoja asetuksia kuin Companion-sovelluksessa.
---

Tämä toiminto sisältyy Panel Assistantin versioon 1.1.

Kun lähetät paneeliin ilmoituksen Home Assistantin automaatiosta, se näkyy kojelaudan päällä paneelin tyylisenä korttina. Kortti on vaalea tummalla kojelaudalla ja tumma vaalealla kojelaudalla. Asetukset ovat samat kuin puhelimen Home Assistant Companion -sovelluksessa. Saat puhelimelle tehdyn automaation toimimaan paneelilla vaihtamalla ilmoitustoiminnon.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Aikaherkkä avointa autotallin ovea koskeva kortti, jossa on painikkeet oven sulkemiseen, auki jättämiseen ja ilmoituksen kuittaamiseen, tummalla kojelaudalla.">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Aikaherkkä avointa autotallin ovea koskeva kortti, jossa on painikkeet oven sulkemiseen, auki jättämiseen ja ilmoituksen kuittaamiseen, vaalealla kojelaudalla.">

<a id="turn-it-on"></a>

## Ota ilmoitukset käyttöön

Avaa paneelin **Määritä**-sivun **Lisäasetukset** ja ota **Paneelin ilmoitukset** käyttöön kohdassa **Järjestelmä**. Kojelauta latautuu kerran uudelleen.

Jokaisella paneelilla on Home Assistantissa oma ilmoitustoiminto. Sen nimi alkaa merkkijonolla `notify.panel_assistant_`, jonka jälkeen tulevat paneelin nimi ja koodi. Löydät sen avaamalla kohdan **Työkalut → Toiminnot** ja kirjoittamalla `panel_assistant`. Alla olevissa esimerkeissä käytetään toimintoa `notify.panel_assistant_living_room_panel`. Korvaa se oman paneelisi toiminnolla.

<a id="how-a-message-appears"></a>

## Miten viesti näkyy

Jokainen viesti lisätään Home Assistantin omaan **Ilmoitukset**-luetteloon, jossa sen voi lukea tai kuitata myöhemmin. Luettelo on yhteinen. Kun kuittaat viestin, se poistuu kaikilta kojelaudoilta.

Keskeytystaso määrää puhelimen tapaan, kuinka näkyvästi viesti ilmoitetaan.

| Taso                        | Paneelissa                                                       |
| --------------------------- | ---------------------------------------------------------------- |
| `passive` tai ei määritetty | Ilman painikkeita viesti näkyy vain ilmoitusluettelossa          |
| `active`                    | Pieni ilmoitus 5 sekunnin ajan tai kortti, jos viestissä on kuva |
| `time-sensitive`            | Kortti 10 sekunnin ajan                                          |
| `critical`                  | Punareunainen kortti 20 sekunnin ajan                            |

Painikkeellinen viesti näkyy aina korttina ja pysyy paneelissa, kunnes joku käsittelee sen. Ilmoitukset eivät herätä näyttöä eivätkä sytytä merkkivaloa. Kun sekä paneelisovellus että integraatio ovat versiota 1.1, ilmoitusääntä tukevat paneelit voivat toistaa sisäisen merkkiäänen `time-sensitive`- ja `critical`-viesteille. Kelvollinen `push.sound`-arvo voi pyytää samaa ääntä millä tahansa keskeytystasolla. Ääni toistetaan paneelin omilla ääniasetuksilla.

**Sulje** piilottaa kortin mutta jättää viestin ilmoitusluetteloon. **Kuittaa** poistaa viestin Home Assistantista. **Näytä ilmoitukset** avaa luettelon.

<a id="buttons"></a>

## Painikkeet

Voit lisätä enintään kolme painiketta kuten Companion-sovelluksessa. Kortti pysyy näkyvissä, kunnes joku painaa jotakin painiketta tai valitsee **Kuittaa**, `timeout` umpeutuu tai viesti poistetaan Home Assistantista.

- Painallus laukaisee tapahtuman `mobile_app_notification_action`, joten puhelimen painikkeisiin reagoivat automaatiot toimivat myös paneelin painikkeita käytettäessä. Viesti poistetaan painalluksen jälkeen, ellei asetuksena ole `sticky: true`.
- **Kuittaa** laukaisee tapahtuman `mobile_app_notification_cleared`.
- Painike, jonka toimintona on `action: URI`, avaa oman Home Assistantisi sivun, esimerkiksi `/lovelace/cameras`.
- Uusi viesti korvaa näkyvän kortin, jos sillä on sama `tag`.

Jos painikkeet eivät mahdu rinnakkain pieneen paneeliin, niitä näytetään kaksi rivillä. Jos viesti ei vieläkään mahdu, se lyhennetään kokonaisiin riveihin ja loppuun lisätään kolme pistettä. Koko teksti säilyy ilmoitusluettelossa.

<a id="examples"></a>

## Esimerkkejä

<a id="garage-door-left-open"></a>

### Autotallin ovi jäi auki

Aikaherkkä kortti, jossa on kaksi painiketta. Ensimmäinen on päätoiminto. Toinen automaatio reagoi siihen sulkemalla oven.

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

### Vesivuoto

Kriittisen ilmoituksen kortissa on punainen reunus. `sticky` pitää kortin näkyvissä painalluksen jälkeen, joten <span lang="en">**Silence**</span> ei piilota ilmoitusta hoitamattomasta vuodosta. **Kuittaa** poistaa ilmoituksen.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Kriittinen punareunainen vesivuotokortti, jossa on painikkeet veden katkaisemiseen, hälytyksen hiljentämiseen ja ilmoituksen kuittaamiseen, tummalla kojelaudalla.">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Kriittinen punareunainen vesivuotokortti, jossa on painikkeet veden katkaisemiseen, hälytyksen hiljentämiseen ja ilmoituksen kuittaamiseen, vaalealla kojelaudalla.">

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

### Itsestään poistuva kortti

Kun `timeout` annetaan sekunteina, **Kuittaa**-painike näyttää kortin jäljellä olevan ajan. Nollassa kortti poistuu paneelista, mutta viesti säilyy ilmoitusluettelossa.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Aikaherkkä lukitsematonta ulko-ovea koskeva kortti, jossa on lukituspainike ja ajasta 4:59 alaspäin laskeva kuittauspainike, tummalla kojelaudalla.">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Aikaherkkä lukitsematonta ulko-ovea koskeva kortti, jossa on lukituspainike ja ajasta 4:59 alaspäin laskeva kuittauspainike, vaalealla kojelaudalla.">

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

### Kamerakuva

Kuva näkyy ruutuna otsikon vieressä. Tässä käytetään kameran havaitsemasta tapahtumasta otettua tilannekuvaa.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Tumman kojelaudan ilmoituskortti, jossa ilmoitetaan ulkona olevasta ketusta ja näytetään kamerakuva ketusta otsikon vieressä.">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Vaalean kojelaudan ilmoituskortti, jossa ilmoitetaan ulkona olevasta ketusta ja näytetään kamerakuva ketusta otsikon vieressä.">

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

Kuvan on tultava omasta Home Assistantistasi. Se saa olla kummaltakin sivulta enintään 1024 pikseliä ja kooltaan enintään 2 MiB. Jos kuva on suurempi, esimerkiksi suuren tarkkuuden kameran kokonainen kuvaruutu, viesti näkyy ilman kuvaa. Yllä olevan kaltaiset tapahtumakuvat mahtuvat rajoihin.

<a id="a-reminder-with-a-button"></a>

### Muistutus, jossa on painike

Keskeytystasoa ei aseteta, kuten useimmissa puhelinautomaatioissa. Kortti näkyy silti, koska siinä on painike. Se pysyy näkyvissä, kunnes painat <span lang="en">**Done**</span> tai **Kuittaa**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Tumman kojelaudan muistutus seuraavan päivän jätehuollosta. Kortissa on painikkeet tehtävän merkitsemiseen valmiiksi ja ilmoituksen kuittaamiseen.">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Vaalean kojelaudan muistutus seuraavan päivän jätehuollosta. Kortissa on painikkeet tehtävän merkitsemiseen valmiiksi ja ilmoituksen kuittaamiseen.">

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

### Pelkkä teksti

Aktiivinen viesti ilman kuvaa tai painikkeita näkyy pienenä ilmoituksena näytön alareunassa 5 sekunnin ajan. Avaa ilmoitusluettelo napauttamalla ilmoitusta.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Pieni pyykin valmistumisesta kertova ilmoitus tumman kojelaudan alareunassa. Ilmoituksessa on sulkemispainike.">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Pieni pyykin valmistumisesta kertova ilmoitus vaalean kojelaudan alareunassa. Ilmoituksessa on sulkemispainike.">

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

## Suuremmalla paneelilla

Kortti näyttää 10 tuuman paneelilla samalta ja on enintään 600 pikseliä leveä.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Vesivuotokortti tummalla kojelaudalla 10 tuuman paneelissa.">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Vesivuotokortti vaalealla kojelaudalla 10 tuuman paneelissa.">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Lukitsematonta ulko-ovea koskeva kortti tummalla kojelaudalla 10 tuuman paneelissa.">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Lukitsematonta ulko-ovea koskeva kortti vaalealla kojelaudalla 10 tuuman paneelissa.">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Ulkona olevasta ketusta kertova kortti tummalla kojelaudalla 10 tuuman paneelissa.">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Ulkona olevasta ketusta kertova kortti vaalealla kojelaudalla 10 tuuman paneelissa.">

<a id="what-a-panel-does-not-do"></a>

## Paneelin rajoitukset

Viesti voi ilmestyä ilmoitusluetteloon, vaikka paneeli olisi pois verkosta. Se ei silloin välttämättä ole näkynyt paneelissa. Kortin teksti näytetään sellaisenaan ilman Markdown-muotoilua. Jos haluat paneelin lukevan viestin ääneen, käytä [tekstistä puheeksi -toimintoa](/fi/manage/text-to-speech/).
