---
title: Adaptive Helligkeit
description: Das Panel lernt die Lichtverhältnisse im Raum und stellt seine Bildschirmhelligkeit selbst ein. Dafür ist keine Automatisierung in Home Assistant nötig.
sourceCommit: f3ad357c383f30dfad9f61159d92732687692de2
---

Die adaptive Helligkeit ist eine zuschaltbare Funktion des Panels. Sie lernt den typischen Verlauf des Umgebungslichts und regelt die Bildschirmhelligkeit ohne Automatisierung in Home Assistant. Standardmäßig ist sie ausgeschaltet. Die manuelle Helligkeitseinstellung und die Steuerung über Home Assistant bleiben in beiden Fällen verfügbar.

![Die Weboberfläche des Panels im Tab Konfiguration. Die Karte Anzeige zeigt Umgebungslichtquelle, Auto-Helligkeit, Minimaler Wert, Empfindlichkeit und das Diagramm für den erlernten Tagesverlauf des Umgebungslichts](/screenshots/ui-configure-dark.png)

## Lichtquelle wählen

Öffne **Konfiguration → Anzeige** und wähle unter **Umgebungslichtquelle**, woher die Lichtmesswerte kommen.

- Lass das Feld leer, um den Lichtsensor des Panels zu verwenden. Dafür muss das aktive Hardwareprofil einen Sensor bereitstellen und die aktuelle Funktionsprüfung des Panels ihn als verfügbar erkennen.
- Wähle eine einzelne Beleuchtungsstärke-Entität in Home Assistant, wenn das Panel keinen geeigneten eigenen Sensor hat oder ein Sensor an einer anderen Stelle im Raum die tatsächlich wahrgenommenen Lichtverhältnisse besser erfasst.

Bei einer Quelle in Home Assistant abonniert das Panel nur die Zustandsmeldungen dieser einen Entität. Steht keine der beiden Quellen zur Verfügung, ist die adaptive Regelung nicht verfügbar. Die Panel-App leitet in diesem Fall keine Helligkeit aus der Tageszeit ab.

Wenn eine Beleuchtungsstärke-Entität aus Home Assistant als Quelle dient, kann das Panel zum Lernen auf bis zu sieben Tage ihres vorhandenen Verlaufs zurückgreifen. Damit hat die Helligkeitsautomatik schon vor dem Sammeln neuer Messwerte eine Grundlage. Dazu muss Home Assistant den Verlauf der Entität aufzeichnen und sein Verlaufsdienst muss verfügbar sein. Liefert er keine brauchbaren Verlaufsdaten, beginnt das Lernen mit neuen Messwerten.

## Einschalten und einstellen

Schalte **Auto-Helligkeit** auf derselben Karte **Anzeige** ein. Die Regelung speichert bis zu sieben Tage des Umgebungslichtverlaufs auf dem Panel und lernt, welche Lichtverhältnisse zu welcher Tageszeit typisch sind. Wird es kurz heller als gewöhnlich, etwa wenn jemand das Licht im Raum einschaltet, kann die vorgeschlagene Helligkeit über den Grundwert steigen.

**Minimaler Wert** legt die niedrigste automatisch vorgeschlagene Helligkeit fest und skaliert den erlernten Bereich zwischen **Minimaler Wert** und **Maximaler Wert** neu. Einstellbar sind 4% bis 99%. Bei 4% erreicht die Hintergrundbeleuchtung ihre eigene Untergrenze und bleibt an. Niedrigere Werte würden nur die Stellung des Reglers ändern. Manuell lässt sich weiterhin eine niedrigere Helligkeit einstellen.

**Maximaler Wert** begrenzt die automatische Helligkeit nach oben. Der einstellbare Bereich reicht von 5% bis 100%, und der Wert muss über dem gewählten Minimum liegen. Diese Obergrenze gilt nur für die Automatik.

**Empfindlichkeit** bestimmt, wie stark sich eine Abweichung vom erlernten Verlauf auf die Bildschirmhelligkeit auswirkt, sobald die Regelung die Abweichung als tatsächlich vorhanden einstuft. Bei 0% richtet sie sich allein nach dem erlernten Verlauf. Niedrigere Werte sorgen für eine gleichmäßigere Reaktion. Der Standardwert von 50% lässt gleich viel Spielraum nach unten und oben. Eine kurze Aufhellung wirkt sich erst aus, wenn sie lange genug anhält oder das Umgebungslicht schnell genug zunimmt. In der anfänglichen Lernphase richtet sich die Bildschirmhelligkeit unabhängig von der eingestellten **Empfindlichkeit** nach den geglätteten Lichtmesswerten. Danach greift die Einstellung, während das Modell weiterlernt.

Das Sieben-Tage-Diagramm zeigt den beobachteten Wertebereich, den erlernten Grundwert und die vorgeschlagene Helligkeit. Diese Vorschau ist schon vor dem Einschalten und auch bei laufender Regelung verfügbar. Änderungen an den Einstellungen **Minimaler Wert**, **Maximaler Wert** und **Empfindlichkeit** erscheinen schon vor dem Speichern in der Vorschau. Der gespeicherte Verlauf bleibt dabei unverändert.

Der Verlauf gehört zur gewählten Quelle und zu einem ungefähren Raum- und Zeitkontext, der aus dem Standort und der Zeitzone in Home Assistant abgeleitet wird. Bei einer wesentlichen Änderung von Standort, Zeitzone oder Quelle beginnt ein separater Verlauf. Die Regelung übernimmt dann keine erlernten Werte aus dem bisherigen Kontext.

## Manuelle Änderungen und Wiederherstellung

Eine manuelle Helligkeitsänderung speichert den gewählten Wert für vier Stunden als vorübergehende Vorgabe. So regelt die Automatik der Änderung nicht sofort entgegen. Automatische Änderungen haben zunächst 20% Einfluss. Die Automatik gewinnt über vier Stunden hinweg allmählich wieder die volle Kontrolle. Mit **Vollautomatik fortsetzen** beendest du die vorübergehende Vorgabe sofort.

Wähle **Erlernten Verlauf zurücksetzen**, wenn du das Panel an einen anderen Ort gebracht oder seine Lichtquelle gewechselt hast oder wenn die letzte Woche die Lichtverhältnisse im Raum nicht mehr abbildet. Nach der Bestätigung löscht das Panel den Sieben-Tage-Verlauf des Umgebungslichts für die aktuelle Quelle und den aktuellen Kontext und beginnt erneut zu lernen. Die gewählte Quelle und die Einstellung **Auto-Helligkeit** bleiben erhalten.

Die adaptive Helligkeit nutzt die normale Android-Einstellung für die Bildschirmhelligkeit und benötigt keinen Root-Zugriff. Ob der Lichtsensor eines bestimmten Panels ausgelesen werden kann, hängt weiterhin davon ab, wie er auf der jeweiligen Hardware zugänglich ist. Das aktive Profil und die aktuelle Funktionsprüfung entscheiden darüber.

## Steuerung über Home Assistant

Wenn das Panel die Entität bereitstellt, schaltet `switch.<panel>_auto_brightness` dieselbe Regelung ein und aus. Die Bildschirmhelligkeit wird weiterhin über `light.<panel>_screen` eingestellt. Eine Helligkeitsänderung in Home Assistant speichert daher dieselbe vorübergehende Vorgabe wie eine Änderung am Panel. Wähle auf der Seite **Konfiguration** die Schaltfläche **Vollautomatik fortsetzen**, um direkt zur erlernten Helligkeit zurückzukehren.
