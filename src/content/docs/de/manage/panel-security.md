---
title: Panelkonto und Netzwerksicherheit
description: Wähle das Home Assistant-Konto, das dein Panel verwendet, und plane seinen Netzwerkzugriff.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Damit ein Panel auf Dashboards zugreifen kann, aber nicht auf die Einstellungen von Home Assistant, melde es als Benutzer ohne Administratorrechte an. [Lege diesen Benutzer bei Bedarf zuerst an](https://www.home-assistant.io/docs/configuration/user-configuration/). Einen Seitenleisteneintrag auszublenden, schränkt den Zugriff darauf nicht ein.

<a id="change-the-panels-sign-in"></a>

## Die Anmeldung des Panels ändern

1. Öffne in Home Assistant **Panel Assistant**, wähle das Panel und öffne dann dessen Registerkarte **Konfiguration**.
2. Wähle unter **Home Assistant-Verbindung** die Optionen **Neu verbinden** und **Link kopieren**.
3. Öffne den Link in einem privaten Browserfenster.
4. Melde dich mit dem bestehenden Home Assistant-Konto an, das das Panel verwenden soll. Lass den Browser zum Panel zurückkehren.
5. Wenn unter **Einstellungen → System → Reparaturen** die Meldung **Home Assistant-Benutzer für &lt;panel&gt; bestätigen** erscheint, wähle **Prüfen und bestätigen**. Bestätige nur, wenn der von dir gewählte Benutzer genannt wird.

Wenn dein Browser das Panel nicht erreichen kann, verbinde dich mit dem Netzwerk des Panels. Wenn das Panel nicht mit Home Assistant verbunden ist, melde dich direkt auf dem Panel an. Öffne dazu **Konfiguration** und dann **Home Assistant-Verbindung**.

<a id="which-account-a-new-panel-uses"></a>

## Welches Konto ein neues Panel verwendet

Ein neues Panel verwendet zunächst normalerweise das Home Assistant-Konto, mit dem du auf deinem Computer angemeldet bist, und dessen Berechtigungen. Bei USB-Installationen und auf Panels, die HTTP verwenden, bleibt das bei der Einrichtung verwendete Konto angemeldet. Bestehende Panels behalten ihr Konto, bis du es änderst.

Ein neues Panel kann zum gemeinsamen, nur lokal nutzbaren Panel Assistant-Konto ohne Administratorrechte wechseln, wenn alle folgenden Bedingungen erfüllt sind:

- Du installierst über das Netzwerk mit Panel Assistant 1.1 und einer kompatiblen Panel-App.
- Du richtest das Panel als Home Assistant-Administrator ein.
- Das Panel verbindet sich über eine vertrauenswürdige HTTPS-Verbindung mit Home Assistant.

<a id="give-the-panel-its-own-dashboard"></a>

## Dem Panel ein eigenes Dashboard geben

Home Assistant speichert für jeden Benutzer ein Standard-Dashboard und ein Design. Wenn das Panel einen eigenen Benutzer hat, kannst du beides ändern, ohne dass sich das auf dein Smartphone auswirkt.

Mit dem [integrierten Renderer](/de/manage/built-in-renderer/) kannst du beides auch auf der Registerkarte **Konfiguration** für dieses Panel einstellen:

- **Start-Dashboard**: Wähle ein Dashboard oder **Auto**, um das Standard-Dashboard des Panelbenutzers zu verwenden.
- **Dashboard-Design**: Wähle **Hell**, **Dunkel** oder **Home Assistant folgen**. Ein Design mit nur einem Modus [behält diesen Modus bei](/de/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Das Panel mit einem separaten Netzwerk verbinden

Ein Panel kann ein VLAN ohne Internetzugriff nutzen, wenn deine Firewall weiterhin zulässt, dass:

- das Panel und Home Assistant einander erreichen;
- ein Browser in deinem Netzwerk das Panel zur Anmeldung erreicht;
- Home Assistant die Update-Quelle erreicht.

In der Sicherheitsreferenz findest du die [Ports, die das Panel öffnen kann](/de/reference/security/#what-the-panel-opens).

Mit diesem Zugriff kann Panel Assistant Updates für die Panel-App und auf unterstützten Panels auch WebView-Updates senden.

Das Panel benötigt Internetzugriff zum Herunterladen von WebView, wenn du es zum ersten Mal über das Netzwerk installierst oder wenn Home Assistant [WebView nicht bereitstellen kann](/de/hardware/guides/update-the-webview/).

Ein separates Netzwerk schränkt die Rechte des Panelkontos nicht ein. Die Weboberfläche und die üblichen Bedienelemente des Panels setzen ein [vertrauenswürdiges lokales Netzwerk](/de/reference/security/) voraus.
