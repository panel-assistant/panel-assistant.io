---
title: JBL Link View (opal)
description: Detalii de hardware și configurare pentru profilul comunitar disponibil numai prin import, pentru unități JBL Link View (opal) pregătite de proprietar și cu Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Acest profil comunitar, disponibil numai prin import, provine din analiza statică a firmware-ului de pe unități JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) pregătite de proprietar. Proiectul nu îl include în aplicație, nu îl selectează automat și nu l-a validat pe hardware. Panel Assistant nu oferă instrumente de deblocare a bootloaderului, de EDL sau de scriere a firmware-ului.
:::

JBL Link View (`opal`) este un ecran inteligent de masă de 8,0 inchi, cu două difuzoare stereo de 10 W și cameră frontală de 5 MP, aflată în spatele unui obturator fizic glisant. Rulează Android Things 8.1.0 (`OIMK.211005.001`) pe Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), cu spațiu utilizator exclusiv `armeabi-v7a` pe 32 de biți.

| Caracteristică             | Detalii                                                                                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificatorii profilului | model `iot_msm8x53_som`, dispozitiv `msm8x53_som` și `ro.oem.product.brand` cu valoarea `jbl`                                                                    |
| SoC                        | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), opt nuclee Cortex-A53                                                                                           |
| Android                    | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                 |
| ABI în spațiul utilizator  | Exclusiv `armeabi-v7a` pe 32 de biți (`ro.product.cpu.abilist64` este gol)                                                                                       |
| Ecran                      | MIPI-DSI 800×1280 în orientare peisaj, 8,0 inchi, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                     |
| Root                       | Nu este necesar (`su_form: none`, `app_can_su: false`)                                                                                                           |
| Senzori                    | Senzor de lumină ambientală Android (`TYPE_LIGHT`) prin `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                      |
| Cameră și sunet            | Cameră frontală de 5 MP cu obturator în ramă, două microfoane digitale și două difuzoare stereo de 10 W (captura nu este declarată până la testarea pe hardware) |
| Relee și radiouri          | Fără relee integrate și fără radio Zigbee sau Thread                                                                                                             |
| Stingerea ecranului        | `brightness-zero` (luminozitate `0` și strat negru pe ecran complet, cu trezire la atingere)                                                                     |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Distingerea mărcii pe `iot_msm8x53_som`

JBL Link View folosește aceleași valori `ro.product.model=iot_msm8x53_som` și `ro.product.device=msm8x53_som` ca Lenovo Smart Display 8 și 10 (`amber` / `blueberry`). Pe lângă aceste două proprietăți, profilul cere `ro.oem.product.brand=JBL`, astfel încât să nu se potrivească niciodată pe un Lenovo Smart Display sau pe o placă `iot_msm8x53_som` fără marcă.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Particularitățile Android Things `OIMK` și pachetele de păstrat

- **Stingerea ecranului:** `OIMK.211005.001` respinge apelurile Android standard `PowerManager.goToSleep()` și `lockNow()`. Metoda `brightness-zero` setează luminozitatea de fundal la `0` și aplică un strat negru pe tot ecranul, cu trezire la atingere.
- **Păstrați `com.google.android.things.sparrow.oem`.** Pachetul conține driverul Android Things PIO din spațiul utilizator pentru măsurarea luminii ambientale și butoanele fizice. Nu îl dezactivați. Dezactivarea `sparrow.oem` oprește măsurarea luminii ambientale.
- **Amplificarea celor două microfoane digitale în `mixer_paths.xml`:** fișierul din fabrică `/system/etc/mixer_paths.xml` nu setează `DEC1 Volume` și `DEC2 Volume` pentru `speaker-dmic-endfire-TERT_MI2S_TX`. Captura rămâne la 0 dB, prea slabă pentru cuvântul de activare sau controlul vocal prin Assist. Pe sistemele `userdebug` pregătite de proprietar, adăugați `DEC1 Volume=108` și `DEC2 Volume=108` pentru o amplificare utilizabilă.
- **`tzdata` rămas la versiunea din 2021:** fișierul `/system/usr/share/zoneinfo/tzdata` din fabrică folosește regulile din 2021. În regiunile care au schimbat ulterior ora de vară, ora afișată poate devia cu o oră dacă proprietarul nu actualizează fișierul.

<a id="webview-and-tls-trust"></a>

## WebView și certificate TLS de încredere

Spațiul utilizator este exclusiv `armeabi-v7a` pe 32 de biți, iar `config_webview_packages.xml` permite doar `com.android.webview` pe API 27. Pachetul AOSP `com.android.webview` din fabrică este învechit. Depozitul de certificate al sistemului include `ISRG Root X1` (`6187b673.0`), dar nu și `ISRG Root X2` (`8794b4e3.0`). Actualizați `com.android.webview` pentru `armeabi-v7a` și API 27, până la Chromium 138, sau folosiți motorul de randare integrat pentru `armeabi-v7a`.

<a id="first-activation"></a>

## Prima activare

Urmați [procedura din catalogul comunitar](/ro/reference/profiles/community/) ca să importați `docs/profiles/unofficial/community-jbl-link-view.yaml` (planificat pentru Panel Assistant 1.1). Validați și activați profilul când cineva poate vedea și atinge ecranul. După repornire:

1. Confirmați că pagina Profiluri afișează ca activ `Unofficial JBL Link View (opal)` și că aplicația nu a revenit la Generic.
2. Verificați reducerea luminozității, stingerea prin `brightness-zero` și trezirea la atingere, atât din interfața panoului, cât și din Home Assistant.
3. Confirmați că citirile senzorului urmăresc schimbările luminii ambientale și că `com.google.android.things.sparrow.oem` rămâne activat.
4. Încercați funcția <span lang="en">**Rollback**</span> (Revino la revizia anterioară) înainte de a folosi profilul fără supraveghere.
