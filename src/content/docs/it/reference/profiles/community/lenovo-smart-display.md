---
title: Lenovo Smart Display 7, 8 e 10
description: Profili della comunità per i dispositivi Lenovo Smart Display 7 (ivy), 8 (amber) e 10 (blueberry) preparati dal proprietario.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Questi profili funzionano solo sui display su cui il proprietario ha già installato una build `userdebug` di Android Things 8.1. Il software di fabbrica bloccato non è supportato e non corrisponde a nessuno dei due profili. Panel Assistant non sblocca questi display né esegue il flashing del firmware.

I profili derivano dall’analisi del firmware e non sono stati testati su hardware reale. L’app del pannello non li seleziona mai automaticamente.

<a id="import-the-profile"></a>

## Importare il profilo

Entrambi i profili richiedono Panel Assistant 1.1.

1. Confronta i dati del tuo pannello con quelli indicati nella riga **Devono corrispondere tutti** qui sotto, ignorando le differenze tra maiuscole e minuscole. Il pulsante **Verifica** del passaggio 3 non esegue questo controllo.

   La [pagina della comunità](/it/reference/profiles/community/#trying-a-community-profile-safely) indica dove trovare i dati principali. Per `oem_product_name`, esegui `adb shell getprop ro.oem.product.name`.

2. Scarica il file per il tuo modello da [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Segui la [procedura per i profili della comunità](/it/reference/profiles/community/#trying-a-community-profile-safely) per importarlo.
4. Attivalo solo quando puoi vedere e toccare il pannello.

<a id="models-and-match-rules"></a>

## Modelli e regole di corrispondenza

|                            | Smart Display 8 (`amber`) e 10 (`blueberry`)                                                                                                                                                                     | Smart Display 7 (`ivy`)                                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| File del profilo           | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                       | `community-lenovo-smart-display-7.yaml`                                                                                                                  |
| Numeri di modello          | `SD-8501F` (8″), `SD-X701B` / `SD-X701F` (10″)                                                                                                                                                                   | `CD-17302F` (7″)                                                                                                                                         |
| Devono corrispondere tutti | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` o `sd-x701f` + `build_display` che inizia con `oimk` + `build_type: userdebug` o `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` che inizia con `oimc` + `build_type: userdebug` o `eng` |
| Chip                       | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                   | MediaTek `MT8167S` (scheda `mt8516`)                                                                                                                     |
| Android                    | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                              | Android Things 8.1 (`OIMC`, API 27)                                                                                                                      |
| Display                    | 800×1280 (8,0″) o 1200×1920 (10,1″)                                                                                                                                                                              | 600×1024 (7,0″)                                                                                                                                          |

Per tutti e tre i modelli:

- **App:** solo `armeabi-v7a` a 32 bit.
- **Sensore di luce:** `TYPE_LIGHT` tramite `com.google.android.things.sparrow.oem` (VCNL4200 sul modello 7).
- **Spegnimento dello schermo:** il firmware rifiuta la sospensione normale, quindi il profilo usa `brightness-zero`. La retroilluminazione si spegne completamente. Tocca lo schermo per riattivarlo. Sui modelli 8 e 10, se invece togli alimentazione allo schermo, disattivi anche la riattivazione al tocco.
- **WebView:** solo `com.android.webview`, fino a Chromium 138.

Un dispositivo da 8 pollici può identificarsi come `Lenovo Smart Display 10`. Lo stesso profilo copre entrambe le dimensioni.

Due versioni non corrispondono ai profili:

- **M10 giapponese (`SD-X501F`):** non può riprodurre audio tramite un altoparlante.
- **Smart Display 7 con `ivy-aosp81`:** ti serve una copia personale del profilo. Adatta le regole di corrispondenza, il metodo di spegnimento dello schermo, i consigli sui pacchetti e il limite di versione della WebView. Questa build supporta la sospensione standard di Android.

<a id="packages-you-can-disable"></a>

## Pacchetti che puoi disattivare

Non disattivare mai `com.google.android.things.sparrow.oem`. Senza questo pacchetto, il sensore di luce e i pulsanti del volume smettono di funzionare. Sui modelli 8 e 10 mantieni attivo anche `com.google.assistant.gallium.client.androidthingshost`.

Puoi disattivare senza problemi questi pacchetti su tutti e tre i modelli:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Puoi disattivare senza problemi i seguenti pacchetti solo sui modelli indicati:

- **Smart Display 8 e 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` e `com.google.assistant.core`

<a id="known-problems"></a>

## Problemi noti

- **WebView obsoleta:** [aggiorna la WebView](/it/hardware/guides/update-the-webview/). Anche il motore di rendering integrato nell’app la usa. La guida non indica alcuna build verificata per questi display.
- **Certificati Let's Encrypt:** nel sistema manca `ISRG Root X2`. Un proxy inverso dovrebbe fornire il certificato predefinito con una catena che risale a `ISRG Root X1`.
- **Volume del microfono troppo basso per il controllo vocale sui modelli 8 e 10:** modifica `/system/etc/mixer_paths.xml`. Aggiungi `DEC1 Volume=108` e `DEC2 Volume=108` a `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Tastiera su schermo assente:** sul modello `SD-X701B` da 10 pollici con `OIMK`, la tastiera Lenovo potrebbe non comparire. Usa un’altra app per la tastiera oppure configura il Wi-Fi tramite ADB.
- **Orologio sfasato di un’ora:** l’ora legale potrebbe essere errata finché non aggiorni `/system/usr/share/zoneinfo/tzdata`.
