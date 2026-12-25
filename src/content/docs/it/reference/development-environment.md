---
title: Ambiente di sviluppo
description: Gli strumenti per compilare l'app del pannello, come usare Docker e il devcontainer e cosa deve sapere chi mantiene un fork sulla firma.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Compila ha-paneld solo se vuoi contribuire al progetto o usare un fork. Per esplorare il codice sorgente, vedi il [guida al codice su DeepWiki](https://deepwiki.com/panel-assistant/android).

Se sul pannello è installata l'app ufficiale, [segui questi passaggi](#switch-between-the-official-app-and-your-own-build) per installare la tua build.

<a id="toolchain"></a>

## Strumenti

Su macOS o Windows, usa [Docker](#docker) o il [devcontainer](#devcontainer). Per compilare senza Docker né devcontainer, usa un computer Linux con un processore Intel o AMD a 64 bit. Installa:

- **JDK 17**
- Python 3
- L'SDK Android con **piattaforma 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 e CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Con Docker installato, lo script in [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) esegue la compilazione in un container.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Prima di eseguire lo script in un container che usa un daemon Docker esterno, leggi la nota su `HOST_WORKDIR` in `build.sh`.

Su un computer ARM, come un Mac con chip Apple, usa invece il devcontainer. Il software di gestione dei container deve poter eseguire programmi Intel (x86-64), ad esempio tramite Rosetta.

## Devcontainer

Apri il repository in VS Code, scegli **Riapri nel contenitore**, poi esegui i comandi nella sezione [Strumenti](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Misurare le prestazioni della plancia da un computer

Per l'uso quotidiano, vedi [Prestazioni](/it/manage/performance/). Per confrontare una plancia con e senza filtro entità, usa una copia locale del [repository ha-paneld](https://github.com/panel-assistant/android).

Non puoi eseguire il confronto se nella pagina **Configura** del pannello manca **Filtro entità**. In questo caso Panel Assistant 1.1 gestisce il filtro e non è possibile disattivarlo.

Su un pannello con l'app 1.1 gestito da Panel Assistant 1.1, l'**API REST** deve essere attiva. Altrimenti lo script riceve un errore HTTP 403. Finché l'**API REST** è attiva, chiunque sulla tua rete può usare l'API senza password.

1. Se il pannello richiede l'**API REST**, attivala in **Configura**, **Sistema**. Usa il pannello stesso o Panel Assistant, non la pagina web del pannello su un altro computer.
2. Attiva **Filtro entità** nella pagina **Configura** e attendi che la plancia si ricarichi. Apri la vista da misurare, poi esegui questo comando con l'indirizzo del pannello:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Disattiva **Filtro entità** e attendi che la plancia si ricarichi. Lo script non può rilevare un cambio di vista, quindi mantieni la stessa vista e lo stesso carico di lavoro, poi esegui:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Confronta i due risultati:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Riporta **Filtro entità** all'impostazione iniziale. Se hai attivato l'**API REST** per il confronto, disattivala di nuovo.

Ogni esecuzione dura per impostazione predefinita tre minuti, con 30 secondi di riscaldamento e interrogazioni ogni 10 secondi. Lo script non sovrascrive mai un file di output esistente. La prima richiesta può creare una chiave privata di installazione nell'app del pannello.

Lo script rifiuta un'esecuzione se:

- la modalità di filtro prevista non è attiva o il filtro passa a una modalità di ripiego;
- durante l'esecuzione cambia la revisione del filtro, la generazione del renderer, la build o la configurazione;
- rimangono meno di tre campioni, meno di tre campioni di utilizzo della CPU dell'intero pannello o meno di tre campioni di utilizzo della CPU del renderer nativo.

Il file dei risultati indica i motivi esatti. Anche il confronto può essere rifiutato se il pannello, l'istanza di Home Assistant, la plancia o un'impostazione rilevante sono diversi.

Le misurazioni del browser più vecchie di 15 secondi vengono segnalate come bloccate ed escluse dai riepiloghi.

Il numero di entità senza filtro è l'ultimo conteggio sincronizzato, non un conteggio in tempo reale.

Il JSON omette gli URL del pannello e di Home Assistant, l'ID del pannello, il percorso della plancia e gli ID delle entità.

<a id="signing"></a>

## Firma

Per le build di debug non serve configurare la firma. Usano il `debug.keystore` incluso nel repository o la tua chiave se `keystore.properties` ne fornisce una. Le versioni ufficiali usano la chiave privata del progetto.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Passare dall'app ufficiale alla propria build e viceversa

Android rifiuta gli aggiornamenti firmati con una chiave diversa. Devi prima disinstallare l'app ogni volta che passi da una di queste versioni a un'altra: una versione ufficiale, una build firmata con la tua chiave di rilascio o una build di debug.

1. Crea un backup `.hpb` completo e cifrato con **Scarica backup** in **Installa → Backup e ripristino**. Verifica che il file sia stato salvato: la disinstallazione rimuove i profili, lo stato appreso e la cronologia.
2. Leggi la sezione dedicata al tuo pannello in [Prima di rimuovere ha-paneld](/it/manage/removal-risks/).

   Su alcuni pannelli, dopo la rimozione non è più possibile accedere alle impostazioni di Android o al debug di rete. Per reinstallare l'app potrebbe quindi servire una procedura di recupero.

3. In Home Assistant scegli **Configura → Rimuovi da questo pannello**. Non riavviare il pannello finché non hai installato l'altra build.

   Se preferisci disinstallare tramite ADB, esegui entrambi i comandi:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Il primo revoca i diritti di amministratore del dispositivo, che impediscono la disinstallazione. Saltalo se l'app non è attiva come amministratore del dispositivo. Se `pm uninstall` restituisce `DELETE_FAILED_DEVICE_POLICY_MANAGER`, esegui il primo comando, attendi un secondo e riprova.

4. Installa l'altra build, poi [ripristina il backup](/it/manage/updates-and-recovery/) da **Installa → Ripristino**. Il pannello apprende di nuovo il catalogo delle entità e ricostruisce le cronologie di prossimità e delle condizioni ambientali.

Per tornare alla versione precedente, ripeti questi passaggi con un nuovo backup. Per l'app ufficiale, vedi [Reinstallare l'app su questo pannello](/it/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Firmare le proprie build

1. Crea una chiave:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Copia [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) in `keystore.properties` e compilalo. A questo punto `assembleRelease` genera una build firmata per il rilascio.

Chi mantiene un fork che pubblica versioni con tag tramite GitHub Actions deve anche:

- fornire la stessa chiave tramite i segreti del repository anziché tramite `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` e `ANDROID_KEY_PASSWORD`;
- sostituire l'impronta SHA-256 del certificato di firma ufficiale con quella del proprio certificato ovunque compaia nel repository (cerca `ac619330`);
- modificare `RELEASE_REPOSITORY` in `.github/workflows/release.yml` in modo che punti al proprio repository.

Il flusso di lavoro di rilascio rifiuta gli APK firmati con qualsiasi altra chiave.

:::danger
Non aggiungere mai al repository `keystore.properties` o il file `.jks` (entrambi sono ignorati da Git). Esegui il backup del keystore e della sua password. Senza di essi non potrai mai più aggiornare le tue build senza prima disinstallarle.
:::
