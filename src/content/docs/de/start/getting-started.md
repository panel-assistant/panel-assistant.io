---
title: Erste Schritte
description: In wenigen Minuten vom noch nicht eingerichteten Android-Wandpanel zu deinem Home Assistant-Dashboard. Home Assistant führt dich durch jeden Schritt.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Du brauchst Home Assistant 2026.8.3 oder neuer und ein ARM-Wandpanel mit Android 8.0 oder neuer und Debugging-Zugang. Prüfe zuerst dein Modell im [Panel-Leitfaden](/de/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Die Integration installieren

- **2026.11 oder neuer:** Öffne **Einstellungen**, dann **Marketplace** und installiere Panel Assistant. Starte Home Assistant neu, wenn du dazu aufgefordert wirst.
- **2026.8.3 bis 2026.10:** [Installiere Panel Assistant über HACS](/de/home-assistant/custom-integration/) und starte anschließend Home Assistant neu.

<a id="2-switch-on-debugging"></a>

## 2. Debugging einschalten

1. Bei den meisten Panels öffnest du **Einstellungen**, dann **Über das Gerät** und tippst siebenmal auf **Build-Nummer**.
2. Öffne unter **Einstellungen** die **Entwickleroptionen**.
3. Aktiviere für USB das **USB-Debugging**. Aktiviere für eine Netzwerkinstallation stattdessen **Netzwerk-ADB auf TCP-Port 5555**.
4. Öffne bei einem neuen Sonoff NSPanel Pro vor der Installation mindestens einmal die integrierte eWeLink-App auf dem Panel.

Nicht jedes Panel hat einen Schalter für Netzwerk-ADB. Schau auf der [Hardwareseite](/de/hardware/) deines Modells nach einer anderen Möglichkeit. Wenn kein Netzwerkzugang verfügbar ist, nutze USB, sobald USB-Debugging und ein USB-Datenanschluss für dein Modell bestätigt sind. Siehe [Panel vorbereiten](/de/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Das Panel hinzufügen

Gehe in Home Assistant zu **Einstellungen**, **Geräte & Dienste**, **Integration hinzufügen** und wähle **Panel Assistant**.

<a id="over-usb"></a>

### Über USB

Ein neues Panel kannst du einrichten, bevor es an die Wand kommt. Wenn das Panel fest ans Stromnetz angeschlossen ist, schalte die Sicherung aus, bevor du es von der Wand nimmst. Lass die Sicherung ausgeschaltet, solange das Panel mit einem Computer verbunden ist.

Verwende einen Computer mit Chrome, Edge oder einem anderen Chromium-basierten Browser und ein USB-Datenkabel. Beim Sonoff NSPanel Pro 120P kann die Installation über USB die Apps und Einstellungen des Panels löschen. [Versuche es deshalb zuerst über das Netzwerk](/de/hardware/panels/sonoff/#gaining-adb-and-root-access).

Verbinde das Panel vor oder nach der Installation über seine Einstellungen-App mit dem WLAN. Hilfe findest du unter [Über USB installieren](/de/install/install-over-usb/).

Wähle **Über USB an diesem Computer installieren** und dann **USB-Installationsprogramm öffnen**. Behalte die empfohlene Version bei und drücke **Weiter**.

<div class="pa-steps" role="region" aria-label="Über USB installieren, Schritt für Schritt" tabindex="0">
<figure>
<figcaption><span>1</span> Wähle „Über USB installieren“</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Im Schritt „Panel einrichten“ in Home Assistant kannst du „Panel im Netzwerk hinzufügen“ oder „Über USB an diesem Computer installieren“ wählen">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Im Schritt „Panel einrichten“ in Home Assistant kannst du „Panel im Netzwerk hinzufügen“ oder „Über USB an diesem Computer installieren“ wählen">
</figure>
<figure>
<figcaption><span>2</span> Schließe das Panel an, drücke „Mein Panel finden“ und wähle das Panel in der Liste deines Browsers aus</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="Das USB-Installationsprogramm fordert dich auf, das Panel anzuschließen und auf „Mein Panel finden“ zu drücken">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="Das USB-Installationsprogramm fordert dich auf, das Panel anzuschließen und auf „Mein Panel finden“ zu drücken">
</figure>
<figure>
<figcaption><span>3</span> Erlaube Debugging auf dem Panel, wenn du dazu aufgefordert wirst</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="Das USB-Installationsprogramm wartet, während du auf dem Bildschirm des Panels auf „Zulassen“ tippst">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="Das USB-Installationsprogramm wartet, während du auf dem Bildschirm des Panels auf „Zulassen“ tippst">
</figure>
<figure>
<figcaption><span>4</span> Drücke „Installieren“</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="Das USB-Installationsprogramm ist bereit zur Installation und zeigt nur die Schaltfläche „Installieren“">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="Das USB-Installationsprogramm ist bereit zur Installation und zeigt nur die Schaltfläche „Installieren“">
</figure>
<figure>
<figcaption><span>5</span> Fertig</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Das USB-Installationsprogramm bestätigt die Installation und öffnet die Einrichtung des Panels">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Das USB-Installationsprogramm bestätigt die Installation und öffnet die Einrichtung des Panels">
</figure>
</div>

<a id="on-your-network"></a>

### In deinem Netzwerk

Wähle diesen Weg, wenn das Panel schon an der Wand hängt. Verbinde es über seine Einstellungen-App mit deinem Netzwerk. Dort findest du auch seine Adresse, sofern sie angezeigt wird. Andernfalls findest du sie in der Liste der verbundenen Geräte deines Routers.

<div class="pa-steps" role="region" aria-label="Ein Panel im Netzwerk hinzufügen, Schritt für Schritt" tabindex="0">
<figure>
<figcaption><span>1</span> Wähle „Panel im Netzwerk hinzufügen“</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Im Schritt „Panel einrichten“ in Home Assistant kannst du „Panel im Netzwerk hinzufügen“ oder „Über USB an diesem Computer installieren“ wählen">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Im Schritt „Panel einrichten“ in Home Assistant kannst du „Panel im Netzwerk hinzufügen“ oder „Über USB an diesem Computer installieren“ wählen">
</figure>
<figure>
<figcaption><span>2</span> Gib die Adresse des Panels an</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Der Schritt „Panel hinzufügen“ mit eingetragener IP-Adresse des Panels">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Der Schritt „Panel hinzufügen“ mit eingetragener IP-Adresse des Panels">
</figure>
<figure>
<figcaption><span>3</span> Wähle eine Version, wenn du dazu aufgefordert wirst</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Der Schritt „Version wählen“ mit der empfohlenen Version oben in der Liste">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Der Schritt „Version wählen“ mit der empfohlenen Version oben in der Liste">
</figure>
<figure>
<figcaption><span>4</span> Erlaube Debugging auf dem Panel, wenn es danach fragt</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant wartet, bis du auf dem Panel „Von diesem Computer immer zulassen“ aktivierst und auf „Zulassen“ tippst. Danach fährt Home Assistant automatisch fort">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant wartet, bis du auf dem Panel „Von diesem Computer immer zulassen“ aktivierst und auf „Zulassen“ tippst. Danach fährt Home Assistant automatisch fort">
</figure>
</div>

Wenn das Panel fragt, ob Debugging erlaubt werden soll, aktiviere **Von diesem Computer immer zulassen** und tippe auf **Zulassen**. Bestätige dann die Installation.

<a id="4-finish-the-setup-wizard"></a>

## 4. Den Einrichtungsassistenten abschließen

Schließe die Einrichtung nach einer Netzwerkinstallation auf dem Panel ab oder öffne den Einrichtungslink, den Home Assistant anbietet. Öffne den Link in einem Browser im selben Netzwerk wie das Panel. Wenn Home Assistant dich zu einer erneuten Prüfung auffordert, schließe die Einrichtung ab und wähle dort anschließend **Absenden**.

Folge nach einer USB-Installation den Anweisungen im Fenster des Installationsprogramms.

Das Panel verbindet sich mit dem Home Assistant-Konto, mit dem du dich anmeldest. Wenn du im Browser mit deinem eigenen Konto angemeldet bist, verwendet das Panel möglicherweise dein Konto. Soll das Panel ein eigenes Konto verwenden, melde dich stattdessen mit diesem Konto an.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Der Einrichtungsassistent des Panels, Schritt für Schritt" tabindex="0">
<figure>
<figcaption><span>1</span> Gib dem Panel einen Namen</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Der Schritt „Panel benennen“ mit den Feldern „Panel-ID“ und „Anzeigename“ sowie Beispielen für Entitäts-IDs">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Der Schritt „Panel benennen“ mit den Feldern „Panel-ID“ und „Anzeigename“ sowie Beispielen für Entitäts-IDs">
</figure>
<figure>
<figcaption><span>2</span> Melde dich bei Home Assistant an</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Der Assistent bietet die Anmeldung in diesem Browser oder auf dem Panel mit dem Home Assistant-Konto an, das das Panel verwenden soll">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Der Assistent bietet die Anmeldung in diesem Browser oder auf dem Panel mit dem Home Assistant-Konto an, das das Panel verwenden soll">
</figure>
<figure>
<figcaption><span>3</span> Wähle Dashboard und Bereich</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Im Assistenten sind ein Dashboard und ein Home Assistant-Bereich für das Panel ausgewählt">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Im Assistenten sind ein Dashboard und ein Home Assistant-Bereich für das Panel ausgewählt">
</figure>
<figure>
<figcaption><span>4</span> Schalte den Entitätenfilter ein, wenn du dazu aufgefordert wirst</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Der Assistent empfiehlt den Entitätenfilter für dieses Panel und zeigt die Anzahl der Home Assistant-Entitäten">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Der Assistent empfiehlt den Entitätenfilter für dieses Panel und zeigt die Anzahl der Home Assistant-Entitäten">
</figure>
<figure>
<figcaption><span>5</span> Alles bereit</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Der Assistent bestätigt, dass das Panel eingerichtet ist, und zeigt das Dashboard">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Der Assistent bestätigt, dass das Panel eingerichtet ist, und zeigt das Dashboard">
</figure>
</div>

Wenn der Assistent vor der Browser-Engine des Panels warnt, folge der [WebView-Anleitung](/de/hardware/guides/update-the-webview/). Die Einrichtung kann auch dann abgeschlossen werden, wenn die Browser-Engine zu alt ist, um dein Dashboard anzuzeigen.
