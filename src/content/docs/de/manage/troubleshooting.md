---
title: Fehlerbehebung
description: Was bei einem Wandpanel häufig schiefgeht und wo du zuerst nachsehen solltest.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Wenn keiner der folgenden Abschnitte zu deinem Problem passt, öffne den Bericht des Panels:

1. Öffne in Home Assistant **Einstellungen → Geräte & Dienste → Panel Assistant**. Öffne die Geräteseite des Panels und prüfe seinen Statussensor.
2. Wähle **Besuchen**.
3. Öffne auf der Karte **Funktionen** den **Diagnosebericht** (`/diag`).

Wenn Home Assistant das Panel nicht erreichen kann, prüfe die Stromversorgung und die Netzwerkverbindung des Panels. Öffne dann `http://<panel-address>:8888/diag` in einem Browser.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Das Dashboard ist leer, nur teilweise dargestellt oder voller Skriptfehler

1. Prüfe die System-WebView, die das Dashboard darstellt. Eine veraltete WebView ist die häufigste Ursache. [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/) zeigt dir, wie du sie auf deinem Panel aktualisierst.
2. Drücke auf der Geräteseite des Panels auf **Dashboard neu laden**.
3. Wenn das integrierte Dashboard nicht mehr reagiert, [aktiviere in Panel Assistant 1.1 die Schaltfläche **Dashboard-App neu starten** und drücke sie](/de/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app). Sie ist nur auf unterstützten Panels verfügbar.

Wenn die WebView aktuell ist, lies den Abschnitt [Start und Wiederherstellung](/de/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Das Dashboard ist langsam

Unter [Leistung](/de/manage/performance/) erfährst du, was du messen solltest und was meist hilft.

<a id="the-installer-cannot-reach-the-panel"></a>

## Das Installationsprogramm kann das Panel nicht erreichen

Über das Netzwerk:

1. Prüfe die Adresse des Panels in der Geräteliste deines Routers.
2. Prüfe in den Einstellungen des Panels, ob Netzwerk-Debugging (Netzwerk-ADB auf TCP-Port 5555) noch eingeschaltet ist. Manche Panels schalten es nach einem Neustart wieder aus.
3. Wenn das Panel dich auffordert, die Verbindung zu autorisieren, bestätige die Anfrage.

Über USB:

1. Verwende Chrome, Edge oder einen anderen Chromium-basierten Browser auf dem Computer, an den das Kabel angeschlossen ist.
2. Prüfe, ob USB-Debugging eingeschaltet ist, und probiere dann ein anderes Kabel aus.

[Panel vorbereiten](/de/install/prepare-a-panel/) und die [Hardwareseiten](/de/hardware/) erklären, wie du Debugging einschaltest. Wenn das Panel keine Netzwerkverbindung annimmt, [installiere über USB](/de/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## Eine Netzwerkinstallation wurde unterbrochen

Deinstalliere Panel Assistant nicht, lösche seine Daten nicht und setze das Panel nicht zurück.

Suche unten deine Meldung und folge den angegebenen Schritten.

Ist das Panel bereits hinzugefügt und wolltest du über **Konfigurieren** oder eine Reparatur Updates erlauben? Dann versuche es dort erneut. Füge die Integration nicht erneut hinzu, auch wenn ein Schritt dich dazu auffordert.

<a id="no-apk-was-installed"></a>

### Es wurde keine APK installiert

Die Meldung besagt, dass nichts installiert wurde, dass die App oder die APK (ihre Installationsdatei) nicht installiert wurde oder dass am Panel nichts geändert wurde.

1. Prüfe, ob das Panel eingeschaltet und unter derselben Adresse in deinem Netzwerk erreichbar ist.
2. Füge die Panel Assistant-Integration erneut hinzu und gib diese Adresse ein.
3. Wenn die Installation wieder an derselben Stelle anhält und Panel Assistant auf dem Panel vorhanden ist, folge dem nächsten Abschnitt. Andernfalls [bitte um Hilfe](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Installiert, aber nicht gestartet oder geprüft

Die Meldung besagt, dass Panel Assistant installiert ist, Home Assistant die App aber nicht starten, nicht erreichen oder die Prüfung nicht abschließen konnte.

1. Öffne Panel Assistant über die App-Liste des Panels und warte, bis der Einrichtungsbildschirm oder das Dashboard erscheint. Wenn beides ausbleibt, wiederhole die automatische Installation nicht. [Bitte um Hilfe](#the-install-may-have-changed-the-panel).
2. Füge die Panel Assistant-Integration mit derselben Adresse erneut hinzu. Wenn die App antwortet, installiert Home Assistant nichts.
3. Wenn „Einrichtung dieses Panels abschließen“ erscheint, wähle **Einrichtungsassistenten öffnen** und schließe die Einrichtung ab.
4. Wenn „Panel Assistant ist installiert, aber nicht verbunden“ erscheint, wähle **Mit Home Assistant verbinden**.

Home Assistant meldet möglicherweise, dass auf dem Panel bereits ein anderer Build installiert ist. Öffne in diesem Fall die App auf dem Panel, schließe den Dialog und füge das Panel erneut hinzu.

<a id="the-install-may-have-changed-the-panel"></a>

### Die Installation hat das Panel möglicherweise verändert

Die Meldung besagt, dass die Installation vorzeitig abgebrochen wurde, möglicherweise nicht abgeschlossen wurde oder ihr Abschluss nicht bestätigt werden konnte. In älteren Versionen hat das Installationsprogramm „mit einem unbekannten Ergebnis angehalten“ oder kann nicht nachweisen, dass ein Fortfahren sicher ist.

Versuche die automatische Installation noch nicht erneut. Wähle bei einer Reparatur erst dann **Erneut versuchen**, wenn du das Panel und den [Supportbericht](/de/home-assistant/support-report/) überprüft hast. Sieh dir das Panel an:

- **Panel Assistant wird angezeigt oder lässt sich über die App-Liste öffnen:** Folge dem [vorherigen Abschnitt](#installed-but-not-started-or-checked), um die App zu verbinden.
- **Panel Assistant ist nicht auf dem Panel:** Frage in den [Issues der Integration](https://github.com/panel-assistant/ha-integration/issues) nach. Gib das Panelmodell, die gewählte Version, die vollständige Meldung und die Home Assistant-Protokollzeilen mit `panel_assistant` an.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Die Hardware des Panels fehlt in Home Assistant

Die [Hardwareseiten](/de/hardware/) beschreiben, was jedes Panel bereitstellt.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Der Bildschirm des Panels bleibt schwarz oder eine App ist eingefroren

Folge der Anleitung [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/). Lies zuerst die Hinweise zur elektrischen Sicherheit. Wenn sich das Panel nicht wiederherstellen lässt, lies [Ein defektes Panel ersetzen](/de/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Zertifikatsfehler bei HTTPS und Let's Encrypt

Dieser Abschnitt gilt, wenn nur das Panel ein nicht vertrauenswürdiges Zertifikat meldet. Prüfe, ob dein Reverse-Proxy eine reine ECDSA-Kette über `ISRG Root X2` ohne Quersignatur von `ISRG Root X1` ausliefert. Falls ja, stelle den Proxy oder ACME-Client so ein, dass er das Zertifikat mit der Standardkette bis `ISRG Root X1` ausliefert.

Die archivierten vollständigen ROMs der Wandpanels enthalten folgende Stammzertifikate:

- **ISRG Root X1 (`6187b673.0`):** Auf allen vorhanden.
- **ISRG Root X2 (`8794b4e3.0`):** Auf Panels mit Android 14 vorhanden, etwa Sunworld P76S01 und ZHICAI SMT1019. Auch auf dem Shelly Wall Display ab Firmware 2.8.5 vorhanden. Auf allen anderen archivierten Panels mit Android 8.1, 9, 10 und 11 fehlt dieses Stammzertifikat.

In Panel Assistant 1.1 zeigt die Zeile `[tls-trust]` im `/diag`-Bericht des Panels, welchen dieser Stammzertifikate das Panel vertraut.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## Die Uhrzeit oder Zeitzone des Panels stimmt nicht

Prüfe in Panel Assistant 1.1 mit der Panel-App 1.1, ob **Uhrzeit und Zeitzone von Home Assistant verwenden** eingeschaltet ist. Das Panel prüft alle fünf Minuten die Uhrzeit von Home Assistant.

Weicht die Uhrzeit so stark ab, dass das Panel keine sichere Verbindung aufbauen kann, musst du die Uhr gegebenenfalls von Hand stellen.

<a id="see-the-panels-live-log"></a>

## Live-Protokoll des Panels ansehen

- **Panel Assistant 1.1:** Öffne **Alle Panels** in der Panel Assistant-Seitenleiste und wähle **Protokolle**.
- **Panel Assistant 1.0:** Verwende die Registerkarte **Protokolle** auf der eigenen Seite des Panels.

Lass in 1.1 die Registerkarte geöffnet. Wenn du kein Protokollziel einrichtest, zeigt sie nur Zeilen an, solange sie geöffnet ist. Ein Neustart von Home Assistant löscht die angezeigten Zeilen.

<a id="something-else"></a>

## Etwas anderes

Frage in den [Issues der Integration](https://github.com/panel-assistant/ha-integration/issues) oder, wenn es um die Panel-App selbst geht, in den [ha-paneld-Issues](https://github.com/panel-assistant/android/issues) nach. Nenne das Panelmodell und die auf der Geräteseite des Panels angezeigte Version. Lade dort die Diagnosedaten herunter und füge sie bei.

Lies die Diagnosedaten vor dem Veröffentlichen durch. Entferne alles, was dein Panel, dein Netzwerk oder deine Home Assistant-Einrichtung identifiziert.
