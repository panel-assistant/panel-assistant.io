---
title: Amazon Fire HD 10 (11ª generazione)
description: Configurazione di Amazon Fire HD 10 (11ª generazione, 2021, KFTRWI / trona) con Fire OS 7.3.3.1 come pannello a parete e specifiche hardware.
vendor: Amazon
model: Fire HD 10 (11ª gen.), KFTRWI
soc: MediaTek MT8183
android: '9'
screen: 10,1 pollici, 1200 × 1920
support: Non testato
root: Nessuno su Fire OS originale (bootloader bloccato, SELinux in modalità enforcing). Per la configurazione basta ADB via USB
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 su Fire OS 7.3.3.1'
webview_can_reach: 'Limitato a com.amazon.webview.chromium. Gli aggiornamenti arrivano solo tramite Amazon OTA o Amazon Appstore (versione inferiore a Chromium 132, il minimo richiesto per il frontend moderno di Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: Fire HD 10 (11ª gen.)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Segui questi passaggi prima di montare il tablet. **Non testato:** non abbiamo provato questo tablet. Le informazioni provengono dal firmware originale di Fire OS 7.3.3.1 e dalle specifiche pubblicate.

Panel Assistant 1.1 riconosce automaticamente il modello `KFTRWI` e usa il profilo `amazon-fire-hd-10-trona`. Questo profilo non corrisponde al Fire HD 10 Plus (`KFTRPWI`) né ad altre generazioni di Fire.

<a id="set-up-the-tablet"></a>

## Configurare il tablet

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Installare Panel Assistant via USB

1. Apri **Impostazioni › Opzioni dispositivo › Informazioni sul tablet Fire** e tocca **Numero di serie** sette volte.
2. Apri **Impostazioni › Opzioni dispositivo › Opzioni sviluppatore** e attiva **Abilita ADB** (debug USB).
3. Collega il tablet al computer con un cavo dati USB-C e accetta la richiesta di debug.
4. Installa Panel Assistant con il [programma di installazione USB](/it/install/install-over-usb/).

Il riavvio disattiva il debug di rete. Se in seguito un aggiornamento dell'app non riesce, [ricollegati via USB](/it/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Disattivare Smart Suspend

Disattiva **Impostazioni › Batteria › Smart Suspend**. Questa funzione disconnette il Wi-Fi quando il tablet è inattivo e durante la notte.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Escludere Panel Assistant dall'ottimizzazione della batteria

Altrimenti Fire OS può far entrare rapidamente il tablet in sospensione profonda. Modifica l'opzione nelle impostazioni di Fire OS oppure esegui questo comando via USB. Prima [installa `adb` sul computer](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Rimuovere la schermata di blocco e gli annunci

1. Rimuovi le Offerte speciali (gli annunci) dal tuo account Amazon o dalle impostazioni del dispositivo.
2. Imposta **Blocco schermo** su **Nessuno**. Fire OS impedisce alle altre app di apparire sopra la schermata di blocco.

Se non puoi rimuovere gli annunci, imposta la luminosità minima (`3` su `255`) e lascia lo schermo acceso. Il [renderer integrato](/it/manage/built-in-renderer/#setting-it-up) lo mantiene acceso finché **Impedisci l'attenuazione durante l'inattività** è attivo e **Sospensione automatica** è disattivata, come da impostazioni predefinite.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Disattivare la modalità Show, Alexa e il salvaschermo

Nelle impostazioni di Fire OS, disattiva **Alexa a mani libere**, **Modalità Show** e **Salvaschermo / Dreams**. La modalità Show e il salvaschermo possono coprire la dashboard quando si attiva o si interrompe l'alimentazione.

<a id="6-limit-charging-to-80"></a>

### 6. Limitare la ricarica all'80%

Mantenere la carica al 100% accelera il rigonfiamento della batteria. Panel Assistant non può limitare la ricarica su Fire OS originale.

1. Collega il caricatore a una presa smart di Home Assistant.
2. In Panel Assistant 1.1, usa l'entità **Livello batteria** per spegnere la presa all'**80%** e riaccenderla al **20%**.
3. Se usi una cornice chiusa, tieni sotto controllo l'entità **Temperatura batteria**.

<a id="7-check-the-mount"></a>

### 7. Controllare il supporto

- Un magnete vicino al sensore della cover spegne lo schermo. Usa una cornice senza magneti oppure prova la posizione dei magneti con lo schermo acceso.
- Mantieni la porta USB-C asciutta e ben ventilata. L'umidità nella porta può interrompere la ricarica.

<a id="return-to-the-dashboard-automatically"></a>

## Tornare automaticamente alla dashboard

Usa il [renderer integrato](/it/manage/built-in-renderer/#setting-it-up), che visualizza la dashboard di Home Assistant. La pagina dedicata spiega come accedere, scegliere una dashboard e aprire **Configura**.

Nella pagina **Configura**, attiva **Monitoraggio app** nelle impostazioni avanzate di **Comportamento**. Se lasci aperta un'altra app, il monitoraggio riporta in primo piano la dashboard dopo circa cinque minuti.

**Blocca Android sulla dashboard** richiede l'accesso root, che Fire OS originale non concede, quindi su questo tablet non funziona.

<a id="webview-and-https"></a>

## WebView e HTTPS

Non installare mai manualmente `com.android.webview` o `com.google.android.webview`. Android li ignora e Panel Assistant li rifiuta. Gli aggiornamenti arrivano solo tramite Fire OS o Amazon Appstore.

Fire OS 7.3.3.1 include Chromium 120, che oggi visualizza le dashboard di Home Assistant. È precedente a [Chromium 132](/it/hardware/guides/home-assistant-frontend-floor/), la versione minima richiesta da Home Assistant 2026.12, quindi Home Assistant fornisce la versione legacy, più lenta.

Dalla versione 1.1.0-rc2, se c’è spazio sufficiente, Panel Assistant installa invece [il proprio motore di navigazione](/it/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated). Se sul tablet è ancora installata la versione 1.0 dell’app, il motore di navigazione arriverà con un aggiornamento di ritardo.

Se usi HTTPS con un certificato Let's Encrypt, la catena di certificazione deve risalire a **ISRG Root X1**. Fire OS 7.3.3.1 non include **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Disattivare le app Amazon (facoltativo)

Questi comandi funzionano via USB su Fire OS 7.3.2.2 e versioni successive. Per annullare uno dei comandi, esegui `adb shell pm enable <package>`.

In Windows PowerShell il blocco seguente non funziona. Esegui invece `.\adb.exe shell pm disable-user --user 0 <package>` una volta per ogni nome.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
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

Lascia attivi i seguenti pacchetti:

- **Necessari per il tablet:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Necessario per gli aggiornamenti di WebView tramite Appstore:** `com.amazon.venezia`
- **Protetti da Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. I tentativi di disattivarli falliscono.

## Hardware

|            |                                                                                                                                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modello    | `KFTRWI`, nome in codice `trona`                                                                                                                                                                |
| Processore | MediaTek **MT8183**, 8 core (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` e `armeabi-v7a`                                                                                                         |
| Memoria    | **3 GB** di RAM, **32 GB** di archiviazione eMMC (24 GiB per app e dati), slot microSD                                                                                                          |
| Schermo    | LCD IPS da 10,1 pollici, **1200×1920** in verticale, 240 dpi, 60 Hz. Montaggio verticale o orizzontale                                                                                          |
| Luminosità | Impostazione di Android, da `3` a `255`, valore predefinito `77`                                                                                                                                |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                                            |
| Sensori    | Luce ambientale, accelerometro, interruttore magnetico a effetto Hall per la cover. **Nessun sensore di prossimità, giroscopio o bussola**. Riattiva il tablet con un tocco o da Home Assistant |
| Fotocamere | Anteriore da 2 MP (streaming facoltativo, disattivato per impostazione predefinita, senza rilevamento del movimento). Posteriore da 5 MP, ostruita se il tablet è montato a filo                |
| Audio      | Due microfoni, altoparlanti, jack da 3,5 mm, audio USB-C e Bluetooth. 25 livelli di volume                                                                                                      |
| Batteria   | Agli ioni di litio da 6300 mAh                                                                                                                                                                  |
| Rete       | Wi-Fi dual-band, Bluetooth / BLE. Collegamento Ethernet cablato possibile tramite uno splitter USB-C per Ethernet e alimentazione                                                               |
| Pulsanti   | Accensione, Volume su, Volume giù. Nessun motore di vibrazione                                                                                                                                  |
| Root       | Nessuno su Fire OS originale (bootloader bloccato, SELinux in modalità enforcing)                                                                                                               |
