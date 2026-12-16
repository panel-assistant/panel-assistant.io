---
title: Sunworld YC-SM55P
description: Näyttöön perustuvat muistiinpanot yhteisöprofiilista yhden osallistujan 5,5 tuuman Sunworld YC-SM55P:lle, jossa on Portworld P76S01 -piirilevy.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
Tämä vain tuontiin tarkoitettu yhteisöprofiili perustuu yhden osallistujan diagnostiikkaraporttiin ja GitHubin [#129](https://github.com/panel-assistant/android/issues/129) kautta toimitettuun valmistajan laiteohjelmistokuvaan. Sitä ei toimiteta mukana, valita automaattisesti eikä projekti ole validoinut sitä.
:::

Raportoitu paneeli myydään 5,5 tuuman Sunworld YC-SM55P:nä, ja siinä on Portworld YC-P76S01 -piirilevy. Se käyttää Android 14:ää Rockchip RK3576S:llä, ja omistaja on hankkinut root-oikeudet Magiskilla. Toimitettu valmistajan laiteohjelmiston levykuva vahvistaa piirilevyn, näytön, kosketuksen ja painikelaitteiston tukeutumatta pelkästään käynnissä olevaan Android-järjestelmään. P76S01-piirilevyä käytetään myös 8 tuuman **YC-SM08P**-paneelissa (`P76S01-…-SM08P-…`), jota Wiren Board myy nimellä ”Wall panel 8 inches Portworld”, ALLNET nimellä ”Touch Display Tablet 8 Zoll” ja herry-24 nimellä ”Android Panel 8 Zoll POR-Serie”. Siinä on sama `rk3576s_u`-koontitunniste, täysin 64-bittinen `arm64-v8a`-käyttäjätila, vain `com.google.android.webview`-paketin salliva WebView-luettelo ja matalalla tasolla aktiivinen liiketunnistustulo `/sys/ex_ctl/human`.

|                                                |                                                                                                                                                                                     |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilin tunniste                             | malli `rk3576s_u`, laite `rk3576s_u` ja tuoteversio `1.0.0` (Panel Assistant 1.1:n mukana toimitettava `sunworld-p76s01`-profiili täsmää malliin `P76S01-*`)                        |
| Malliversiot                                   | 5,5 tuuman `YC-SM55P` (`P76S01-…-55P-…`) ja 8 tuuman `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                                                |
| Järjestelmäpiiri                               | Rockchip RK3576S, neljä Cortex-A72- ja neljä Cortex-A53-ydintä                                                                                                                      |
| Android                                        | Android 14 (API 34), userdebug                                                                                                                                                      |
| Raportoitu laiteohjelmisto                     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                   |
| Tutkittu valmistajan laiteohjelmiston levykuva | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                       |
| Näyttö                                         | 720×1280, 5,5 tuumaa; raportoidussa paneelissa looginen 240 dpi                                                                                                                     |
| RAM/tallennustila                              | 3,8 Gt/62,5 Gt raportoidussa paneelissa                                                                                                                                             |
| Root                                           | Omistajan asentama Magisk; sovelluksen käytettävissä oleva Android-tyylinen `su` ja ha-paneld-root-apuohjelma olivat aktiivisia raportissa                                          |
| Kosketus/painikkeet                            | Kapasitiivinen CHSC-kosketus ja Androidin tavalliset äänenvoimakkuuspainikkeet                                                                                                      |
| Liiketunnistustulo                             | `/sys/ex_ctl/human` (matalalla tasolla aktiivinen: `"0"` = liikettä, `"1"` = ei liikettä. Raakalukeman lopusta on poistettava `\n\0`, mukaan lukien NUL-tavu, ja ASCII-tyhjemerkit) |
| LED                                            | Ei paneelin RGB-LEDiä. Laiteohjelmiston eMMC-toimintavalo ei ole käyttäjälle tarkoitettu paneelivalo, eikä siihen kosketa                                                           |
| Näytön sammutus                                | `brightness-zero`; PWM-taustavalo on vahvistettu, mutta todellista paneelin virrankatkaisureittiä ei ole testattu                                                                   |

<a id="why-it-is-import-only"></a>

## Miksi profiili on vain tuotavissa

Laiteohjelmisto tunnistautuu nimellä `rk3576s_u` ja tuoteversiolla `1.0.0`. Nämä ovat yleisiä Rockchip-koontiarvoja eivätkä yksilöllisiä vähittäistuotteen tunnisteita, joten profiilin toimittaminen mukana voisi johtaa sen valintaan toisella P76S01-paneelilla. Manuaalinen tuonti jättää valinnan omistajalle, joka voi vahvistaa edessään olevan tuotteen. Panel Assistant 1.1:n mukana toimitettava `sunworld-p76s01`-profiili täsmää piirilevykohtaisen koontinimen etuliitteeseen `P76S01-` sekä `YC-SM55P`- että `YC-SM08P`-mallissa.

Profiili ei tarkoituksella määritä fyysistä näyttötiheyttä. Myynti-ilmoitus ilmoittaa 5,5 tuuman lävistäjän, mutta laiteohjelmiston paneelimitat vaikuttavat yleisiltä piirilevytiedoilta eivätkä valmiin tuotteen luotettavalta mittaukselta.

<a id="hardware-still-to-confirm"></a>

## Vielä vahvistettava laitteisto

Valmistajan laiteohjelmiston levykuva sisältää laitepuumerkinnät AHT20:n lämpötilalle ja kosteudelle, EM3071x:n valolle ja läheisyydelle sekä GC2145-kameralle. Vastaavat merkinnät näkyvät myös käynnissä olevilla I2C-väylillä, mutta laitepuusolmu ei todista komponentin olevan asennettu, tarjolla Androidille tai ha-paneld:n käytettävissä. Raportoijan mukaan valmiissa tuotteessa ei ole kameraa eikä läheisyysanturia, joten tämä luonnos ei ilmoita mitään näistä valinnaisista laitteista.

Laiteohjelmisto sisältää myös Portworldin `com.portworld.humansensor`-apuohjelman (`BodyInductionService`). Se lukee solmua `/sys/ex_ctl/human` kahden sekunnin välein. Kun `persist.sys.humansensor.switch=true`, se siirtää näytön lepotilaan 30 sekuntia liikkeen päättymisen jälkeen. Oikealla `YC-SM08P`-laitteella on varmennettu, että matalalla tasolla aktiivinen `/sys/ex_ctl/human` palauttaa arvon `"0\n\0"` (liikettä) tai `"1\n\0"` (ei liikettä), jonka lopussa on NUL-tavu (`0x00`). Panel Assistant 1.1:ssä paneelisovellus poistaa kyseisen tavun yhdessä ASCII-tyhjemerkkien kanssa. Pidä asetus `persist.sys.humansensor.switch=false` tai poista `com.portworld.humansensor` käytöstä, kun Panel Assistant ohjaa näytön heräämistä ja lepotilaa.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

Noudata asennetun versiosi [yhteisöluettelon menettelyä](/fi/reference/profiles/community/) tarkistaaksesi ja kokeillaksesi profiilia [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Paneelin luona on oltava henkilö, joka näkee sen ja voi koskea siihen. Kun paneelisovellus palaa:

1. Vahvista, että käytössä oleva profiili on `Unofficial Sunworld YC-SM55P (P76S01)` kokeilemallasi revisiolla. Varmista, ettei sovellus ole palauttanut aiempaa profiilia.
2. Tarkista kirkkaus, näytön sammutus ja kosketuksesta herääminen sekä paneelin käyttöliittymästä että Home Assistantista.
3. Tarkista äänenvoimakkuuspainikkeet, äänentoisto ja mikrofoni, jos myyntilaitteessa on sellainen.
4. Kirjaa, ovatko ympäristön valo-, läheisyys-, lämpötila-, kosteus- tai kameratiedot fyysisesti saatavilla. I2C-väylän laitemerkintä ei osoita komponentin olevan asennettu.
5. Varmenna ja testaa palautus jonkun ollessa vielä paneelin luona, ennen kuin luotat profiiliin ilman valvontaa. Julkaistussa paneelisovelluksessa 1.0 käytä <span lang="en">**Profile**</span>-välilehden <span lang="en">**Rollback**</span>-toimintoa, kun se on saatavilla. Panel Assistant 1.1:n kehitysversiossa yhteensopivan paneelisovelluksen kanssa valitse testipaneeli kohdasta <span lang="en">**Panel tools**</span> ja tarkista <span lang="en">**Recovery**</span>. Keskitetty määritys tai oletusprofiilikäytäntö voi ohittaa tai estää palautuksen.

Lisää laiteohjelmistokoonti kenttään `tested_firmware` vasta testattuasi täsmällisen revision kyseisellä koonnilla ja kirjattuasi tuloksen. Ilmoita valinnainen laite vasta, kun testi käynnissä olevalla laitteella vahvistaa sen olevan asennettu ja käytettävissä.
