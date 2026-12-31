---
title: Bevor du ha-paneld entfernst
description: Was das Entfernen von ha-paneld bewirkt, bei welchen Panels und Firmwareversionen danach der Zugang zu den Android-Einstellungen verloren gehen kann und was du vorher prüfen solltest.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Funktioniert das Panel nicht mehr? Zum Entfernen muss das Panel funktionieren. Lies [Ein defektes Panel ersetzen](/de/manage/replace-a-panel/), bevor du seinen Eintrag löschst.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Dein Panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Bei manchen Panels geht beim Entfernen der Zugriff auf die Android-Einstellungen oder das Netzwerk-Debugging über den Startbildschirm des Panels verloren. Für die Neuinstallation brauchst du dann möglicherweise einen Weg zur Wiederherstellung, etwa ein Herstellerkonto oder einen per USB angeschlossenen Computer.
:::

1. Lies den Abschnitt für dein Panel: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) oder [andere Panels](#other-panels).
2. [Lade eine Sicherung herunter](/de/manage/install-safety/#backed-up-before-app-updates). Die Deinstallation löscht die Einstellungen von ha-paneld auf dem Panel.
3. Öffne in Home Assistant **Einstellungen → Geräte & Dienste → Panel Assistant** und wähle für das Panel **Konfigurieren**. Wähle **Von diesem Panel entfernen** (in 0.9 **ha-paneld von diesem Panel entfernen**).
4. Lies die Warnung und sende dann das Formular ab.

Nach erfolgreicher Entfernung verschwindet das Panel auch aus Home Assistant. Wenn du auch Panel Assistant entfernen möchtest, lies den Abschnitt [Integration entfernen](#removing-the-integration).

Starte das Panel nach dem Entfernen nicht neu, solange du das Debugging noch brauchst, etwa für eine Neuinstallation. Die Firmware des Panels kann es ausschalten.

Auf der Geräteseite des Panels gibt es ebenfalls eine Schaltfläche **Von diesem Panel entfernen**. Es ändert sich erst etwas, wenn du unter **Einstellungen → System → Reparaturen** [die Reparatur bestätigst](/de/home-assistant/repairs/#panel-assistant-von-panel-entfernen).

In 1.0.7 heißt die Reparatur **Panel Assistant von &lt;panel&gt; entfernen**. In der Vorabversion 1.1 heißt sie **Entfernen von Panel Assistant von &lt;panel&gt; bestätigen**.

Wenn du den Eintrag des Panels in Home Assistant löschst, bleibt ha-paneld installiert. Nutze vor dem Löschen des Eintrags die oben beschriebene Entfernungsoption, um die App zu entfernen.

Wenn du den Eintrag bereits gelöscht hast, füge das Panel in Home Assistant erneut hinzu und nutze anschließend die oben beschriebene Entfernungsoption.

<a id="find-your-firmware-version"></a>

## Firmwareversion ermitteln

Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen**, öffne dann **Dashboard** und suche nach _Firmware_. Verwende bei einem Sonoff die dort angegebene Nummer, etwa 4.0.12, nicht die _Produktversion_.

Bei einem Shelly Wall Display entspricht _Firmware_ ab der Panel-App 1.1.0-rc2 der Versionsnummer von Shelly. Bei älteren Versionen ist das nicht der Fall. Öffne auf einem X2i in der eigenen Einstellungen-App von Shelly **Einstellungen → Allgemein → Geräteinformationen** und lies die **FW-Version** ab.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Der eWeLink-Startbildschirm bietet keinen Zugang zu den Android-Einstellungen. Wie du vorgehst, hängt von der [Firmwareversion](/de/hardware/panels/sonoff/#firmware-quirks-by-version) ab.

**Firmware 4.0.0 und neuer**

1. Öffne F-Droid über das Menü des Panels und installiere einen App-Launcher. Das ist eine App, die die anderen Apps auf dem Panel auflistet.
2. Öffne den Launcher über dasselbe Menü und prüfe, ob du darüber die Android-Einstellungen öffnen kannst. Falls das nicht geht, probiere einen anderen Launcher aus, bevor du ha-paneld entfernst.

**Firmware unter 4.0.0**

Es gibt weder einen App-Store noch einen Zugang zu den Android-Einstellungen am Panel.

- **Mit eWeLink verknüpft:** Aktualisiere das Panel vor dem Entfernen in eWeLink auf 4.0.0 oder neuer und folge dann den Schritten oben. Wenn du ha-paneld ohne vorheriges Update entfernt hast, schalte das Debugging über die eWeLink-App auf deinem Smartphone wieder ein. Tippe in den Geräteeinstellungen des Panels auf _Geräte-ID_, bis _Entwicklermodus_ erscheint, und schalte dort ADB ein.
- **Nicht verknüpft oder der _Entwicklermodus_ erscheint nie:** Es bleibt nur ein Recovery-Start mit einem per USB angeschlossenen Computer. **Dabei werden die Apps und Einstellungen des Panels gelöscht.** Außerdem wird die Firmware von der Wiederherstellungspartition wieder installiert. Das ist oft eine ältere Version.

Ein Panel erst später mit einem Konto zu verknüpfen, funktioniert möglicherweise nicht. Die Schritte zur Wiederherstellung findest du unter [adb- und Root-Zugriff erhalten](/de/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Der Shelly-Startbildschirm bietet keinen Zugang zu den Android-Einstellungen.

- **X2i:** Bei älteren Firmwareversionen ließen sich die Entwickleroptionen über die Einstellungen-App von Shelly freischalten. Ein Besitzer berichtet, dass dies mit 2.8.4 nicht mehr funktioniert. Siehe [Entwicklermodus freischalten](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Andere Wall Display-Modelle:** Für diese Modelle ist kein solcher Weg bestätigt. Betrachte das Entfernen als unumkehrbar, sofern du nicht weißt, wie du das Debugging wieder einschaltest.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Tippe in der Einstellungen-App des Panels siebenmal auf die Versionsnummer, um die Entwickleroptionen zu öffnen. USB-Debugging funktioniert über die Diagnose-App. Siehe [adb- und Root-Zugriff erhalten](/de/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Wurde das Netzwerk-Debugging ausgeschaltet, musst du diesen USB-Schritt wiederholen.

</div>

<a id="other-panels"></a>

## Andere Panels

<div class="removal-make" data-make="other">

Prüfe vor dem Entfernen von ha-paneld, wie du das Debugging wieder einschaltest. Wenn du dafür die Android-Einstellungen brauchst, stelle sicher, dass du sie über den Startbildschirm des Panels oder einen anderen Launcher öffnen kannst.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Android-Einstellungen über ha-paneld öffnen

Solange ha-paneld installiert ist, kannst du darüber die Android-Einstellungen öffnen, auch wenn das über den Startbildschirm des Herstellers nicht geht. Sobald du ha-paneld entfernst, entfällt diese Möglichkeit.

1. Wische vom unteren Bildschirmrand nach oben, um die Navigationsleiste von ha-paneld einzublenden, falls sie ausgeblendet ist.
2. Wenn die Leiste oder die Schaltfläche **Launcher** fehlt, öffne auf der eigenen Seite von ha-paneld **Konfigurieren**. Stelle **Modus der Navigationsleiste** auf **Immer an**.
3. Tippe auf **Launcher**, die Schaltfläche mit dem Android-Roboter.
4. Tippe auf **Einstellungen**. Falls sich ein anderer Launcher geöffnet hat, suche dort nach den Einstellungen.

Wenn sich der Startbildschirm des Herstellers öffnet, stelle unter **Konfigurieren** die **Launcher-App** wieder auf die automatische Auswahl.

Wenn das Dashboard von selbst wieder erscheint, öffne unter **Konfigurieren** die erweiterten Einstellungen. Schalte **Android auf das Dashboard beschränken** aus (vor 0.9.6 **Kiosk-Sperre**).

Auf einem Shelly Wall Display brauchst du dafür ha-paneld 0.9.9 oder neuer. Getestet wurde das nur auf einem X2i.

Wenn du die Android-Einstellungen auf diesem Weg nicht erreichst, deinstalliere ha-paneld nicht von Hand.

<a id="what-removal-does"></a>

## Was beim Entfernen passiert

1. Panel Assistant versucht, den eigenen Launcher des Panels wiederherzustellen und die von ihm deaktivierten Hersteller-Apps wieder einzuschalten.
2. Wenn kein anderer Launcher den Startbildschirm übernommen hat, bricht Panel Assistant vor der Deinstallation ab. Einige Hersteller-Apps oder Einstellungen können sich bereits geändert haben.
3. Panel Assistant versucht, die Hersteller- und Anzeigeeinstellungen wiederherzustellen, die es bei der Installation geändert hat. Gelingt das nicht, kann es ha-paneld trotzdem deinstallieren.
4. Panel Assistant prüft den Startbildschirm erneut und deinstalliert dann ha-paneld.

Ab 1.1.0-rc2 wird beim Entfernen auch ein Update der Browser-Engine rückgängig gemacht, das mit der Panel-App 1.1.0-rc2 oder neuer installiert wurde. Alle anderen Updates bleiben auf dem Panel. Die Firmware des Panels kann das Netzwerk-Debugging später ausschalten, auch nach einem Neustart.

Wenn die Entfernung vorzeitig abbricht, folge vor dem nächsten Versuch den Hinweisen in der Fehlermeldung.

<a id="reinstalling-this-panel"></a>

## ha-paneld auf diesem Panel neu installieren

1. Schalte das Debugging wieder ein. Siehe dazu den Abschnitt für dein Panel oben und [Ein Panel vorbereiten](/de/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Folge der Anleitung [Ein Panel hinzufügen](/de/install/installing-ha-paneld/).
3. [Stelle deine Einstellungen wieder her](/de/manage/install-safety/#backed-up-before-app-updates). Verwende dazu die heruntergeladene Sicherung.

Panel Assistant 1.0 löscht seine Sicherungen beim Entfernen des Panels. Panel Assistant 1.1 bewahrt die Sicherungen eines entfernten Panels noch 30 Tage lang auf.

In 1.1 kann ein Administrator eine dieser Sicherungen wiederherstellen, sobald du das Panel erneut hinzugefügt hast. Öffne in der Seitenleiste von Panel Assistant **Alle Panels**, **Sicherungen**, **Aus der Sicherung eines anderen Panels wiederherstellen**.

<a id="removing-the-integration"></a>

## Integration entfernen

1. Entferne zuerst ha-paneld von allen Panels. Beim Deinstallieren der Integration bleibt die App auf den Panels installiert.
2. Öffne in Panel Assistant 1.1 in der Seitenleiste von Panel Assistant **Sicherungen** und lösche die Sicherungen, die du nicht behalten möchtest. Wenn keine Panels mehr vorhanden sind, verschwindet dieser Eintrag nach einem Neustart aus der Seitenleiste.
3. Öffne ab Home Assistant 2026.11 unter **Einstellungen** → **Marktplatz** den Eintrag Panel Assistant und wähle im Dreipunktmenü **Deinstallieren**. Öffne in älteren Versionen Panel Assistant in HACS und wähle im Dreipunktmenü **Entfernen**.
4. Starte Home Assistant neu.

Einige Einstellungsdateien und die aufbewahrten Sicherungen bleiben im Konfigurationsordner von Home Assistant. Du kannst den Benutzer **Panel Assistant** löschen, den Version 1.1 möglicherweise angelegt hat.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Unbekanntes Panel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, Firmware ${fw}` : name;
    let verdict = 'Siehe unten den Abschnitt für dein Panel.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Diese Firmware bietet F-Droid im Menü. Bevor du ha-paneld entfernst, installiere darüber einen App-Launcher und prüfe, ob er die Android-Einstellungen öffnet.'
          : 'Diese Firmware bietet am Panel keinen Zugang zu den Android-Einstellungen. Um das Debugging wieder einzuschalten, brauchst du die eWeLink-App auf deinem Smartphone und ein bereits mit einem Konto verknüpftes Panel oder einen Recovery-Start mit einem Computer. Beim Recovery-Start werden die Daten auf dem Panel gelöscht. Ist das Panel verknüpft, aktualisiere es zuerst auf 4.0.0 oder neuer.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
