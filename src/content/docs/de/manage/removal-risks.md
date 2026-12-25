---
title: Bevor du ha-paneld entfernst
description: Was das Entfernen von ha-paneld bewirkt, welche Panels und Firmwares danach keinen Rückweg zu den Android-Einstellungen bieten können und was du vorher prüfen solltest.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Dein Panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Öffne zum Entfernen von ha-paneld in Home Assistant das Menü **Konfigurieren** des Panels, wähle **Von diesem Panel entfernen** und lies die Warnung, bevor du das Formular absendest. In Panel Assistant 0.9 heißt die Option **ha-paneld von diesem Panel entfernen**. Bei manchen Panels geht beim Entfernen der Zugriff auf die Android-Einstellungen oder das Netzwerk-Debugging über den Startbildschirm des Panels verloren. Für die Neuinstallation von Panel Assistant brauchst du dann möglicherweise den Wiederherstellungsweg des Herstellers, etwa die Anmeldung bei einem Herstellerkonto oder einen per USB angeschlossenen Computer.

Nach erfolgreicher Entfernung verschwindet das Panel auch aus Home Assistant. Auf der Geräteseite des Panels gibt es ebenfalls eine Schaltfläche **Von diesem Panel entfernen**. Sie legt unter **Einstellungen → System → Reparaturen** eine offene Entfernungsanfrage an und lässt das Panel unverändert. In Panel Assistant 1.0.7 heißt die Reparatur **Panel Assistant von &lt;panel&gt; entfernen**, in der Vorabversion 1.1 **Entfernen von Panel Assistant von &lt;panel&gt; bestätigen**. Um die Anfrage zurückzuziehen, wähle im Reparaturmenü **Panel Assistant behalten**. Wenn du fortfahren möchtest, wähle **Panel Assistant entfernen**, lies die Warnung und wähle **OK**. Falls die Reparatur dich auffordert, Home Assistant auf dem Panel zuzulassen, folge den Hinweisen und bestätige die Entfernung erneut, wenn das Bestätigungsformular wieder erscheint.

Wenn du den Eintrag des Panels in Home Assistant löschst, bleibt ha-paneld installiert. Nutze vor dem Löschen des Eintrags die oben beschriebene Entfernungsoption, um die App zu entfernen.

Wenn du den Eintrag bereits gelöscht hast, füge das Panel in Home Assistant erneut hinzu und nutze anschließend die oben beschriebene Entfernungsoption.

Lies den Abschnitt für dein Panel, bevor du bestätigst.

## Was beim Entfernen passiert

1. Panel Assistant versucht, den Startbildschirm an den eigenen Launcher des Panels zurückzugeben und die von ihm deaktivierten Hersteller-Apps wieder einzuschalten.
2. Vor der Deinstallation prüft Panel Assistant, ob ein anderer Launcher den Startbildschirm übernommen hat. Schlägt die Übergabe fehl, bricht Panel Assistant vor der Deinstallation ab. Einige Hersteller-Apps oder Einstellungen können sich bereits geändert haben.
3. Panel Assistant versucht, die Hersteller- und Anzeigeeinstellungen wiederherzustellen, die Panel Assistant bei der Installation angewendet hat. Gelingt das nicht, protokolliert Panel Assistant eine Warnung und kann ha-paneld trotzdem deinstallieren. Unmittelbar vor der Deinstallation prüft Panel Assistant erneut, ob ein anderer Launcher den Startbildschirm übernommen hat. Die Deinstallation löscht die Einstellungen von ha-paneld auf dem Panel.
4. Eine erfolgreiche Entfernung löscht auch den Eintrag des Panels aus Home Assistant.

Panel Assistant lässt das Netzwerk-Debugging und etwaige Updates der Browser-Engine unverändert. Die Firmware des Panels kann das Debugging später jedoch ausschalten. Wenn du auch Panel Assistant aus Home Assistant entfernen möchtest, lies den Abschnitt [Integration entfernen](#integration-entfernen).

Wenn die Entfernung nicht abgeschlossen wird, folge zuerst den Hinweisen in der Fehlermeldung. Beim nächsten Versuch prüft Panel Assistant den aktuellen Zustand des Panels.

## Dieses Panel neu installieren

Aktiviere zunächst das Debugging wieder mithilfe des unten stehenden Abschnitts für dein Panel und der Anleitung [Ein Panel vorbereiten](/de/install/prepare-a-panel/#1-entwickleroptionen-und-debugging-sind-eingeschaltet). Folge anschließend der Anleitung [Ein Panel hinzufügen](/de/install/installing-ha-paneld/), um Panel Assistant erneut zu installieren. Beim Entfernen werden die Einstellungen der App gelöscht. Eine Neuinstallation stellt sie nicht automatisch wieder her. [Lade selbst eine Sicherung herunter](/de/manage/install-safety/#backed-up-before-app-updates), bevor du die App entfernst.

Panel Assistant 1.1 bewahrt vorhandene Sicherungen des Panels nach dem Entfernen noch 30 Tage lang auf. Sobald du das Panel wieder hinzugefügt hast, kann ein Administrator in der Seitenleiste von Panel Assistant **Alle Panels** → **Sicherungen** öffnen und unter **Aus der Sicherung eines anderen Panels wiederherstellen** eine Sicherung auswählen. Panel Assistant 1.0 löscht seine Sicherungen beim Entfernen des Panels.

## Warum ein Panel feststecken kann

Wenn die dauerhafte Aktivierung von Netzwerk-ADB eingeschaltet und unterstützt ist, kann ha-paneld es nach einem Neustart wiederherstellen. Nach dem Entfernen entfällt diese Unterstützung. Die Herstellerfirmware kann Debugging dann ausschalten, auch nach einem Neustart.

Wird das Netzwerk-Debugging ausgeschaltet, hängt der Weg zur Wiederherstellung vom Panel und seiner Firmware ab. Dazu kann es nötig sein, die Android-Einstellungen zu öffnen. Manche Panels benötigen eine Hersteller-App oder eine USB-Verbindung.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Der eWeLink-Startbildschirm bietet keinen Zugang zu den Android-Einstellungen. Daher entscheidet die Firmwareversion, wie schwierig es ist, Debugging zurückzubekommen.

- **Firmware 4.0.0 und neuer:** Sonoff hat dem Panelmenü einen F-Droid-Eintrag hinzugefügt. Von dort installierte Apps lassen sich über dieses Menü öffnen. Installiere vor dem Entfernen von ha-paneld einen App-Launcher aus F-Droid. Das ist eine App, die die anderen Apps auf dem Panel auflistet. Öffne den Launcher und prüfe, ob du darüber die Android-Einstellungen öffnen kannst, damit du das Debugging später wieder einschalten kannst. Falls das nicht geht, probiere einen anderen Launcher aus, bevor du ha-paneld entfernst.
- **Firmware unter 4.0.0:** Es gibt weder einen App-Store noch einen Zugang zu den Android-Einstellungen am Panel. Ist das Panel bereits mit einem eWeLink-Konto verknüpft, lässt sich Debugging über die eWeLink-Telefon-App wieder einschalten: Tippe in den Geräteeinstellungen des Panels auf _Geräte-ID_, bis _Entwicklermodus_ erscheint, und schalte dort ADB ein. Ein Panel erst später mit einem Konto zu verknüpfen, funktioniert möglicherweise nicht: Auf einem Panel blieb der Kopplungscode ausgegraut und wartete. Wenn kein Konto verknüpft ist oder der _Entwicklermodus_ nie erscheint, bleibt nur ein Recovery-Start mit einem per USB angeschlossenen Computer. **Dabei werden die Apps und Einstellungen des Panels gelöscht** und die Firmware von der Wiederherstellungspartition des Panels wird wieder installiert. Oft ist das die ältere Version, mit der das Panel ausgeliefert wurde. Siehe [adb- und Root-Zugriff erhalten](/de/hardware/panels/sonoff/#gaining-adb-and-root-access). Wenn das Panel mit eWeLink verknüpft ist, aktualisiere es dort vor dem Entfernen von ha-paneld auf 4.0.0 oder neuer.

Vergleiche die Firmwareversion, die die eWeLink-App und Panel Assistant anzeigen, etwa 4.0.12, nicht den internen Wert `ro.product.version`. Siehe [Firmwarebesonderheiten nach Version](/de/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Der Shelly-Startbildschirm bietet keinen Zugang zu den Android-Einstellungen. Auf dem X2i lassen sich die Entwickleroptionen über die Shelly-Einstellungen-App freischalten: siehe [Entwicklermodus freischalten](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Auf anderen Wall Display-Modellen ist kein solcher Weg bestätigt. Betrachte das Entfernen daher als unumkehrbar, sofern du nicht weißt, wie du Debugging wieder einschaltest.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Die Entwickleroptionen öffnen sich über die Einstellungen-App des Panels (tippe siebenmal auf die Versionsnummer). USB-Debugging funktioniert über die Diagnose-App: siehe [adb- und Root-Zugriff erhalten](/de/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Wurde Netzwerk-Debugging ausgeschaltet, benötigt es diesen USB-Schritt erneut.

</div>

## Andere Panels

<div class="removal-make" data-make="other">

Prüfe vor dem Entfernen von ha-paneld, wie du Debugging für dein Panel und seine Firmware wieder einschaltest. Wenn du dafür die Android-Einstellungen brauchst, stelle sicher, dass du sie weiterhin über den Startbildschirm des Panels oder einen anderen Launcher öffnen kannst.

</div>

## Vor dem Entfernen prüfen

- **Ermittle deine Firmwareversion.** Panel Assistant zeigt sie oben auf dieser Seite, wenn es hierher verlinkt. Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen**, um die eigene Seite von ha-paneld zu öffnen (zum Beispiel `http://<panel>:8888` beim Standardport). Dort ist sie als _Firmware_ aufgeführt.
- **Kenne deinen Rückweg zum Debugging** für dein Panel und seine Firmware aus dem obigen Abschnitt.
- **Behalte einen Launcher, der die Android-Einstellungen öffnet**, wenn der Hersteller-Startbildschirm das nicht kann.
- **Starte das Panel nicht neu**, nachdem du ha-paneld entfernt hast und solange du Debugging noch benötigst.

## Integration entfernen

1. Entferne zuerst ha-paneld von allen Panels, wie oben auf dieser Seite beschrieben. Beim Deinstallieren der Integration bleibt die App auf den Panels installiert.
2. Öffne in Panel Assistant 1.1 in der Seitenleiste von Panel Assistant **Sicherungen** und lösche die Sicherungen, die du nicht behalten möchtest. Erledige das vor dem Neustart von Home Assistant. Wenn keine Panels mehr vorhanden sind, erscheint der Eintrag in der Seitenleiste nach einem Neustart nicht mehr. Nach der Deinstallation kann die Integration keine alten Sicherungen mehr für dich löschen.
3. Öffne ab Home Assistant 2026.11 unter **Einstellungen** → **Marketplace** den Eintrag Panel Assistant und wähle im Dreipunktmenü **Deinstallieren**. Öffne in älteren Versionen HACS und wähle im Dreipunktmenü von Panel Assistant **Entfernen**.
4. Starte Home Assistant neu.

Einige Einstellungsdateien von Panel Assistant bleiben zusammen mit den aufbewahrten Sicherungen im Konfigurationsordner von Home Assistant. Möglicherweise hat Panel Assistant 1.1 auch einen Home Assistant-Benutzer namens **Panel Assistant** angelegt. Dieser Benutzer bleibt erhalten. Du kannst ihn löschen.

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
          : 'Diese Firmware bietet am Panel keinen Zugang zu den Android-Einstellungen. Für Debugging benötigst du die eWeLink-Telefon-App mit bereits verknüpftem Panel oder einen Recovery-Start mit einem Computer. Beim Recovery-Start werden die Apps und Einstellungen des Panels gelöscht. Ist es verknüpft, aktualisiere es zuerst auf 4.0.0 oder neuer.';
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
