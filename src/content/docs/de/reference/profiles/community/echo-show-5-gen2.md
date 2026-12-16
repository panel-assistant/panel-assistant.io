---
title: Echo Show 5 Gen 2 (Erfahrungsbericht zu LineageOS)
description: Was ein Nutzer über seinen Echo Show 5 von 2021 mit LineageOS 18.1 berichtet hat, was noch ungeprüft ist und welche Panels für Home Assistant infrage kommen.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Ein Nutzer berichtete, dass ha-paneld auf seinem Echo Show 5 von 2021 (2. Generation, `cronos`) mit einem LineageOS-18.1-Image aus der Community gut lief. Panel Assistant hat das bisher noch an keinem Gerät selbst bestätigt. Das vorinstallierte Fire OS wird nicht unterstützt. Wenn du ein Dashboard für Home Assistant kaufen willst, empfehlen wir ein anderes Panel. [Erfahrungsbericht](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Wenn du schon einen Echo Show 5 besitzt

Der Bericht betrifft ein einzelnes Gerät, auf dem bereits LineageOS 18.1 (Android 11) lief. Die Berichte vom Juli 2026 zeigen, dass ha-paneld mit dem Profil Generic lief und ein späteres, vorläufiges mitgeliefertes Profil das Gerät erkannte. Die Verbindung zu Home Assistant, Dashboard und Touchbedienung, Dimmen, Ruhezustand und Aufwecken, Messwerte der Umgebungshelligkeit und der aktuelle Profilentwurf sind weiter ungeprüft. Andere Echo-Show-Modelle und die Kids Edition sind durch den Bericht ebenfalls nicht bestätigt. [Erster Bericht](https://github.com/panel-assistant/android/issues/28), [spätere Diagnose](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [Rohbeobachtungen](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="umfang-des-profils"></a>

Wenn dein Panel bereits LineageOS 18.1 nutzt, kannst du den [YAML-Entwurf](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) für `cronos` mit dem [manuellen Importverfahren](/de/reference/profiles/community/) ausprobieren. Der verlinkte 1.0-Entwurf für `cronos` nutzt bereits `brightness-zero` zum Ausschalten, enthält aber weder die LineageOS-Identitätsprüfungen noch die Konfiguration für den Betrieb ohne Root. In Panel Assistant 1.1 decken drei nur per Import verfügbare Profile die MT8163-Familie ab. `community-cronos-lineageos18.yaml` (Revision `1.2.0`) ergänzt `setting_defaults.dashboard_zoom: 85` für den Anzeigebereich von 960×480 Pixeln auf `cronos`. `community-amazon-echo-show-lineageos18.yaml` (Revision `1.1.0`) deckt die drei Echo-Show-5/8-Modelle `checkers`, `cronos` und `crown` mit Solteam `JSA1214` ab. `community-amazon-echo-spot-lineageos18.yaml` (Revision `1.0.0`) deckt den Echo Spot der 1. Generation (`rook`) mit rundem 2,5-Zoll-Display (480×480), ohne Dienst für die Kameraabdeckung und mit TI `OPT3001` ausschließlich für Umgebungslicht ab (`sensors.proximity: false`). Alle drei erfordern `ro.product.system.device` und eine passende LineageOS-Buildidentität (`ro.build.display.id` oder `ro.lineage.device`), sodass Fire OS ab Werk niemals passt. Sie laufen ohne Root (`platform.su_form: none`, `platform.app_can_su: false`) und verwenden Androids `AccessibilityService` für Ferntippen, Screenshots und die Steuerung der Navigationsleiste ohne `su` auf App-Ebene. Sie schalten den Bildschirm standardmäßig per `brightness-zero` aus, bis Gerätetests zeigen, ob sich das Panel nach `accessibility-lock` per Berührung oder nur über eine Lautstärketaste aufwecken lässt. Der physische Kamera-Sichtschutzschalter am Show 5/8 bleibt strikt nur lesend. Der Codename `rook` steht für den Echo Spot der 1. Generation. Er gilt nicht für den Echo Show 8 der 2. Generation. Prüfe nach dem Neustart das aktive Profil, die Verbindung zu Home Assistant und jede benötigte Displayfunktion, bevor du das Panel unbeaufsichtigt einsetzt.

<a id="einschränkungen"></a>

Der gemeldete Knoten für die Hintergrundbeleuchtung und seine Werte belegen weder einen unterstützten Helligkeitstreiber noch sichere Hardwaregrenzwerte.

Mit dem vorinstallierten Fire OS kannst du das Gerät als Echo nutzen oder für Home Assistant ein anderes Panel wählen. Das Projekt bietet keinen unterstützten Umstieg vom vorinstallierten Fire OS auf LineageOS an. Die Pflege von Community-ROMs und die Wiederherstellung des Geräts gehören nicht zum Supportumfang des Projekts.

<a id="amazons-platform"></a>

## Amazons Plattform

<a id="verified-facts"></a>

### Bestätigte Fakten

Amazon führt für den Echo Show 5 von 2021 Sicherheitsupdates bis mindestens zum 31. Dezember 2029 auf. Das Modell steht auch in Amazons Liste für die Smart-Home-Steuerung über Matter. Berücksichtige das 5,5-Zoll-Display und den 1 GB RAM des gemeldeten Geräts, wenn du ein Dashboard mit vielen Elementen planst. [Amazons Liste der Sicherheitsupdates](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [Amazons Matter-Kompatibilitätsliste](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [Gerätebericht](https://github.com/panel-assistant/android/issues/28).

Amazon verkauft gesponserte Werbeplätze auf den Startbildschirmen von Echo Show. Laut Amazons Hilfeseite lässt sich personalisierte Werbung abschalten, gesponserte Anzeigen können aber weiterhin erscheinen. [Ankündigung von Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [Amazons Werbeeinstellungen](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Stimmen aus der Community

Einige Echo-Besitzer stören sich an bezahlter Werbung auf Geräten, die sie bereits gekauft haben, und sehen darin eine fortlaufende Monetarisierung. Manche Bastler sehen die Einschränkungen bei der Weiterverwendung von Echo-Hardware als Bindung an den Anbieter. [Diskussion unter Echo-Besitzern](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [Diskussion unter Bastlern](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Sicht von Panel Assistant

Wir bevorzugen Geräte, für die dokumentiert ist, wie Eigentümer eigene Software installieren und ausführen können. Einseitige Änderungen der Bedingungen nach dem Kauf und die umfangreiche Erfassung von Haushaltsdaten gehen für uns zu weit. Bei einem Home-Assistant-Dashboard sind uns ein dokumentierter Installationsweg und bestätigte Funktionen mit der tatsächlich nutzbaren Firmware wichtiger.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Alternativen für ein Home-Assistant-Dashboard

Vergleiche in der [Panel-Übersicht](/de/install/supported-panels/), welche Nachweise für jedes Modell vorliegen. Prüfe Modell und Firmware vor dem Kauf genau. Der Echo ist ein Tischgerät. Wandpanels können eine passende Einbaudose, einen Netzanschluss und eine Fachkraft für die Installation erfordern. Rechne diese Kosten beim Vergleich ein.

Die folgenden britischen Angebote wurden am 22. November 2026 geprüft. Der gebrauchte Echo Show 5 von 2021 war in gutem Zustand und kostete **44,98 £ inklusive Lieferung**. Ein **neuer** Echo Show 5 Gen 3 kostete **69,99 £**, die Standardlieferung hing von der Postleitzahl ab. Das Angebot für Gen 3 dient als eigener Preisvergleich und sagt nichts über die Kompatibilität von Gen 2 aus. Keines der beiden unten bepreisten neuen Wandpanels war günstiger als der gebrauchte Echo. [Angebot für gebrauchten Gen 2](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [Angebot für neuen Gen 3](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panel                                                                                                                                 | Wann es sich anbietet                                                                                                                                                                                                                            | Geprüfter Preis                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/de/hardware/panels/sonoff/nspanel-pro-86p/)                                                                 | Kompaktes Wandpanel für wenige Bedienelemente. Prüfe den Debugging-Zugriff der Firmware und berücksichtige den kleineren Bildschirm. Gemeint ist das ursprüngliche 86P.                                                                          | **75 £ neu**, laut Angebot inklusive Standardlieferung. [SONOFF-Shop](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                              |
| [Shelly Wall Display X2i](/de/hardware/panels/shelly/wall-display-x2i/)                                                               | Größeres Wandpanel mit einem auf bestimmter Firmware getesteten Installationsweg ohne Root. Prüfe den erstmaligen Debugging-Zugriff für die Firmwareversion, die du erhältst. Für das X2i gibt es innerhalb der Shelly-Familie eigene Nachweise. | **159,99 £ neu**, inklusive Mehrwertsteuer, mit kostenloser britischer Standardlieferung nach den Bedingungen des Verkäufers. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/de/hardware/panels/tuya/tpa10/)                                                                                         | Wandpanel mit 10,1 Zoll für ein größeres Dashboard. Prüfe vor der Bestellung die Anforderungen an gerootete Firmware und WebView.                                                                                                                | Kein verifizierter Preis inklusive UK-Lieferung für ein vorrätiges Gerät.                                                                                                                                      |
| [Sonoff NSPanel Pro 120P](/de/hardware/panels/sonoff/nspanel-pro-120p/) und [Electron WF1589T](/de/hardware/panels/electron/wf1589t/) | Zwei weitere Modelle, die das Projekt getestet hat. Vergleiche das Format und den firmwarespezifischen Installationsweg auf der jeweiligen Geräteseite.                                                                                          | Keine Preisangabe.                                                                                                                                                                                             |
