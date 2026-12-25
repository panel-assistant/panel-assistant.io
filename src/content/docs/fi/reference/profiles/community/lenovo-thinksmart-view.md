---
title: Lenovo ThinkSmart View (LineageOS)
description: Ota yhteisöprofiili käyttöön Lenovo ThinkSmart View -laitteessa, johon on asennettu LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Tuo tämä yhteisöprofiili, jotta Home Assistant voi sammuttaa näytön kokonaan ja kytkeä sen takaisin päälle. Jos kirkkaus vain asetetaan nollaan, näyttö jää näkyvästi valaistuksi. Profiili on tarkoitettu vain ThinkSmart View -laitteelle, jossa on jo LineageOS 15.1 (Android 8.1). Se ei sovi Lenovon alkuperäiselle laiteohjelmistolle.

Projekti ei ole varmistanut tämän profiilin toimivuutta, eikä paneelisovellus koskaan valitse sitä automaattisesti. Yksi osallistuja [raportoi profiilista](https://github.com/panel-assistant/android/issues/130) ja [vahvisti](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655), että Home Assistant voi himmentää paneelia, sammuttaa sen kokonaan ja herättää sen. Testissä käytettiin [Laitteiston tiedot](#hardware-details) -kohdassa ilmoitettua laiteohjelmistoa.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

Pysy paneelin äärellä koko käyttöönoton ajan.

1. Poista mahdollinen PIN-koodi, kuvio tai salasana äläkä määritä sellaista myöhemminkään. Jos jokin niistä on käytössä, **Näyttö**-ohjaimen kytkeminen pois päältä vain himmentää paneelia, sillä paneeli voisi herätessään jäädä lukitusnäyttöön.
2. Lataa [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) paneelisovelluksen versiolle 1.1.0-rc1 tai uudemmalle. Jos käytät paneelisovelluksen versiota 1.0, lataa [vanhempi `0.3.0`-luonnos](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), joka ei tarkista, onko laitteessa LineageOS.
3. Tuo tiedosto, tarkista se ja ota se käyttöön [yhteisöprofiilin ohjeiden](/fi/reference/profiles/community/#trying-a-community-profile-safely) mukaisesti.
4. Varmista uudelleenkäynnistyksen jälkeen, että aktiivinen profiili on `Unofficial Lenovo ThinkSmart View (LineageOS)` eikä Generic. Himmennys toimii vain, jos paneelisovelluksella on [**Järjestelmäasetusten muokkaaminen** -oikeus](/fi/home-assistant/repairs/#panel-permissions).
5. Kytke **Näyttö** pois päältä Home Assistantista ja varmista, että paneeli siirtyy kokonaan lepotilaan. Kosketuksen ei pitäisi herättää sitä.
6. Kytke **Näyttö** päälle ja varmista, että kojelauta palaa ilman lukitusnäyttöä. Jos näyttö pysyy sammuksissa, paina jompaakumpaa äänenvoimakkuuspainiketta.
7. Varmista, että valo- ja läheisyysanturien lukemat reagoivat todellisiin muutoksiin.
8. Ennen kuin jätät paneelin ilman valvontaa, kokeile palata edelliseen profiiliin. Tämä on yhteisöprofiilin ohjeiden viimeinen vaihe.

<a id="which-firmware-matches"></a>

## Yhteensopiva laiteohjelmisto

Linkitetty profiili on tarkoitettu paneelisovelluksen versiolle 1.1 tai uudemmalle. Se vastaa tunnisteita `lenovo starview` / `starfire` vain, jos `ro.lineage.device=starfire` on asetettu. Lenovon alkuperäinen laiteohjelmisto ei koskaan täsmää profiiliin. Paneelisovelluksen versiolle 1.0 tarkoitetussa vanhemmassa `0.3.0`-luonnoksessa tätä tarkistusta ei ole.

Tarkista laiteohjelmistosi suorittamalla `adb shell getprop ro.lineage.device`. Komennon on tulostettava `starfire`.

<a id="hardware-details"></a>

## Laitteiston tiedot

|                            |                                                                                                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android-tunnisteet         | malli `lenovo starview`, laite `starfire`                                                                                                                                                               |
| Järjestelmäpiiri           | Qualcomm Snapdragon 624 / MSM8953, kahdeksan Cortex-A53-ydintä (vain 32-bittinen `armeabi-v7a`-käyttäjätila)                                                                                            |
| Android                    | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permissive-tilassa                                                                                                                             |
| Ilmoitettu laiteohjelmisto | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                 |
| Näyttö                     | 1280×800, 8,0 tuumaa (`ro.sf.lcd_density=260`), noin 189 ppi                                                                                                                                            |
| RAM / tallennustila        | 1,8 Gt / 7,8 Gt raportoidussa paneelissa                                                                                                                                                                |
| Root-oikeudet              | Raportin mukaan käytössä olivat sovellusten käytettävissä oleva `su` ja pääkäyttäjän oikeuksilla toimiva ha-paneld-apuohjelma                                                                           |
| Anturit                    | Ympäristön valo ja läheisyys, ei laitekohtaista kalibrointia tai kynnysarvoja. Reagointia todellisiin muutoksiin ei ole vahvistettu                                                                     |
| LED-valo                   | LED-valoja ei tueta                                                                                                                                                                                     |
| Näytön sammutus            | `keyevent`: `KEYCODE_SLEEP` siirtää Androidin todelliseen lepotilaan. `brightness-zero` (nollakirkkaus) jättää näytön näkyvästi valaistuksi                                                             |
| Herätys                    | Home Assistant tai kumpi tahansa äänenvoimakkuuspainike. Kosketus tai pelkkä `KEYCODE_WAKEUP` ei herätä paneelia                                                                                        |
| Kamera ja mikrofoni        | Lenovo mainitsee molemmat, mutta niiden toimivuutta ei ole tässä varmistettu eivätkä ne sisälly profiiliin. Jos **Kamera**- ja **Puheavustaja**-asetukset ovat saatavilla, ne ovat aluksi pois käytöstä |
