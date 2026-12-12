---
title: Panelkonto und Netzwerksicherheit
description: Wähle das Home Assistant-Konto, das dein Panel verwendet, und plane seinen Netzwerkzugriff.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

## Welches Home Assistant-Konto verwendet das Panel?

Wenn du über Panel Assistant ein neues Panel hinzufügst, beginnt die Browser-Anmeldung normalerweise mit dem Home Assistant-Konto, das bereits auf deinem Computer angemeldet ist. Dieses Konto kann gemäß seinen Berechtigungen Dashboards laden und mit Home Assistant kommunizieren.

Bei einer neuen Netzwerkinstallation mit Panel Assistant 1.1 und einer kompatiblen Panel-App kann das Panel zum gemeinsamen, nur lokal nutzbaren Panel Assistant-Konto wechseln. Dazu musst du das Panel als Home Assistant-Administrator einrichten, und das Panel muss sich über eine vertrauenswürdige HTTPS-Verbindung mit Home Assistant verbinden. Panel Assistant legt diesen Benutzer ohne Administratorrechte bei Bedarf an. USB-Installationen und Panels, die HTTP verwenden, behalten ihre Anmeldung aus der Einrichtung. Bestehende Panels behalten ihre aktuelle Anmeldung, bis du sie änderst. Du kannst einen separaten bestehenden Benutzer ohne Administratorrechte verwenden, wenn du Dashboard-Zugriff ohne Zugriff auf die Einstellungen von Home Assistant ermöglichen möchtest.

Home Assistant speichert außerdem für jeden Benutzer ein Standard-Dashboard und ein Design. Ein Panelbenutzer kann ein eigenes Wand-Dashboard und Erscheinungsbild haben, ohne die Auswahl auf deinem Smartphone oder Computer zu verändern. Der integrierte Renderer verwendet dieses Standard-Dashboard, wenn **Start-Dashboard** auf **Auto** eingestellt ist. Ein in den Paneleinstellungen ausgewähltes Dashboard hat Vorrang. Unter **Dashboard-Theme** kannst du für dieses Panel **Home Assistant folgen**, **Hell** oder **Dunkel** wählen, ohne den im Home Assistant-Profil gespeicherten hellen oder dunklen Modus zu ändern. Ein benanntes Home Assistant-Design mit nur einem Modus verwendet weiterhin seinen eigenen Modus.

Unter **Home Assistant → Benutzerprofil → Allgemein** kannst du dem Panelbenutzer eigene Seitenleisteneinträge und deren Reihenfolge, eine Sprache, Zeitzone sowie Zahlen-, Datums- und Zeitformate geben. Die Einstellungen der Seitenleiste wirken sich aus, wenn die Seitenleiste sichtbar ist. Der integrierte Renderer blendet die angedockte Seitenleiste beim ersten Start aus. Einen Seitenleisteneintrag auszublenden, schränkt den Zugriff darauf nicht ein. Diese Kontoeinstellungen beschreibt die [Anleitung zum Benutzerprofil von Home Assistant](https://www.home-assistant.io/docs/configuration/user-configuration/).

### Die Anmeldung des Panels ändern

Öffne in Home Assistant **Panel Assistant**, wähle das Panel und öffne dann dessen Registerkarte **Konfiguration**. Wähle unter **Browser-Anmeldung** die Optionen **Neu verbinden** und **Link kopieren**. Öffne diesen Link in einem privaten Browserfenster, melde dich bei Home Assistant als der bestehende Benutzer an, den das Panel verwenden soll, und lasse den Browser zum Panel zurückkehren. Ein privates Fenster hilft, wenn dein üblicher Browser bereits als Administrator angemeldet ist. Du kannst **Konfiguration** auch direkt auf dem Panel öffnen und dort die Browser-Anmeldung starten. Wenn Home Assistant anschließend unter **Einstellungen → Reparaturen** meldet, dass der Panelbenutzer nicht übereinstimmt, bestätige, dass der genannte neue Benutzer der von dir gewählte ist.

Der Browser muss sowohl Home Assistant als auch die lokale Adresse des Panels erreichen können, um die Anmeldung abzuschließen. Auch das Panel muss Home Assistant erreichen können. Wenn du „Konfiguration“ aus der Ferne über Home Assistant geöffnet hast, dein Browser die lokale Adresse des Panels aber nicht erreichen kann, schließe die Anmeldung ab, während du mit dem Netzwerk des Panels verbunden bist, oder direkt auf dem Panel.

## Das Panel in ein separates Netzwerk setzen

Ein Panel kann ein VLAN ohne Internetzugriff nutzen, wenn deine Firewall weiterhin Verbindungen zwischen Panel und Home Assistant in beide Richtungen zulässt und ein Browser in deinem Netzwerk das Panel erreichen kann, wenn sich jemand anmelden muss. Das Panel verwendet die lokale Adresse von Home Assistant für die Anmeldung und sein Dashboard. Home Assistant muss das Panel auch für die Verwaltung und für Updates erreichen können.

Panel Assistant kann ein verifiziertes Update der Panel-App auf dem Home Assistant-Rechner abrufen und über das lokale Netzwerk an das Panel senden. Home Assistant benötigt weiterhin Zugriff auf die Update-Quelle. Auf unterstützten Panels kann Panel Assistant auch ein verifiziertes WebView-Update abrufen und über die authentifizierte Verbindung des Panels senden, auch während eines Updates der Panel-App. Auf diesem Weg benötigt das Panel selbst keinen Internetzugriff. Wenn Home Assistant die WebView-Datei nicht bereitstellen kann, versucht das Panel, sie direkt herunterzuladen. Bei einer ersten Netzwerkinstallation lädt das Panel die Datei im verwalteten WebView-Schritt ebenfalls direkt herunter. Für diese direkten Downloads benötigt das Panel Internetzugriff. Plane auch den von deinem Panel unterstützten [WebView-Updateweg](/de/hardware/guides/update-the-webview/).

Die Trennung der Netzwerke begrenzt, welche Geräte die Weboberfläche und API des Panels erreichen können. Sie verringert nicht die Rechte eines Home Assistant-Kontos, das bereits auf dem Panel angemeldet ist. Wenn das Panel ein Administratorkonto verwendet, bleibt diese Anmeldung auch in einem isolierten VLAN eine Administratoranmeldung. Wähle das Konto und die Firewallregeln passend dazu, was du an der Wand und im lokalen Netzwerk für vertrauenswürdig hältst.

Die Weboberfläche und die gewöhnlichen Steuerelemente des Panels setzen ein vertrauenswürdiges lokales Netzwerk voraus. Die [Sicherheitsreferenz](/de/reference/security/) beschreibt das Vertrauensmodell.
