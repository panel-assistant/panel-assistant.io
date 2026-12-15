---
title: Sunworld YC-SM55P
description: Näyttöön perustuvat muistiinpanot yhteisöprofiilista yhden osallistujan 5,5 tuuman Sunworld YC-SM55P:lle, jossa on Portworld P76S01 -piirilevy.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::caution
Tämä vain tuontiin tarkoitettu yhteisöprofiili perustuu yhden osallistujan diagnostiikkaraporttiin ja GitHubin [#129](https://github.com/panel-assistant/android/issues/129) kautta toimitettuun valmistajan laiteohjelmistokuvaan. Sitä ei toimiteta mukana, valita automaattisesti eikä projekti ole validoinut sitä.
:::

Raportoitu paneeli myydään 5,5 tuuman Sunworld YC-SM55P:nä, ja siinä on Portworld YC-P76S01 -piirilevy. Se käyttää Android 14:ää Rockchip RK3576S:llä, ja omistaja on hankkinut root-oikeudet Magiskilla. Toimitettu valmistajan kuva vahvistaa piirilevyn, näytön, kosketuksen ja painikelaitteiston tukeutumatta pelkästään käynnissä olevaan Android-järjestelmään.

|                            |                                                                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Profiilin tunniste         | malli `rk3576s_u`, laite `rk3576s_u` ja tuoteversio `1.0.0`                                                                                |
| Järjestelmäpiiri           | Rockchip RK3576S, neljä Cortex-A72- ja neljä Cortex-A53-ydintä                                                                             |
| Android                    | Android 14 (API 34), userdebug                                                                                                             |
| Raportoitu laiteohjelmisto | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                          |
| Tutkittu valmistajan kuva  | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                              |
| Näyttö                     | 720×1280, 5,5 tuumaa; raportoidussa paneelissa looginen 240 dpi                                                                            |
| RAM/tallennustila          | 3,8 Gt/62,5 Gt raportoidussa paneelissa                                                                                                    |
| Root                       | Omistajan asentama Magisk; sovelluksen käytettävissä oleva Android-tyylinen `su` ja ha-paneld-root-apuohjelma olivat aktiivisia raportissa |
| Kosketus/painikkeet        | Kapasitiivinen CHSC-kosketus ja Androidin tavalliset äänenvoimakkuuspainikkeet                                                             |
| LED                        | Ei paneelin RGB-LEDiä. Laiteohjelmiston eMMC-toimintavalo ei ole käyttäjälle tarkoitettu paneelivalo, eikä siihen kosketa                  |
| Näytön sammutus            | `brightness-zero`; PWM-taustavalo on vahvistettu, mutta todellista paneelin virrankatkaisureittiä ei ole testattu                          |

<a id="why-it-is-import-only"></a>

## Miksi profiili on vain tuotavissa

Laiteohjelmisto tunnistautuu nimellä `rk3576s_u` ja tuoteversiolla `1.0.0`. Nämä ovat yleisiä Rockchip-koontiarvoja eivätkä yksilöllisiä vähittäistuotteen tunnisteita, joten profiilin toimittaminen mukana voisi johtaa sen valintaan toisella P76S01-paneelilla. Manuaalinen tuonti jättää valinnan omistajalle, joka voi vahvistaa edessään olevan tuotteen.

Profiili ei tarkoituksella määritä fyysistä näyttötiheyttä. Myynti-ilmoitus ilmoittaa 5,5 tuuman lävistäjän, mutta laiteohjelmiston paneelimitat vaikuttavat yleisiltä piirilevytiedoilta eivätkä valmiin tuotteen luotettavalta mittaukselta.

<a id="hardware-still-to-confirm"></a>

## Vielä vahvistettava laitteisto

Valmistajan kuva sisältää laitepuumerkinnät AHT20:n lämpötilalle ja kosteudelle, EM3071x:n valolle ja läheisyydelle sekä GC2145-kameralle. Vastaavat merkinnät näkyvät myös käynnissä olevilla I2C-väylillä, mutta laitepuusolmu ei todista komponentin olevan asennettu, tarjolla Androidille tai ha-paneld:n käytettävissä. Raportoijan mukaan valmiissa tuotteessa ei ole kameraa eikä läheisyysanturia, joten tämä luonnos ei ilmoita mitään näistä valinnaisista laitteista.

Laiteohjelmisto sisältää myös Portworldin käynnistyksen ja ihmisen tunnistuksen apuohjelmia. Tämä revisio ei poista niitä käytöstä, koska niiden tarkoitusta ja vaikutusta juuri tähän tuotteeseen ei ole vielä tarkistettu.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

Noudata asennetun versiosi [yhteisöluettelon menettelyä](/fi/reference/profiles/community/) tarkistaaksesi ja kokeillaksesi profiilia [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Paneelin luona on oltava henkilö, joka näkee sen ja voi koskea siihen. Kun paneelisovellus palaa:

1. Vahvista, että käytössä oleva profiili on `Unofficial Sunworld YC-SM55P (P76S01)` kokeilemallasi revisiolla. Varmista, ettei sovellus ole palauttanut aiempaa profiilia.
2. Tarkista kirkkaus, näytön sammutus ja kosketuksesta herääminen sekä paneelin käyttöliittymästä että Home Assistantista.
3. Tarkista äänenvoimakkuuspainikkeet, äänentoisto ja mikrofoni, jos myyntilaitteessa on sellainen.
4. Kirjaa, ovatko ympäristön valo-, läheisyys-, lämpötila-, kosteus- tai kameratiedot fyysisesti saatavilla. I2C-väylän laitemerkintä ei osoita komponentin olevan asennettu.
5. Varmenna ja testaa palautus jonkun ollessa vielä paneelin luona, ennen kuin luotat profiiliin ilman valvontaa. Julkaistussa paneelisovelluksessa 1.0 käytä <span lang="en">**Profile**</span>-välilehden <span lang="en">**Rollback**</span>-toimintoa, kun se on saatavilla. Panel Assistant 1.1:n kehitysversiossa yhteensopivan paneelisovelluksen kanssa valitse testipaneeli kohdasta <span lang="en">**Panel tools**</span> ja tarkista <span lang="en">**Recovery**</span>. Keskitetty määritys tai oletusprofiilikäytäntö voi ohittaa tai estää palautuksen.

Lisää laiteohjelmistokoonti kenttään `tested_firmware` vasta testattuasi täsmällisen revision kyseisellä koonnilla ja kirjattuasi tuloksen. Ilmoita valinnainen laite vasta, kun testi käynnissä olevalla laitteella vahvistaa sen olevan asennettu ja käytettävissä.
