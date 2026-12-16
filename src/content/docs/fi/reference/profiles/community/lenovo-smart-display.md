---
title: Lenovo Smart Display 7, 8 ja 10
description: Havainnot omistajan valmistelemien Lenovo Smart Display 7 (ivy)-, 8 (amber)- ja 10 (blueberry) -laitteiden erillisistä yhteisöprofiileista.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Nämä käsin tuotavat yhteisöprofiilit perustuvat omistajien valmistelemien Android Things 8.1:n `userdebug`-koontien (`OIMK` / `OIMC`) laiteohjelmiston staattiseen analyysiin. Ne ovat erillisiä yhteisöprofiileja. Niitä ei toimiteta sovelluksen mukana, niitä ei valita automaattisesti eikä projekti ole varmentanut niitä oikeilla laitteilla. Panel Assistant ei tarjoa työkaluja käynnistyslataimen lukituksen avaamiseen, EDL:ään eikä laiteohjelmiston kirjoittamiseen. Laitteen valmistelu, palautus ja ROMin ylläpito eivät kuulu projektin piiriin.
:::

Lenovon Android Things -älynäytöt, joiden pilvipalvelu on lopetettu, jakautuvat kahteen laiteperheeseen. Molemmissa on kokonaan 32-bittinen `armeabi-v7a`-käyttäjätila ja Android 8.1 (API 27). Liitettyä laitteistoa ohjataan Android Thingsillä. 8 ja 10 tuuman malleissa (`amber` ja `blueberry`) on Qualcomm Snapdragon 624 ja 7 tuuman mallissa (`ivy`) MediaTek MT8167S.

|                    | Smart Display 8 (`amber`) ja 10 (`blueberry`)                                                                                                                                             | Smart Display 7 (`ivy`)                                                                                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilitiedosto   | `community-lenovo-smart-display-8-10.yaml` (Panel Assistant 1.1:n hakemisto [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (Panel Assistant 1.1:n hakemisto [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Mallinumerot       | `SD-8501F` (8 tuumaa), `SD-X701B` / `SD-X701F` (10 tuumaa), `SD-X501F` (Japanin M10, ei kaiutinvahvistinta)                                                                               | `CD-17302F` (7 tuumaa)                                                                                                                                                                 |
| Profiilin tunniste | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                            | `model: iot_mt8167s_xl` + `device: mt8167s_xl` tai `oem_product_name: cd-17302f` tai `model: cd-17302f`                                                                                |
| Järjestelmäpiiri   | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                            | MediaTek `MT8167S` (`mt8516`-piirilevy)                                                                                                                                                |
| Android ja ABI     | Android Things 8.1 (`OIMK`, API 27, `userdebug`), vain `armeabi-v7a`                                                                                                                      | Android Things 8.1 (`OIMC`, API 27, `userdebug`) tai yhteisön `ivy-aosp81`, vain `armeabi-v7a`                                                                                         |
| Näyttö             | 800×1280 (8,0 tuumaa, `amber`) tai 1200×1920 (10,1 tuumaa, `blueberry`)                                                                                                                   | 600×1024 (7,0 tuumaa, `ivy`)                                                                                                                                                           |
| Ympäristön valo    | Androidin `TYPE_LIGHT` paketin `com.google.android.things.sparrow.oem` kautta                                                                                                             | VCNL4200:n `TYPE_LIGHT` paketin `com.google.android.things.sparrow.oem` (`OIMC`) tai `ivy-aosp81`-ajurin kautta                                                                        |
| Näytön sammutus    | `brightness-zero` (taustavalo 0 ja musta peite, joka sallii herätyksen koskettamalla)                                                                                                     | `brightness-zero` `OIMC`:ssä. Androidin tavallinen lepotila on käytettävissä `ivy-aosp81`:ssä                                                                                          |
| WebView ja TLS     | Vain `com.android.webview` (`armeabi-v7a`, enintään Chromium 138) tai sisäänrakennettu renderöijä. Sisältää `ISRG Root X1` -varmenteen, `ISRG Root X2` puuttuu                            | Vain `com.android.webview` (`armeabi-v7a`, enintään Chromium 138) tai sisäänrakennettu renderöijä. Sisältää `ISRG Root X1` -varmenteen, `ISRG Root X2` puuttuu                         |

<a id="scope-and-owner-provisioned-boundary"></a>

## Soveltamisala ja omistajan tekemä valmistelu

Panel Assistant ei avaa käynnistyslataimen lukitusta, aja EDL-lataimia eikä kirjoita järjestelmäosioita. Profiilit koskevat vain laitteita, jotka omistaja on jo valmistellut Android Things 8.1:n `userdebug`-koonnilla (`OIMK` / `OIMC`) tai yhteisön täydellä AOSP-järjestelmällä (`ivy-aosp81`). Lukittua tehdasohjelmistoa ei tueta.

<a id="screen-off-and-wake-behaviour"></a>

## Näytön sammutus ja herätys

Android Thingsin `OIMK`- ja `OIMC`-koonneissa `PowerManagerService` hylkää kaikki tavalliset lepotilapyynnöt (`goToSleep()` ja `lockNow()`). `amber`- ja `blueberry`-mallien Himax MIPI-DSI -näyttö ei myöskään herää koskettamalla, jos paneelilta katkaistaan virta. Siksi molemmat yhteisöprofiilit käyttävät `brightness-zero`-menetelmää. Taustavalo pimenee kokonaan kirkkaudella `0`. Koko näytön musta peite pitää kosketustapahtumat käytössä, joten näyttö herää kosketuksesta. 7 tuuman mallissa, jossa on yhteisön täysi AOSP (`ivy-aosp81`), omistaja voi halutessaan vaihtaa paikallisesti Androidin tavalliseen lepotilaan.

<a id="keep-list-and-package-disable-recommendations"></a>

## Säilytettävät ja käytöstä poistettavat paketit

Molemmissa profiileissa on valinnaisia ja suositeltuja käytöstä poistoja käyttämättömille Googlen ja Android Thingsin käyttöliittymä- ja telemetriapaketeille. Valmistajan laitteistotaustapalvelu pidetään käytössä.

- **Älä koskaan poista pakettia `com.google.android.things.sparrow.oem` käytöstä.** Android Thingsin `OIMK`- ja `OIMC`-koonneissa `sparrow.oem` sisältää käyttäjätilan PIO-ajurin ympäristön valoanturille (mukaan lukien `ivy`-mallin VCNL4200) ja fyysisille äänenvoimakkuuspainikkeille. Paketin poistaminen käytöstä katkaisee valon mittauksen ja äänenvoimakkuuspainikkeiden toiminnan. Säilytä `OIMK`:ssa myös `com.google.assistant.gallium.client.androidthingshost`.
- **Voi poistaa käytöstä `amber`- ja `blueberry`-malleissa (`OIMK`).** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` ja `com.google.android.things.customcheckin`.
- **Voi poistaa käytöstä `ivy`-mallissa (`OIMC`).** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` ja `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Laitteistohuomiot ja tunnetut erityispiirteet

- **8 tuuman (`amber`) ja 10 tuuman (`blueberry`) mallien erottaminen.** Omistajat käyttävät usein 10 tuuman `blueberry`-mallin `OIMK`-levykuvaa 8 tuuman `amber`-mallissa. Siksi `ro.oem.product.model` voi olla molemmissa `Lenovo Smart Display 10`. Profiili tarkistaa arvot `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` ja `ro.oem.product.brand=Lenovo`. Näin muiden valmistajien `iot_msm8x53_som`-laitteet jäävät pois. 8 ja 10 tuuman mallit erotetaan näytön fyysisen tarkkuuden mukaan (`800×1280` tai `1200×1920`).
- **Japanin M10-mallin kaiuttimesta ei kuulu ääntä.** `SD-X501F` (Japanin M10) yhdistää `blueberry`-piirilevyn 8 tuuman näyttöön, ja siitä puuttuu kaiutinvahvistin. Tämän malliversion kaiutin ei voi toistaa ääntä.
- **Mikrofonin vahvistus `amber`- ja `blueberry`-malleissa (`mixer_paths.xml`).** Tehtaan tiedostosta `/system/etc/mixer_paths.xml` puuttuvat `DEC1 Volume` ja `DEC2 Volume` reitille `speaker-dmic-endfire-TERT_MI2S_TX`. Oletusvahvistus 0 dB on liian matala aktivointisanalle ja Assistin puheentallennukselle. Omistajan on puheen tallennusta varten lisättävä `userdebug`-koonnin tiedostoon `/system/etc/mixer_paths.xml` arvot `DEC1 Volume=108` ja `DEC2 Volume=108`.
- **Täysin 32-bittinen `armeabi-v7a`-käyttäjätila ja TLS-luottamus.** Kaikissa kolmessa mallissa `ro.product.cpu.abilist64` on tyhjä, joten 64-bittiset `arm64-v8a`-APK:t ja alustakohtaiset paketit eivät toimi. Android 8.1:n (API 27) System WebView voidaan päivittää vain `armeabi-v7a`-version `com.android.webview`-pakettiin, enintään Chromium 138:aan. Voit myös käyttää sisäänrakennettua `armeabi-v7a`-renderöijää. Juurivarmennevarastossa on `ISRG Root X1` (`6187b673.0`), mutta `ISRG Root X2` (`8794b4e3.0`) puuttuu. Määritä siksi Let's Encrypt -varmennetta käyttävä käänteinen välityspalvelin lähettämään oletusvarmenne, jonka ketju päättyy `ISRG Root X1` -juureen.
- **Näyttönäppäimistö ja aikavyöhyketietokanta.** 10 tuuman `SD-X701B`:ssä `OIMK`-koonnilla Lenovon näyttönäppäimistö ei välttämättä avaudu. Käytä vaihtoehtoista IME:tä tai määritä Wi-Fi ADB:n kautta. Tehdasversioiden `OIMK` (2021) ja `OIMC` (2019) `/system/usr/share/zoneinfo/tzdata`-tiedostot ovat vanhentuneet. Kesäaikana aika voi poiketa tunnilla, ellei omistaja päivitä tiedostoja.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

Noudata [yhteisöluettelon ohjeita](/fi/reference/profiles/community/) ja tuo `community-lenovo-smart-display-8-10.yaml` tai `community-lenovo-smart-display-7.yaml` hakemistosta [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (saatavilla Panel Assistant 1.1:ssä). Tarkista, että esikatselu vastaa laitteesi tietoja, ja ota profiili käyttöön, kun voit nähdä paneelin ja koskettaa sitä.
