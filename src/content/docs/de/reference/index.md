---
title: Referenz
description: Technische Referenz zur Panel-App mit Informationen zu Entitäten in Home Assistant, Geräteprofilen, Sicherheitskonzept und Build-Prozess.
sidebar:
  label: Übersicht
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Für die Installation von Panel Assistant benötigst du diese Seiten nicht.

<a id="control-and-security"></a>

## Steuerung und Sicherheit

- [Referenz zu Steuerung und Home Assistant](/de/reference/api/): die Entitäten und Dienste zum Automatisieren eines Panels. Hier findest du auch die eigenen Webseiten und Endpunkte des Panels auf seinem HTTP-Port (standardmäßig 8888).
- [Sicherheitskonzept](/de/reference/security/): wem das Panel vertraut, was es in deinem Netzwerk zugänglich macht und wie du den Zugriff einschränkst.

<a id="device-profiles"></a>

## Geräteprofile

- [Panelprofile der Community](/de/reference/profiles/community/): Entwürfe zum manuellen Import, meist für Panels ohne integriertes Profil. Sieh zuerst in der Liste der [unterstützten Panels](/de/install/supported-panels/) nach.
  - [Echo Show 5 Gen 2 (LineageOS)](/de/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/de/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/de/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 und 10](/de/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/de/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/de/reference/profiles/community/sunworld-yc-sm55p/)
- [Panelprofile zur Laufzeit](/de/reference/profiles/): was ein Profil ist und wie du dein eigenes schreibst, testest und aktivierst.
- [Profilformat und Kompatibilität](/de/reference/profiles/format/): Felder und Regeln für Schema 2.
- [Profile testen und Fehler beheben](/de/reference/profiles/testing/): Hardwaretests und Schritte zur Wiederherstellung.
- [Profile teilen und einreichen](/de/reference/profiles/sharing/): wie du ein Profil sicher teilst und für die Aufnahme in die Panel-App vorschlägst.
- [Geräteprofil-Architektur](/de/reference/profiles/architecture/): wie die App ein Profil auswählt.

<a id="the-code"></a>

## Der Code

- [Entwicklungsumgebung](/de/reference/development-environment/): Toolchain, Build-Skripte und Signierung für Forks.
- [Code-Rundgang auf DeepWiki](https://deepwiki.com/panel-assistant/android).
