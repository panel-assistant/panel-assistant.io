---
title: Aggiornare la WebView di sistema
description: Aggiorna una versione obsoleta di Android System WebView per visualizzare una plancia di Home Assistant sul pannello a parete.
sidebar:
  label: Aggiorna la WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Se la plancia è vuota, non funziona, non mostra alcune schede o indica «browser non supportato», aggiorna **Android System WebView** sul pannello. È il componente che visualizza la plancia.

<a id="update-from-home-assistant"></a>

## Aggiornare da Home Assistant

1. Apri **Impostazioni → Sistema → Aggiornamenti** e scegli l’aggiornamento del pannello. Se dopo il numero di versione compare **+ WebView**, verrà aggiornata solo la WebView.
2. Installa l'aggiornamento. Su NSPanel Pro 86P o 120P può includere la WebView. Su un TPA10 con `2.6.8-beta.33` devi prima sostituire la WebView con accesso root.
3. Se l’aggiornamento non si completa, apri **Impostazioni → Sistema → Riparazioni**. Scegli **Riprova** nella [Riparazione](/it/home-assistant/repairs/) relativa all’aggiornamento del pannello.

Se il pannello ha **Google Play**, aggiorna _Android System WebView_ dal Play Store.

Per vedere la versione installata, seleziona **Visita** nella pagina del dispositivo del pannello in Home Assistant. Apri **Plancia** e cerca _WebView di sistema_.

Cerca di usare una WebView che superi la [soglia dell’interfaccia moderna](/it/hardware/guides/home-assistant-frontend-floor/) di Home Assistant. Sotto questa soglia, la plancia è più vecchia e più lenta o potrebbe non essere visualizzata.

<a id="if-the-webview-cannot-be-updated"></a>

## Se non è possibile aggiornare la WebView

Dalla versione 1.1.0-rc2, Panel Assistant può installare su alcuni pannelli un’app con un proprio motore di navigazione, GeckoView. Lo fa automaticamente su Fire HD 10 o quando la WebView di un NSPanel Pro o TPA10 è troppo vecchia e rifiuta l’aggiornamento. Il pannello deve avere circa 1.5 GB di spazio libero. Per scegliere questo motore, nella scheda del pannello in **Tutti i pannelli** imposta **Motore per il prossimo aggiornamento** su **GeckoView**, se disponibile.

Con GeckoView, le notifiche del pannello non funzionano, le chiamate dalla scheda Annuncio non squillano e le videochiamate trasmettono solo l’audio.

<a id="stock-versions-and-known-working-replacements"></a>

## Versioni originali e alternative funzionanti note

Se Home Assistant non propone una WebView, segui il metodo indicato nella tabella. Non abbiamo verificato su un pannello le voci contrassegnate come «non confermato».

| Pannello                                        | ABI                     | WebView originale                                                                                                                   | Come aggiornare                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| NSPanel Pro 86P (PX30)                          | arm64-v8a               | Chromium **107.0.5304.105** sui firmware 1.5.0 e 3.5.1; **131.0.6778.200** su 4.0.12                                                | **Installazione manuale da APK** di [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verificata                                          |
| NSPanel Pro 120P (RK3326-S)                     | arm64-v8a               | Chromium **129.0.6668.70** sul firmware 4.0.12; altri firmware non accertati                                                        | **Installazione manuale da APK** di [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verificata                                                                                                                                                                                                                                     |
| Smatek T6E / S6E e Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` su Android 8.1                                                                                                | **Installazione manuale da APK** di [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (non confermato)                                                                                                                                                                                                                                |
| Lenovo ThinkSmart View (LineageOS 15.1)         | **solo armeabi-v7a**    | `com.android.webview` su Android 8.1                                                                                                | **Installazione manuale da APK** di [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (non confermato)                                                                                                                                                                                                                                |
| Aqara Panel Hub S1 Plus (R818)                  | **solo armeabi-v7a**    | Chromium **74.0.3729.186** (troppo vecchio)                                                                                         | **Installazione manuale da APK** di [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) solo se sul pannello usi già una tua versione di Android (non confermato)                                                                                                                                                                   |
| Amazon Echo Show 5/8 Gen 1 e 2 (LineageOS 18.1) | **solo armeabi-v7a**    | `com.android.webview` su Android 11                                                                                                 | **Installazione manuale da APK** di [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Tieni conto del limite di 1 GB di RAM (non confermato)                                                                                                                                                                                     |
| Tuya TPA10 (rk3566)                             | armeabi-v7a             | **Chrome 83** (troppo vecchio) su 2.6.8-beta.33, **141.0.7390.111** su 3.6.023 (segnalazione di un proprietario)                    | Su 2.6.8-beta.33, [sostituzione una tantum con accesso root](/it/hardware/panels/tuya/tpa10/#webview-update-this-first) con [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). La semplice installazione manuale dell'APK viene rifiutata. Un successivo aggiornamento con la stessa firma ha portato la versione a 156.0.8078.47 |
| Electron WF1589T (rk3576)                       | arm64-v8a               | Google Play WebView                                                                                                                 | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                                |
| ZHICAI SMT1019 / WF2489T (rk3576)               | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** su Android 14                                                                       | **Google Play**. Non installare manualmente da APK `com.android.webview`, perché il pannello potrebbe non selezionarla                                                                                                                                                                                                                                                                                                         |
| ZX-SMT156 (RK3566_T)                            | arm64-v8a               | Google WebView **149.0.7827.164** (segnalata da un proprietario)                                                                    | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                                |
| Sunworld YC-SM55P (P76S01)                      | **solo arm64-v8a**      | `com.google.android.webview` su Android 14                                                                                          | **Google Play**. Non installare mai manualmente da APK `com.android.webview`, perché Android la ignora                                                                                                                                                                                                                                                                                                                         |
| Shelly Wall Display, originale (MT6580)         | armeabi-v7a             | **Sconosciuta** (Android 7)                                                                                                         | [ZIP ufficiale Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (non confermato). Applicalo **prima** di `2.8.x` o reinstalla `2.8.x` dopo lo ZIP per conservare il certificato `ISRG Root X2`. Vedi [WebView di Shelly](/it/hardware/panels/shelly/#webview)                                                             |
| Shelly Wall Display X2 (SC7731E)                | armeabi-v7a             | **Sconosciuta** (Android 8.1)                                                                                                       | Non accertato                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Shelly Wall Display X2i (RK3326-S)              | arm64-v8a               | Chromium **131.0.6778.200** sul firmware di fabbrica 2.5.4                                                                          | Con firmware precedenti alla 2.8.5 è disponibile solo la WebView del produttore, che resta alla versione **131**. Il firmware 2.8.5 consente al proprietario di scegliere la WebView nelle impostazioni, ma i provider disponibili non sono stati verificati                                                                                                                                                                   |
| Shelly Wall Display X1i                         | arm64-v8a               | **Sconosciuta** (Android 11)                                                                                                        | Non accertato                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Shelly Wall Display XL                          | arm64-v8a               | Google WebView **131.0.6778.105** (segnalata da un proprietario)                                                                    | Non accertato                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Smatek S9E (rk3566)                             | **arm64-v8a**           | Chromium **83.0.4103.120** sul firmware 2024-07; **131.0.6778.200** sul firmware 2025-12                                            | Non accertato                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2        | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`; Chromium **131.0.6778.39** sul firmware 3051355900018050 del modello da 10 pollici di 2ª generazione | **Solo aggiornamenti Meta**. Lo strumento di aggiornamento di Meta ha installato WebView 16.0.1 (Chromium **138.0.7204.180**) su un modello da 10 pollici di 2ª generazione che abbiamo testato. Gli altri modelli non sono stati verificati                                                                                                                                                                                   |
| Amazon Fire HD 10 (11ª gen., `KFTRWI`)          | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** su Fire OS 7.3.3.1 (`PS7331.4494N`)                                                 | **Solo Amazon OTA o Amazon Appstore**. Non installare manualmente da APK `com.android.webview` o `com.google.android.webview`                                                                                                                                                                                                                                                                                                  |

Chromium 138 è l’ultima versione principale per Android 8 e 9 e non riceve più correzioni di sicurezza. La sola versione di Android non basta a stabilire se un pannello accetta una WebView più recente. Se nella riga del tuo pannello trovi **Non accertato**, non conosciamo alternative funzionanti, quindi non installare manualmente una WebView da APK.

Se il pannello non è in elenco, non abbiamo alternative confermate.

<a id="provider-regimes"></a>

## Regole di selezione dei provider

Android ignora o rifiuta le WebView che il firmware non accetta. Installa solo il pacchetto indicato nella riga del tuo pannello.

<a id="vendor-locked-panels"></a>

### Pannelli vincolati alla WebView del produttore

Meta Portal e Fire HD 10 accettano solo la WebView del rispettivo produttore. Solo un aggiornamento del produttore può sostituirla.

### Shelly Wall Display V2

Sui pannelli V2 (X1i, X2i, XL, U1 e D1) con firmware 2.8.5 o successivo, usa le impostazioni WebView del firmware.

<a id="manual-fallback"></a>

## Alternativa manuale

Segui questi passaggi solo se la tabella indica **Installazione manuale da APK**. Serve un computer con lo strumento Android `adb`. [Attiva il debug](/it/install/prepare-a-panel/) sul pannello, poi [installa `adb` e collegalo al pannello](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Installazione manuale da APK e verifica

1. Scarica la build dal collegamento nella riga del tuo pannello.

   Se scegli un’altra build di **Android System WebView**, il nome del pacchetto deve essere **`com.android.webview`**. L’ABI deve corrispondere a quella indicata nella tabella e la build deve essere firmata con la stessa chiave della WebView installata. Le build 150 richiedono Android 10 o successivo.

   Cromite 147 blocca la riproduzione automatica, quindi i flussi delle telecamere di Home Assistant non si avviano da soli.

2. Installa la build usando il nome del file scaricato:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: il pannello non può accettare questa build. Fermati qui. La sostituzione con root del TPA10 non è una procedura generale per gli altri pannelli.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: il file ha l’ABI sbagliata.

3. Controlla la WebView attiva e la sua versione nella riga `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Se la vecchia WebView è ancora attiva, apri **Opzioni sviluppatore → Implementazione WebView**. Se ne trovi più di una, seleziona quella nuova oppure esegui:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
