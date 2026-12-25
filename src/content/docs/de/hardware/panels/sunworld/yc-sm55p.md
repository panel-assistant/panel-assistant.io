---
title: Sunworld YC-SM55P
description: Verbinde ein Sunworld YC-SM55P mit Panel Assistant und erfahre, was laut einem Besitzer funktioniert.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 Zoll, 1280 × 720
support: Von der Community getestet
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Laut Besitzer funktionierte das Dashboard mit dem Profil Generic. Der integrierte Renderer meldete den Status „rendered“. Die Touch-Bedienung wurde nicht separat bestätigt.
      - behavior: proximity
        outcome: not-fitted
        notes: Der Besitzer bestätigte, dass kein Näherungssensor verbaut war.
      - behavior: leds
        outcome: not-fitted
        notes: Der Besitzer meldete, dass keine farbigen LEDs vorhanden waren.
    limitations:
      - Der Bericht bezieht sich auf Generic. Das später veröffentlichte Community-Profil belegt weder seine Aktivierung noch die Hardwareunterstützung.
      - Als Sunworld YC-SM55P mit einer Platine vom Typ Portworld P76S01 verkauft. Die unveränderte Android-Modellkennung lautet rk3576s_u.
      - Der Besitzer bestätigte, dass keine Kamera verbaut war. Angaben in der Firmware allein belegen keine physisch vorhandene Hardware.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Erster Debugging-Zugang

1. Verbinde das Panel mit WLAN oder Ethernet und lies seine IP-Adresse in den Einstellungen ab.
2. Wähle in Panel Assistant **Panel in deinem Netzwerk hinzufügen** und gib die Adresse ohne Port ein. Panel Assistant probiert automatisch Port 5555 aus.

Alternativ kannst du ein USB-Datenkabel und den [USB-Installer](/de/install/install-over-usb/) verwenden. Wo sich der USB-Anschluss am Gehäuse befindet, ist hier nicht dokumentiert.

Der untersuchte Build basiert auf Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. USB-Debugging und Netzwerk-ADB auf TCP-Port 5555 sind ab Werk aktiviert.

Wenn das Debugging auf deinem Panel deaktiviert ist, tippe siebenmal auf **Einstellungen → Über das Tablet → Build-Nummer**. Öffne dann **System → Entwickleroptionen** und [aktiviere das Debugging](/de/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Wenn das Panel festhängt, siehe [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Was funktioniert

Ein Besitzer meldete, dass das Dashboard unter Android 14 mit dem Profil Generic funktionierte. Die Bedienelemente und Sensoren sind im Besitzerbericht oben aufgeführt. Bei anderen Firmwareversionen kann es Abweichungen geben.

<a id="before-you-buy"></a>

## Vor dem Kauf

Frag den Verkäufer, welche Android-Version du bekommst. Einige Angebote nennen Android 11 oder 13. Diese Angaben sind nicht bestätigt.

[Ein AliExpress-Angebot](https://www.aliexpress.com/item/1005012430488902.html) enthielt im November 2026 folgende Angaben:

- IPS-Bildschirm, keine Kamera
- zwei Mikrofone, Lautsprecher mit 1 W
- RJ45-Netzwerkanschluss, RS485 wird nur im Titel erwähnt
- Stromversorgung mit 12 V Gleichstrom oder über Ethernet
