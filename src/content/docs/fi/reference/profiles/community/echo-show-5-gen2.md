---
title: Echo Show 5 Gen 2 (omistajan LineageOS-raportti)
description: Yhden omistajan havainnot vuoden 2021 Echo Show 5:stä, jossa on LineageOS 18.1, ja tiedot siitä, mitä ei ole vielä varmennettu.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jos olet ostamassa näyttöä Home Assistant -kojelautaa varten, valitse toinen paneeli [paneelioppaasta](/fi/install/supported-panels/). Tarkista tarkka malli ja laiteohjelmisto ennen ostamista. Seinäpaneeli saattaa vaatia myös asennusrasian, verkkovirtakytkennän ja asentajan.

Ison-Britannian hinnat tarkistettiin 22. marraskuuta 2026:

- Käytetty vuoden 2021 Echo Show 5: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) toimitettuna, hyväkuntoinen.
- Uusi [Sonoff NSPanel Pro 86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/), kompakti seinäpaneeli muutamalle ohjaimelle: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), sisältää vakiotoimituksen.
- Uusi [Shelly Wall Display X2i](/fi/hardware/panels/shelly/wall-display-x2i/), suurempi seinäpaneeli: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), maksuton vakiotoimitus myyjän ehtojen mukaisesti.

Jos omistat jo vuoden 2021 Echo Show 5:n (2. sukupolvi, `cronos`), tarkista sen käyttöjärjestelmä:

- **Fire OS (Amazonin oma ohjelmisto):** ei tueta, joten käytä laitetta Echona. Projekti ei tue LineageOS:n asentamista, yhteisön ROM-versioiden ylläpitoa eikä laitteen palautusta.
- **LineageOS 18.1 (yhteisön versio Android 11:stä):** voit kokeilla profiililuonnosta eli asetustiedostoa. Yksi omistaja ilmoitti paneelisovelluksen (ha-paneld) toimivan hyvin. Projekti ei ole vielä varmistanut toimivuutta laitteella.

<a id="try-the-draft-profile"></a>

## Kokeile profiililuonnosta

1. Lataa paneelisovelluksesi versiota vastaava `cronos`-luonnos:
   - **1.1.0-rc1 tai uudempi:** tämä [linkitetty tiedosto](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) on version 1.1 luonnos. Paneelisovelluksen versio 1.0 ei hyväksy sitä.
   - **1.0:** myös vanhempi [version 1.0 luonnos](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) käyttää näytön sammuttamiseen `brightness-zero`-menetelmää. Se ei tarkista, onko laitteessa LineageOS, ja edellyttää, että sovellukset voivat käyttää root-oikeuksia. Profiili täsmää vain, jos Android ilmoittaa malliksi `AMZN Echo Show 5 (2nd Generation)`, mukaan lukien `AMZN`.
2. Noudata [käsin tehtävän tuonnin ohjeita](/fi/reference/profiles/community/#trying-a-community-profile-safely).
3. Kun paneelisovellus on käynnistynyt uudelleen, tarkista aktiivinen profiili ja Home Assistant -yhteys. Testaa kaikki tarvitsemasi näyttötoiminnot ennen kuin jätät paneelin ilman valvontaa.

<a id="what-is-unverified"></a>

## Mitä ei ole varmennettu

Heinäkuun 2026 raportit koskevat yhtä laitetta. Sovellus toimi Generic-profiililla, ja myöhempi alustava, sovelluksen mukana toimitettu profiili tunnisti laitteen. Seuraavia ei ole vielä varmennettu:

- Home Assistant -yhteys sekä kojelaudan ja kosketuksen toiminta
- himmennys, lepotila ja herätys
- ympäristön valon lukemat
- nykyinen profiililuonnos
- muut Echo Show -mallit ja Kids-versio

Ilmoitettujen taustavalon arvojen perusteella ei voi päätellä, että kirkkausajuria tuetaan tai että laitteiston turvalliset rajat tunnetaan. Raportoidussa laitteessa on 5,5 tuuman näyttö ja 1 Gt RAM-muistia.

Lue omistajan [ensimmäinen raportti](https://github.com/panel-assistant/android/issues/28), [täydentävät diagnostiikkatiedot](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) ja [alkuperäiset havainnot](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="profiles-in-panel-assistant-11"></a>

## Panel Assistant 1.1:n profiilit

MT8163-perheelle on kolme profiilia, jotka voi ottaa käyttöön vain tuomalla ne. Lataa kaksi viimeistä [profiilikansiosta](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) ja noudata samoja tuontiohjeita:

| Profiili                                      | Revisio | Mallit                                                                                               | Huomautukset                                                                                             |
| --------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                                             | `setting_defaults.dashboard_zoom: 85` 960×480-näytölle                                                   |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5: `checkers` (1. sukupolvi), `cronos` (2. sukupolvi); Echo Show 8: `crown` (1. sukupolvi) | Solteam `JSA1214` -anturi                                                                                |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | 1. sukupolven Echo Spot `rook`, 2,5 tuuman pyöreä 480×480-näyttö                                     | TI `OPT3001` -anturi mittaa vain ympäristön valoa, `sensors.proximity: false`, ei kameran suljinpalvelua |

`rook` ei ole 2. sukupolven Echo Show 8. Kaikkia kolmea profiilia koskevat samat säännöt:

- **Tunnistus:** `ro.product.system.device`-arvon lisäksi tarvitaan vastaava LineageOS-koontitunniste (`ro.build.display.id` tai `ro.lineage.device`). Fire OS:n tehdasversio ei koskaan täsmää.
- **Ohjaus:** profiilit toimivat ilman root-oikeuksia eli niin sanotussa zero-root-tilassa (`platform.su_form: none`, `platform.app_can_su: false`). Androidin `AccessibilityService`-palvelu hoitaa etänapautukset, kuvakaappaukset ja navigointipalkin ohjauksen.
- **Näytön sammutus:** oletusmenetelmä on `brightness-zero`. Vielä ei ole testattu, voiko näytön herättää `accessibility-lock`-lukituksen jälkeen koskettamalla vai tarvitaanko äänenvoimakkuuspainiketta.
- **Kameran suljin:** sovellus voi lukea Show 5/8:n fyysisen yksityisyyskytkimen tilan, mutta ei koskaan muuttaa sitä.
