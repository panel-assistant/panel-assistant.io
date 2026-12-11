---
title: Meta Portal (1. Generation) und Portal+ (1. Generation)
description: Hardwaredaten zu Facebook Portal und Portal+ von 2018, den Portals der ersten Generation auf Metas Android-9-Plattform. Worin sie sich unterscheiden und was über den Einsatz von Panel Assistant bekannt ist.
vendor: Meta
model: Portal (1. Generation), Portal+ (1. Generation)
soc: Nicht veröffentlicht
android: '9'
screen: 10,1 Zoll, 1280 × 800; Portal+ 15,6 Zoll, 1920 × 1080
support: Nicht getestet
root: Kein Root nötig, Metas ADB-Schalter sollte ausreichen
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Für dieses Modell nicht festgestellt. Die Beschränkung auf Metas WebView im Werkszustand wurde beim Portal 10" (2. Generation) bestätigt.'
released: '2018'
sold_as_note: '10,1 Zoll, 1280×800 im Querformat, zwei Breitbandlautsprecher'
covers:
  - name: 'Portal+ (1. Generation)'
    note: '15,6 Zoll, 1920×1080, zwischen Quer- und Hochformat drehbar, zwei Hochtöner und ein 4-Zoll-Tieftöner'
evidence: [documented]
sidebar:
  label: Portal (1. Generation)
  order: 5
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Nicht getestet.** Panel Assistant wurde noch auf keinem Portal der ersten Generation erprobt. Laut Besitzern melden sich beide Modelle als Metas Android-9-Plattform `aloha`, weshalb ihnen die Panel-App das Familienprofil für Meta Portal zuweist. <span lang="en">Nothing measured on the [Portal 10" (2nd gen)](/de/hardware/panels/meta/portal-10-gen2/) can be assumed here: it is a different, older platform.</span>
:::

Facebook brachte Portal und Portal+ im Oktober 2018 gemeinsam als seine ersten Smart-Displays für Videoanrufe auf den Markt, zunächst in den USA für 199 bzw. 349 US-Dollar. Beide haben dieselbe Kamera, dieselben Mikrofone und dieselben Bedienelemente für den Datenschutz. Sie verwenden dieselbe Android-basierte Software von Meta und unterscheiden sich bei Bildschirm und Ton. Verkäufer führen Geräte aller Generationen oft schlicht als „Portal“. Prüfe daher vor dem Kauf das Erscheinungsjahr und den Bildschirm.

<a id="how-the-two-differ"></a>

## Unterschiede zwischen den Modellen

|                  | Portal (1. Generation)                                                               | Portal+ (1. Generation)                                             |
| ---------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| Bildschirm       | 10,1 Zoll, 1280×800 (720p), Querformat                                               | 15,6 Zoll, 1920×1080 (1080p), zwischen Quer- und Hochformat drehbar |
| Lautsprecher     | Zwei Breitbandlautsprecher, 10 W                                                     | Zwei Hochtöner und ein 4-Zoll-Tieftöner                             |
| Kamera           | 12 MP, 140° Sichtfeld, automatische Wahl des Bildausschnitts und automatischer Zoom  | Gleich                                                              |
| Mikrofone        | Vier                                                                                 | Gleich                                                              |
| Datenschutz      | Eine Taste, die Kamera und Mikrofone trennt, und eine aufsteckbare Objektivabdeckung | Gleich                                                              |
| Funk             | WLAN und Bluetooth                                                                   | Gleich                                                              |
| Android          | 9                                                                                    | 9                                                                   |
| Prozessor        | Nicht veröffentlicht                                                                 | Nicht veröffentlicht                                                |
| Einführungspreis | 199 US-Dollar                                                                        | 349 US-Dollar                                                       |

<a id="what-this-means-for-a-panel"></a>

## Was das für den Einsatz als Panel bedeutet

- **ADB.** Metas Entwicklerdokumentation führt die Modelle der ersten Generation neben den neueren Modellen für den Schalter **Settings › Debug › ADB Enabled** auf. Panel Assistant benötigt ihn zur Installation der Panel-App. Die an einem Gerät der zweiten Generation nachvollzogenen Schritte findest du unter [ADB aktivieren](/de/hardware/panels/meta/portal-10-gen2/#enabling-adb).
- **Android 9** liegt über Android 8.0, der Mindestanforderung von Panel Assistant.
- **Sensoren.** Besitzer berichten von einem Umgebungslichtsensor und keinem Bewegungssensor. Anders als bei Metas Software auf Geräten der zweiten Generation ist daher kein Aufwecken durch Bewegung zu erwarten.
- **Standfuß des Portal+.** Der Bildschirm des Portal+ lässt sich auf einem festen Sockel drehen und ist so für die Aufstellung auf Schreibtisch oder Regal statt für die Wandmontage gedacht.
- **Das Meta-Konto, ADB nach einem Neustart und das Zurücksetzen auf Werkseinstellungen** hängen von Metas gemeinsamer Software ab. Das Verhalten wurde am Portal 10" (2. Generation) geprüft und wird hier ebenfalls erwartet, ist aber noch nicht bestätigt. Lies [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy).

Wenn du eines dieser Geräte besitzt, sind der in der Diagnose der Panel-App gemeldete Gerätecodename und die Android-Version die nützlichsten Angaben für eine [Meldung](https://github.com/panel-assistant/android/issues).

<a id="firmware"></a>

## Firmware und Builds

Laut Untersuchungen aus der Community wurden beide Modelle der ersten Generation mit `aloha`, Firmware `1041515800015050` und Kernel `4.4.153+` als Ziele für CVE-2026-43499 getestet. Mögliche Vorteile, Einschränkungen und die Quelle findest du im [Hinweis zu Sicherheit und Provisionierung für die Gerätefamilie](/de/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant hat diesen Exploit nicht unabhängig getestet.

Für jedes Modell gibt es einen Firmware-Katalog mit indexierten Builds, den ursprünglichen Download-URLs von Meta und Kopien im Internet Archive.

- [Firmware für Portal (1. Generation)](/de/hardware/firmware/builds/meta-portal-10-gen1/).
- [Firmware für Portal+ (1. Generation)](/de/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Quellen

- [TechCrunch, Oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/). Markteinführung, Preise, Kamera, Mikrofone, drehbarer Bildschirm und Tieftöner des Portal+, Datenschutztaste und Abdeckung sowie Android als Grundlage.
- [Testbericht von GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html). Bildschirmgrößen und Auflösungen, Kamera, Lautsprecher und Bluetooth.
- [Meta for Developers – Portal-Einrichtung für Android-Apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/). ADB-Verfahren und Android-Version der einzelnen Modelle.
