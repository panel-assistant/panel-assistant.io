---
title: JBL Link View (opal)
description: Laitteisto- ja käyttöönottohuomiot käsin tuotavalle yhteisöprofiilille omistajan valmistelemassa JBL Link View’ssa (opal), jossa on Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Tämä vain tuontiin tarkoitettu yhteisöprofiili perustuu omistajan valmisteleman JBL Link View’n (`opal`, Android Things 8.1.0 `OIMK.211005.001`) laiteohjelmiston staattiseen analyysiin. Profiilia ei toimiteta sovelluksen mukana, sitä ei valita automaattisesti eikä projekti ole varmentanut sitä oikealla laitteella. Panel Assistant ei tarjoa työkaluja käynnistyslataimen lukituksen avaamiseen, EDL:ään tai laiteohjelmiston kirjoittamiseen.
:::

JBL Link View (`opal`) on 8,0 tuuman pöytämallinen älynäyttö, jossa on kaksi 10 W:n stereokaiutinta ja etupuolella 5 MP:n kamera fyysisen liukusulkimen takana. Se käyttää Android Things 8.1.0:aa (`OIMK.211005.001`) Qualcomm Snapdragon 624:llä (`APQ8053`/`MSM8953`). Käyttäjätila on kokonaan 32-bittinen `armeabi-v7a`.

|                    |                                                                                                                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilin tunniste | malli `iot_msm8x53_som`, laite `msm8x53_som` ja `ro.oem.product.brand` `jbl`                                                                                                            |
| Järjestelmäpiiri   | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), kahdeksan Cortex-A53-ydintä                                                                                                            |
| Android            | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                        |
| Käyttäjätilan ABI  | Vain 32-bittinen `armeabi-v7a` (`ro.product.cpu.abilist64` on tyhjä)                                                                                                                    |
| Näyttö             | 800×1280 MIPI-DSI vaaka-asennossa, 8,0 tuumaa, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                               |
| Root-oikeudet      | Ei tarvita (`su_form: none`, `app_can_su: false`)                                                                                                                                       |
| Anturit            | Androidin ympäristön valo (`TYPE_LIGHT`) ominaisuuden `ro.hardware.sensors=iot` kautta (`com.google.android.things.sparrow.oem`)                                                        |
| Kamera ja ääni     | 5 MP:n etukamera, jossa on kehykseen asennettu fyysinen suljin, kaksi digitaalista mikrofonia (DMIC) ja kaksi 10 W:n stereokaiutinta. Profiili ei ilmoita tallennusta ennen laitetestiä |
| Releet ja radio    | Ei sisäänrakennettuja releitä eikä Zigbee- tai Thread-radiota                                                                                                                           |
| Näytön sammutus    | `brightness-zero` (kirkkaus `0` ja koko näytön musta peite, joka sallii herätyksen koskettamalla)                                                                                       |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Valmistajan erottelu `iot_msm8x53_som`-laitteissa

JBL Link View’ssa on sama `ro.product.model=iot_msm8x53_som` ja `ro.product.device=msm8x53_som` kuin Lenovo Smart Display 8:ssa ja 10:ssä (`amber` / `blueberry`). Profiili vaatii myös arvon `ro.oem.product.brand=JBL`, joten se ei voi täsmätä Lenovo Smart Displayhin tai merkitsemättömään `iot_msm8x53_som`-piirilevyyn.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Android Things `OIMK`: erityispiirteet ja säilytettävät paketit

- **Näytön sammutus.** `OIMK.211005.001` hylkää tavalliset Androidin kutsut `PowerManager.goToSleep()` ja `lockNow()`. Näyttö sammutetaan asettamalla taustavalo arvoon `0` ja näyttämällä koko näytön musta peite, joka sallii herätyksen koskettamalla (`brightness-zero`).
- **Säilytä `com.google.android.things.sparrow.oem` (`sparrow.oem`).** Se sisältää Android Thingsin käyttäjätilan PIO-ajurin ympäristön valoanturille ja fyysisille painikkeille. Älä koskaan poista pakettia käytöstä, sillä silloin valoanturi lakkaa toimimasta.
- **Kaksoismikrofonin vahvistus tiedostossa `mixer_paths.xml`.** Tehtaan tiedostosta `/system/etc/mixer_paths.xml` puuttuvat `DEC1 Volume` ja `DEC2 Volume` reitille `speaker-dmic-endfire-TERT_MI2S_TX`. Tallennuksen 0 dB:n vahvistus on liian matala aktivointisanalle ja Assist-puheohjaukselle. Lisää omistajan valmistelemassa `userdebug`-asennuksessa `DEC1 Volume=108` ja `DEC2 Volume=108`, jotta äänitaso riittää.
- **Vuoden 2021 `tzdata`.** Tehtaan tiedosto `/system/usr/share/zoneinfo/tzdata` käyttää vuoden 2021 sääntöjä. Alueilla, joissa kesäaikaa on muutettu sen jälkeen, kello voi poiketa tunnilla, ellei omistaja päivitä tiedostoa.

<a id="webview-and-tls-trust"></a>

## WebView ja TLS-luottamus

Käyttäjätila on täysin 32-bittinen `armeabi-v7a`, ja `config_webview_packages.xml` sallii API 27:llä vain `com.android.webview`-paketin. Tehtaan AOSP `com.android.webview` on vanhentunut. Juurivarmennevarastossa on `ISRG Root X1` (`6187b673.0`), mutta `ISRG Root X2` (`8794b4e3.0`) puuttuu. Päivitä `com.android.webview`-paketin API 27:lle sopivaan `armeabi-v7a`-versioon (enintään Chromium 138) tai käytä sisäänrakennettua `armeabi-v7a`-renderöijää.

<a id="first-activation"></a>

## Ensimmäinen käyttöönotto

Noudata [yhteisöluettelon ohjeita](/fi/reference/profiles/community/) ja tuo ja tarkista `docs/profiles/unofficial/community-jbl-link-view.yaml` (Panel Assistant 1.1). Ota profiili käyttöön, kun joku voi nähdä näytön ja koskettaa sitä. Uudelleenkäynnistyksen jälkeen:

1. Tarkista, että profiilisivulla näkyy aktiivisena `Unofficial JBL Link View (opal)` ja ettei sovellus ole palannut Generic-profiiliin.
2. Kokeile himmennystä, sammutusta `brightness-zero`-menetelmällä ja herätystä koskettamalla sekä paneelin käyttöliittymästä että Home Assistantista.
3. Varmista, että ympäristön valon lukema muuttuu valaistuksen muuttuessa ja että `com.google.android.things.sparrow.oem` on edelleen käytössä.
4. Kokeile <span lang="en">**Rollback**</span>-palautusta ennen profiilin valvomatonta käyttöä.
