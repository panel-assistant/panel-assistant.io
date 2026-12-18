---
title: Ein gutes Panel finden
description: Ein Kaufratgeber für alle, die noch kein Wandpanel haben. Warum sich ein Panel eines wenig bekannten Herstellers oft eher lohnt als ein Smart-Display einer großen Marke, welche Bedenken berechtigt sind und was du vor dem Bezahlen prüfen solltest.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Im Alltag macht oft ein Panel von einem Hersteller, dessen Namen du noch nie gehört hast, am wenigsten Aufwand.** Im Angebot steht wenig, das Gerät wird unter mehreren Markennamen verkauft und eine Dokumentation fehlt meist. Dafür ist es für die Wand gebaut und läuft oft mit einem gewöhnlichen Android, das Debugging zulässt. Genau diesen Zugriff braucht Panel Assistant zur Installation.

Bei einem Smart-Display einer bekannten Marke ist es umgekehrt. Die Hardware ist gut verarbeitet, die Software darauf ausgelegt, dass der Hersteller die Kontrolle behält. Bei manchen Geräten ist der Zugriff unter bestimmten Bedingungen möglich. Auf anderen läuft Panel Assistant mit der ausgelieferten Firmware gar nicht.

<a id="two-kinds-of-panel"></a>

## Zwei Arten von Panels

|                | Panel eines wenig bekannten Herstellers                                                                                                                                                                                                                  | Smart-Display einer großen Marke                                                                                                                                                                                                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vor dem Kauf   | Es gibt wenig Anhaltspunkte. Unsere [Hardware-Seiten](/de/hardware/) halten fest, was in jedem uns bekannten Panel steckt und unter welchen [weiteren Namen](/de/install/supported-panels/#panel-unterstützung-und-erfahrungsberichte) es verkauft wird. | Der Hersteller und Testberichte liefern viele Informationen.                                                                                                                                                                                                                                                     |
| Installation   | Auf den meisten Panels unter [Wähle ein Panel](/de/install/supported-panels/) lässt sich Panel Assistant mit der Originalfirmware installieren.                                                                                                          | Das [Aqara Panel Hub S1 Plus](/de/hardware/panels/aqara/panel-hub-s1-plus/), der [Echo Show](/de/hardware/panels/amazon/echo-show-5-gen2/) mit Fire OS und das [Lenovo ThinkSmart View](/de/hardware/panels/lenovo/thinksmart-view/) sind ab Werk gesperrt und benötigen ein vom Besitzer vorbereitetes Android. |
| Bedingungen    | Nach der Installation gibt es keine Vorgaben des Herstellers.                                                                                                                                                                                            | Auf einem [Meta Portal](/de/hardware/panels/meta/) ist die Installation möglich, aber du musst mit einem Meta-Konto angemeldet bleiben und die Debugging-Verbindung geht bei jedem Neustart verloren.                                                                                                            |
| Gedacht für    | Die Wand, mit Einbau in eine Unterputzdose. Einige Modelle haben Relais, LEDs, Tasten und Klimasensoren.                                                                                                                                                 | Den Tisch, mit dem Assistenten des Herstellers und Videoanrufen.                                                                                                                                                                                                                                                 |
| Browser-Engine | Bei der Lieferung oft veraltet. Bei vielen Modellen [lässt sie sich aktualisieren](/de/hardware/guides/update-the-webview/).                                                                                                                             | Der Hersteller entscheidet. Beim Portal 10" (2. Generation) ist es Chromium 138, das keine Sicherheitsupdates mehr erhält.                                                                                                                                                                                       |
| Bezugsquelle   | Neu bei Händlern auf Online-Marktplätzen.                                                                                                                                                                                                                | Oft nur gebraucht. Meta stellte den Verkauf des Portal 2022 ein.                                                                                                                                                                                                                                                 |

<a id="panels-that-run-on-their-own-firmware"></a>

## Panels, auf denen die Originalfirmware genügt

Auf allen diesen Panels ist Panel Assistant mit der Firmware des Herstellers gelaufen. Die Gruppen unterscheiden sich darin, ob die jeweilige Hardware-Seite den ersten Schritt beschreibt, nämlich das Aktivieren des Debuggings. Der Supportstatus entspricht dem auf den [Hardware-Seiten](/de/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Einrichtung mit der Originalfirmware und dokumentierten Schritten

| Panel                                                                                                                          | Supportstatus     | Vorab prüfen                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/de/hardware/panels/sonoff/nspanel-pro-86p/) und [120P](/de/hardware/panels/sonoff/nspanel-pro-120p/) | full              | Ab Firmware 1.4 fehlt der Entwicklermodus in den Einstellungen. Die [Versionstabelle](/de/hardware/panels/sonoff/#firmware-quirks-by-version) zeigt, was mit welcher Version möglich ist.                                                                       |
| [Tuya TPA10](/de/hardware/panels/tuya/tpa10/)                                                                                  | full              | Debugging-Zugriff und Browser-Engine hängen von der Firmwareversion ab. Die Hardware-Seite nennt die Versionen aus den Erfahrungsberichten.                                                                                                                     |
| [Shelly Wall Display X2i](/de/hardware/panels/shelly/wall-display-x2i/)                                                        | full              | Ob du den Entwicklermodus freischalten kannst, [hängt von der Firmware ab](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                                              |
| [Meta Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/)                                                    | preliminary       | Du musst mit einem Meta-Konto angemeldet bleiben und das Debugging nach jedem Neustart erneut aktivieren. Lies [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy).                                                                         |
| [Smatek S9E](/de/hardware/panels/smatek/s9e/)                                                                                  | community-tested  | Netzwerk-Debugging auf Port 5555 ist bei beiden untersuchten Builds beim Start aktiv. Prüfe vor dem Kauf, welche Stromversorgung die Variante benötigt (Netzspannung oder PoE/Gleichspannung).                                                                  |
| [Electron WF2489T](/de/hardware/panels/electron/wf2489t/), auch als Apolosign WF2489T und ZHICAI SMT1019 verkauft              | community-tested  | Beim Originalbuild V1.0A gelten die Standard-Entwickleroptionen von Android 14. Beim Lieferantenbuild V2.0 sind USB-Debugging und Netzwerk-Debugging auf Port 5555 schon beim Start aktiv. Original- und Lieferantenbuild unterscheiden sich beim Root-Zugriff. |
| [Sunworld YC-SM55P](/de/hardware/panels/sunworld/yc-sm55p/)                                                                    | community-tested  | Beim untersuchten Android-14-Build sind USB-Debugging und Netzwerk-Debugging auf Port 5555 beim Start aktiv. Händler bieten auch Android 11 oder 13 an. Prüfe, welche Variante du kaufst.                                                                       |
| [Sonoff NSPanel Pro Gen2 86](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                  | owner report only | Die untersuchte Firmware 4.8.0–4.9.6 nutzt denselben Ablauf für den eWeLink-Entwicklermodus. Die Berichte zu realer Hardware stammen weiterhin von zwei Geräten mit 4.6.0 und 4.7.0 im Besitz eines Anwenders.                                                  |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panel Assistant läuft, der erste Schritt ist noch nicht dokumentiert

Frag den Händler, wie sich USB-Debugging mit der ausgelieferten Firmware aktivieren lässt, und prüfe, ob der USB-Anschluss Daten überträgt.

| Panel                                                                                              | Supportstatus     | Vorab prüfen                                                                                                              |
| -------------------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/de/hardware/panels/electron/wf1589t/)                                          | full              | Wie du das Debugging aktivierst. Alle weiteren Schritte sind dokumentiert.                                                |
| [Electron SMT156](/de/hardware/panels/electron/smt156/)                                            | community-tested  | Wie du das Debugging aktivierst.                                                                                          |
| [Portworld YC-SM10P](/de/hardware/panels/portworld/yc-sm10p/), auch als Sunworld YC-SM10P verkauft | community-tested  | Unter diesem Namen werden zwei Varianten verkauft. Die Berichte beziehen sich auf die Variante mit RK3566 und Android 11. |
| [Electron SMT97T](/de/hardware/panels/electron/smt97t/)                                            | owner report only | Bericht eines Besitzers.                                                                                                  |

<a id="where-you-live"></a>

## Was von deinem Wohnort abhängt

Drei Dinge hängen davon ab, wo du wohnst.

- **Die Unterputzdose.** Die Maße unterscheiden sich von Land zu Land. Das [Sonoff NSPanel Pro](/de/hardware/panels/sonoff/) gibt es als 86P und 120P, benannt nach den Größen der Dosen von 86 mm und 120 mm. Das [NSPanel Pro Gen2 86](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/) ist für die 86-mm-Dose in der EU ausgelegt. Prüfe, ob die Rückseite des Panels in deine Dose passt.
- **Stromversorgung und Relais.** Ein Modell kann in Varianten für Netzspannung, Power over Ethernet oder Kleinspannung angeboten werden. Das [Smatek S9E](/de/hardware/panels/smatek/s9e/) gibt es für 100–240 V Wechselspannung und als S9PE-NZ für PoE oder 9–24 V Gleichspannung. Prüfe die Belastbarkeit der Relais für die Last, die du schalten willst. Beim NSPanel Pro Gen2 86 sind für ohmsche Lasten 5 A pro Relais und 10 A insgesamt angegeben. Für andere Lastarten kann ein niedrigerer Wert gelten. Die Relais funktionieren nur, wenn das Panel mit Netzstrom versorgt wird. Beim [Shelly Wall Display X2i](/de/hardware/panels/shelly/wall-display-x2i/) funktionieren sie im USB-Betrieb nicht.
- **Der Name im Angebot.** Das [Aqara Panel Hub S1 Plus](/de/hardware/panels/aqara/panel-hub-s1-plus/) hat eine Modellkennung für Europa, die USA, Australien und Korea und eine andere für China. Das [Tuya T6E](/de/hardware/panels/tuya/t6e/) wird auch von Smatek, Zemismart, Avatto und MOES verkauft. Unter [Wähle ein Panel](/de/install/supported-panels/) stehen alle uns bekannten Namen. Jeder führt zur selben Seite für die jeweilige Hardware.

<a id="what-about-a-tablet"></a>

## Wie wäre es mit einem Tablet?

Wir raten weiterhin davon ab, ein Tablet an die Wand zu hängen. Das Stromkabel muss bis zum Tablet reichen und lässt sich schwer verbergen. Der Akku bleibt über Jahre am Strom, und von einem Lithiumakku kann Brandgefahr ausgehen. Ein altes Tablet wirkt günstig, bekommt aber oft keine Sicherheitsupdates mehr und ist mit einem modernen Dashboard schnell überfordert. Ein Wandpanel passt in eine Unterputzdose, bezieht seinen Strom aus der Wand, braucht keinen Akku und fügt sich unauffällig ein.

<a id="the-fears-honestly"></a>

## Welche Bedenken berechtigt sind

Die meisten Schauergeschichten gehen auf ein paar Probleme zurück. Einige sind real. Die meisten sind bereits gelöst.

<a id="real-so-check-before-you-buy"></a>

### Das solltest du vor dem Kauf prüfen

- **Kassenterminals sehen passend aus, sind aber die schlechteste Wahl.** Ein Kassen- oder Bestellterminal (EPOS) kann wie ein schickes Wandpanel aussehen. Diese Geräte sind unter den erhältlichen Android-Geräten aber mit ziemlicher Sicherheit am stärksten gesperrt. Auf ihnen läuft Panel Assistant am unwahrscheinlichsten.
- **Manche Panels sind gesperrt.** Bei einigen ist das Debugging ab Werk ausgeschaltet und lässt sich in den Einstellungen nicht einschalten. Auf der Seite „Wähle ein Panel“ stehen sie unter [Erfordert ein vom Besitzer vorbereitetes Android](/de/install/supported-panels/). Mit der ausgelieferten Firmware lässt sich Panel Assistant darauf nicht installieren. Am ehesten sind Geräte gesperrt, die für einen anderen Zweck gedacht sind, etwa das [Lenovo ThinkSmart View](/de/hardware/panels/lenovo/thinksmart-view/) für Besprechungsräume.
- **Einige 4-Zoll-Tuya-Panels sehen gleich aus, laufen aber mit Linux ohne Android.** Marktplatzangebote für „4-inch Tuya Smart Control Panel“ mischen Modelle mit Rockchip PX30 und Android 8.1 (etwa [Tuya T6E](/de/hardware/panels/tuya/t6e/), [Smatek S6E](/de/hardware/panels/smatek/s6e/) sowie Sznaner 86M, FX und F7 mit 1–2 GB RAM und 8 GB eMMC) mit äußerlich gleichen Linux-Serien namens `TPP01-Z` oder Smatek `P6EL` auf Basis des Rockchip RK3308 (256 MB RAM, 256 MB SPI-NAND, Linux 5.10). Panel Assistant läuft nur auf den PX30-Panels mit Android 8.1. Auf `TPP01-Z` mit RK3308 und Linux laufen keine Android-Apps. Prüfe vor der Bestellung im konkreten Angebot, ob Android 8.1, PX30 und mindestens 1 GB RAM sowie 8 GB Speicher angegeben sind.
- **Die Firmware bestimmt den Zugriff.** [Manche Firmwareversionen des Sonoff NSPanel Pro](/de/hardware/panels/sonoff/) verbergen die Debugging-Option. Beim Shelly Wall Display X2i [hängt die Freischaltung von der Firmware ab](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Jede Hardware-Seite nennt die Firmware, mit der das Panel geprüft wurde.
- **Der Hersteller kann später etwas ändern.** Ein Update kann ändern, was das Panel zulässt. Die Seite zum NSPanel Pro dokumentiert [jede Firmwareversion](/de/hardware/panels/sonoff/#firmware-quirks-by-version). Meta veröffentlicht keinen Weg zurück nach einem Portal-Update. Daher empfiehlt [die Hardware-Seite](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy), den Download bei der Einrichtung abzulehnen.
- **Manche Browser-Engines lassen sich nicht aktualisieren.** Beim Portal 10" (2. Generation) kann nur Meta die Engine aktualisieren. Im November 2026 brachte Meta sie auf Chromium 138. Bei Panels mit Android 8 oder 9 ist ebenfalls bei Chromium 138 Schluss. Diese Version erhält keine Sicherheitsupdates mehr. Eine neuere Android-Version lässt mehr Spielraum.
- **Bei kleinen Panels setzt der Arbeitsspeicher die Grenze.** 2 GB RAM begrenzen die Möglichkeiten für ein aufwendiges Dashboard. Der [Leistungsvergleich](/de/hardware/#performance-comparison) stellt ein Einstiegsmodell, ein Mittelklasse- und ein Oberklassemodell gegenüber.

<a id="mostly-solved"></a>

### Weitgehend gelöst

- **„Das Dashboard bleibt leer“ oder „Der Browser wird nicht unterstützt“.** Meist liegt es an einer alten System-WebView. Panel Assistant kann auf unterstützten Panels bei der Einrichtung eine verifizierte WebView installieren. Für die übrigen Fälle gibt es die Anleitung [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/).
- **„Mein Modell steht auf keiner Liste.“** Auch auf einem nicht aufgeführten Panel läuft Panel Assistant, wenn es [die Anforderungen](/de/install/supported-panels/#was-ein-panel-braucht) erfüllt. Es braucht Android 8.0 oder neuer auf ARM und Debugging-Zugriff. Das Profil Generic deckt Dashboard, Helligkeit, Bildschirmabschaltung, Audio und Standardsensoren ab.
- **„Niemand dokumentiert diese Panels.“** Auf den [Hardware-Seiten](/de/hardware/) steht, was in jedem Panel steckt, woher die Angaben stammen und unter welchen Namen es verkauft wird.
- **„Ich muss das Gerät rooten.“** Zum Installieren genügt der Android-Debugging-Zugriff über USB oder über das Netzwerk. Root ist nur für ein paar Extras bei manchen Modellen nötig. Welche das sind, steht auf der jeweiligen Hardware-Seite.
- **„Das Panel braucht eine feste Adresse im Netzwerk.“** Panel Assistant findet das Panel auch wieder, wenn sich seine Adresse ändert.

<a id="check-before-you-buy"></a>

## Vor dem Kauf prüfen

1. **Android 8.0 oder neuer auf ARM.** Die Android-Version steht meist im Angebot. Prüfe bei 4-Zoll-Tuya-Panels (`T6E`, `S6E`, `86M`) außerdem, ob sie PX30, 1–2 GB RAM und 8 GB Speicher haben. So erhältst du kein äußerlich gleiches `TPP01-Z` mit RK3308 und Linux ohne Android.
2. **Suche unter [Wähle ein Panel](/de/install/supported-panels/)** nach einem der Namen des Panels. Wenn du es findest, lies die Hardware-Seite und achte auf die Firmware, mit der es geprüft wurde. Steht es in der Gruppe für vom Besitzer vorbereitetes Android, lässt sich Panel Assistant mit der Originalfirmware nicht installieren.
3. **Steht es nicht auf der Liste,** frag den Händler, ob sich USB-Debugging oder Netzwerk-Debugging (ADB) mit der ausgelieferten Firmware einschalten lässt. Die Entwickleroptionen in den Einstellungen allein reichen als Nachweis nicht aus. Hersteller können die Debugging-Verbindung einschränken, die das Installationsprogramm nutzt.
4. **Prüfe Einbau und Stromversorgung.** Achte auf die Größe der Unterputzdose und darauf, ob das Panel Netzspannung, PoE oder Gleichspannung braucht. Wenn du eine Last schalten willst, prüfe auch die Belastbarkeit der Relais.
5. **Wähle passend zu deinem Dashboard.** Ein kleiner quadratischer Bildschirm eignet sich für ein paar Bedienelemente. Für ein ganzes Dashboard eignet sich ein 10-Zoll-Bildschirm mit mehr RAM.
6. **Kaufst du ein gebrauchtes Display einer großen Marke?** Lies zuerst auf der Hardware-Seite nach, welche Bedingungen der Hersteller stellt. Bei einem Meta Portal musst du zum Beispiel mit einem Meta-Konto angemeldet bleiben.

Wenn das Panel da ist, führt dich [Panel vorbereiten](/de/install/prepare-a-panel/) durch die beiden Prüfungen vor dem Hinzufügen.
