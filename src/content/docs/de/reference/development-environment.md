---
title: Entwicklungsumgebung
description: Werkzeuge zum Erstellen der Panel-App, Builds mit Docker oder Devcontainer und Hinweise zur Signierung bei einem Fork.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Baue ha-paneld nur selbst, wenn du zum Projekt beitragen oder einen Fork betreiben möchtest. Eine Einführung in den Quellcode bietet der [Code-Rundgang auf DeepWiki](https://deepwiki.com/panel-assistant/android).

Wenn auf deinem Panel die offizielle App läuft, folge der [Anleitung zum Wechsel](#switch-between-the-official-app-and-your-own-build), um deinen eigenen Build zu installieren.

<a id="toolchain"></a>

## Werkzeuge

Verwende unter macOS oder Windows [Docker](#docker) oder den [Devcontainer](#devcontainer). Zum Bauen ohne Container benötigst du einen Linux-Rechner mit einem 64-Bit-Prozessor von Intel oder AMD. Installiere folgende Werkzeuge:

- **JDK 17**
- Python 3
- Ein Android SDK mit **Plattform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 und CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Wenn Docker installiert ist, führt das Skript in [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) den Build in einem Container aus.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Wenn du das Skript in einem Container ausführen möchtest, der einen externen Docker-Daemon nutzt, lies zuerst den Hinweis zu `HOST_WORKDIR` in `build.sh`.

Verwende auf einem ARM-Rechner wie einem Mac mit Apple-Chip stattdessen den Devcontainer. Deine Containersoftware muss Intel-Programme (x86-64) ausführen können, etwa über Rosetta.

## Devcontainer

Öffne das Repository in VS Code, wähle **In Container erneut öffnen** und führe anschließend die Befehle unter [Werkzeuge](#toolchain) aus.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Dashboardleistung von einem Computer aus messen

Für den Alltag siehe [Leistung](/de/manage/performance/). Um ein Dashboard mit und ohne Entitätenfilter zu vergleichen, verwende einen Checkout des [ha-paneld-Repositorys](https://github.com/panel-assistant/android).

Dieser Vergleich ist nicht möglich, wenn auf der Seite **Konfigurieren** des Panels die Option **Entitätenfilterung** fehlt. In diesem Fall verwaltet Panel Assistant 1.1 den Filter und du kannst ihn nicht ausschalten.

Auf einem Panel mit der App-Version 1.1, das von Panel Assistant 1.1 verwaltet wird, muss die **REST-API** aktiviert sein. Andernfalls erhält das Skript den HTTP-Fehler 403. Solange die **REST-API** aktiviert ist, kann jeder in deinem Netzwerk die API ohne Passwort nutzen.

1. Wenn dein Panel die **REST-API** benötigt, aktiviere sie unter **Konfigurieren**, **System**. Verwende dazu das Panel selbst oder Panel Assistant, nicht die Webseite des Panels auf einem anderen Computer.
2. Aktiviere auf der Seite **Konfigurieren** die **Entitätenfilterung** und warte, bis das Dashboard neu geladen wurde. Öffne die Ansicht, die du messen möchtest, und führe dann diesen Befehl mit der Adresse deines Panels aus:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Deaktiviere die **Entitätenfilterung** und warte, bis das Dashboard neu geladen wurde. Das Skript erkennt einen Wechsel der Ansicht nicht. Behalte daher dieselbe Ansicht und Arbeitslast bei und führe dann diesen Befehl aus:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Vergleiche die beiden Ergebnisse:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Stelle die **Entitätenfilterung** wieder so ein wie zuvor. Wenn du die **REST-API** für die Messung aktiviert hast, deaktiviere sie wieder.

Jeder Durchlauf dauert standardmäßig drei Minuten mit 30 Sekunden Aufwärmzeit und Abfragen alle 10 Sekunden. Das Skript überschreibt nie eine vorhandene Ausgabedatei. Seine erste Anfrage kann einen privaten Installationsschlüssel in der Panel-App erzeugen.

Ein Durchlauf wird abgelehnt, wenn:

- der erwartete Filtermodus nicht aktiv ist oder die Filterung auf den Ausweichmodus zurückfällt;
- sich Filterrevision, Renderergeneration, Build oder Konfiguration während des Durchlaufs ändern;
- weniger als drei Stichproben, drei CPU-Stichproben für das gesamte Panel oder drei CPU-Stichproben für den nativen Renderer verbleiben.

Die Ergebnisdatei enthält die genauen Gründe. Der Vergleich kann auch abgelehnt werden, wenn das Panel, die Home Assistant-Instanz, das Dashboard oder eine relevante Einstellung abweicht.

Browsermesswerte, die älter als 15 Sekunden sind, werden als festgefahren gemeldet und in den Zusammenfassungen ausgelassen.

Die ungefilterte Entitätenanzahl ist der zuletzt synchronisierte Wert, kein Live-Wert.

Das JSON enthält weder die URLs von Panel und Home Assistant noch die Panel-ID, den Dashboardpfad oder die Entitäts-IDs.

<a id="signing"></a>

## Signierung

Für Debug-Builds musst du keine Signierung konfigurieren. Sie verwenden den eingecheckten `debug.keystore` oder deinen eigenen Schlüssel, wenn `keystore.properties` einen bereitstellt. Offizielle Veröffentlichungen werden mit dem privaten Schlüssel des Projekts signiert.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Zwischen der offiziellen App und deinem eigenen Build wechseln

Android verweigert ein Update, das mit einem anderen Schlüssel signiert ist. Wenn du zwischen einer offiziellen Veröffentlichung, einem mit deinem eigenen Release-Schlüssel signierten Build und einem Debug-Build wechselst, musst du die App zuerst deinstallieren.

1. Erstelle unter **Installation → Sicherung & Wiederherstellung** mit **Sicherung herunterladen** eine vollständige verschlüsselte `.hpb`-Sicherung. Prüfe, ob die Datei gespeichert wurde. Die Deinstallation entfernt Profile, den erlernten Zustand und den Verlauf.
2. Lies den Abschnitt zu deinem Panel unter [Bevor du ha-paneld entfernst](/de/manage/removal-risks/).

   Bei einigen Panels gibt es nach dem Entfernen keinen Weg mehr zurück zu den Android-Einstellungen oder zum Netzwerk-Debugging. Für die Neuinstallation kann dann ein Wiederherstellungsverfahren nötig sein.

3. Wähle in Home Assistant **Konfigurieren → Von diesem Panel entfernen**. Starte das Panel erst neu, wenn der andere Build installiert ist.

   Wenn du die App stattdessen über ADB deinstallieren möchtest, führe beide Befehle aus:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Der erste Befehl entzieht der App die Geräteadministratorrechte, die die Deinstallation verhindern. Überspringe ihn, wenn die App kein aktiver Geräteadministrator ist. Gibt `pm uninstall` den Fehler `DELETE_FAILED_DEVICE_POLICY_MANAGER` zurück, führe den ersten Befehl aus, warte eine Sekunde und versuche es dann erneut.

4. Installiere den anderen Build und [stelle unter **Installation → Wiederherstellen** die Sicherung wieder her](/de/manage/updates-and-recovery/). Das Panel lernt seinen Entitätenkatalog sowie die Verläufe der Näherungs- und Umgebungswerte neu.

Um zurückzuwechseln, wiederhole diese Schritte mit einer neuen Sicherung. Für die offizielle App siehe [Dieses Panel neu installieren](/de/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Eigene Builds signieren

1. Erstelle einen Schlüssel:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Kopiere [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) nach `keystore.properties` und fülle die Datei aus. `assembleRelease` signiert den Build dann mit dem Release-Schlüssel.

Für einen Fork, der mit Tags versehene Releases über GitHub Actions veröffentlicht, musst du außerdem:

- denselben Schlüssel anstelle von `keystore.properties` über die Repository-Secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` und `ANDROID_KEY_PASSWORD` bereitstellen;
- den SHA-256-Fingerabdruck des offiziellen Signaturzertifikats überall im Repository durch deinen eigenen ersetzen (suche nach `ac619330`);
- `RELEASE_REPOSITORY` in `.github/workflows/release.yml` auf dein eigenes Repository setzen.

Der Release-Workflow lehnt jedes APK ab, das mit einem anderen Schlüssel signiert ist.

:::danger
Committe niemals `keystore.properties` oder die `.jks`-Datei (beide werden von Git ignoriert). Sichere den Keystore und sein Passwort. Ohne sie musst du deine eigenen Builds vor jedem weiteren Update deinstallieren.
:::
