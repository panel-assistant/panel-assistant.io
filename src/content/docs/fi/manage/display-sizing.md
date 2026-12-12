---
title: Näytön mitoitus
description: Sovita Home Assistant -kojelaudan asettelu ja tekstikoko paneelissa vastaamaan tietokoneen selainta säätämällä tiheyttä ja tekstikokoa.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Tietokoneen selaimessa suunniteltu Home Assistant -kojelauta näkyy Android-seinäpaneelissa usein väärän kokoisena. Kortit voivat olla liian suuria ja leikkautua reunoilta tai jäädä liian pieniksi. Puhelimessa näkymä vastaa yleensä melko hyvin tietokoneen näkymää. Paneeleissa valmistajan asettamat järjestelmän tiheys ja fontin skaalaus sopivat usein huonosti fyysiseen näyttöön. Paneelisovelluksen **Asenna**-välilehden **Näytön mitoitus** -kortin **Looginen tiheys (dpi)** ja **Tekstikoko** sovittavat asettelun ja tekstin kohdalleen. Yleensä tarvitaan molempia.

:::caution[Kokeellinen]
Säätimet toimivat, mutta eri paneeleille sopivia arvoja ei vielä ole määritetty. Kokeile tiheyttä ja tekstikokoa omassa asennuksessasi. Voit ilmoittaa, mitkä arvot toimivat hyvin paneelissasi.
:::

<a id="using-it"></a>

## Käyttö

Paneelin **Asenna**-välilehden **Näytön mitoitus** -kortissa voit valita mukautetun loogisen tiheyden ja tekstikoon ja ottaa ne käyttöön heti tai palauttaa Androidin tehtaan perustiheyden. Molemmat asetukset säilyvät uudelleenkäynnistyksessä, koska ne ovat Androidin järjestelmäasetuksia.

:::note
Toiminto vaatii hyväksytyn tavan käyttää korotettuja oikeuksia, tavallisesti valmistajan `su`-komennon tai [root-aputaustapalvelun](https://github.com/panel-assistant/android/blob/main/helper/README.md). Täsmälleen samat näyttömuutokset voi tehdä myös yhteensopivalla roottaamattomalla paneelilla, jos valinnaiset laajennetut käyttöoikeudet on jo hyväksytty paneelissa. Jos tuettua käyttöoikeustapaa ei ole valmiina, kortti näkyy lukittuna.
:::

Avaa vertailuksi sama kojelauta tietokoneen selaimessa. Pienennä tiheyttä, kunnes asettelu vastaa vertailunäkymää ja näyttöön mahtuu enemmän kortteja. Hienosäädä sen jälkeen tekstikokoa, kunnes teksti on samankokoista. Sopivat arvot riippuvat mallin lisäksi asennuksesta, kuten paneelin tarkkuudesta, katseluetäisyydestä ja kojelaudan rakenteesta.

Joillekin tuetuille malleille toimitetaan suositeltu tiheys ja useimmille näistä myös suositeltu tekstikoko. Jos paneeli ilmoittaa suositellut arvot ADB-käyttöönoton aikana eikä käytössä ole korotettuja oikeuksia tarjoavaa yhteystapaa, Panel Assistant yrittää asettaa arvot ADB:n kautta. Se tallentaa aiemmat arvot ennen niiden muuttamista ja yrittää palauttaa ne sovelluksen poiston yhteydessä. Palautuksen epäonnistuminen kirjataan lokiin, ja poisto voi silti valmistua.

<a id="the-two-controls"></a>

## Kaksi säädintä

| Säädin                    | Mitä se muuttaa                                                                                                                                                                                                  | Toteutus                             |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Looginen tiheys (dpi)** | Koko asettelun. Näkymän tila dp-yksikköinä on `physical px ÷ (density / 160)`. Pienemmällä tiheydellä näkymään mahtuu enemmän, kuten tietokoneen leveämmässä näkymässä. Suuremmalla tiheydellä sisältö suurenee. | `wm density <n>`                     |
| **Tekstikoko**            | Kojelaudan tekstin. Androidin järjestelmän fonttiskaalasta tulee WebView’n `textZoom` (`textZoom = scale × 100`).                                                                                                | `settings put system font_scale <f>` |

Androidin `wm density` -tuloste käyttää tehtaan perusarvosta nimeä `Physical density`. Nimi on harhaanjohtava. Arvo on asettelussa käytettävä tiheys, kun mukautettu arvo poistetaan. Se ei ole näytön mitattu pikselimäärä tuumaa kohden. Paneelisovellus näyttää arvon nimellä **tehtaan perusarvo**. Fyysinen PPI näytetään vain laiteprofiileille, joiden näytön mitat on tarkistettu riippumattomasti.

Pelkkä tiheyden muutos skaalaa asettelua, mutta teksti voi silti jäädä erikokoiseksi kuin tietokoneessa. Fontin skaalaus korjaa tekstin koon. Kun säädät molempia, paneelin näkymä vastaa selainta, jossa kojelauta suunniteltiin.
