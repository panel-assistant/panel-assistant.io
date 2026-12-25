---
title: Sunworld YC-SM55P
description: Näin valitset profiilin 5,5 tuuman Sunworld YC-SM55P:lle, jossa on Portworld P76S01 -piirilevy. Katso myös, mitä ei ole vielä vahvistettu.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Avaa paneelissa **Asetukset → Tietoja tabletista** ja tarkista **Koontiversion numero**. Jos se alkaa etuliitteellä `P76S01-`, paneelisovelluksen versio 1.0.10 tai uudempi tunnistaa paneelin eikä profiilia tarvitse tuoda. Mukana toimitettava `sunworld-p76s01`-profiili kattaa sekä YC-SM55P:n että 8 tuuman YC-SM08P:n.

Alla oleva yhteisöprofiili tuodaan käsin, eikä projekti ole vahvistanut sen toimivuutta. Se perustuu GitHubin [ilmoituksesta #129](https://github.com/panel-assistant/android/issues/129) saatuihin yhden omistajan raporttiin ja valmistajan laiteohjelmiston levykuvaan.

<a id="try-the-community-profile"></a>

## Kokeile yhteisöprofiilia

Kokeile ensin mukana toimitettavaa profiilia. Varmista ennen tuontia, että paneelisi on 5,5 tuuman YC-SM55P. Yhteisöprofiili voi täsmätä myös johonkin muuhun P76S01-paneeliin.

1. Lataa versiotasi vastaava tiedosto:
   - Paneelisovellus 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Paneelisovellus 1.0: [versio `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Varmista, että paneelin luona on joku, joka näkee sen ja voi koskea siihen. Noudata [yhteisöprofiilin kokeiluohjeita](/fi/reference/profiles/community/#trying-a-community-profile-safely).
3. Kun paneelisovellus palaa näkyviin, varmista, että käytössä on kokeilemasi versio profiilista `Unofficial Sunworld YC-SM55P (P76S01)`.
4. Tarkista kirkkaus, näytön sammutus ja kosketuksesta herääminen sekä paneelista että Home Assistantista.
5. Tarkista äänenvoimakkuuspainikkeet, äänentoisto ja mahdollinen mikrofoni.
6. Testaa paluu edelliseen profiiliin ennen kuin jätät paneelin ilman valvontaa.
   - Paneelisovellus 1.0: käytä **Profiili**-välilehden **Palauta**-toimintoa, jos se on käytettävissä.
   - Panel Assistant 1.1 ja paneelisovellus 1.1: etsi paneeli kohdasta **Omat paneelit**. Valitse **Automaattinen** tai aiemmin käytössä ollut profiili.

<a id="motion-sensor"></a>

## Liiketunnistin

Panel Assistant 1.1:ssä mukana toimitettava profiili lukee liiketunnistimen signaalia. Yhteisöprofiili ei lue sitä. Reaaliaikaiset lukemat ovat peräisin YC-SM08P:stä.

Katso kohdasta [Näytön lepotila](/fi/manage/adaptive-proximity/#screen-sleep), miten valitset, milloin näyttö siirtyy lepotilaan.

Myös Portworldin `com.portworld.humansensor`-sovellus voi ohjata näyttöä. Kun `persist.sys.humansensor.switch=true`, se siirtää näytön lepotilaan 30 sekuntia liikkeen päättymisen jälkeen. Kun Panel Assistant ohjaa näyttöä, pidä asetuksen arvona `false` tai poista sovellus käytöstä.

<a id="hardware-not-confirmed"></a>

## Vahvistamattomat laitteistotiedot

Omistajan mukaan paneelissa ei ole kameraa eikä läheisyysanturia. Valmistajan laiteohjelmistossa luetellaan seuraavat osat, joiden olemassaoloa ei ole vahvistettu ja jotka eivät sisälly yhteisöprofiiliin:

- AHT20-lämpötila- ja kosteusanturi
- EM3071x-valo- ja läheisyysanturi
- GC2145-kamera

<a id="panel-facts"></a>

## Paneelin tiedot

|                                                |                                                                                                                                                            |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Yhteisöprofiilin tunnistusehdot                | Malli `rk3576s_u`, laite `rk3576s_u` ja tuoteversio `1.0.0`                                                                                                |
| Piirilevy                                      | Portworld YC-P76S01                                                                                                                                        |
| Malliversiot                                   | 5,5 tuuman `YC-SM55P` (`P76S01-…-55P-…`) ja 8 tuuman `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                       |
| YC-SM08P:n muut myyntinimet                    | Wiren Board ”Wall panel 8 inches Portworld”, ALLNET ”Touch Display Tablet 8 Zoll” ja herry-24 ”Android Panel 8 Zoll POR-Serie”                             |
| Järjestelmäpiiri                               | Rockchip RK3576S, neljä Cortex-A72- ja neljä Cortex-A53-ydintä                                                                                             |
| Android                                        | Android 14 (API 34), userdebug, vain `arm64-v8a`                                                                                                           |
| WebView                                        | Vain `com.google.android.webview`                                                                                                                          |
| Raportoitu laiteohjelmisto                     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                          |
| Tutkittu valmistajan laiteohjelmiston levykuva | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                              |
| Näyttö                                         | 720×1280, 5,5 tuumaa. Raportoidussa paneelissa looginen näyttötiheys on 240 dpi                                                                            |
| RAM / tallennustila                            | 3,8 Gt / 62,5 Gt raportoidussa paneelissa                                                                                                                  |
| Pääkäyttäjäoikeudet                            | Omistajan asentama Magisk. Raportin mukaan sovelluksen käytettävissä oleva `su` ja pääkäyttäjän oikeuksilla toimiva ha-paneld-apuohjelma olivat aktiivisia |
| Kosketus / painikkeet                          | Kapasitiivinen CHSC-kosketus ja Androidin tavalliset äänenvoimakkuuspainikkeet                                                                             |
| Liiketunnistimen signaali                      | `/sys/ex_ctl/human`: `"0"` = liikettä, `"1"` = ei liikettä. Raakalukemien lopussa on `\n\0`. Poista molemmat merkit                                        |
| LED                                            | Paneelissa ei ole RGB-LEDiä                                                                                                                                |
| Näytön sammutus                                | Yhteisöprofiili: `brightness-zero`. PWM-taustavalo on vahvistettu, mutta paneelin virrankatkaisua ei ole testattu                                          |

Ilmoita tuloksesi kohdan [Mitä kirjata](/fi/reference/profiles/testing/#what-to-record) ohjeiden mukaan.
