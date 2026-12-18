---
title: 'Amazon Fire HD 10 (11ª generazione)'
description: 'Specifiche hardware e guida alla configurazione come pannello a parete per Amazon Fire HD 10 (11ª generazione, 2021, KFTRWI / trona) con Fire OS 7.3.3.1: Smart Suspend, Doze, restrizioni della schermata di blocco, modalità Show, posizionamento del sensore di Hall, cura della batteria e gestione sicura dei pacchetti del produttore.'
vendor: Amazon
model: 'Fire HD 10 (11ª gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 pollici, 1200 × 1920'
support: Non testato
root: 'Nessuno su Fire OS stock (bootloader bloccato, SELinux in modalità enforcing); ADB via USB è sufficiente per la configurazione'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 su Fire OS 7.3.3.1'
webview_can_reach: 'Bloccato su com.amazon.webview.chromium; gli aggiornamenti arrivano solo tramite Amazon OTA o Amazon Appstore (al di sotto della soglia moderna di Chromium 132 di Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11ª gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Non testato.** Tutto ciò che è riportato in questa pagina deriva dall'analisi statica di Fire OS 7.3.3.1 stock (`PS7331.4494N`, Android 9 / API 28) e dalle specifiche hardware pubblicate; nessuna unità fisica è stata ancora provata sul nostro banco di prova. In Panel Assistant 1.1 il profilo integrato `amazon-fire-hd-10-trona` riconosce automaticamente il modello `KFTRWI` su scheda `trona`. Non corrisponde al Fire HD 10 Plus di 11ª generazione (`KFTRPWI`) né ad altre generazioni di Fire.
:::

L'Amazon Fire HD 10 (11ª generazione, 2021, modello `KFTRWI`, nome in codice `trona`) è un tablet consumer da 10,1 pollici 1200×1920 basato su MediaTek MT8183 con 3 GB di RAM, 32 GB di archiviazione interna eMMC, sensore di luce ambientale, accelerometro, batteria da 6300 mAh, doppio microfono e fotocamere anteriore e posteriore. A differenza dei dispositivi Echo Show con Fire OS, Fire OS stock sul Fire HD 10 offre le Opzioni sviluppatore e il debug USB, quindi Panel Assistant può essere installato direttamente via USB senza sbloccare o riflashare il tablet.

Usare un tablet Fire come pannello a parete Home Assistant 24/7 richiede di aggirare diverse impostazioni predefinite di Fire OS relative ad alimentazione, schermata di blocco e launcher. Segui la checklist di [configurazione come pannello a parete](#wall-panel-setup-on-fire-os-7331) qui sotto prima di montare il tablet al muro.

## Riepilogo hardware

|               |                                                                                                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modello       | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, pacchetto `com.amazon.trona.android.os`)                                                                                              |
| SoC           | MediaTek **MT8183**, 8 core (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                                  |
| RAM           | **3 GB** (circa 2,86 GB utilizzabili, nessuno swap)                                                                                                                                                  |
| Archiviazione | **32 GB** eMMC (`24 GiB` `/data`, ext4 con `noatime`, senza `dirsync`, senza `discard`); SELinux in modalità enforcing nega l'accesso ai nodi sysfs di usura eMMC, quindi la telemetria usa `StatFs` |
| Display       | IPS LCD **1200×1920** verticale nativo, 10,1 pollici, densità base 240 dpi, 60 Hz, rotazione automatica supportata; luminosità tramite `Settings.System` (`3`–`255`, predefinita `77`)               |
| Android       | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), build `user` di produzione, SELinux enforcing, `arm64-v8a` + `armeabi-v7a`                                                                    |
| WebView       | **Solo `com.amazon.webview.chromium`** (Chromium **120** su `PS7331.4494N`); Google Play e AOSP `com.android.webview` non sono selezionabili                                                         |
| Radici TLS    | 134 CA di sistema tra cui **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) è assente                                                                                                 |
| Sensori       | **Luce ambientale** (`TYPE_LIGHT`, MTK), **accelerometro** (`TYPE_ACCELEROMETER`, MTK), **interruttore magnetico cover a effetto Hall**. **Nessun sensore di prossimità, giroscopio o bussola**      |
| Fotocamere    | **Anteriore da 2 MP** (`Camera2 FULL`, 1600×1200, stream fotocamera o riattivazione su movimento opzionali) e **posteriore da 5 MP** (`Camera2 FULL`, 2592×1944, ostruita nel montaggio a filo)      |
| Audio         | Doppio microfono integrato, altoparlanti, jack da 3,5 mm, audio USB-C e Bluetooth; **25 livelli di volume multimediale** (`ro.config.media_vol_steps=25`) con volume sicuro attivo                   |
| Batteria      | Li-ion da **6300 mAh** esposta tramite `BatteryManager` (entità livello, stato, temperatura, salute e alimentazione esterna in Home Assistant)                                                       |
| Radio         | Wi-Fi dual-band (`wlan0`), Bluetooth / BLE; Ethernet cablato possibile tramite splitter USB-C OTG Ethernet/PD                                                                                        |
| Connettori    | **USB-C** (ADB, ricarica, OTG, rilevamento liquidi), slot microSD, jack audio da 3,5 mm                                                                                                              |
| Pulsanti      | Accensione, Volume su, Volume giù; nessun vibratore aptico                                                                                                                                           |
| Root          | Nessuno su Fire OS stock (bootloader bloccato, `ro.adb.secure=1`, SELinux enforcing)                                                                                                                 |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Configurazione come pannello a parete su Fire OS 7.3.3.1

### 1. Abilitare il debug USB e installare Panel Assistant

1. Apri **Impostazioni › Opzioni dispositivo › Informazioni sul tablet Fire** (Settings › Device Options › About Fire Tablet) e tocca **Numero di serie** (Serial Number) sette volte per sbloccare le Opzioni sviluppatore.
2. Apri **Impostazioni › Opzioni dispositivo › Opzioni sviluppatore** (Settings › Device Options › Developer Options) e attiva **Abilita ADB** (Enable ADB, debug USB).
3. Collega il tablet al computer con un cavo dati USB-C, accetta la richiesta di debug sullo schermo e installa Panel Assistant con il [programma di installazione USB](/it/install/install-over-usb/).

Poiché Fire OS stock è privo di root e azzera l'ADB di rete a ogni riavvio, metti in conto di ricollegarti via USB se un riavvio interrompe il debug di rete prima di un aggiornamento dell'app (vedi [un pannello che non può essere aggiornato](/it/manage/updates-and-recovery/#un-pannello-che-non-può-essere-aggiornato)).

### 2. Disattivare Smart Suspend di Fire OS (evita lo spegnimento notturno del Wi-Fi)

Fire OS abilita **Smart Suspend** per impostazione predefinita (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, programmazione notturna predefinita). Se lasciato attivo, il tablet disconnette il Wi-Fi nei periodi di inattività e durante la notte, mandando il pannello offline in Home Assistant.

Disattiva Smart Suspend in **Impostazioni › Batteria › Smart Suspend** (Settings › Battery › Smart Suspend). Dove consentito tramite ADB, puoi anche verificare `smartsuspend_enabled=0` e `smartsuspend_auto_wifi_enabled=0`, oppure mantenere il tablet attivo su alimentazione di rete.

### 3. Esentare Panel Assistant da Doze (Fire OS Smart Idle)

Fire OS imposta `config_AmazonSmartIdle_bypass_motion=true`, consentendo a un tablet fisso montato a parete di entrare rapidamente in Deep Doze anche se i sensori di movimento non rilevano alcun movimento. Esenta Panel Assistant dall'ottimizzazione della batteria nelle impostazioni di Fire OS, oppure aggiungilo alla whitelist di Doze via USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Restrizione di sovrapposizione sulla schermata di blocco e annunci Special Offers

Fire OS imposta `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, impedendo alle app di terze parti di apparire sopra la schermata di blocco (`FLAG_SHOW_WHEN_LOCKED`). I tablet Fire con pubblicità eseguono anche Special Offers (`com.amazon.kindle.kso`), che inserisce annunci nella schermata di blocco e non può essere disabilitato con `pm disable-user` su Fire OS 7.3.2.2+.

Per un risveglio affidabile direttamente sulla dashboard, usa una schermata di blocco senza pubblicità (rimuovi Special Offers dal tuo account Amazon o dalle impostazioni del dispositivo) e imposta **Blocco schermo** (Screen Lock) su **Nessuno** (None). Se non puoi rimuovere gli annunci dalla schermata di blocco, mantieni lo schermo attivo su alimentazione di rete e abbassalo alla luminosità minima di Panel Assistant (`3` sulla scala `3`–`255` di `Settings.System`) invece di lasciare che Android vada in sospensione sul blocco schermo.

### 5. Disattivare Modalità Show, Alexa a mani libere e Salvaschermo (Dreams)

Fire OS attiva Salvaschermo / Dreams per impostazione predefinita al collegamento al dock o alle transizioni di alimentazione (`config_dreamsActivatedOnDockByDefault=true`), e la Modalità Show (`com.amazon.alexa.multimodal.gemini`) può sottrarre il primo piano a Home Assistant al ripristino dell'alimentazione. Disattiva **Alexa Hands-Free**, **Show Mode** e **Screen Saver / Dreams** nelle impostazioni di Fire OS e, facoltativamente, disabilita `com.amazon.alexa.multimodal.gemini` usando l'elenco di [gestione sicura delle app del produttore](#safe-rootless-vendor-app-taming-fire-os-7322) qui sotto.

### 6. Evitare supporti magnetici vicino al sensore di Hall e porte USB-C in ambienti umidi

Il Fire HD 10 include un **sensore di Hall** per cover magnetiche con `config_lidControlsSleep=true`. Un supporto a parete magnetico posizionato vicino al sensore di Hall provoca lo spegnimento immediato dello schermo e contrasta le impostazioni di mantenimento dello schermo attivo. Prova la posizione dei magneti con lo schermo acceso prima del montaggio definitivo, oppure utilizza una cornice da parete non magnetica.

Fire OS abilita inoltre il **rilevamento liquidi USB-C** (`com.amazon.feature.liquiddetection`), che può sospendere la ricarica USB-C se rileva umidità nella porta. Presta attenzione in caso di installazione in bagni o cucine umide e mantieni il connettore USB-C asciutto e ben ventilato.

### 7. Proteggere la batteria da 6300 mAh con una presa smart (20–80%)

Fire OS stock non offre alcun controllo sysfs con root per limitare la carica, quindi lasciare un tablet Li-ion da 6300 mAh collegato continuamente al 100% accelera il rigonfiamento della batteria. In Panel Assistant 1.1, il profilo `amazon-fire-hd-10-trona` dichiara la batteria reale ed espone in Home Assistant le entità **Livello batteria**, **Stato batteria**, **Temperatura batteria**, **Salute batteria** e **Alimentazione esterna**.

Alimenta il caricatore del tablet tramite una presa smart di Home Assistant e automatizzala per interrompere la ricarica all'**80%** e riattivarla al **20%**. Tieni sotto controllo l'entità della temperatura della batteria all'interno di cornici da parete chiuse.

## Display, audio, sensori, WebView e HTTPS

- **Luminosità (`3`–`255`, `Settings.System`):** il tablet non espone alcun nodo `/sys/class/backlight`. La luminosità passa da `Settings.System.SCREEN_BRIGHTNESS` di Android con soglia hardware minima `3` (predefinita `77`), quindi il profilo imposta `min_brightness: 3` e `backlight.route: setting`.
- **Volume multimediale (25 livelli):** Fire OS configura `ro.config.media_vol_steps=25` invece dei 15 di AOSP, con volume multimediale sicuro attivo. Panel Assistant interroga dinamicamente `AudioManager.getStreamMaxVolume()` in modo che le percentuali di volume di Home Assistant si mappino con precisione su tutti i 25 livelli.
- **Sensori e fotocamera anteriore opzionale:** il sensore di luce ambientale (`TYPE_LIGHT`) supporta la luminosità adattiva e la segnalazione in lux in Home Assistant, mentre l'accelerometro supporta il montaggio verticale o orizzontale. Non è presente **alcun sensore di prossimità hardware** e mancano anche giroscopio, magnetometro e vibratore; usa il tocco, trigger di presenza esterni di Home Assistant o la fotocamera anteriore opzionale da 2 MP (`Camera2 FULL`, disattivata per impostazione predefinita in Configura) quando desideri visualizzazione da fotocamera o trigger di movimento.
- **Telemetria dell'archiviazione:** `/data` (`24 GiB`, ext4 senza `dirsync` né `discard`) presenta un rischio di usura della flash inferiore rispetto ai pannelli a parete da 8 GB con `dirsync`. Poiché SELinux in modalità enforcing impedisce alle app ordinarie di leggere `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant ripiega in modo pulito sullo spazio libero e totale di `StatFs("/data")` senza log di errore ripetuti. Nota che `/cache` (`519 MiB`) può rimanere quasi al 98% di occupazione a causa delle immagini OTA Fire OS in attesa; è normale sul firmware stock.
- **WebView (solo `com.amazon.webview.chromium`) e TLS Let's Encrypt:** `config_webview_packages.xml` inserisce nella lista consentita **solo `com.amazon.webview.chromium`**. Non tentare mai di installare manualmente `com.android.webview` o `com.google.android.webview`: Android li ignora e Panel Assistant li rifiuta con questo profilo. Fire OS `7.3.3.1` integra Chromium **120**, che oggi renderizza le dashboard di Home Assistant ma si trova sotto la [soglia del frontend moderno](/it/hardware/guides/home-assistant-frontend-floor/) di Home Assistant (Chromium 132 in 2026.12), quindi Home Assistant serve la build legacy finché Amazon non distribuisce una WebView più recente tramite OTA o Amazon Appstore. Per i reverse proxy HTTPS, servi un certificato standard con catena **ISRG Root X1** (`6187b673.0` è presente); **ISRG Root X2** (`8794b4e3.0`) è assente dall'archivio CA di Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Gestione sicura senza root delle app del produttore (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 e versioni successive (inclusa 7.3.3.1) applicano `LauncherHijackPreventer` e `ControlProtectedPackagesCallback` in `system_server`. Tentare di eseguire `pm disable-user --user 0` sui pacchetti protetti di Amazon fallisce per progettazione. Il profilo Fire HD 10 di Panel Assistant esclude tutti i pacchetti protetti dai propri preset di gestione affinché la configurazione iniziale non incontri errori fittizi.

- **Protetti su Fire OS 7.3.2.2+ (non tentare di disabilitarli):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Usa la modalità kiosk con schermo sempre attivo, il blocco schermo su app (Screen Pinning), il ripristino in primo piano tramite Accessibilità oppure il provisioning Device Owner (dopo un ripristino di fabbrica pulito prima di accedere a un account Amazon) invece di tentare di disabilitare Fire Launcher.
- **Da mantenere abilitati (necessari per la stabilità di OS, WebView e interfaccia):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Recenti/Panoramica), `com.amazon.platform` e `com.amazon.venezia` (se ti affidi ad Amazon Appstore per gli aggiornamenti di `com.amazon.webview.chromium`).
- **Disabilitabili in sicurezza via USB ADB per uso dedicato come dashboard a parete (reversibile con `pm enable <pkg>`):**
  - _Consigliati (Modalità Show, Alexa, demo negozio e telemetria):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Opzionali (media consumer, browser, app per bambini e ufficio):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
