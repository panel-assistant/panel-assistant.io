---
title: JBL Link View (opal)
description: Tuo ja tarkista yhteisöprofiili itse valmistelemaasi JBL Link View (opal) -laitteeseen, jossa on Android Things 8.1.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Käytä tätä yhteisöprofiilia JBL Link View (`opal`) -laitteessa, jonka olet jo itse valmistellut. Laitteen mukanaolo luettelossa ei tarkoita, että paneelisovellus toimii näytössä sellaisena kuin se myydään. Panel Assistantin mukana ei toimiteta työkaluja lukituksen avaamiseen tai laiteohjelmiston kirjoittamiseen.

Profiili perustuu laiteohjelmiston `OIMK.211005.001` staattiseen analyysiin, eikä projekti ole testannut sitä oikealla laitteella.

<a id="try-the-profile"></a>

## Kokeile profiilia

Tee nämä vaiheet, kun joku voi nähdä näytön ja koskettaa sitä.

1. Tuo, tarkista ja ota käyttöön `community-jbl-link-view.yaml` [yhteisöluettelon ohjeiden](/fi/reference/profiles/community/#trying-a-community-profile-safely) mukaan. Lataa tiedosto hakemistosta [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Profiili vaatii Panel Assistant 1.1:n.
2. Paneelisovellus käynnistyy uudelleen. Tarkista, että Profiilit-sivulla näkyy aktiivisena `Unofficial JBL Link View (opal)` ja ettei sovellus ole palannut Generic-profiiliin.
3. Kokeile himmennystä, näytön sammutusta ja herätystä napauttamalla sekä paneelin käyttöliittymästä että Home Assistantista.
4. Varmista, että valoanturin lukemat muuttuvat valaistuksen mukaan. Älä koskaan poista pakettia `com.google.android.things.sparrow.oem` käytöstä, sillä se ohjaa valoanturia ja fyysisiä painikkeita.
5. Kokeile muutoksen kumoamista ennen kuin jätät paneelin ilman valvontaa. Valitse Profiilit-sivun kohdasta **Omat paneelit** vaihtoehto **Automaattinen**, varmista, että profiili vaihtuu, ja valitse sitten tämä profiili uudelleen.

<a id="update-webview"></a>

## Päivitä WebView

Päivitä laitteen mukana toimitettu vanhentunut WebView, jota myös sisäänrakennettu renderöijä käyttää. Käytä `com.android.webview`-paketin API 27:lle tarkoitettua `armeabi-v7a`-versiota. Tämä laiteohjelmisto ei hyväksy muita paketteja. Chromium 138 on uusin profiilin sallima versio.

Järjestelmän varmenteissa on `ISRG Root X1` (`6187b673.0`), mutta `ISRG Root X2` (`8794b4e3.0`) puuttuu.

<a id="known-problems"></a>

## Tunnetut ongelmat

- **Liian hiljaiset mikrofonit:** tehdasasetuksilla mikrofonien äänitaso on liian matala aktivointisanan tunnistukseen tai Assist-puheohjaukseen. Jos käytössä on `userdebug`-asennus, lisää tiedoston `/system/etc/mixer_paths.xml` kohtaan `speaker-dmic-endfire-TERT_MI2S_TX` asetukset `DEC1 Volume=108` ja `DEC2 Volume=108`.
- **Kello näyttää väärää aikaa:** tiedosto `/system/usr/share/zoneinfo/tzdata` on vuodelta 2021. Jos alueesi kesäaikasäännöt ovat muuttuneet sen jälkeen, päivitä tiedosto. Muuten kello voi olla tunnin väärässä.

<a id="hardware-and-profile-facts"></a>

## Laitteiston ja profiilin tiedot

|                    |                                                                                                                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilin tunniste | malli `iot_msm8x53_som`, laite `msm8x53_som` ja `ro.oem.product.brand` `jbl`                                                                                                                        |
| Ei vastaa          | Lenovo Smart Display 8 ja 10 (`amber` / `blueberry`) tai merkitsemätön `iot_msm8x53_som`-piirilevy                                                                                                  |
| Järjestelmäpiiri   | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), kahdeksan Cortex-A53-ydintä                                                                                                                        |
| Android            | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                    |
| Käyttäjätilan ABI  | Vain 32-bittinen `armeabi-v7a` (`ro.product.cpu.abilist64` on tyhjä)                                                                                                                                |
| Näyttö             | 800×1280 MIPI-DSI vaaka-asennossa, 8,0 tuumaa, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                           |
| Root-oikeudet      | Ei tarvita (`su_form: none`, `app_can_su: false`)                                                                                                                                                   |
| Anturit            | Androidin ympäristön valoanturi (`TYPE_LIGHT`) ominaisuuden `ro.hardware.sensors=iot` kautta (`com.google.android.things.sparrow.oem`)                                                              |
| Kamera ja ääni     | Yksityisyyssulkimella varustettu 5 MP:n etukamera, kaksi mikrofonia ja kaksi 10 W:n stereokaiutinta (profiili ei ilmoita kameran ja mikrofonien tallennustukea ennen testausta oikealla laitteella) |
| Releet ja radiot   | Ei releitä eikä Zigbee- tai Thread-radiota                                                                                                                                                          |
| Näytön sammutus    | `brightness-zero`: taustavalon kirkkaus `0` ja napautuksella herättävä kerros, sillä laiteohjelmisto ei salli Androidin lepotilaa                                                                   |
