---
title: Anzeigegröße
description: Die Größe eines Home Assistant-Dashboards auf einem Panel mit Dichte und Textgröße an die Darstellung im Desktop-Browser anpassen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Wenn die Karten auf deinem Panel zu groß, abgeschnitten oder zu klein sind, ändere die Dichte und die Textgröße.

1. Öffne dasselbe Dashboard in einem Desktop-Browser.
2. Wähle in Home Assistant in der Seitenleiste von Panel Assistant das Panel aus. Öffne **Installation** und dann **Anzeigegröße**.
3. Ändere die **Logische Dichte (dpi)**, bis das Layout übereinstimmt. Eine höhere Dichte macht alles größer, eine niedrigere macht alles kleiner.
4. Passe die **Textgröße** an, bis auch der Text übereinstimmt. Dieser Regler ändert den Text im Dashboard, die Dichte das gesamte Layout.

Änderungen werden sofort wirksam und bleiben nach einem Neustart erhalten. **Zurücksetzen** setzt die Dichte auf die werkseitige Basisdichte von Android und die Textgröße auf 1.0 zurück.

<a id="if-display-sizing-is-locked"></a>

## Wenn die Anzeigegröße gesperrt ist

Die App kann diese Einstellungen auf diesem Panel derzeit nicht ändern. Wenn das Panel den [integrierten Renderer](/de/manage/built-in-renderer/) verwendet, ändere stattdessen **Zoom (%)** auf dem Tab **Konfigurieren**.

Für die Anzeigegröße ist normalerweise der Root-Zugriff des Herstellers (`su`) oder der [Root-Helfer](https://github.com/panel-assistant/android/blob/main/helper/README.md) erforderlich. Auch ohne beides kann die Einstellung funktionieren, wenn die Firmware des Panels es zulässt.

<a id="recommended-values"></a>

## Empfohlene Werte

Einige unterstützte Modelle bringen eine empfohlene Dichte mit, die meisten davon auch eine Textgröße. Wenn ein Panel ohne `su` oder Root-Helfer diese Werte meldet, versucht Panel Assistant, sie bei der Einrichtung über ADB anzuwenden. Beim [Entfernen der App](/de/manage/removal-risks/) versucht Panel Assistant, die vorherigen Werte wiederherzustellen.
