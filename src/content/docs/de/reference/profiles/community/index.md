---
title: Panel-Profile aus der Community
description: Profile aus der Community für Panels ohne mitgeliefertes Profil, ihr sicherer Import und das Aktivieren einer Kamera, die ein Profil nicht deklariert.
sidebar:
  label: Übersicht
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Dies ist ein Katalog von Profilen aus der Community, die nicht mit ha-paneld ausgeliefert werden. Die Aufnahme eines Profils ist keine Aussage darüber, dass ha-paneld auf der genannten Handelshardware im Auslieferungszustand läuft. Jedes Profil kann sich auf eine bestimmte neu aufgespielte Firmware, Firmwareänderung oder einzelne gemeldete Installation beziehen, statt auf die Originalsoftware des Herstellers.

Community-Profile nehmen nicht an der automatischen Auswahl mitgelieferter Profile durch die Panel-App teil. Lade die einzelne YAML-Datei herunter und prüfe ihre Herkunft, die getestete Firmware und die Einschränkungen. Folge dann der Anleitung für deine Version.

Vor dem Speichern muss die Prüfung oder Vorschau bestätigen, dass sämtliche Bedingungen in mindestens einer vollständigen Match-Gruppe mit den unveränderlichen Gerätefakten übereinstimmen. Ein passender Name reicht nicht aus. Die panelinterne Aktivierung erzwingt die Identitätsprüfung und weist unsichere exklusive Touchscreen-Zugriffe ab. Sie prüft aber nicht vorab jeden tatsächlich verfügbaren Zugriffsweg. Nach dem kontrollierten Neustart prüfen die Treiber ihre Schnittstellen und Berechtigungen beim Start oder bei der ersten Nutzung. Nicht verfügbare Fähigkeiten bleiben nicht verfügbar. Die Zustandsprüfung beim Start entscheidet, ob das Profil aktiv bleibt oder das Panel zur vorherigen Revision zurückkehrt. Eine erfolgreiche Prüfung, ein Import oder eine Aktivierung belegt nicht, dass alle deklarierten Fähigkeiten funktionieren.

## Ein Community-Profil sicher ausprobieren

**Veröffentlichte Panel-App 1.0**

1. Öffne die Geräteseite des Panels in Home Assistant, wähle **Besuchen** und öffne **Profil**. Exportiere die aktive Revision und erstelle eine aktuelle vollständige Panelsicherung. Bei einer direkten Verbindung verwende den angezeigten HTTP-Port des Panels (`http://<panel-ip>:8888/profiles` mit dem Standardport).
2. Lade das YAML herunter und prüfe es. Bestätige, dass seine genauen Annahmen zu Firmware und Änderungen das Panel vor dir beschreiben.
3. Wähle **Importieren** und **YAML validieren** auf der Seite **Profil**. Fahre nicht fort, wenn die Geräteidentität nicht vollständig passt, ein erforderlicher einkompilierter Treiber fehlt oder eine unsichere Eingabebelegung gemeldet wird. Die Validierung belegt keine Berechtigung zum tatsächlichen Hardwarezugriff.
4. Wähle **Revision speichern**, um eine inaktive lokale Revision anzulegen. Das laufende Profil bleibt dabei unverändert.
5. Teste das Profil und wähle **Aktivieren** nur, wenn jemand das Panel sehen und bedienen kann. Folge der [Checkliste für Profiltests](/de/reference/profiles/testing/). Die Aktivierung ist an Profil-ID, Revision und Inhaltshash gebunden.
6. Prüfe nach dem Neustart die tatsächlich verfügbaren Fähigkeiten und bestätige die aktive Revision, die erwarteten Bedienelemente und die Home-Assistant-Entitäten. Behandle einen nicht verfügbaren Zugriffsweg weiterhin als nicht verfügbar. Teste <span lang="en">**Rollback**</span>, bevor du dich unbeaufsichtigt auf das Profil verlässt. Schlägt die Zustandsprüfung beim Start fehl, kann das Panel automatisch zur letzten funktionierenden Revision zurückkehren.

Im eigenständigen 1.0-Ablauf führt **Automatik verwenden** zur Auswahl eines mitgelieferten Profils oder von Generic zurück.

**Entwicklungsbuilds von Panel Assistant 1.1 mit kompatibler Panel-App**

1. Erstelle eine aktuelle vollständige Panelsicherung und behalte das exakte YAML der aktiven Revision und des Kandidaten. Öffne in Home Assistant **Alle Panels** → **Profile**. Wähle das Ziel unter **Prüfen auf**, füge das geprüfte YAML in den Editor ein und wähle **Prüfen**. Kontrolliere Identität, Kompatibilität und Eingaben wie oben beschrieben, bevor du speicherst.
2. Wähle **Profil speichern**, um ein eigenständiges Profil in der Bibliothek abzulegen. Wenn du stattdessen ein gemeinsames Profil bearbeitest, kann das Speichern die zugewiesenen Panels aktualisieren.
3. Wähle **Auf … ausprobieren** mit dem Namen des Testpanels nur, wenn jemand vor Ort ist. Prüfe die laufende Revision, die Fähigkeiten und die Entitäten, sobald die App wieder erreichbar ist.
4. Wähle das Panel unter **Panel-Werkzeuge** und öffne **Wiederherstellung**. Eine zentrale Zuweisung oder Standardregel kann die Wiederherstellung übersteuern oder verhindern. Prüfe mit jemandem vor Ort, ob ein Wiederherstellungsweg verfügbar ist, und teste ihn, bevor du dich unbeaufsichtigt auf das Profil verlässt.

## Die Kamera eines Panels aktivieren, dessen Profil keine deklariert

Die Kamera wird auf jedem Panel angeboten, das eine hat: entweder eine vom Profil über `hardware.camera` deklarierte Kamera oder eine von Android aufgelistete Kamera auf einem Panel, dessen Profil nichts dazu sagt. Eine Platine mit funktionierender Kamerahardware benötigt daher normalerweise überhaupt keinen Profileintrag. Die Gruppe Kamera erscheint unter **Konfiguration**, ohne dass jemand YAML bearbeiten muss.

Drei Dinge können sie dennoch fehlen lassen. Die Karte Kamera unter **Konfiguration** nennt den jeweiligen Grund, statt zu verschwinden:

- **Das Profil unterdrückt sie.** `hardware.camera: false` ist ein bewusster dritter Zustand und nicht dasselbe wie das Weglassen des Schlüssels: Er besagt, dass das aufgelistete Gerät keine nutzbare Raumkamera ist, etwa bei einem HDMI-Aufnahmeeingang. Entferne die Zeile oder setze sie auf `true`, um die Kamera anzubieten.
- **Android hat keine Kamera aufgelistet.** Wenn das Panel eine hat, deklariere `hardware.camera: true` in seinem Profil. Eine Deklaration hat Vorrang vor einer leeren Auflistung. Das hilft daher auch, wenn der Kameradienst vorhanden, die Auflistung aber unzuverlässig ist.
- **Die Auflistung hat noch nicht geantwortet.** Das ist keine Aussage über die Hardware. Warte einige Sekunden und lade Konfiguration neu; du musst nichts bearbeiten.

Eine Kamera zu deklarieren, die die Platine nicht bereitstellt, ist sicher und schadet nicht. Eine kleine Laufzeitprüfung liest Androids Liste der Kamera-IDs für die Funktionsmeldung. Eine deklarierte Kamera wird weiterhin angeboten; eine Platine ohne Kamera lehnt das Öffnen mit einem klassifizierten Fehler `no_camera_id` ab, dessen Handlungshinweis auf ein falsches Profil verweist. Das destabilisiert das Panel nicht.

Eine Anforderung gehört zum Schalter. Die Kameranutzung wird sicher verweigert, wenn das Panel dem Raum nicht anzeigen kann, dass sie geöffnet ist. Bei ausgeschaltetem Bildschirm erfordert das einen Anzeigeweg außerhalb des Displays. Stelle für Aufnahmen bei ausgeschaltetem Bildschirm eine funktionierende LED-Anzeige bereit. Bei eingeschaltetem Bildschirm kann die Bildschirmanzeige die Anforderung ohne LED erfüllen. Setze `hardware.camera_lens_offset_px` so, dass diese Anzeige unter der Linse statt daneben sitzt.

Alles andere an der Kamera bleibt durch das Flag unverändert: Sie bleibt aus, bis sie aktiviert wird, der Schalter ist nie als Standard vorgeschlagen, und das Einschalten über die Home Assistant-Kameraentität fordert eine Bestätigung auf dem Bildschirm des Panels an. Die Kameraeinstellung unter Konfiguration ist ein separater Konfigurationsweg für den Besitzer.

## Katalog

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (und `community-amazon-echo-show-lineageos18.yaml` ab 1.1.0 für `checkers`, `cronos`, `crown` und `rook`): Entwürfe für vom Besitzer installiertes LineageOS 18.1 auf MT8163-Geräten Echo Show 5 / 8 und Echo Spot. Fire OS ab Werk wird nicht unterstützt. Der verlinkte 1.0-Entwurf für `cronos` nutzt `brightness-zero` zum Ausschalten und stammt aus der Zeit vor den LineageOS-Prüfungen in 1.1.0. Ab 1.1.0 benötigen beide Entwürfe `ro.product.system.device` plus eine LineageOS-Buildidentität (sodass Fire OS ab Werk niemals passt), wechseln zum Ausschalten zu `KEYCODE_SLEEP`, da die MediaTek-LED-Hintergrundbeleuchtung kein `bl_power` besitzt, und behandeln den Kamera-Sichtschutzschalter nur lesend. Entsperren, Flashen und ROM-Pflege liegen außerhalb des Projektumfangs. Siehe die [profilspezifischen Nachweise](/de/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): ein Entwurf für vom Besitzer installiertes LineageOS 15.1 (Android 8.1) auf dem Lenovo ThinkSmart View. Der verlinkte `0.3.0`-Entwurf erkennt `lenovo starview` / `starfire` und wählt Android-Ruhezustand mit `KEYCODE_SLEEP`, da Helligkeit null sichtbar beleuchtet bleibt. Profilrevision `0.4.0` (für die Panel-App ab 1.1.0) ergänzt die Prüfung `ro.lineage.device=starfire`, sodass Lenovo-Firmware ab Werk niemals passt. Er hält fest, dass Berührung das Panel nicht aufweckt, eine Lautstärketaste dagegen schon, und nennt die Bestätigung des Mitwirkenden, dass Home Assistant es dimmen, vollständig ausschalten und wieder aufwecken kann. Siehe die [profilspezifischen Nachweise](/de/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): Ein Entwurf für das 5,5-Zoll-Sunworld YC-SM55P eines Mitwirkenden auf der Portworld P76S01-Platine. Das Profil hält die durch Firmware belegte RK3576S-Identität und vorsichtige Android-Steuerungswege fest, lässt optionale Sensoren und Kamerahardware aber bis zu physischen Tests deaktiviert. Seine generische Rockchip-Build-Identität eignet sich nicht zur sicheren automatischen Auswahl. Siehe die [profilspezifischen Nachweise](/de/reference/profiles/community/sunworld-yc-sm55p/).

Profilformat, Vertrauensgrenze und Anforderungen für Beiträge erklären die [Anleitung zu Laufzeitprofilen](/de/reference/profiles/), die [Formatreferenz](/de/reference/profiles/format/), die [Testcheckliste](/de/reference/profiles/testing/) und die [Anleitung zum Teilen](/de/reference/profiles/sharing/).
