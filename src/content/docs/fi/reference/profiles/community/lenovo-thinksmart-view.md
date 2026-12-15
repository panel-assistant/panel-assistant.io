---
title: Lenovo ThinkSmart View (LineageOS)
description: Yhteisöprofiilin taustalla olevat havainnot yhden osallistujan Lenovo ThinkSmart View -laitteelta, johon asennettiin LineageOS 15.1 (Android 8.1).
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Tämä yhteisöprofiili on tuotava käsin. Sen pohjana ovat yhden osallistujan diagnostiikkaraportti ja laitteen äärellä tehdyt näyttötestit GitHub-ilmoituksessa [#130](https://github.com/panel-assistant/android/issues/130). Tiedot koskevat Lenovo ThinkSmart View -laitetta, johon on asennettu LineageOS 15.1 (Android 8.1). Ne eivät koske Lenovon alkuperäistä laiteohjelmistoa. Profiilia ei toimiteta sovelluksen mukana eikä valita automaattisesti, eikä projekti ole varmistanut sen toimivuutta.
:::

Raportti koskee Lenovo ThinkSmart View -paneelia, jonka Android-tunnisteet ovat `lenovo starview` ja `starfire` ja jossa on yhteisön LineageOS 15.1 (Android 8.1) -näköistiedosto ja root-oikeudet. Generic-profiili voi himmentää näyttöä, kun **Modify system settings** (järjestelmäasetusten muokkaaminen) on sallittu. Näyttö jää kuitenkin näkyvästi valaistuksi, vaikka Androidin kirkkausarvo olisi nolla, sillä laiteohjelmisto ei tarjoa Linuxin taustavaloluokan laitetta. Laitteen äärellä tehdyssä testissä varmistui, että `KEYCODE_SLEEP` siirtää Androidin kokonaan lepotilaan.

|                            |                                                                                                                                                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilin laitetunnisteet  | malli `lenovo starview` ja laite `starfire` linkitetyssä `0.3.0`-luonnoksessa; profiilirevisio `0.4.0` (paneelisovellukselle 1.1.0+) vaatii myös `ro.lineage.device=starfire`-arvon, joten Lenovon alkuperäinen laiteohjelmisto ei koskaan täsmää |
| Järjestelmäpiiri           | Qualcomm Snapdragon 624 / MSM8953, kahdeksan Cortex-A53-ydintä (vain 32-bittinen `armeabi-v7a`-käyttäjätila)                                                                                                                                      |
| Android                    | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permissive-tilassa                                                                                                                                                                       |
| Ilmoitettu laiteohjelmisto | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                                           |
| Näyttö                     | 1280×800, 8,0 tuumaa (`ro.sf.lcd_density=260`), noin 189 ppi                                                                                                                                                                                      |
| RAM / tallennustila        | 1,8 Gt / 7,8 Gt raportoidussa paneelissa                                                                                                                                                                                                          |
| Root-oikeudet              | Raportin mukaan sovelluksen käytettävissä olivat sekä Android-tyylinen `su` että ha-paneld-sovelluksen root-apuohjelma                                                                                                                            |
| Anturit                    | Androidin ympäristön valo- ja läheisyysanturit näkyvät viedyssä profiililuonnoksessa ja Lenovon tuotetiedoissa                                                                                                                                    |
| LED-valo                   | Tuettua paneelin RGB-LEDiä ei ole. Diagnostiikkaraportin Linuxin LED-merkintöjä ei ole määritetty käyttäjän ohjattavaksi valoksi                                                                                                                  |
| Näytön sammutus            | `keyevent`; `KEYCODE_SLEEP` siirsi testissä Androidin todelliseen lepotilaan                                                                                                                                                                      |

<a id="screen-and-wake-behaviour"></a>

## Näytön sammutus ja herätys

Profiili [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) vaihtaa näytön sammutustavan arvosta `brightness-zero` arvoon `keyevent`. Näin Home Assistantin **Näyttö** (**Screen**) -ohjain pyytää Androidia siirtymään lepotilaan, jolloin näyttö ei jää hohtamaan laiteohjelmiston pienimmällä kirkkaudella. Linkitetty `0.3.0`-luonnos tarkistaa tunnisteet `lenovo starview` / `starfire` ilman LineageOS-ominaisuustarkistusta; profiilirevisio `0.4.0` (paneelisovellukselle 1.1.0+) lisää `ro.lineage.device=starfire`-ehdon, joten Lenovon alkuperäinen laiteohjelmisto ei koskaan täsmää.

Laitetestissä varmistui, ettei kosketus yksin herätä nukkuvaa paneelia ja että kumpi tahansa fyysinen äänenvoimakkuuspainike herättää sen. Osallistuja vahvisti sitten, että profiilin ollessa käytössä Home Assistant voi himmentää paneelia, siirtää sen kokonaan lepotilaan ja herättää sen uudelleen ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Suora `KEYCODE_WAKEUP`-komento ei herättänyt tällä laiteohjelmistolla. Ha-paneld-sovelluksen keyevent-herätys käyttää komennon lisäksi hetkellistä herätyslukkoa (wakelock), joka ei vaadi korotettuja käyttöoikeuksia.

PIN-koodia, kuviota tai salasanaa ei saa määrittää. Keyevent-toiminto himmentää suojatun paneelin eikä siirrä sitä lepotilaan, sillä herääminen tunnuksia kysyvään näyttöön voi estää seinäpaneelin käytön.

<a id="sensors-and-other-hardware"></a>

## Anturit ja muut laitteisto-ominaisuudet

Viedyssä laiteprofiilin luonnoksessa oli havaintoja sekä Androidin ympäristön valoanturista että läheisyysanturista. Molemmat anturit mainitaan myös Lenovon tuotetiedoissa. Profiili määrittää siksi tavallisen Android-anturiajurin ilman laitekohtaisia kynnysarvoja tai kalibrointia. Tarkista käyttöönoton jälkeen, että molemmat arvot reagoivat todellisiin muutoksiin.

Lenovon mukaan ThinkSmart View -kokoonpanoissa on kamera ja mikrofoni, mutta kuvan tai äänen tallennusta ei ole varmennettu tällä yhteisön laiteohjelmistolla. Molemmat pysyvät poissa käytöstä tässä revisiossa. Diagnostiikkaraportissa näkyviin GPIO- ja Linuxin LED-tunnuksiin ei myöskään puututa, sillä tuettua tapaa tarjota LED-valo käyttäjän ohjattavaksi ei ole osoitettu.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

Noudata [yhteisöprofiilien luettelon ohjetta](/fi/reference/profiles/community/). Tuo [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (linkitetystä `0.3.0`-luonnoksesta puuttuu `ro.lineage.device=starfire`-tarkistus, joka lisättiin profiilirevisioon `0.4.0` paneelisovellukselle 1.1.0+), tarkista se ja ota se käyttöön niin, että joku on paneelin äärellä. Uudelleenkäynnistyksen jälkeen:

1. Varmista, että aktiivinen profiili on `Unofficial Lenovo ThinkSmart View (LineageOS)` ja ettei paneeli palannut Generic-profiiliin.
2. Kytke **Näyttö** (**Screen**) pois päältä Home Assistantista ja varmista, että Android siirtyy kokonaan lepotilaan.
3. Kytke **Näyttö** (**Screen**) päälle Home Assistantista ja varmista, että kojelauta palaa ilman lukitusnäyttöä. Jos tämä ei onnistu, herätä paneeli fyysisellä äänenvoimakkuuspainikkeella.
4. Varmista alkuperäisen laitetestin tavoin, ettei pelkkä kosketus herätä paneelia.
5. Varmista, että ympäristön valo- ja läheisyysarvot reagoivat todellisiin muutoksiin.
6. Testaa yhteisöprofiilien ohjeessa kuvattu palautustapa jonkun ollessa vielä paneelin äärellä, ennen kuin käytät profiilia ilman valvontaa.

Osallistujan raportti kattaa vaiheet 2 ja 3 raportoidulla laiteohjelmistolla. Tämä rajattu testinäyttö on merkitty kenttään `tested_firmware`.
