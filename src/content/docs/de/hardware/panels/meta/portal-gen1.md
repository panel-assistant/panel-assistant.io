---
title: Meta Portal (1. Generation) und Portal+ (1. Generation)
description: Facebook Portal und Portal+ von 2018 mit Android 9, ihre Unterschiede und wie du Panel Assistant ausprobieren kannst.
vendor: Meta
model: Portal (1. Generation), Portal+ (1. Generation)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 Zoll, 1280 × 800; Portal+ 15,6 Zoll, 1920 × 1080
support: Nicht getestet
root: Kein Root dokumentiert; Meta dokumentiert einen ADB-Schalter, die Installation ist ungeprüft
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Nur vom Hersteller: Die Firmware akzeptiert nur Metas WebView. Das geht aus der Firmware hervor und wurde noch nicht am Gerät überprüft. Welche WebView-Version Meta für dieses Modell als neueste anbietet, ist nicht bekannt'
released: '2018'
sold_as_note: '10,1 Zoll, 1280×800 im Querformat, zwei Breitbandlautsprecher'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 Zoll, 1920×1080, zwischen Quer- und Hochformat drehbar, zwei Hochtöner und ein 4-Zoll-Tieftöner'
evidence: [documented]
sidebar:
  label: Portal (1. Generation)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nicht getestet.** Bisher hat niemand Panel Assistant auf einem Portal oder Portal+ der ersten Generation (2018) ausgeführt. Installation und Hardwaresteuerung müssen noch getestet werden.

<a id="if-you-want-to-try-one"></a>

## Wenn du eines der Modelle ausprobieren möchtest

1. Prüfe vor dem Kauf [Erscheinungsjahr und Bildschirm](/de/hardware/panels/meta/#models-and-support). Das 10-Zoll-Modell (2. Generation) hat dieselbe Bildschirmgröße, aber die Kennzeichnung **WD50JM** und einen Datenschutzschieber mit drei Positionen.
2. Lies unter [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy) die Hinweise zum Meta-Konto und zu ADB nach einem Neustart sowie die Anleitung zum [Zurücksetzen auf die Werkseinstellungen](/de/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Diese Hinweise gelten für das 10-Zoll-Modell (2. Generation), das andere Hardware hat. Prüfe daher jeden Punkt auf deinem Gerät.
3. Damit dein Computer die App installieren kann, aktiviere **Einstellungen › Debugging › ADB aktiviert**. Meta dokumentiert diesen Schalter für beide Modelle. Befolge die [ADB-Anleitung](/de/hardware/panels/meta/portal-10-gen2/#enabling-adb), die an einem Gerät der zweiten Generation überprüft wurde.
4. Probiere die [Installation über USB](/de/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant) aus. Sie wurde auf diesen Modellen noch nicht getestet.
5. [Sende einen Hardwarebericht](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) mit dem Gerätecodenamen und der Android-Version aus der Diagnose der Panel-App.

<a id="how-the-two-differ"></a>

## Unterschiede zwischen den Modellen

|              | Portal (1. Generation)                                                               | Portal+ (1. Generation)                                     |
| ------------ | ------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| Bildschirm   | 10,1 Zoll, 1280×800, Querformat                                                      | 15,6 Zoll, 1920×1080, zwischen Quer- und Hochformat drehbar |
| Lautsprecher | Zwei Breitbandlautsprecher, 10 W                                                     | Zwei Hochtöner und ein 4-Zoll-Tieftöner                     |
| Kamera       | 12 MP, 140° Sichtfeld                                                                | Gleich                                                      |
| Mikrofone    | Vier                                                                                 | Gleich                                                      |
| Datenschutz  | Eine Taste, die Kamera und Mikrofone trennt, und eine aufsteckbare Objektivabdeckung | Gleich                                                      |
| Funk         | WLAN und Bluetooth                                                                   | Gleich                                                      |
| Prozessor    | Qualcomm Snapdragon 835 (MSM8998)                                                    | Gleich                                                      |

Das Portal+ hat einen festen Standfuß und eignet sich daher für den Schreibtisch oder das Regal, nicht für die Wandmontage.

<a id="what-to-expect"></a>

## Was du erwarten kannst

- **Android.** Beide Modelle laufen mit Android 9 und liegen damit über der Mindestversion 8.0 für Panel Assistant.
- **Sensoren.** Besitzer berichten von einem Umgebungslichtsensor, aber keinem Bewegungssensor. Erwarte daher kein Aufwecken durch Bewegung.
- **Profile.** Panel Assistant 1.1 hat für jedes Modell ein eigenes Profil, das noch nicht am Gerät bestätigt wurde. Laut Besitzern melden sich beide Modelle als `aloha`. Daher prüft die Panel-App auch die Hardwarekennung:

| Android meldet                                           | Profil                    |
| -------------------------------------------------------- | ------------------------- |
| Hardwarekennung `ohana`                                  | Portal (1. Generation)    |
| Geräte- und Hardwarekennung `aloha`                      | Portal+ (1. Generation)   |
| Keines von beidem bei einem Portal der ersten Generation | Meta Portal-Gerätefamilie |

## Firmware

Builds und Downloads für jedes Modell:

- [Portal (1. Generation)](/de/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1. Generation)](/de/hardware/firmware/builds/meta-portal-plus-gen1/)

Laut Untersuchungen aus der Community wurde der Exploit CVE-2026-43499 auf beiden Modellen mit der Firmware `1041515800015050` getestet. Panel Assistant benötigt und verwendet ihn nicht und hat ihn auch nicht getestet. Siehe [Builds, Risiken und Quelle](/de/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Quellen

- [TechCrunch, Oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Testbericht von GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: Portal-Einrichtung für Android-Apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
