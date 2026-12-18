---
title: Shelly Wall Display XL
description: Hardwaredaten zum Shelly Wall Display XL, einem 10,1-Zoll-Panel mit RK3566 und Android 11, Codename Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10.1 Zoll
support: Ungetestet
root: Bei diesem Modell nicht nachgewiesen
webview: 'Nicht nachgewiesen (der WallDisplayV2-Zweig enthält kein OTA-WebView-Paket)'
released: '2025-09 (geschätzt)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

:::danger[Bei Firmware 2.8.5 oder älter bleiben]
**Aktualisiere dein Shelly Wall Display XL bis zur Qualifizierung nicht auf Firmware 2.8.6 oder 2.8.7.** Firmware 2.8.6 entfernt die modellspezifische Ausnahmeregel der Gerätebesitzer-Sperre und fügt einen Watchdog für `ACTION_PREFERRED_ACTIVITY_CHANGED` hinzu. Sobald die Hauptaktivität von Stargate ausgeführt wird oder die HOME-App wechselt, erzwingt der Watchdog erneut Shellys Stargate-Launcher als dauerhaft bevorzugte HOME-App. Das gilt auch für Firmware 2.8.7. Die Option **Alle Updates deinstallieren** entfällt ebenfalls. Siehe [Firmwarehinweis zur Shelly Wall Display-Familie](/de/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Kein Gerät dieses Modells wurde getestet.** Auf der [Seite zur Wall Display-Familie](/de/hardware/panels/shelly/) findest du Quellen, den OTA-Mechanismus der Firmware, das Zugangsmodell und Sicherheitshinweise für die gesamte Reihe.
:::

Das Wall Display XL, Firmware-Codename **Blake**, ist ein 10,1-Zoll-Panel mit Rockchip RK3566 (Cortex-A55) und Android 11 – das größte und leistungsfähigste Modell der [Shelly Wall Display-Familie](/de/hardware/panels/shelly/). Es gehört zum modernen **WallDisplayV2**-OTA-Zweig (arm64-v8a), gemeinsam mit [X1i](/de/hardware/panels/shelly/wall-display-x1i/), [X2i](/de/hardware/panels/shelly/wall-display-x2i/), Maverick und Dayna, und hat Zugriff auf den integrierten AppStore.

## Erster Debugging-Zugang

**Netzwerk-ADB auf TCP-Port 5555 ohne Computer: bei diesem Modell nicht nachgewiesen.** Auch das erste USB-Debugging und das Entsperren über das Herstellermenü sind hier nicht verifiziert. Das [X2i-Verfahren](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) ist nur am X2i bestätigt; gemeinsame Firmware beweist nicht, dass es hier funktioniert. Frage Shelly nach dem Verfahren für dein Modell und deine Firmware. Nutze das [USB-Installationsprogramm](/de/install/install-over-usb/) erst, wenn USB-Debugging und eine USB-Datenverbindung verfügbar sind. Ein rootfähiger Build allein aktiviert kein Debugging.

## Auch erhältlich als

Shelly Wall Display XL, Firmware-Codename Blake.

|            |                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                                             |
| Bildschirm | 10.1 in                                                                                                                                                                                                                                                                                                                                                                                     |
| Android    | 11                                                                                                                                                                                                                                                                                                                                                                                          |
| ABI        | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                   |
| Sensoren   | Umgebungslicht dokumentiert; ein Bewegungssensor (offiziell, genaue Technologie nicht verifiziert); Bereitstellung über die Android-API nicht verifiziert                                                                                                                                                                                                                                   |
| Relais     | 1 Ausgang                                                                                                                                                                                                                                                                                                                                                                                   |
| Root       | Bei diesem Modell nicht nachgewiesen; das moderne OTA deklariert keinen Build-Typ. Bei einem mit Werksfirmware 2.5.4 getesteten [Wall Display X2i](/de/hardware/panels/shelly/wall-display-x2i/) lassen sich Entwickleroptionen und USB-Debugging über die Einstellungen-App freischalten; adb verbindet sich dann weiterhin ohne Root. Ob das auch für dieses Modell gilt, ist ungetestet. |
| Erschienen | Etwa September 2025 (geschätzt); Shelly brachte das XL in Europa um den 10. September 2025 auf den Markt ([Bericht zur Markteinführung, Notebookcheck, September 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html))                                                                                                                    |

:::caution
Der integrierte Home Assistant-Browser des XL hatte Darstellungs- und Layoutprobleme mit Home Assistant-Frontend 2025.12 und einer Vorabversion von 2026.1 (erfasst in [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) und `#28746`; Core-Kompatibilität in [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665)). Eine App mit dem System-WebView auf demselben Gerät stellte alles korrekt dar. Das zeigt, dass das Problem am WebView des integrierten Browsers lag und nicht an der Hardware.
:::

Ab Panel-App 1.0.1 ist frühe Unterstützung für die Tasten und den Näherungssensor des XL enthalten, basierend auf erfassten Eingaben. Das XL teilt die am [X2i](/de/hardware/panels/shelly/wall-display-x2i/) beobachteten Shelly-Fähigkeiten dieser Firmware: vollständiges Ausschalten des Bildschirms ohne Root sowie Zurück und Home ohne Übersicht der letzten Apps. Die eigenen Sensoren werden beim Start von Panel Assistant auf dem Panel geprüft. Noch wurde kein XL bestätigt; ein Bericht eines Besitzers ist daher willkommen. Siehe [Was das X2i für den Rest der Reihe bedeutet](/de/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

Der Diagnoseexport eines XL nennt `/sys/class/strelay/relay1`. In Panel Assistant 1.1 stellt das XL-Profil sein einzelnes Relais über diese Datei mit umgekehrter Polarität bereit. Schreiben von `0` schaltet es ein. Das Relais erscheint nur, wenn die Panel-App die Datei ohne Root lesen und beschreiben kann. Bei USB-Stromversorgung bleiben die Relaisklemmen ohne Funktion. Dass die Datei das Relais schaltet, wurde noch nicht an einem XL bestätigt. Der am X2i gemessene Steuerpfad ohne Root gilt nur für dessen Hardware und Firmware.

Auf der [Seite zur Wall Display-Familie](/de/hardware/panels/shelly/) findest du die vollständige Begründung des Zugangsmodells, die OTA-Update-Endpunkte (`WallDisplayV2`-Zweig) und den Versionsverlauf der Firmware.

## Quelle

[Shelly Wall Display XL Wissensdatenbank](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
