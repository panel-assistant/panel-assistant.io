---
title: Meta Portal Mini
description: Hardwaredaten zum Meta Portal Mini, einem 8-Zoll-Portal der 2. Generation mit derselben Qualcomm-QCS605-Plattform wie das vermessene Portal 10" (2. Generation), und was beim Einsatz von Panel Assistant darauf zu erwarten ist.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 Zoll, 1280 × 800
support: Nicht getestet
root: Kein Root nötig, Metas ADB-Schalter sollte ausreichen
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Nicht festgestellt – die Beschränkung auf Metas WebView im Werkszustand wurde beim Portal 10" (2. Generation) bestätigt, bei diesem Modell hingegen nicht'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Nicht getestet.** Panel Assistant wurde bislang auf keinem Portal Mini ausgeführt. Laut einem Besitzer meldet es sich als `omni`, also mit derselben Android-Plattform wie das [Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/). Damit erhält es das Profil für die Meta-Portal-Familie.
:::

Das Portal Mini ist mit einem 8-Zoll-Bildschirm das kleinste Portal der 2. Generation. Ein veröffentlichter Teardown nennt denselben Qualcomm **QCS605** wie beim vermessenen 10-Zoll-Modell der 2. Generation sowie gleich viel Arbeitsspeicher. Abgesehen vom Bildschirm dürfte es sich daher wie dieses Modell verhalten.

|                     | Portal Mini                                                 | Portal 10" (2. Generation), vermessen |
| ------------------- | ----------------------------------------------------------- | ------------------------------------- |
| Bildschirm          | 8 Zoll, 1280×800                                            | 10,1 Zoll, 1280×800                   |
| SoC                 | Qualcomm QCS605 (Teardown von TechInsights)                 | Qualcomm QCS605                       |
| RAM                 | 3 GB LPDDR4X                                                | Etwa 3 GB                             |
| Speicher            | 8 GB                                                        | 6,7 GB für Apps und Daten             |
| Android             | 10                                                          | 10                                    |
| Anschlüsse und Funk | Wi-Fi 5, Bluetooth 5.0, USB-C hinter dem Lautsprechergitter | Wi-Fi, Bluetooth LE, USB-C            |
| Erschienen          | 2019                                                        | 2019                                  |

## Einrichtung und Nutzung

Die folgenden Angaben wurden am [Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/) ermittelt und dürften auch hier gelten, da auf diesem Modell dieselbe Meta-Software auf derselben Android-10-Plattform läuft. Am Portal Mini wurde das noch nicht überprüft. Lies die folgenden Abschnitte auf der verlinkten Seite:

- [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#vor-dem-kauf): Das Meta-Konto muss angemeldet bleiben und ADB steht nach einem Neustart nicht mehr zur Verfügung.
- [ADB aktivieren](/de/hardware/panels/meta/portal-10-gen2/#adb-aktivieren) und [Panel Assistant installieren](/de/hardware/panels/meta/portal-10-gen2/#panel-assistant-installieren).
- [Was funktioniert](/de/hardware/panels/meta/portal-10-gen2/#was-funktioniert) und [aktuelle Einschränkungen](/de/hardware/panels/meta/portal-10-gen2/#aktuelle-einschränkungen).
- [Updates](/de/hardware/panels/meta/portal-10-gen2/#updates), [Datenschutz](/de/hardware/panels/meta/portal-10-gen2/#privatsphäre) und [Zurücksetzen auf Werkseinstellungen](/de/hardware/panels/meta/portal-10-gen2/#wiederherstellung-werkseinstellungen).

Beim ersten Start wählt die Panel-App anhand der vom Portal gemeldeten Daten das Profil aus. Siehe [wie die Panel-App ein Portal erkennt](/de/hardware/panels/meta/#how-to-tell-which-model-you-have). Die nützlichste Angabe, die ein Besitzer [melden kann](https://github.com/panel-assistant/android/issues), ist der von diesem Modell gemeldete Gerätecodename.

## Firmware

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

Im [Firmware-Katalog des Portal Mini](/de/hardware/firmware/builds/meta-portal-mini-8/) findest du erfasste Builds, Original-Download-URLs von Meta und Kopien im Internet Archive.

## Quellen

- [TechInsights, Teardown des Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): der QCS605-Prozessor.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): Bildschirm, Arbeitsspeicher, Speicherplatz, Android-Version, Konnektivität und Erscheinungsjahr.
