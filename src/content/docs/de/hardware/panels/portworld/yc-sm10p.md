---
title: Portworld YC-SM10P
description: Von einem Besitzer gemeldete Dashboard-Kompatibilität und begrenzte Testergebnisse für das Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Bei einigen Verkäufern unter dem Namen Sunworld gelistet'
support: Community-tested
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
      - Die Aussage zum Dashboard stammt aus der Zeit vor den späteren Tests mit dem Community-Profil. Die korrigierten Angaben zu den Sensoren stehen im Folgebericht.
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
        notes: 'Korrektur. Der ursprünglich gemeldete Sensor reagierte nicht. Eine Protokollmeldung zum Start der Sensoren belegte keinen Messwert.'
      - behavior: proximity
        outcome: fails
        notes: 'Korrektur. Der deklarierte Sensor reagierte nicht. Die anfängliche Erfolgsmeldung wurde zurückgenommen.'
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
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

Ein Besitzer meldete grundlegende Dashboard-Kompatibilität unter Generic. Die Ergebnisse zu einzelnen Bedienelementen und Sensoren stehen unten getrennt. Die Angaben stammen aus einem Besitzerbericht. Sie ersetzen keine Prüfung am Prüfstand und erlauben keine Aussage über alle Firmwareversionen.

## Veröffentlichte technische Daten

AliExpress-Angebote nennen einen 10.1-Zoll-Bildschirm mit 1280 × 800. Unter demselben Modellnamen sind zwei Versionen im Angebot. Ein Angebot beschreibt einen Rockchip RK3566 mit Android 11. Die obigen Besitzerberichte beziehen sich auf diese Version. Ein weiteres Angebot beschreibt eine Version aus dem Jahr 2026 mit RK3576, Android 14, 4 GB RAM, einem IPS-Bildschirm sowie RJ45, RS485 und USB Type-C. Ein drittes Angebot verkauft das Panel als Sunworld YC-SM10P.

Die technischen Daten stammen aus Verkäuferangaben, die im November 2026 gelesen wurden. Für diese Daten liegen hier keine Messungen vor. Das Markenfeld eines Angebots sagt nichts darüber aus, wer der Verkäufer ist. [Angebot zum RK3566](https://www.aliexpress.com/item/1005011952795896.html), [Angebot zum RK3576](https://www.aliexpress.com/item/1005012371267912.html), [Angebot unter dem Namen Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
