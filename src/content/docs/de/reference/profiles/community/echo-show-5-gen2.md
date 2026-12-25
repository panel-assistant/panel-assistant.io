---
title: Echo Show 5 Gen 2 (Erfahrungsbericht zu LineageOS)
description: Was ein Nutzer über seinen Echo Show 5 von 2021 mit LineageOS 18.1 berichtet hat und was noch ungeprüft ist.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Wenn du ein Dashboard für Home Assistant kaufen willst, wähle ein anderes Panel aus der [Panel-Übersicht](/de/install/supported-panels/). Prüfe Modell und Firmware vor dem Kauf genau. Wandpanels können zusätzlich eine passende Einbaudose, eine Verkabelung für Netzspannung und eine Fachkraft für die Installation erfordern.

Britische Preise, geprüft am 22. November 2026:

- Gebrauchter Echo Show 5 von 2021: [44,98 £](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) inklusive Lieferung, in gutem Zustand.
- Neues [Sonoff NSPanel Pro 86P](/de/hardware/panels/sonoff/nspanel-pro-86p/), ein kompaktes Wandpanel für wenige Bedienelemente: [75 £](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/) inklusive Standardlieferung.
- Neues [Shelly Wall Display X2i](/de/hardware/panels/shelly/wall-display-x2i/), ein größeres Wandpanel: [159,99 £](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) mit kostenloser Standardlieferung nach den Bedingungen des Verkäufers.

Wenn du bereits einen Echo Show 5 von 2021 (2. Generation, `cronos`) besitzt, prüfe, welches Betriebssystem darauf läuft:

- **Fire OS (Amazons eigene Software):** Wird nicht unterstützt. Nutze das Gerät daher als Echo. Das Projekt bietet keine Unterstützung für die Installation von LineageOS, die Pflege von Community-ROMs oder die Wiederherstellung des Geräts.
- **LineageOS 18.1 (eine Community-Version von Android 11):** Du kannst einen Profilentwurf ausprobieren. Das ist eine Datei mit Einstellungen. Ein Nutzer berichtete, dass die Panel-App (ha-paneld) gut lief. Das Projekt hat das bisher noch an keinem Gerät selbst bestätigt.

<a id="try-the-draft-profile"></a>

## Profilentwurf ausprobieren

1. Lade den `cronos`-Entwurf für deine Version der Panel-App herunter:
   - **1.1.0-rc1 oder neuer:** Die [verlinkte Datei](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) ist der Entwurf für 1.1. Die Panel-App 1.0 lehnt ihn ab.
   - **1.0:** Auch der ältere [Entwurf für 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) nutzt `brightness-zero` zum Ausschalten des Bildschirms. Er prüft nicht, ob LineageOS läuft, und setzt voraus, dass Apps Root-Zugriff haben. Er passt nur, wenn Android als Modell `AMZN Echo Show 5 (2nd Generation)` meldet, einschließlich `AMZN`.
2. Folge der [Anleitung zum manuellen Import](/de/reference/profiles/community/#trying-a-community-profile-safely).
3. Prüfe nach dem Neustart der Panel-App das aktive Profil und die Verbindung zu Home Assistant. Teste jede benötigte Displayfunktion, bevor du das Panel unbeaufsichtigt einsetzt.

<a id="what-is-unverified"></a>

## Was noch ungeprüft ist

Die Berichte vom Juli 2026 betreffen ein einzelnes Gerät. Die App lief mit dem Profil Generic. Ein später integriertes vorläufiges Profil erkannte das Gerät. Folgendes ist weiter ungeprüft:

- Verbindung zu Home Assistant, Dashboard und Touchbedienung
- Dimmen, Ruhezustand und Aufwecken
- Messwerte der Umgebungshelligkeit
- der aktuelle Profilentwurf
- andere Echo-Show-Modelle und die Kids Edition

Die gemeldeten Werte der Hintergrundbeleuchtung belegen weder einen unterstützten Helligkeitstreiber noch sichere Hardwaregrenzwerte. Das gemeldete Gerät hat ein 5,5-Zoll-Display und 1 GB RAM.

Lies den [ersten Bericht](https://github.com/panel-assistant/android/issues/28), die [spätere Diagnose](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) und die [unbearbeiteten Beobachtungen](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989) des Nutzers.

<a id="profiles-in-panel-assistant-11"></a>

## Profile in Panel Assistant 1.1

Drei nur per Import verfügbare Profile decken die MT8163-Familie ab. Lade die letzten beiden aus dem [Profilordner](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) herunter und folge dann denselben Importschritten:

| Profil                                        | Revision | Modelle                                                                                                 | Hinweise                                                                                                               |
| --------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`  | `cronos`                                                                                                | `setting_defaults.dashboard_zoom: 85` für das Display mit 960×480 Pixeln                                               |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`  | Echo Show 5: `checkers` (1. Generation), `cronos` (2. Generation); Echo Show 8: `crown` (1. Generation) | Solteam-Sensor `JSA1214`                                                                                               |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`  | Echo Spot der 1. Generation `rook`, rundes 2,5-Zoll-Display mit 480×480 Pixeln                          | TI-Sensor `OPT3001` ausschließlich für Umgebungslicht, `sensors.proximity: false`, kein Dienst für die Kameraabdeckung |

`rook` ist nicht der Echo Show 8 der 2. Generation. Für alle drei Profile gelten dieselben Regeln:

- **Geräteerkennung:** `ro.product.system.device` muss zusammen mit einer passenden LineageOS-Buildidentität (`ro.build.display.id` oder `ro.lineage.device`) vorliegen. Das vorinstallierte Fire OS passt nie.
- **Steuerung:** Die Profile laufen ohne Root-Zugriff (`platform.su_form: none`, `platform.app_can_su: false`). Diese Konfiguration heißt Zero-Root. Der `AccessibilityService` von Android ermöglicht Tippgesten aus der Ferne, Screenshots und die Steuerung der Navigationsleiste.
- **Bildschirm ausschalten:** Standardmäßig wird `brightness-zero` verwendet. Ob sich das Gerät nach `accessibility-lock` per Berührung aufwecken lässt oder dafür eine Lautstärketaste nötig ist, wurde noch nicht getestet.
- **Kameraabdeckung:** Die App kann die Stellung des physischen Sichtschutzschalters am Show 5/8 auslesen, aber niemals ändern.
