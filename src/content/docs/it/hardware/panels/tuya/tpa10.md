---
title: Tuya TPA10
description: Abilita ADB e sostituisci il vecchio WebView sul Tuya TPA10, un pannello da parete Rockchip rk3566 da 10,1 pollici, e verifica cosa funziona con ciascun firmware.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 pollici, 1920 × 1200
support: Completo
root: "Dipende dal firmware. Il controllo completo dell'hardware è stato verificato con l'helper root su 2.6.8-beta.33. I proprietari segnalano che su 3.6.023 manca l'accesso root e l'app funziona senza."
webview_ships_with: 'Chromium 83 sulla build 2.6.8-beta.33 testata, 141.0.7390.111 su 3.6.023 (segnalazione di un proprietario)'
webview_can_reach: 'Chromium 156.0.8078.47 verificato sulla versione 2.6.8-beta.33 dopo una sostituzione con root e un aggiornamento con lo stesso firmatario. Il limite massimo non è stato determinato.'
released: '2023-08 (stima)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Nome nel catalogo Tuya'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Nome usato nella vendita al dettaglio e nella registrazione FCC'
  - brand: Tuya
    name: 'T2E'
    note: 'Nome del modello nei cataloghi commerciali e sui marketplace'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Nome commerciale MOES, SKU CCP-TY10. Un proprietario riferisce che il dispositivo nella confezione è un TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Controlla la versione del firmware del pannello prima di iniziare. Questa procedura è stata testata su un dispositivo Android 11 [con accesso root](/it/hardware/guides/root-access/) e firmware `2.6.8-beta.33`.

1. Su questa build, [abilita ADB tramite USB](#gaining-adb-and-root-access).
2. [Sostituisci WebView](#webview-update-this-first), il motore del browser che visualizza la plancia. Quello di serie è troppo vecchio per una plancia attuale di Home Assistant.
3. [Installa l'app del pannello](/it/install/installing-ha-paneld/).

Sul firmware `3.6.023`, la WebView è abbastanza recente e non serve l’accesso root, ma il pannello rifiuta l’installazione di app tramite ADB. Dalla versione 1.1.0-rc2, Panel Assistant [installa l’app tramite l’app File del pannello](#install-on-firmware-36023) e ti indica cosa toccare.

Per qualsiasi altra build, leggi prima [Firmware e accesso root](#firmware-and-root-access). L'accesso root potrebbe mancare ed è necessario per la procedura relativa alla WebView.

Non intendi ottenere l'accesso root? Prima dell'acquisto o dell'installazione, controlla [cosa funziona senza root](#using-panel-assistant-without-root).

Il TPA10 è venduto anche come TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX e SmartOS Xinch. Il suo FCC ID è [2A789-TPA10](https://fccid.io/2A789-TPA10), registrato come "Control Panel MAX". I nomi dei pacchetti delle app del produttore iniziano con `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Ottenere l'accesso ad adb e i privilegi di root

Questa procedura è stata verificata sulla versione `2.6.8-beta.33`. Ti servono un computer con [`adb`](/it/hardware/tools/) e un cavo USB. La porta USB-C può alimentare il pannello quando è staccato dalla piastra di supporto a parete.

**1. Attiva le Opzioni sviluppatore.** Apri Impostazioni, _Informazioni_ e tocca sette volte il numero della build o della versione.

**2. Apri l'app diagnostica di Tuya** dalle Opzioni sviluppatore (l'interfaccia è solo in cinese). Finché l'app è aperta, ADB tramite USB funziona senza la password ADB del pannello.

**3. Collega il cavo USB e verifica l'accesso root.** Non premere il pulsante incassato nel forellino accanto alla porta USB-C.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Fermati qui se il secondo comando non mostra `uid=0`.

**4. Mantieni ADB attivo dopo il riavvio.** Salva lo script seguente come `persist-adb.sh`.

Sostituisci la riga `PASTE` con il contenuto di `~/.android/adbkey.pub` di ciascun computer che userai, una chiave per riga.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Tieni aperta l'app diagnostica ed esegui lo script:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Connettiti tramite Wi-Fi.** Con il pannello connesso al Wi-Fi, esegui `adb connect <panel-ip>:5555` da uno di quei computer.

Il ripristino delle impostazioni di fabbrica cancella questa configurazione, quindi esegui di nuovo lo script dopo il ripristino.

Il metodo della comunità per ottenere la password di "Abilita ADB" [non ha funzionato](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) sul dispositivo testato.

:::danger
Disabilitare troppo presto i pacchetti del produttore `com.smartos.xinch.*` può impedirti di accedere al pannello. Fallo per ultimo, una volta verificato che ADB sia affidabile e che tu abbia un'alternativa ai pulsanti fisici. L'app del pannello offre le azioni **Indietro** e **Plancia** e le entità per la retroilluminazione dei pulsanti e il LED.
:::

Se ADB funziona ancora, puoi [riattivare un pacchetto disabilitato](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) con `pm enable`.

<a id="webview-update-this-first"></a>

## Aggiorna prima WebView

La WebView preinstallata su `2.6.8-beta.33` è **Chrome 83**. Questa procedura la sostituisce con **LineageOS System WebView 150** e richiede l'accesso root. Nessuna sostituzione senza root è stata verificata e Panel Assistant non può eseguire questa prima sostituzione per te. Sul firmware `3.6.023` la procedura non serve perché, secondo i proprietari, include WebView 141.

Al primo tentativo, un semplice `adb install -r` non riesce e restituisce `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Una build di `com.google.android.webview` si installa ma non viene mai selezionata.

Prima di iniziare, [esegui il backup del firmware](/it/hardware/guides/firmware-backup-and-restore/).

**1. Scarica WebView** sul computer:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Connettiti e verifica l'accesso root.** Tieni aperto questo terminale per tutta la procedura.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Disattiva verity** una sola volta, se il sistema del pannello non è mai stato modificato.

Collega prima il cavo USB. `adb root` è più affidabile tramite USB che tramite rete. Il comando seguente riavvia il pannello, quindi ripeti il passaggio 2 dopo il riavvio.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Copia il nuovo WebView sul pannello ed esegui il backup dei vecchi file.** Prosegui solo se entrambi i backup sono riusciti.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Sostituisci il file di WebView.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Rimuovi la voce del vecchio WebView da `packages.xml`.** Non modificare il file a mano e fermati se lo script segnala un errore.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Rimetti il file al suo posto e riavvia.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Verifica il motore.** Apri sul pannello una qualsiasi pagina che mostra il tuo user agent e cerca `Chrome/150.0.7871.63`.

Le impostazioni di WebView di Android potrebbero mostrare ancora `83.0.4103.120` anche se la sostituzione è riuscita.

**Se qualcosa va storto**, ricopia i backup del passaggio 4 nelle posizioni originali, poi riavvia:

- Da `/data/local/tmp/webview.bak` a `/product/app/webview/webview.apk`
- Da `/data/local/tmp/packages.xml.bak` a `/data/system/packages.xml`

Usa gli stessi comandi `mount`, `chown`, `chmod` e `restorecon` dei passaggi 5 e 7. Se il pannello non risponde, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

Le versioni successive di LineageOS si installano con `adb install -r`. L'aggiornamento alla versione **156.0.8078.47** ha funzionato sulla build testata. [Cromite 147](/it/hardware/tools/) è un'alternativa, ma richiede un tocco per avviare i flussi delle fotocamere.

Con più schede fotocamera in diretta a 720p si possono perdere fotogrammi. Usa flussi a risoluzione inferiore o meno schede con riproduzione automatica.

<a id="firmware-and-root-access"></a>

## Firmware e accesso root

Non sono state trovate note di rilascio del firmware del produttore per questo pannello. A eccezione della versione `2.6.8-beta.33`, i dati della tabella provengono dalle segnalazioni dei proprietari.

| Firmware             | Accesso root e WebView                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `2.6.8-beta.33`      | Testato. Build `userdebug` con `su` disponibile nella shell.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `2.8.0beta9`         | [Un proprietario](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) usa questa versione su un pannello con accesso root. [Un altro](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) descrive un firmware `userdebug` del TPA10 che include `su` ma ne impedisce l'uso alle app.                                                                                                |
| `2.9.604`            | [L'aggiornamento del produttore](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) ha rimosso `su`, disabilitato `adb root` e ripristinato il vecchio WebView di serie. I risultati con Magisk variano: [root ripristinato](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [root perso al secondo avvio](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`            | [Un proprietario di TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) segnala l'assenza di `su`, il rifiuto di `adb disable-verity` e una mancata corrispondenza della firma di WebView.                                                                                                                                                                                                                                |
| Altre versioni `3.x` | [Un proprietario di TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) riferisce che la password ADB ha funzionato ma non ha concesso l'accesso root.                                                                                                                                                                                                                                                                   |
| `3.6.023`            | [Due proprietari di TPA10-M2E](https://github.com/panel-assistant/android/issues/249) segnalano che manca l'accesso root, la WebView è la 141.0.7390.111 e le installazioni tramite ADB falliscono con l'errore `SHELL Not Allowed`. L'app [si installa dall'app File](#install-on-firmware-36023).                                                                                                                                                                |

Se ti serve l'accesso root o un WebView sostitutivo, [evita l'aggiornamento del produttore](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) a meno che tu non possa confermare che li mantiene.

Prima di cambiare firmware, leggi le [note sul backup e sul ripristino del TPA10](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Non cancellare mai `vendor_storage` e non combinare mai file `boot`, `dtbo` e `vbmeta` di revisioni hardware diverse, come M2E e M3.

Un fornitore indica che il TPA10-M2E e il TPA10-M2U sono [compatibili con gli impianti citofonici degli edifici](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Un proprietario riferisce che il videocitofono fornito con il pannello [smette di funzionare dopo un cambio di firmware o un ripristino](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Installazione sul firmware 3.6.023

Questo firmware rifiuta l'installazione di qualsiasi app tramite ADB con l'errore `SHELL Not Allowed`. L'app File del pannello può comunque installare le app senza root. spsneo ha scoperto questo metodo e Jonnyboyraver lo ha usato per installare Panel Assistant 1.0.11, ciascuno sul proprio TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Non lo abbiamo testato direttamente.

La [guida di spsneo](https://diy.spsneo.com/tpa10-home-assistant/) spiega come attivare ADB su questo firmware e indica anche la password. Dalla versione 1.1.0-rc2, una volta attivato ADB, [procedi con l’installazione come di consueto](/it/install/installing-ha-paneld/) e segui le indicazioni del messaggio sull’app File.

Se usi una versione precedente o se Panel Assistant non riesce ad aprire l’app File, esegui l’installazione manualmente. Ti servono un computer con [`adb`](/it/hardware/tools/) e un cavo USB.

1. Scarica il file `.apk` dell'app per il pannello dall'[ultima versione](https://github.com/panel-assistant/android/releases/latest) e rinominalo `panel-assistant.apk`.
2. Riattiva il pannello, copia il file sul pannello, autorizza l'app File a installare app e aprila:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Sul pannello, tocca **☰**, **TPA10**, **Download**, poi il file, quindi **Installa** e **Apri**. Non usare la scorciatoia **Downloads**: se tocchi il file da lì, non succede nulla. Se **TPA10** non compare, tocca **⋮**, poi **Mostra memoria interna**.
4. Concedi all'app le autorizzazioni necessarie, inclusa quella per installare i propri aggiornamenti:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Nelle impostazioni Android del pannello, concedi all'app l'autorizzazione **Mostra sopra altre app** per consentire allo schermo di diventare completamente nero. Attiva il servizio di accessibilità dell'app per i pulsanti laterali.
6. Per fare pulizia, elimina la copia e revoca l'autorizzazione all'app File. Abbiamo aggiunto noi questo passaggio, che non compare nelle segnalazioni dei proprietari:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Aggiungi il pannello](/it/install/installing-ha-paneld/#over-the-network) in Home Assistant.

Per gli aggiornamenti dovrebbe poi bastare un tocco sul pannello. Nessuno ha ancora segnalato di aver eseguito un aggiornamento su questo firmware, quindi [facci sapere come va il tuo](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver conferma il funzionamento di accensione, spegnimento e regolazione della luminosità dello schermo, dei quattro pulsanti laterali, dei sensori di prossimità e luminosità e delle istantanee della fotocamera. Su questo firmware l'app non può controllare il LED né la retroilluminazione dei pulsanti. Inoltre, il firmware Tuya continua a modificare luminosità e volume quando premi un pulsante laterale. Dopo uno spegnimento completo, la dashboard è ricomparsa da sola.

<a id="using-panel-assistant-without-root"></a>

### Usare Panel Assistant senza root

Il firmware deve consentire l'installazione di app o permettere all'app File di installarle, come su [`3.6.023`](#install-on-firmware-36023).

**La dashboard:** la WebView preinstallata su `2.6.8-beta.33` è [troppo vecchia per una dashboard moderna](/it/hardware/guides/home-assistant-frontend-floor/) e nessuna sostituzione senza root è stata verificata. Secondo i proprietari, quella su `3.6.023` è abbastanza recente. La tabella copre tutto il resto. Nelle build più recenti potrebbero mancare alcuni dei sensori o delle autorizzazioni elencati sotto.

| Funzione                                                              | Senza root                                                                                                                                  |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Prossimità e luce ambiente                                            | Funzionano                                                                                                                                  |
| Temperatura e umidità ambiente                                        | Funzionano dalla versione 1.1 dell'app del pannello                                                                                         |
| Luminosità dello schermo                                              | Richiede l'autorizzazione **Modifica impostazioni di sistema**                                                                              |
| Quattro pulsanti laterali e Indietro                                  | Richiedono l'attivazione di Accessibilità                                                                                                   |
| Fotocamera e microfoni                                                | Richiedono le autorizzazioni Android                                                                                                        |
| Spegnimento completo dello schermo                                    | Richiede **Mostra sopra altre app** (segnalazione di un proprietario su `3.6.023`), altrimenti lo schermo si limita a ridurre la luminosità |
| LED RGB e retroilluminazione dei pulsanti                             | Richiedono l'helper root                                                                                                                    |
| Evento dell'interruttore arancione (`KEYCODE_MUTE`) in Home Assistant | Richiede l'helper root                                                                                                                      |

L'helper root è [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), un piccolo servizio che viene eseguito come root.

## Hardware

| Componente            | Dettagli                                                                                                                                                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Processore            | Rockchip **rk3566**, app a 32 bit (`armeabi-v7a`)                                                                                                                                                                                 |
| Schermo               | 10,1 pollici, **1920×1200** in orizzontale, 56 Hz. La densità di Android è **240 dpi**, quella consigliata è 212                                                                                                                  |
| Audio                 | **Microfoni** e **altoparlante**. Funziona con l'[assistente vocale](/it/manage/voice-assistant/) a distanza ravvicinata. Non sono stati verificati la ricezione a distanza e l'ascolto con musica di sottofondo                  |
| Radio                 | Wi-Fi, Bluetooth e BLE. **Niente NFC, IR o rete cellulare.** Un proprietario segnala [Zigbee su un MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant non lo usa |
| Rete cablata          | Ethernet con PoE, tramite `com.smartos.xinch.platform.ethernet` del produttore                                                                                                                                                    |
| Prossimità            | Evisionics **VI5300** a tempo di volo                                                                                                                                                                                             |
| Temperatura e umidità | **CHT8305**                                                                                                                                                                                                                       |
| Luce ambiente         | **CG5256**                                                                                                                                                                                                                        |
| Fotocamera            | GalaxyCore **GC05A2 / GC5035**, 2592×1944, senza flash né autofocus. Encoder hardware H.264, nessun encoder hardware HEVC                                                                                                         |
| Uscita                | Circa agosto 2023 (stima), in base all'[approvazione FCC ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                            |

## LED

Il LED RGB frontale si trova in `/sys/class/leds/avs-pwm-led/`. Usa `avsux_animation` per scrivere sul LED. Scrivere `custom_animation` in `avsux_select` può **riavviare il pannello**.

<a id="sensors"></a>

## Sensori

Per compensare il calore prodotto dal pannello stesso, imposta **Correzione temperatura ambiente** in Configura, Sensori, nella vista Avanzate.

Per la prossimità, esegui la configurazione guidata sul pannello.

<a id="buttons"></a>

## Pulsanti

- **Quattro pulsanti laterali:** inviano i tasti da `F1` a `F4`.
- **Pulsante arancione:** un interruttore che disattiva fisicamente i microfoni.
- **Pulsante nel forellino:** non premerlo. La sua funzione non è confermata, quindi non farci affidamento per recuperare il pannello.

<a id="camera"></a>

## Fotocamera

La fotocamera è **disattivata per impostazione predefinita**. Attiva **Fotocamera** nella scheda Fotocamera in Configura. Si avvia a 720p, 15 fps e 2000 kbps.

Il flusso H.264 è disponibile su `rtsp://<panel>:8554/live`, con audio ambiente se il microfono è disponibile e il suo utilizzo è autorizzato.

Quando la fotocamera si attiva, una luce rossa lampeggia nella parte superiore dello schermo. I lampeggi rallentano fino a circa uno al minuto, quindi l'assenza di luce non significa che la fotocamera sia disattivata.

Quando lo schermo è spento, si accende invece il LED RGB in rosso. Se il LED non può accendersi, la fotocamera si arresta.

Non mostrare la fotocamera di questo pannello sulla plancia del pannello stesso.
