---
title: Lenovo Smart Display 7, 8 ja 10
description: Yhteisöprofiilit omistajien valmistelemille Lenovo Smart Display -malleille 7 (ivy), 8 (amber) ja 10 (blueberry).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Nämä profiilit toimivat vain näytöissä, joihin omistaja on jo asentanut Android Things 8.1:n `userdebug`-koonnin. Lukittua tehdasohjelmistoa ei tueta, eikä kumpikaan profiili sovi siihen. Panel Assistant ei avaa näiden näyttöjen lukitusta eikä kirjoita niihin laiteohjelmistoa.

Profiilit perustuvat laiteohjelmiston analyysiin, eikä niitä ole testattu oikeilla laitteilla. Paneelisovellus ei koskaan valitse niitä automaattisesti.

<a id="import-the-profile"></a>

## Profiilin tuonti

Molemmat profiilit vaativat Panel Assistant 1.1:n.

1. Vertaa paneelisi laitetietoja alla olevan taulukon riviin **Kaikkien tietojen on täsmättävä**. Kirjainkoolla ei ole väliä. Vaiheen 3 **Tarkista**-painike ei tarkista näitä tietoja.

   [Yhteisösivulla](/fi/reference/profiles/community/#trying-a-community-profile-safely) kerrotaan, mistä löydät tärkeimmät tiedot. Saat arvon `oem_product_name` komennolla `adb shell getprop ro.oem.product.name`.

2. Lataa mallisi tiedosto hakemistosta [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Tuo tiedosto [yhteisöprofiilin tuontiohjeiden](/fi/reference/profiles/community/#trying-a-community-profile-safely) mukaan.
4. Ota profiili käyttöön vain, kun näet paneelin ja voit koskettaa sitä.

<a id="models-and-match-rules"></a>

## Mallit ja tunnistussäännöt

|                                 | Smart Display 8 (`amber`) ja 10 (`blueberry`)                                                                                                                                                                             | Smart Display 7 (`ivy`)                                                                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilitiedosto                | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                                | `community-lenovo-smart-display-7.yaml`                                                                                                                         |
| Mallinumerot                    | `SD-8501F` (8 tuumaa), `SD-X701B` / `SD-X701F` (10 tuumaa)                                                                                                                                                                | `CD-17302F` (7 tuumaa)                                                                                                                                          |
| Kaikkien tietojen on täsmättävä | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` tai `sd-x701f` + `build_display` alkaa merkkijonolla `oimk` + `build_type: userdebug` tai `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` alkaa merkkijonolla `oimc` + `build_type: userdebug` tai `eng` |
| Järjestelmäpiiri                | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                            | MediaTek `MT8167S` (`mt8516`-piirilevy)                                                                                                                         |
| Android                         | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                       | Android Things 8.1 (`OIMC`, API 27)                                                                                                                             |
| Näyttö                          | 800×1280 (8,0 tuumaa) tai 1200×1920 (10,1 tuumaa)                                                                                                                                                                         | 600×1024 (7,0 tuumaa)                                                                                                                                           |

Kaikissa kolmessa mallissa:

- **Sovellukset:** vain 32-bittinen `armeabi-v7a`.
- **Valoanturi:** `TYPE_LIGHT` paketin `com.google.android.things.sparrow.oem` kautta (7 tuuman mallissa VCNL4200).
- **Näytön sammutus:** laiteohjelmisto estää tavallisen lepotilan, joten profiili käyttää `brightness-zero`-menetelmää. Taustavalo pimenee kokonaan. Herätä näyttö napauttamalla sitä. Jos katkaiset sen sijaan näytöstä virran 8 ja 10 tuuman malleissa, myös kosketusherätys poistuu käytöstä.
- **WebView:** vain `com.android.webview`, enintään Chromium 138.

8 tuuman laite voi ilmoittaa nimekseen `Lenovo Smart Display 10`. Sama profiili kattaa molemmat koot.

Profiilit eivät sovi kahteen versioon:

- **Japanin M10 (`SD-X501F`):** ei voi toistaa ääntä kaiuttimen kautta.
- **Smart Display 7, jossa on `ivy-aosp81`:** tarvitset profiilista oman kopion. Muokkaa sen tunnistussääntöjä, näytön sammutustapaa, pakettisuosituksia ja WebView-versiorajaa tähän koontiin sopiviksi. Tämä koonti tukee Androidin tavallista lepotilaa.

<a id="packages-you-can-disable"></a>

## Paketit, jotka voit poistaa käytöstä

Älä koskaan poista pakettia `com.google.android.things.sparrow.oem` käytöstä. Ilman sitä valoanturi ja äänenvoimakkuuspainikkeet lakkaavat toimimasta. Pidä 8 ja 10 tuuman malleissa käytössä myös `com.google.assistant.gallium.client.androidthingshost`.

Seuraavat paketit voi poistaa turvallisesti käytöstä kaikissa kolmessa mallissa:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Seuraavat paketit voi poistaa turvallisesti käytöstä vain tietyissä malleissa:

- **Smart Display 8 ja 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` ja `com.google.assistant.core`

<a id="known-problems"></a>

## Tunnetut ongelmat

- **Vanha WebView:** [päivitä WebView](/fi/hardware/guides/update-the-webview/). Myös sovelluksen sisäänrakennettu renderöijä käyttää sitä. Oppaassa ei ole näille näytöille toimivaksi vahvistettua koontia.
- **Let's Encrypt -varmenteet:** järjestelmästä puuttuu `ISRG Root X2`. Käänteisen välityspalvelimen tulisi lähettää oletusvarmenne, jonka ketju päättyy `ISRG Root X1` -juurivarmenteeseen.
- **Mikrofonin ääni on liian hiljainen puheohjaukseen 8 ja 10 tuuman malleissa:** muokkaa tiedostoa `/system/etc/mixer_paths.xml`. Lisää reitille `speaker-dmic-endfire-TERT_MI2S_TX` arvot `DEC1 Volume=108` ja `DEC2 Volume=108`.
- **Näyttönäppäimistö ei avaudu:** Lenovon näppäimistö ei välttämättä avaudu 10 tuuman `SD-X701B`-mallissa, jossa on `OIMK`-koonti. Käytä toista näppäimistösovellusta tai määritä Wi-Fi ADB:n kautta.
- **Kello näyttää tunnin liikaa tai liian vähän:** kesäaika voi olla väärin, kunnes päivität tiedoston `/system/usr/share/zoneinfo/tzdata`.
