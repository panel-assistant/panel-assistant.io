---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Näin kokeilet yhteisöprofiilia Lenovo Smart Clock 2 -kellossa (CD-24502F, Helios), jossa on Android 10 Go -tehdasohjelmisto.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Käytä tätä yhteisöprofiilia Lenovo Smart Clock 2 -kellossa (`LenovoCD-24502F`, piirilevy `Helios`), jonka olet jo itse valmistellut. Profiili perustuu tehdasohjelmiston versioon `1.2.2`. Projekti ei ole testannut sitä oikealla kellolla.

Panel Assistant ei tarjoa työkaluja kellon lukituksen avaamiseen tai laiteohjelmiston kirjoittamiseen. USB-data kulkee magneettitelakan koskettimien kautta. Kellossa ei ole USB-porttia. Kellossa ei ole root-oikeuksia, etukameraa, releitä eikä Zigbee- tai Thread-radiota.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

1. Pidä kello käden ulottuvilla ja noudata [yhteisöluettelon ohjeita](/fi/reference/profiles/community/#trying-a-community-profile-safely), kun tuot, tarkistat ja otat käyttöön profiilin `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Profiili vaatii Panel Assistantin version 1.1. [Luettelossa](/fi/reference/profiles/community/#catalogue) on linkki tiedoston kansioon.
2. Tarkista uudelleenkäynnistyksen jälkeen, että Profiilit-sivulla näkyy aktiivisena `Unofficial Lenovo Smart Clock 2 (CD-24502F)` eikä Generic.
3. Kokeile näytön himmennystä, sammutusta ja herätystä sekä paneelin käyttöliittymästä että Home Assistantista.
4. Tarkista, että valo- ja läheisyyslukemat muuttuvat. Kokeile sitten äänenvoimakkuuspainikkeita ja kellon takana olevaa mikrofonin mykistyskytkintä.
5. Harjoittele profiilin vaihtamista takaisin ennen kuin jätät kellon ilman valvontaa. Valitse Profiilit-sivun kohdasta **Omat paneelit** vaihtoehto **Automaattinen**, tarkista, että profiili vaihtuu, ja valitse sitten tämä profiili uudelleen.

**Palautus**-kohdan **Palaa viimeksi toimineeseen profiiliin** ei ole käytettävissä, kun kellolle on valittu profiili. Valitse sen sijaan **Automaattinen**.

<a id="webview-and-memory"></a>

## WebView ja muisti

Päivitä järjestelmän WebView (`com.android.webview`) 32-bittiseen `armeabi-v7a`-versioon. Tehdasversio on vanhentunut. Vältä vanhempia Bromite-versioita, sillä niissä käänteisten välityspalvelinten toiminta on heikentynyt.

Sisäänrakennettu renderöijä käyttää samaa WebView’ta, joten sekin tarvitsee päivityksen. Projekti ei ole vahvistanut minkään version tai asennustavan toimivuutta tässä kellossa.

Pidä kojelaudat kevyinä. Käytä esimerkiksi yöpöytäkelloa tai 480×800-näytölle sopivia tiiviitä ruutukortteja. Koska RAM-muistia on 1 Gt, raskas kojelauta tai kojelaudan ja kameravirran samanaikainen käyttö voi saada Androidin sulkemaan sovelluksia.

<a id="vendor-packages"></a>

## Valmistajan paketit

Kun käytät Panel Assistantia käynnistyssovelluksena, voit turvallisesti poistaa seuraavat tehdaspaketit käytöstä:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-vastaanotin)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) ja `com.tonly.helios.ota` (`AsseccoryOTA`, telakan OTA-päivitykset)

Pidä `com.google.oem` käytössä, ellet ole varmistanut, ettei kellosi käytä sitä.

<a id="hardware-and-software"></a>

## Laitteisto ja ohjelmisto

|                          |                                                                                                                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profiilin tunniste       | malli `lenovocd-24502f`                                                                                                                                                              |
| Järjestelmäpiiri         | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                                     |
| Android                  | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                                             |
| Käyttäjätilan ABI        | Vain 32-bittinen `armeabi-v7a` (`ro.product.cpu.abilist64` on tyhjä). `arm64-v8a`-sovelluksia ei voi suorittaa.                                                                      |
| Näyttö                   | 480×800 WVGA, 4,0 tuumaa, `ro.sf.lcd_density=240`                                                                                                                                    |
| RAM                      | 1 Gt (`low_ram`)                                                                                                                                                                     |
| Root-oikeudet            | Ei (`su_form: none`, `app_can_su: false`)                                                                                                                                            |
| Anturit                  | Androidin ympäristön valo- ja läheisyystiedot kahdesta lähteestä (`stk3x1x` / `ltr559`) sekä kiihtyvyysanturi napautusta ja torkkua varten (`mc3416` / `da213`)                      |
| Fyysiset säätimet        | Äänenvoimakkuuden lisäys- ja vähennyspainikkeet sekä takana oleva mikrofonin mykistyksen liukukytkin, joka on aktiivinen matalalla signaalitasolla (`KEY_MICMUTE`, näppäinkoodi 248) |
| Kamera, releet ja radiot | Ei etukameraa (`camera: false`), sisäänrakennettuja releitä eikä Zigbee- tai Thread-radiota                                                                                          |
| Näytön sammutus          | Oletuksena `brightness-zero` (Android 10 Go -tehdasohjelmisto tukee myös tavallista lepotilaa)                                                                                       |

Järjestelmän varmennevarastossa on `ISRG Root X1` (`6187b673.0`), mutta `ISRG Root X2` (`8794b4e3.0`) puuttuu.
