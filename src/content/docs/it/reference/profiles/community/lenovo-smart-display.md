---
title: Lenovo Smart Display 7, 8 e 10
description: Note sulle evidenze per i profili separati della comunità relativi alle unità Lenovo Smart Display 7 (ivy), 8 (amber) e 10 (blueberry) predisposte dal proprietario.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Questi profili della comunità, disponibili solo tramite importazione, derivano dall’analisi statica di firmware Android Things 8.1 (`OIMK` / `OIMC`) con build `userdebug` predisposte dal proprietario. Appartengono esclusivamente al catalogo separato della comunità. Il progetto non li include, non li seleziona automaticamente e non li ha verificati su hardware reale. Panel Assistant non include strumenti di sblocco del bootloader, EDL o flashing. La preparazione, il recupero e la manutenzione della ROM esulano dall’ambito del progetto.
:::

Gli smart display Lenovo con Android Things per i quali il servizio cloud è terminato si dividono in due famiglie hardware. Condividono lo spazio utente Android 8.1 (API 27) esclusivamente `armeabi-v7a` a 32 bit e il comportamento delle periferiche di Android Things. I modelli da 8 e 10 pollici (`amber` e `blueberry`) montano un Qualcomm Snapdragon 624, quello da 7 pollici (`ivy`) un MediaTek MT8167S.

|                                     | Smart Display 8 (`amber`) e 10 (`blueberry`)                                                                                                                                         | Smart Display 7 (`ivy`)                                                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| File del profilo                    | `community-lenovo-smart-display-8-10.yaml` (in Panel Assistant 1.1, in [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (in Panel Assistant 1.1, in [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Numeri di modello                   | `SD-8501F` (8″), `SD-X701B` / `SD-X701F` (10″), `SD-X501F` (M10 giapponese, senza amplificatore per l’altoparlante)                                                                  | `CD-17302F` (7″)                                                                                                                                                                  |
| Impronta identificativa del profilo | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                       | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, oppure `oem_product_name: cd-17302f` o `model: cd-17302f`                                                                         |
| SoC                                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                       | MediaTek `MT8167S` (scheda `mt8516`)                                                                                                                                              |
| Android / ABI                       | Android Things 8.1 (`OIMK`, API 27, `userdebug`), solo `armeabi-v7a`                                                                                                                 | Android Things 8.1 (`OIMC`, API 27, `userdebug`) o `ivy-aosp81` della comunità, solo `armeabi-v7a`                                                                                |
| Display                             | 800×1280 (8,0″, `amber`) o 1200×1920 (10,1″, `blueberry`)                                                                                                                            | 600×1024 (7,0″, `ivy`)                                                                                                                                                            |
| Luce ambientale                     | `TYPE_LIGHT` di Android tramite `com.google.android.things.sparrow.oem`                                                                                                              | `TYPE_LIGHT` del VCNL4200 tramite `com.google.android.things.sparrow.oem` (`OIMC`) o il driver di `ivy-aosp81`                                                                    |
| Spegnimento dello schermo           | `brightness-zero` (retroilluminazione a 0 e overlay nero con riattivazione al tocco)                                                                                                 | `brightness-zero` su `OIMC`. Sospensione Android standard disponibile su `ivy-aosp81`                                                                                             |
| WebView / TLS                       | Solo `com.android.webview` (`armeabi-v7a`, fino a Chromium 138) o il motore di rendering integrato. Presente `ISRG Root X1`, assente `ISRG Root X2`                                  | Solo `com.android.webview` (`armeabi-v7a`, fino a Chromium 138) o il motore di rendering integrato. Presente `ISRG Root X1`, assente `ISRG Root X2`                               |

<a id="scope-and-owner-provisioned-boundary"></a>

## Ambito e preparazione a cura del proprietario

Panel Assistant non sblocca il bootloader, non esegue loader EDL e non scrive sulle partizioni di sistema. Questi profili si applicano solo se il proprietario ha già predisposto sul proprio hardware un sistema Android Things 8.1 `userdebug` (`OIMK` / `OIMC`) o l’AOSP completo della comunità (`ivy-aosp81`). Il firmware di fabbrica bloccato non è supportato.

<a id="screen-off-and-wake-behaviour"></a>

## Spegnimento e riattivazione dello schermo

Sulle build Android Things `OIMK` e `OIMC`, `PowerManagerService` rifiuta tutte le richieste di sospensione (`goToSleep()` e `lockNow()`). Togliere alimentazione al pannello Himax MIPI-DSI di `amber` e `blueberry` impedisce anche la riattivazione al tocco. Entrambi i profili della comunità usano quindi `brightness-zero`. Impostando la luminosità della retroilluminazione a `0`, lo schermo si oscura completamente e un overlay nero a schermo intero mantiene attivo il touch per consentire la riattivazione. I proprietari che usano l’AOSP completo della comunità (`ivy-aosp81`) sul modello da 7 pollici possono impostare localmente la sospensione Android standard.

<a id="keep-list-and-package-disable-recommendations"></a>

## Pacchetti da mantenere e da disattivare

Entrambi i profili includono voci facoltative e raccomandate per disattivare i pacchetti inutilizzati dell’interfaccia e di telemetria di Google e Android Things. Il servizio delle periferiche del produttore resta attivo.

- **Mantieni sempre `com.google.android.things.sparrow.oem`.** Sulle build Android Things `OIMK` e `OIMC`, `sparrow.oem` ospita il driver PIO di Android Things nello spazio utente per il sensore di luce ambientale, incluso VCNL4200 su `ivy`, e per i pulsanti fisici del volume. Se lo disattivi, il sensore e i pulsanti smettono di funzionare. Su `OIMK` mantieni attivo anche `com.google.assistant.gallium.client.androidthingshost`.
- **Disattivabili su `amber` / `blueberry` (`OIMK`)** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` e `com.google.android.things.customcheckin`.
- **Disattivabili su `ivy` (`OIMC`)** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` e `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Note hardware e particolarità note

- **Come distinguere il modello da 8 pollici (`amber`) da quello da 10 pollici (`blueberry`).** È comune usare l’immagine `OIMK` del modello `blueberry` da 10 pollici sulle unità `amber` da 8 pollici. Di conseguenza `ro.oem.product.model` mostra `Lenovo Smart Display 10` su entrambe. Il profilo richiede `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` e `ro.oem.product.brand=Lenovo` per escludere i dispositivi `iot_msm8x53_som` di altre marche. Distingue la geometria dei modelli da 8 e 10 pollici in base alla risoluzione fisica del display (`800×1280` o `1200×1920`).
- **Variante M10 giapponese senza riproduzione dall’altoparlante.** `SD-X501F` (M10 giapponese) combina la scheda `blueberry` con uno schermo da 8 pollici ed è privo dell’amplificatore per l’altoparlante.
- **Guadagno del microfono su `amber` / `blueberry` (`mixer_paths.xml`).** Il file di serie `/system/etc/mixer_paths.xml` non imposta `DEC1 Volume` e `DEC2 Volume` per `speaker-dmic-endfire-TERT_MI2S_TX`. Il valore predefinito di 0 dB è insufficiente per la parola di attivazione o l’acquisizione vocale di Assist. Per acquisire la voce nelle build `userdebug`, il proprietario deve aggiungere `DEC1 Volume=108` e `DEC2 Volume=108` in `/system/etc/mixer_paths.xml`.
- **Spazio utente solo `armeabi-v7a` a 32 bit e attendibilità TLS.** Su tutti e tre i modelli `ro.product.cpu.abilist64` è vuoto, quindi non si possono eseguire APK o pacchetti nativi `arm64-v8a` a 64 bit. Su Android 8.1 (API 27), gli aggiornamenti della WebView di sistema sono limitati alle build `armeabi-v7a` di `com.android.webview` fino a Chromium 138. In alternativa usa il motore di rendering integrato per `armeabi-v7a`. L’archivio delle CA di sistema include `ISRG Root X1` (`6187b673.0`) ma manca `ISRG Root X2` (`8794b4e3.0`). I proxy inversi che servono certificati Let's Encrypt dovrebbero quindi usare il certificato con la catena predefinita che risale a `ISRG Root X1`.
- **IME e database dei fusi orari.** Su alcune unità `SD-X701B` da 10 pollici con `OIMK`, la tastiera su schermo Lenovo potrebbe non comparire. Usa un altro IME oppure configura il Wi-Fi tramite ADB. Le build di serie `OIMK` (2021) e `OIMC` (2019) usano file `/system/usr/share/zoneinfo/tzdata` datati che possono causare uno scarto di un’ora nel periodo dell’ora legale, finché il proprietario non li aggiorna.

<a id="first-activation"></a>

## Prima attivazione

Segui la [procedura del catalogo della comunità](/it/reference/profiles/community/) per importare `community-lenovo-smart-display-8-10.yaml` o `community-lenovo-smart-display-7.yaml` da [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (disponibili in Panel Assistant 1.1). Verifica che l’anteprima corrisponda alle caratteristiche del tuo dispositivo e attiva il profilo quando puoi vedere e toccare il pannello.
