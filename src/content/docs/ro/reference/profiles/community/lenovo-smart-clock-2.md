---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Detalii de hardware și configurare pentru profilul comunitar disponibil numai prin import, pentru Lenovo Smart Clock 2 (CD-24502F, Helios) cu Android 10 Go din fabrică.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Acest profil comunitar, disponibil numai prin import, provine din analiza statică a firmware-ului din fabrică pentru Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Proiectul nu îl include în aplicație, nu îl selectează automat și nu l-a validat pe hardware. Panel Assistant nu oferă instrumente de deblocare a bootloaderului, de BROM/EDL sau de scriere a firmware-ului.
:::

Lenovo Smart Clock 2 (`LenovoCD-24502F`, placa `Helios`) este un ceas inteligent de masă de 4,0 inchi. Rulează Android 10 Go din fabrică (`QP1A.190711.020`, `ro.config.low_ram=true`), cu 1 GB RAM și spațiu utilizator exclusiv `armeabi-v7a` pe 32 de biți. Carcasa nu are port USB accesibil, întrucât liniile de date USB sunt conectate la contactele cu arc ale dockului magnetic din spate. Firmware-ul `user/release-keys` din fabrică nu oferă `su`. Profilul este destinat unei configurații cu lansator și mod chioșc, exclusiv fără root și pregătite de proprietar.

| Caracteristică             | Detalii                                                                                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificatorul profilului | model `lenovocd-24502f`                                                                                                                                              |
| SoC                        | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                     |
| Android                    | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                             |
| ABI în spațiul utilizator  | Exclusiv `armeabi-v7a` pe 32 de biți (`ro.product.cpu.abilist64` este gol)                                                                                           |
| Ecran                      | 480×800 WVGA, 4,0 inchi, `ro.sf.lcd_density=240`                                                                                                                     |
| RAM                        | 1 GB (`low_ram`)                                                                                                                                                     |
| Root                       | Fără root (`su_form: none`, `app_can_su: false`)                                                                                                                     |
| Senzori                    | Lumină ambientală și proximitate Android din două surse posibile (`stk3x1x` / `ltr559`), plus accelerometru pentru atingere și amânarea alarmei (`mc3416` / `da213`) |
| Comenzi fizice             | Volum mai tare, volum mai încet și comutator glisant pentru dezactivarea microfonului în spate, activ la nivel jos (`KEY_MICMUTE`, cod de tastă 248)                 |
| Cameră, relee și radiouri  | Fără cameră frontală (`camera: false`), relee integrate sau radio Zigbee ori Thread                                                                                  |
| Stingerea ecranului        | `brightness-zero` (opțiunea implicită conservatoare; Android 10 Go din fabrică acceptă și modul de repaus Android standard)                                          |

<a id="memory-webview-and-tls-trust"></a>

## Memorie, WebView și certificate TLS de încredere

Cu 1 GB RAM și restricțiile Android 10 Go pentru memorie redusă, tablourile de bord Home Assistant complexe sau rularea simultană a WebView și a unui flux video de la o cameră pot forța oprirea proceselor din lipsă de memorie. Folosiți tablouri de bord ușoare, de exemplu un ceas de noptieră sau carduri compacte, dimensionate pentru ecranul 480×800.

Toate APK-urile, pachetele motorului de randare integrat și utilitarele native trebuie să ofere binare `armeabi-v7a`. Binarele `arm64-v8a` pe 64 de biți nu pot rula. Pachetul AOSP `com.android.webview` din fabrică pe API 29 este învechit. Depozitul de certificate al sistemului include `ISRG Root X1` (`6187b673.0`), dar nu și `ISRG Root X2` (`8794b4e3.0`). Actualizați `com.android.webview` pentru `armeabi-v7a`, evitând buildurile Bromite vechi cu regresii la proxy-urile inverse, sau folosiți motorul de randare integrat pentru `armeabi-v7a`.

<a id="vendor-packages"></a>

## Pachetele producătorului

Când proprietarul selectează Panel Assistant drept lansator, următoarele pachete din fabrică pot fi dezactivate sau limitate în siguranță:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (receptor Cast)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` și `AsseccoryOTA` (actualizarea OTA a dockului)

Păstrați `com.google.oem` activat, cu excepția cazului în care ați verificat că dispozitivul țintă nu îl folosește.

<a id="first-activation"></a>

## Prima activare

Urmați [procedura din catalogul comunitar](/ro/reference/profiles/community/) ca să importați `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (planificat pentru Panel Assistant 1.1). Validați și activați profilul când cineva poate vedea și atinge ceasul. După repornire:

1. Confirmați că pagina Profiluri afișează ca activ `Unofficial Lenovo Smart Clock 2 (CD-24502F)` și că aplicația nu a revenit la Generic.
2. Verificați reducerea luminozității, stingerea și trezirea ecranului atât din interfața panoului, cât și din Home Assistant.
3. Verificați dacă valorile pentru lumina ambientală și proximitate răspund la schimbările reale și testați tastele de volum și comutatorul de dezactivare a microfonului din spate.
4. Încercați funcția <span lang="en">**Rollback**</span> (Revino la revizia anterioară) înainte de a folosi profilul fără supraveghere.
