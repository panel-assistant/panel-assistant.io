---
title: Portworld YC-SM10P
description: Kompatibilitätsberichte von Besitzern und technische Daten zum Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 bei der Version von 2026 mit Android 14
android: '11'
screen: 10,1 Zoll, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Bei einigen Verkäufern unter dem Namen Sunworld gelistet'
support: Von der Community getestet
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Der Besitzer meldete, dass das Dashboard mit dem integrierten Renderer unter Generic gut funktionierte. Die Touch-Bedienung wurde nicht separat bestätigt.
    limitations:
      - Die Aussage zum Dashboard stammt aus der Zeit vor den Tests mit dem Community-Profil. Die korrigierten Angaben zu den Sensoren stehen im Folgebericht.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: Die Helligkeitssteuerung funktionierte nach Erteilung von WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Der Besitzer beobachtete beim Wechsel in den Ruhezustand und beim Aufwecken die Werte 4 / 0 für den Stromversorgungszustand der Hintergrundbeleuchtung und 0 / 120 für die Helligkeit.
      - behavior: light
        outcome: fails
        notes: 'Korrektur: Der ursprünglich gemeldete Sensor reagierte nicht. Eine Protokollmeldung zum Start der Sensoren belegte keinen Messwert.'
      - behavior: proximity
        outcome: fails
        notes: 'Korrektur: Der deklarierte Sensor reagierte nicht. Die anfängliche Erfolgsmeldung wurde zurückgenommen.'
      - behavior: buttons
        outcome: not-fitted
        notes: Es wurden keine physischen Tasten gemeldet.
      - behavior: leds
        outcome: not-fitted
        notes: Es wurden keine LEDs gemeldet.
      - behavior: relays
        outcome: not-fitted
        notes: Es wurden keine Relais gemeldet.
    limitations:
      - Das aktive Community-Profil hatte die Version 0.1.1. Sein genauer Revisionshash ist unbekannt.
      - Der direkte Zugriff über su funktionierte. Die dauerhafte Verfügbarkeit des Hilfsprogramms blieb ungeklärt.
      - Die Dashboard-Kompatibilität wurde zuvor unter Generic gemeldet. In diesem Bericht wurde sie mit dem Community-Profil nicht eigens erneut bestätigt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ein Besitzer berichtet, dass das Dashboard auf der Version mit RK3566 und Android 11 mit dem Profil Generic grundsätzlich funktioniert. Die obigen Berichte führen die Ergebnisse für einzelne Bedienelemente und Sensoren getrennt auf. Sie stammen nicht aus unseren eigenen Tests und decken nicht alle Firmwareversionen ab.

<a id="published-specifications"></a>

## Veröffentlichte technische Daten

Unter demselben Modellnamen werden zwei Versionen angeboten. Prüfe deshalb vor dem Kauf den Chip (RK3566 oder RK3576) und die Android-Version. Die Verkäufer geben einen 10,1-Zoll-Bildschirm mit 1280 × 800 Pixeln an.

- **[Angebot mit RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11, die Version aus den Besitzerberichten.
- **[Angebot mit RK3576](https://www.aliexpress.com/item/1005012371267912.html):** eine Version von 2026 mit Android 14, 4 GB RAM, IPS-Bildschirm, RJ45, RS485 und USB Type-C.

Das Panel wird auch als [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html) verkauft. Dies sind Verkäuferangaben, die wir im November 2026 gelesen haben, keine Messwerte.
