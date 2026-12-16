---
title: Lenovo Smart Display 7, 8 și 10
description: Dovezi pentru profilurile comunitare din categoria separată, destinate unităților Lenovo Smart Display 7 (ivy), 8 (amber) și 10 (blueberry) pregătite de proprietar.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Aceste profiluri comunitare, disponibile numai prin import, provin din analiza statică a compilărilor `userdebug` Android Things 8.1 (`OIMK` / `OIMC`) pregătite de proprietar. Aparțin strict categoriei comunitare separate. Proiectul nu le include în aplicație, nu le selectează automat și nu le-a validat pe hardware. Panel Assistant nu oferă instrumente de deblocare a bootloaderului, de EDL sau de scriere a firmware-ului. Pregătirea, recuperarea și întreținerea ROM-ului rămân în afara domeniului proiectului.
:::

Ecranele inteligente Lenovo cu Android Things ale căror servicii cloud au fost oprite aparțin a două familii hardware: modelele de 8 și 10 inchi (`amber` și `blueberry`) cu Qualcomm Snapdragon 624 și modelul de 7 inchi (`ivy`) cu MediaTek MT8167S. Ambele familii au Android 8.1 (API 27) cu spațiu utilizator exclusiv `armeabi-v7a` pe 32 de biți și același comportament al perifericelor Android Things.

| Caracteristică             | Smart Display 8 (`amber`) și 10 (`blueberry`)                                                                                                                                                       | Smart Display 7 (`ivy`)                                                                                                                                                                          |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Fișier de profil           | `community-lenovo-smart-display-8-10.yaml` (planificat pentru Panel Assistant 1.1, în [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (planificat pentru Panel Assistant 1.1, în [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Numere de model            | `SD-8501F` (8 inchi), `SD-X701B` / `SD-X701F` (10 inchi), `SD-X501F` (M10 pentru Japonia, fără amplificator pentru difuzor)                                                                         | `CD-17302F` (7 inchi)                                                                                                                                                                            |
| Identificatorii profilului | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                                      | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, sau `oem_product_name: cd-17302f`, sau `model: cd-17302f`                                                                                        |
| SoC                        | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                      | MediaTek `MT8167S` (placă `mt8516`)                                                                                                                                                              |
| Android / ABI              | Android Things 8.1 (`OIMK`, API 27, `userdebug`); doar `armeabi-v7a`                                                                                                                                | Android Things 8.1 (`OIMC`, API 27, `userdebug`) sau `ivy-aosp81` comunitar; doar `armeabi-v7a`                                                                                                  |
| Ecran                      | 800×1280 (8,0 inchi, `amber`) sau 1200×1920 (10,1 inchi, `blueberry`)                                                                                                                               | 600×1024 (7,0 inchi, `ivy`)                                                                                                                                                                      |
| Lumină ambientală          | Android `TYPE_LIGHT` prin `com.google.android.things.sparrow.oem`                                                                                                                                   | VCNL4200 `TYPE_LIGHT` prin `com.google.android.things.sparrow.oem` (`OIMC`) sau driverul `ivy-aosp81`                                                                                            |
| Stingerea ecranului        | `brightness-zero` (iluminare de fundal la 0 și strat negru cu trezire la atingere)                                                                                                                  | `brightness-zero` pe `OIMC`; repaus Android standard disponibil pe `ivy-aosp81`                                                                                                                  |
| WebView / TLS              | Doar `com.android.webview` (`armeabi-v7a`, maximum Chromium 138) sau motorul de randare integrat; `ISRG Root X1` prezent, `ISRG Root X2` absent                                                     | Doar `com.android.webview` (`armeabi-v7a`, maximum Chromium 138) sau motorul de randare integrat; `ISRG Root X1` prezent, `ISRG Root X2` absent                                                  |

<a id="scope-and-owner-provisioned-boundary"></a>

## Domeniul profilurilor și pregătirea de către proprietar

Panel Assistant nu deblochează bootloadere, nu rulează încărcătoare EDL și nu scrie partiții de sistem. Aceste profiluri sunt aplicabile numai după ce proprietarul și-a pregătit deja dispozitivul cu un sistem Android Things 8.1 `userdebug` (`OIMK` / `OIMC`) sau cu sistemul comunitar AOSP complet (`ivy-aosp81`). Firmware-ul comercial blocat nu este acceptat.

<a id="screen-off-and-wake-behaviour"></a>

## Stingerea și trezirea ecranului

Pe buildurile Android Things `OIMK` și `OIMC`, `PowerManagerService` respinge toate cererile de repaus (`goToSleep()` și `lockNow()`). Oprirea alimentării panoului Himax MIPI-DSI pe `amber` și `blueberry` dezactivează și trezirea la atingere. De aceea, ambele profiluri comunitare folosesc `brightness-zero`. Luminozitatea `0` stinge complet iluminarea de fundal, în timp ce stratul negru pe tot ecranul păstrează atingerea activă pentru trezire. Proprietarii care rulează sistemul comunitar AOSP complet (`ivy-aosp81`) pe modelul de 7 inchi pot folosi repausul Android standard dacă preferă să schimbe metoda local.

<a id="keep-list-and-package-disable-recommendations"></a>

## Pachete de păstrat și recomandări de dezactivare

Ambele profiluri oferă opțiuni și recomandări pentru dezactivarea pachetelor Google și Android Things nefolosite, care țin de interfață și telemetrie, și păstrează serviciul producătorului pentru periferice:

- **Nu dezactivați niciodată `com.google.android.things.sparrow.oem`.** Pe Android Things `OIMK` și `OIMC`, `sparrow.oem` găzduiește driverul Android Things PIO din spațiul utilizator pentru senzorul de lumină ambientală, inclusiv VCNL4200 pe `ivy`, și butoanele fizice de volum. Dezactivarea lui oprește măsurarea luminii ambientale și funcționarea tastelor de volum. Pe `OIMK`, păstrați activ și `com.google.assistant.gallium.client.androidthingshost`.
- **Se pot dezactiva în siguranță pe `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` și `com.google.android.things.customcheckin`.
- **Se pot dezactiva în siguranță pe `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` și `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Detalii hardware și particularități cunoscute

- **Distingerea modelului `amber` de 8 inchi de `blueberry` de 10 inchi:** proprietarii rulează frecvent imaginea `OIMK` de 10 inchi `blueberry` pe dispozitivele `amber` de 8 inchi. `ro.oem.product.model` raportează `Lenovo Smart Display 10` pe ambele modele când rulează acea imagine. Profilul cere `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` și `ro.oem.product.brand=Lenovo`, ca să excludă dispozitivele `iot_msm8x53_som` de altă marcă. Distinge ecranele de 8 și 10 inchi pe baza rezoluției fizice (`800×1280`, respectiv `1200×1920`).
- **Varianta M10 pentru Japonia fără difuzor:** `SD-X501F` (M10 pentru Japonia) combină placa `blueberry` cu un ecran de 8 inchi și nu are amplificator pentru difuzor. Redarea prin difuzor nu este disponibilă pe această variantă.
- **Amplificarea microfonului pe `amber` / `blueberry` (`mixer_paths.xml`):** fișierul din fabrică `/system/etc/mixer_paths.xml` nu setează `DEC1 Volume` și `DEC2 Volume` pentru `speaker-dmic-endfire-TERT_MI2S_TX`. Valoarea implicită de 0 dB este prea mică pentru cuvântul de activare sau captura vocală Assist. Proprietarii care doresc captură vocală pe builduri `userdebug` trebuie să adauge `DEC1 Volume=108` și `DEC2 Volume=108` în `/system/etc/mixer_paths.xml`.
- **Spațiu utilizator exclusiv `armeabi-v7a` pe 32 de biți și certificate TLS:** `ro.product.cpu.abilist64` este gol pe toate trei modelele, astfel că APK-urile și pachetele native `arm64-v8a` pe 64 de biți nu rulează. Pe Android 8.1 (API 27), actualizările WebView de sistem sunt limitate la builduri `armeabi-v7a` ale `com.android.webview` până la Chromium 138. Se poate folosi și motorul de randare integrat pentru `armeabi-v7a`. Depozitul de certificate al sistemului include `ISRG Root X1` (`6187b673.0`), dar nu și `ISRG Root X2` (`8794b4e3.0`). Proxy-urile inverse cu certificate Let's Encrypt trebuie să servească certificatul implicit cu lanț ancorat în `ISRG Root X1`.
- **Metoda de introducere și baza de date de fusuri orare:** pe unitățile `SD-X701B` de 10 inchi cu `OIMK`, tastatura Lenovo de pe ecran poate să nu apară. Folosiți o metodă de introducere alternativă sau configurați Wi-Fi prin ADB. Buildurile din fabrică `OIMK` (2021) și `OIMC` (2019) au fișiere `/system/usr/share/zoneinfo/tzdata` rămase la versiunile vechi. Ora afișată poate devia cu o oră la schimbarea orei de vară dacă proprietarul nu actualizează fișierul.

<a id="first-activation"></a>

## Prima activare

Urmați [procedura din catalogul comunitar](/ro/reference/profiles/community/) ca să importați `community-lenovo-smart-display-8-10.yaml` sau `community-lenovo-smart-display-7.yaml` din [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), planificate pentru Panel Assistant 1.1. Confirmați că previzualizarea corespunde caracteristicilor dispozitivului și activați profilul când puteți vedea și atinge panoul.
