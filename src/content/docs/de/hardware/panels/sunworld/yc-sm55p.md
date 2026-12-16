---
title: Sunworld YC-SM55P
description: Von einem Besitzer gemeldete Dashboard-Kompatibilität und begrenzte Testergebnisse für das Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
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
        notes: Der Besitzer meldete, dass das Dashboard auf dem Gerät unter Generic funktionierte. Der integrierte Renderer meldete, dass es gerendert wurde. Die Touch-Bedienung wurde nicht separat bestätigt.
      - behavior: proximity
        outcome: not-fitted
        notes: Der Besitzer bestätigte, dass keine Näherungshardware vorhanden war.
      - behavior: leds
        outcome: not-fitted
        notes: Der Besitzer meldete, dass keine farbigen LEDs vorhanden waren.
    limitations:
      - Der Bericht bezieht sich auf Generic. Das später veröffentlichte Community-Profil belegt weder seine Aktivierung noch die Hardwareunterstützung.
      - Als Sunworld YC-SM55P verkauft, mit einer Portworld P76S01 als Platine. Die unveränderte Android-Modellkennung lautet rk3576s_u.
      - Der Besitzer bestätigte, dass keine Kamera verbaut war. Angaben in der Firmware allein belegen keine physisch vorhandene Hardware.
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

Ein Besitzer meldete grundlegende Dashboard-Kompatibilität unter Generic. Die Ergebnisse zu einzelnen Bedienelementen und Sensoren stehen unten getrennt. Die Angaben stammen aus einem Besitzerbericht. Sie ersetzen keine Prüfung am Prüfstand und erlauben keine Aussage über alle Firmwareversionen.

## Erster Debugging-Zugang

Der untersuchte Build (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) enthält unverändertes Android 14 (`Launcher3QuickStep` und Android-Standardeinstellungen ohne Kiosksperre des Herstellers). **USB-Debugging und Netzwerk-ADB auf TCP-Port 5555 sind ab Werk aktiviert.** Verbinde das Panel mit WLAN oder Ethernet, lies seine IP-Adresse in den Einstellungen ab und gib in Panel Assistant `<ip>:5555` ein. Alternativ kannst du ein USB-Datenkabel anschließen und den [USB-Installer](/de/install/install-over-usb/) verwenden. Auch der Standardweg für Android 14 ist verfügbar. Öffne **Einstellungen → Über das Tablet → Build-Nummer**, tippe siebenmal darauf und öffne dann **System → Entwickleroptionen**.

Händler bieten auch Varianten mit Android 11 oder 13 an, deren Firmware nicht geprüft wurde. Kläre daher vor der Bestellung, welche Android-Version du bekommst. Wenn das Panel festhängt, siehe [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).

## Veröffentlichte technische Daten

Ein AliExpress-Angebot mit Sunworld im Markenfeld beschreibt einen 5.5-Zoll-IPS-Bildschirm mit 1280 × 720, zwei Mikrofone, einen Lautsprecher mit 1 W Leistung, RJ45 und eine Stromversorgung mit 12 V DC oder über Ethernet. Laut Angebot hat das Panel keine Kamera. Im Titel steht außerdem RS485. Verkäufer bieten das Panel mit Android 11 oder 13 an. Der obige Besitzerbericht bezieht sich auf ein Gerät mit Android 14. Die technischen Daten stammen aus Verkäuferangaben im [Angebot](https://www.aliexpress.com/item/1005012430488902.html), das im November 2026 gelesen wurde. Für diese Daten liegen hier keine Messungen vor.
