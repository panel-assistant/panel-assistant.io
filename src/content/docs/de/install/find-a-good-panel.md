---
title: Welches Panel kaufen?
description: Was du vor dem Kauf eines Wandpanels prüfen solltest und auf welchen Panels Panel Assistant mit der Originalfirmware läuft.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Achte auf ein Wandpanel mit Android 8.0 oder neuer auf ARM, bei dem du das Debugging aktivieren kannst.** Manche Smart-Displays bekannter Marken sind gesperrt.

<a id="check-before-you-buy"></a>

## Vor dem Kauf prüfen

1. **Suche unter [Wird mein Panel unterstützt?](/de/install/supported-panels/)** nach einem der Namen des Panels. Lies auf der Hardware-Seite nach, mit welcher Firmware es geprüft wurde. Ein späteres Update kann ändern, was das Panel zulässt.
   - Auf Panels unter **Erfordert ein vom Besitzer vorbereitetes Android** lässt sich Panel Assistant mit der Originalfirmware nicht installieren.
2. **Prüfe, ob im Angebot Android 8.0 oder neuer auf ARM angegeben ist.**
3. **Steht das Panel nicht auf der Liste, frag den Händler nach dem Debugging.** Lässt sich USB-Debugging oder Netzwerk-Debugging (ADB) mit der ausgelieferten Firmware einschalten?
   - Die Entwickleroptionen in den Einstellungen allein reichen als Nachweis nicht aus. Hersteller können das Debugging trotzdem einschränken.
4. **Prüfe die Unterputzdose.** Die Maße, etwa 86 mm oder 120 mm, unterscheiden sich von Land zu Land. Prüfe, ob die Rückseite des Panels in deine Dose passt.
5. **Prüfe die Stromversorgung.** Ein Modell kann in Varianten für Netzspannung, Power over Ethernet (PoE) und Kleinspannung angeboten werden.
6. **Prüfe die Belastbarkeit der Relais, wenn du eine Last schalten willst.** Beim [NSPanel Pro Gen2 86](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/) sind für ohmsche Lasten 5 A pro Relais und 10 A insgesamt angegeben.
   - Für andere Lastarten kann ein niedrigerer Wert gelten. Die Relais funktionieren nur, wenn das Panel mit Netzstrom versorgt wird.
7. **Wähle passend zu deinem Dashboard.** Ein kleiner quadratischer Bildschirm eignet sich für ein paar Bedienelemente. 2 GB RAM begrenzen die Möglichkeiten für ein aufwendiges Dashboard.

Wenn das Panel da ist, [bereite es vor](/de/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Panels, auf denen die Originalfirmware genügt

Auf allen diesen Panels ist Panel Assistant schon gelaufen. Die Hardware-Seite erklärt die [Supportstufen](/de/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Einrichtung mit der Originalfirmware und dokumentierten Schritten

| Panel                                                                                                                          | Supportstatus              | Vorab prüfen                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Sonoff NSPanel Pro 86P](/de/hardware/panels/sonoff/nspanel-pro-86p/) und [120P](/de/hardware/panels/sonoff/nspanel-pro-120p/) | Vollständig                | Probiere den Entwicklermodus in der eWeLink-App auf dem Smartphone aus. Fehlt er, brauchst du für die [anderen Schritte](/de/hardware/panels/sonoff/#gaining-adb-and-root-access) einen Computer und ein USB-Kabel.                                          |
| [Tuya TPA10](/de/hardware/panels/tuya/tpa10/)                                                                                  | Vollständig                | Debugging-Zugriff und Browser-Engine hängen von der Firmwareversion ab. Die Hardware-Seite nennt die Versionen aus den Erfahrungsberichten.                                                                                                                  |
| [Shelly Wall Display X2i](/de/hardware/panels/shelly/wall-display-x2i/)                                                        | Vollständig                | Ob du den Entwicklermodus freischalten kannst, [hängt von der Firmware ab](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Im USB-Betrieb funktionieren die Relais nicht.                                                            |
| [Meta Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/)                                                    | Vorläufig                  | Lies den Warnhinweis zum Meta Portal weiter unten.                                                                                                                                                                                                           |
| [Smatek S9E](/de/hardware/panels/smatek/s9e/)                                                                                  | Von der Community getestet | Netzwerk-Debugging auf Port 5555 ist bei beiden untersuchten Builds beim Start aktiv. Prüfe vor dem Kauf, welche Stromversorgung die Variante benötigt (Netzspannung oder PoE/Gleichspannung).                                                               |
| [Electron WF2489T](/de/hardware/panels/electron/wf2489t/), auch als Apolosign WF2489T und ZHICAI SMT1019 verkauft              | Von der Community getestet | Beim Originalbuild V1.0A aktivierst du das Debugging über die Entwickleroptionen von Android 14. Beim Lieferantenbuild V2.0 sind USB-Debugging und Netzwerk-Debugging auf Port 5555 schon beim Start aktiv. Die Builds unterscheiden sich beim Root-Zugriff. |
| [Sunworld YC-SM55P](/de/hardware/panels/sunworld/yc-sm55p/)                                                                    | Von der Community getestet | Beim untersuchten Android-14-Build sind USB-Debugging und Netzwerk-Debugging auf Port 5555 beim Start aktiv. Händler bieten auch Android 11 oder 13 an. Prüfe, welche Variante du kaufst.                                                                    |
| [Sonoff NSPanel Pro Gen2 86](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                  | Nur Besitzerberichte       | Bei den untersuchten Firmwareversionen 4.8.0–4.9.6 gelten dieselben Schritte für den eWeLink-Entwicklermodus. Besitzer berichten über den Betrieb auf zwei Geräten mit 4.6.0 bzw. 4.7.0.                                                                     |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panel Assistant läuft, der erste Schritt ist noch nicht dokumentiert

Frag den Händler, wie sich USB-Debugging mit der ausgelieferten Firmware aktivieren lässt und ob der USB-Anschluss Daten überträgt.

| Panel                                                                                              | Supportstatus              | Vorab prüfen                                                                                                              |
| -------------------------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/de/hardware/panels/electron/wf1589t/)                                          | Vollständig                | Wie du das Debugging aktivierst. Alle weiteren Schritte sind dokumentiert.                                                |
| [Electron SMT156](/de/hardware/panels/electron/smt156/)                                            | Von der Community getestet | Wie du das Debugging aktivierst.                                                                                          |
| [Portworld YC-SM10P](/de/hardware/panels/portworld/yc-sm10p/), auch als Sunworld YC-SM10P verkauft | Von der Community getestet | Unter diesem Namen werden zwei Varianten verkauft. Die Berichte beziehen sich auf die Variante mit RK3566 und Android 11. |
| [Electron SMT97T](/de/hardware/panels/electron/smt97t/)                                            | Nur Besitzerberichte       | Bericht eines Besitzers.                                                                                                  |

<a id="think-twice-about-these"></a>

## Hier solltest du dir den Kauf gut überlegen

- **4-Zoll-Tuya-Panels.** Auf den äußerlich identischen Linux-Modellen laufen keine Android-Apps. Prüfe im konkreten Angebot, ob Android 8.1 oder neuer, PX30 und mindestens 1 GB RAM sowie 8 GB Speicher angegeben sind.
  - Zu den Android-Modellen gehören das [Tuya T6E](/de/hardware/panels/tuya/t6e/), das [Smatek S6E](/de/hardware/panels/smatek/s6e/) und das Sznaner 86M. Für keines davon ist bisher bestätigt, dass Panel Assistant darauf läuft.
  - Meide die Linux-Modelle `TPP01-Z` und Smatek `P6EL` (RK3308, 256 MB RAM, 256 MB Speicher).
- **Gesperrte Smart-Displays.** Das [Aqara Panel Hub S1 Plus](/de/hardware/panels/aqara/panel-hub-s1-plus/), der [Echo Show](/de/hardware/panels/amazon/echo-show-5-gen2/) mit Fire OS und das [Lenovo ThinkSmart View](/de/hardware/panels/lenovo/thinksmart-view/) benötigen ein vom Besitzer vorbereitetes Android.
- **Auf einem [Meta Portal](/de/hardware/panels/meta/) musst du mit einem Meta-Konto angemeldet bleiben.** Bei jedem Neustart schaltet sich das Debugging aus. Mit der Einstellung **USB-ADB aktiviert lassen** in der Panel-App lässt sich das USB-Debugging wieder einschalten, das Netzwerk-Debugging jedoch nicht.
  - Meta beschreibt keine Möglichkeit, ein Update rückgängig zu machen. [Lehne daher den Download bei der Einrichtung ab](/de/hardware/panels/meta/portal-10-gen2/#enabling-adb), wenn du kannst.
- **Kassenterminals (EPOS).** Sie können wie Wandpanels aussehen, sind aber mit ziemlicher Sicherheit gesperrt. Bei ihnen ist die Wahrscheinlichkeit am geringsten, dass Panel Assistant läuft.
- **Panels mit Android 8 oder 9.** Ihre Browser-Engine wird nur bis Chromium 138 aktualisiert. Diese Version erhält keine Sicherheitsupdates mehr. Auch das Portal 10" (2. Generation) nutzt Chromium 138, und nur Meta kann die Engine aktualisieren.
- **Tablets.** Wir raten davon ab, ein Tablet an die Wand zu hängen. Ein Lithiumakku, der über Jahre am Strom bleibt, kann eine Brandgefahr darstellen.

<a id="common-worries"></a>

## Häufige Bedenken

- **Leeres Dashboard oder „Browser wird nicht unterstützt“:** Meist liegt es an einer alten System-WebView. Panel Assistant kann auf unterstützten Panels bei der Einrichtung eine verifizierte WebView installieren. Bei vielen anderen Modellen kannst du [die WebView selbst aktualisieren](/de/hardware/guides/update-the-webview/).
- **Mein Modell steht nicht auf der Liste.** Auch darauf läuft Panel Assistant, wenn es [die Anforderungen](/de/install/supported-panels/#what-a-panel-needs) erfüllt.
- **Root-Zugriff.** Für die Installation brauchst du ihn nicht. Auf manchen Modellen ist er für [ein paar Extras](/de/hardware/guides/root-access/) nötig.
