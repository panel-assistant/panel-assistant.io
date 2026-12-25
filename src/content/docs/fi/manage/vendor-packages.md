---
title: Valmistajan paketit
description: Estä valmistajan sovellusta käynnistymästä paneelin käynnistyessä ja piirtämästä kojelaudan päälle. Valitse paketit itse ja peru muutos tarvittaessa.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jos valmistajan sovellus käynnistyy paneelin käynnistyessä tai näyttää kelluvan pienoisohjelman kojelaudan päällä, rajoita sovellusta. Yksi esimerkki on `com.eWeLinkControlPanel` Sonoff NSPanel Pro 120 -paneelissa laiteohjelmiston päivityksen jälkeen.

Paneeli tarvitsee **root-oikeudet tai [root-apuohjelman](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Ilman niitä **Valmistajan paketit** -kortti pysyy lukittuna ja kertoo, mikä käyttöoikeus puuttuu.

<a id="tame-a-package"></a>

## Rajoita pakettia

:::caution
Rajoita vain valmistajan ohjelmistoja, jotka tunnistat. Jos olet epävarma, jätä paketti ennalleen. Jos poistat käytöstä käyttämäsi valmistajan sovelluskäynnistimen (aloitusnäyttösovelluksen), paneelin käyttö voi vaikeutua.

Jos näin käy ja pääset edelleen avaamaan **Valmistajan paketit** -kortin, valitse siinä **Ota uudelleen käyttöön**.
:::

Jos käytät Tuya TPA10 -paneelia, [varmista ensin, että adb toimii, ja korvaa paneelin fyysiset painikkeet](/fi/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Muuten saatat menettää pääsyn paneeliin.

1. Avaa Home Assistantin sivupalkista **Panel Assistant** ja valitse paneeli.
2. Avaa **Asenna** ja etsi **Valmistajan paketit** -kortti.
3. Paina **Etsi paketti…** ja katso ensin kohdasta **Suositukset tälle paneelille**. Kunkin sovelluksen kohdalla on lyhyt huomautus, joka kertoo, miksi sovellus on luettelossa.
4. Jos sovellusta ei löydy sieltä, katso kohdasta **Muut sovellukset** tai **Eniten suoritinta käyttävät** tai kirjoita sovelluksen paketin nimi.
5. Paina sovelluksen vierestä **Rajoita**. Jos **Rajoita kaikkia suositeltuja** näkyy, se rajoittaa vain sovelluksia, joilla on **suositeltu**-tunniste ja joita saa rajoittaa.

Valintasi tulevat voimaan, kun ensimmäinen käyttöönotto on valmis. Aina käynnistyessään paneelisovellus ottaa valinnat uudelleen käyttöön sovelluksissa, joita saa rajoittaa.

Rajoitus pysäyttää sovelluksen ja estää sitä käynnistymästä paneelin käynnistyessä ja piirtämästä kojelaudan päälle. Sovellus ja sen tiedot säilyvät paneelissa.

Et voi rajoittaa järjestelmän käyttöliittymää, Asetukset-sovellusta, puhelintoimintoja, Androidin sovelluskehystä tai itse Panel Assistantia.

<a id="undo-it"></a>

## Peru rajoitus

Paina **Valmistajan paketit** -kortissa sovelluksen vierestä **Ota uudelleen käyttöön**. Toiminto yrittää myös palauttaa sovelluksen oikeuden piirtää kojelaudan päälle, jos sillä oli tämä oikeus ennen rajoittamista.

<a id="open-the-panels-address-directly"></a>

## Avaa paneelin osoite suoraan

Jos käytät paneelisovelluksen versiota 1.0, voit käyttää myös osoitetta `http://<panel-ip>:8888/install` (oletusportti). Jos tehostettu suojaustila on käytössä ja käytät toista laitetta, hyväksy jokainen muutos paneelissa.

Kun Panel Assistant 1.1 hallitsee paneelia, jossa on sovelluksen versio 1.1, käytä jatkossa sivupalkkia. Toiselta laitteelta et voi tämän osoitteen kautta luetella paketteja, rajoittaa niitä tai ottaa niitä uudelleen käyttöön, ellei paneelin **REST API** -asetus ole käytössä.
