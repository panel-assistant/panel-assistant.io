---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Laitteisto- ja käyttöönottohuomiot käsin tuotavalle Lenovo Smart Clock 2 -yhteisöprofiilille (CD-24502F, Helios), jossa on Android 10 Go -tehdasohjelmisto.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Tämä vain tuontiin tarkoitettu yhteisöprofiili perustuu Lenovo Smart Clock 2:n (`CD-24502F`, `Helios`, `1.2.2`) tehdasohjelmiston staattiseen analyysiin. Profiilia ei toimiteta sovelluksen mukana, sitä ei valita automaattisesti eikä projekti ole varmentanut sitä oikealla laitteella. Panel Assistant ei tarjoa työkaluja käynnistyslataimen lukituksen avaamiseen, BROM/EDL:ään tai laiteohjelmiston kirjoittamiseen.
:::

Lenovo Smart Clock 2 (`LenovoCD-24502F`, piirilevy `Helios`) on 4,0 tuuman pöytämallinen älykello, jossa on Android 10 Go -tehdasohjelmisto (`QP1A.190711.020`, `ro.config.low_ram=true`), 1 Gt RAM-muistia ja täysin 32-bittinen `armeabi-v7a`-käyttäjätila. Kotelossa ei ole ulkoista USB-porttia. USB-data kulkee takaosan jousikoskettimien kautta magneettiseen telakkaan. Tehdasohjelmisto `user/release-keys` ei sisällä `su`-komentoa. Profiili on tarkoitettu vain omistajan valmistelemaan käynnistyssovellus- tai kioskikäyttöön ilman root-oikeuksia.

|                         |                                                                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilin tunniste      | malli `lenovocd-24502f`                                                                                                                                                   |
| Järjestelmäpiiri        | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                          |
| Android                 | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                                  |
| Käyttäjätilan ABI       | Vain 32-bittinen `armeabi-v7a` (`ro.product.cpu.abilist64` on tyhjä)                                                                                                      |
| Näyttö                  | 480×800 WVGA, 4,0 tuumaa, `ro.sf.lcd_density=240`                                                                                                                         |
| RAM                     | 1 Gt (`low_ram`)                                                                                                                                                          |
| Root-oikeudet           | Ei (`su_form: none`, `app_can_su: false`)                                                                                                                                 |
| Anturit                 | Androidin ympäristön valo ja läheisyys kahdesta vaihtoehtoisesta lähteestä (`stk3x1x` / `ltr559`) sekä kiihtyvyysanturi napautusta ja torkkua varten (`mc3416` / `da213`) |
| Fyysiset säätimet       | Äänenvoimakkuus ylös ja alas sekä takana matalalla tasolla aktiivinen mikrofonin mykistyksen liukukytkin (`KEY_MICMUTE`, näppäinkoodi 248)                                |
| Kamera, releet ja radio | Ei etukameraa (`camera: false`), sisäänrakennettuja releitä eikä Zigbee- tai Thread-radiota                                                                               |
| Näytön sammutus         | `brightness-zero` (varovainen oletusasetus. Android 10 Go -tehdasohjelmisto tukee myös Androidin tavallista lepotilaa)                                                    |

<a id="memory-webview-and-tls-trust"></a>

## Muisti, WebView ja TLS-luottamus

Yhden gigatavun RAM-muistin ja Android 10 Go:n muistirajoitusten vuoksi raskaat Home Assistant -kojelaudat tai WebView’n ja kameravirran samanaikainen käyttö voivat saada Androidin lopettamaan prosesseja muistin loppuessa. Käytä yksinkertaista kojelautaa, esimerkiksi yöpöytäkelloa tai 480×800-näytölle sopivia tiiviitä ruutukortteja.

Kaikkiin APK:ihin, sisäänrakennetun renderöijän paketteihin ja alustakohtaisiin apuohjelmiin tarvitaan `armeabi-v7a`-binäärit, koska 64-bittisiä `arm64-v8a`-binäärejä ei voi ajaa. Tehtaan AOSP `com.android.webview` API 29:llä on vanhentunut. Juurivarmennevarastossa on `ISRG Root X1` (`6187b673.0`), mutta `ISRG Root X2` (`8794b4e3.0`) puuttuu. Päivitä `com.android.webview` uudempaan `armeabi-v7a`-versioon (vältä vanhoja Bromite-versioita, joissa on käänteisen välityspalvelimen käyttöön liittyviä virheitä) tai käytä sisäänrakennettua `armeabi-v7a`-renderöijää.

<a id="vendor-packages"></a>

## Valmistajan paketit

Kun omistaja on valinnut Panel Assistantin käynnistyssovellukseksi, seuraavat tehdaspaketit voi turvallisesti poistaa käytöstä tai niiden toimintaa voi rajoittaa:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-vastaanotin)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` ja `AsseccoryOTA` (telakan OTA-päivitykset)

Säilytä `com.google.oem` käytössä, ellet ole varmistanut, ettei kyseinen laite tarvitse sitä.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

Noudata [yhteisöluettelon ohjeita](/fi/reference/profiles/community/) ja tuo ja tarkista `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (Panel Assistant 1.1). Ota profiili käyttöön, kun joku voi nähdä kellon ja koskettaa sitä. Uudelleenkäynnistyksen jälkeen:

1. Tarkista, että profiilisivulla näkyy aktiivisena `Unofficial Lenovo Smart Clock 2 (CD-24502F)` ja ettei sovellus ole palannut Generic-profiiliin.
2. Kokeile näytön himmennystä, sammutusta ja herätystä sekä paneelin käyttöliittymästä että Home Assistantista.
3. Tarkista, että ympäristön valo- ja läheisyyslukemat reagoivat ympäristön muutoksiin. Kokeile myös äänenvoimakkuuspainikkeita ja takaosan mikrofonin mykistyksen liukukytkintä.
4. Kokeile <span lang="en">**Rollback**</span>-palautusta ennen profiilin valvomatonta käyttöä.
