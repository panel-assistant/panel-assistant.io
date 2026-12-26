---
title: Adaptive Helligkeit
description: Das Panel lernt die Lichtverhältnisse im Raum und stellt seine Bildschirmhelligkeit selbst ein. Dafür ist keine Automatisierung in Home Assistant nötig.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Die adaptive Helligkeit lernt die üblichen Lichtverhältnisse rund um das Panel und passt die Bildschirmhelligkeit daran an. Standardmäßig ist sie ausgeschaltet.

<a id="turn-it-on"></a>

## Einschalten

1. Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen** und öffne dann **Konfiguration**.
2. Suche die Karte **Anzeige**. Wenn **Umgebungslichtquelle** dort fehlt, wähle oben auf der Seite **Erweitert**.
3. Lass das Feld **Umgebungslichtquelle** leer, um den Lichtsensor des Panels zu verwenden. Wenn dieser fehlt oder ungeeignet ist oder ein anderer Sensor besser platziert ist, wähle die Beleuchtungsstärke-Entität eines anderen Sensors aus Home Assistant.
4. Schalte **Auto-Helligkeit** ein.

Ohne funktionierende Lichtquelle ist die adaptive Helligkeit nicht verfügbar. Für das Ändern der Bildschirmhelligkeit ist kein Root-Zugriff nötig. Ob sich der Lichtsensor des Panels auslesen lässt, kann jedoch vom Modell abhängen.

![Die Weboberfläche des Panels im Tab Konfiguration. Die Karte Anzeige zeigt Umgebungslichtquelle, Auto-Helligkeit, Minimaler Wert, Maximaler Wert, Empfindlichkeit und das Diagramm für den erlernten Tagesverlauf des Umgebungslichts](/screenshots/ui-configure-dark.png)

Das Panel lernt anhand von Messwerten aus bis zu sieben Tagen, welche Lichtverhältnisse zu welcher Tageszeit üblich sind. Bei einer Entität aus Home Assistant kann es von Anfang an auf bis zu sieben Tage ihres aufgezeichneten Verlaufs zurückgreifen.

<a id="tune-it"></a>

## Feinabstimmung

Diese erweiterten Einstellungen erscheinen, sobald **Auto-Helligkeit** eingeschaltet ist. Wenn sie fehlen, wähle oben auf der Seite **Erweitert**.

- **Minimaler Wert** legt die niedrigste Helligkeit fest, die die Automatik wählt. Einstellbar sind 4% bis 99%. Erhöhe den Wert, wenn der Bildschirm zu dunkel wird.
- **Maximaler Wert** begrenzt die automatische Helligkeit nach oben. Einstellbar sind 5% bis 100%. Der Wert muss über dem gewählten Minimum liegen. Senke ihn, wenn der Bildschirm zu hell wird.
- **Empfindlichkeit** bestimmt, wie stark die Bildschirmhelligkeit auf anhaltende oder abrupte Abweichungen von den üblichen Lichtverhältnissen reagiert. Der Standardwert ist 50%. Senke den Wert, wenn sich die Bildschirmhelligkeit beim Einschalten einer Lampe sprunghaft ändert. Bei 0% richtet sie sich allein nach dem erlernten Verlauf.

Keiner der beiden Grenzwerte schränkt die manuelle Helligkeitseinstellung ein. In der anfänglichen Lernphase richtet sich die Bildschirmhelligkeit unabhängig von der eingestellten **Empfindlichkeit** nach den Lichtmesswerten.

Das Sieben-Tage-Diagramm zeigt den beobachteten Wertebereich, den erlernten Grundwert und die vorgeschlagene Helligkeit.

<a id="change-brightness-by-hand"></a>

## Helligkeit manuell ändern

Nach einer manuellen Änderung hat die Automatik zunächst nur wenig Einfluss. Über vier Stunden hinweg übernimmt sie allmählich wieder die volle Kontrolle. Wähle unter **Konfiguration** die Option **Vollautomatik fortsetzen**, um sofort zur Vollautomatik zurückzukehren.

<a id="start-learning-again"></a>

## Lernvorgang neu starten

Wähle **Erlernten Verlauf zurücksetzen** neben **Vollautomatik fortsetzen**, wenn du das Panel an einen anderen Ort gebracht hast. Gehe genauso vor, wenn die letzte Woche die Lichtverhältnisse im Raum nicht mehr abbildet.

Nach deiner Bestätigung löscht das Panel den Sieben-Tage-Verlauf des Umgebungslichts für die aktuelle Lichtquelle, den aktuellen Standort und die aktuelle Zeitzone. Die gewählte Lichtquelle und die Einstellung **Auto-Helligkeit** bleiben erhalten.

Beim Wechsel der Lichtquelle beginnt ein separater Verlauf. Das gilt auch bei einer wesentlichen Änderung des Standorts oder der Zeitzone in Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Steuerung über Home Assistant

Wenn dein Panel die Entität bereitstellt, schaltet `switch.<panel>_auto_brightness` die adaptive Helligkeit ein und aus. Eine Änderung an `light.<panel>_screen` zählt als manuelle Änderung.
