---
title: JBL Link View (opal)
description: Hinweise zu Hardware und Einrichtung des reinen Importprofils für vom Eigentümer vorbereitete JBL Link View (opal) mit Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Dieses ausschließlich importierbare Community-Profil basiert auf einer statischen Analyse der Firmware eines vom Eigentümer vorbereiteten JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`). Das Projekt liefert es weder mit noch wählt es automatisch aus oder validiert es auf Hardware. Panel Assistant enthält keine Werkzeuge zum Entsperren des Bootloaders, für EDL oder zum Flashen.
:::

Der JBL Link View (`opal`) ist ein 8-Zoll-Tischdisplay mit zwei 10-W-Stereolautsprechern und einer 5-MP-Frontkamera mit mechanischem Sichtschutzschieber. Er läuft mit Android Things 8.1.0 (`OIMK.211005.001`) auf einem Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) mit reinem 32-Bit-Userspace (`armeabi-v7a`).

|                        |                                                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profil-Fingerabdruck   | Modell `iot_msm8x53_som`, Gerät `msm8x53_som` und `ro.oem.product.brand` `jbl`                                                                         |
| SoC                    | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), acht Cortex-A53-Kerne                                                                                 |
| Android                | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                       |
| Userspace-ABI          | Ausschließlich 32-Bit-`armeabi-v7a` (`ro.product.cpu.abilist64` ist leer)                                                                              |
| Display                | 800×1280, MIPI-DSI im Querformat, 8,0 Zoll, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                 |
| Root                   | Nicht erforderlich (`su_form: none`, `app_can_su: false`)                                                                                              |
| Sensoren               | Android-Umgebungslichtsensor (`TYPE_LIGHT`) über `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                   |
| Kamera / Audio         | 5-MP-Frontkamera mit Sichtschutz im Rahmen, zwei digitale Mikrofone und zwei 10-W-Stereolautsprecher (Aufnahme bleibt bis zum Gerätetest undeklariert) |
| Relais / Funk          | Keine integrierten Relais und kein Zigbee- oder Thread-Funk                                                                                            |
| Bildschirm ausschalten | `brightness-zero` (Helligkeit `0` plus bildschirmfüllende schwarze Überlagerung mit Aufwecken per Berührung)                                           |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Hersteller anhand von `iot_msm8x53_som` unterscheiden

JBL Link View und Lenovo Smart Display 8 und 10 (`amber` / `blueberry`) teilen sich `ro.product.model=iot_msm8x53_som` und `ro.product.device=msm8x53_som`. Das Profil verlangt zusätzlich zu beiden Eigenschaften `ro.oem.product.brand=JBL`, damit es nie auf ein Lenovo Smart Display oder eine `iot_msm8x53_som`-Platine ohne Markenkennung passt.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Besonderheiten von Android Things `OIMK` und beizubehaltende Pakete

- **Bildschirm ausschalten.** `OIMK.211005.001` weist die üblichen Android-Aufrufe `PowerManager.goToSleep()` und `lockNow()` zurück. `brightness-zero` setzt die Helligkeit der Hintergrundbeleuchtung auf `0` und zeigt eine schwarze Überlagerung, die das Aufwecken per Berührung erlaubt.
- **`com.google.android.things.sparrow.oem` beibehalten.** Dieses Paket stellt den Android-Things-PIO-Treiber im Userspace für Umgebungslichtsensor und physische Tasten bereit. Deaktiviere es nie, da sonst beim Abschalten von `sparrow.oem` die Umgebungslichtmessung ausfällt.
- **Verstärkung der beiden digitalen Mikrofone in `mixer_paths.xml`.** In der Originaldatei `/system/etc/mixer_paths.xml` fehlen `DEC1 Volume` und `DEC2 Volume` für `speaker-dmic-endfire-TERT_MI2S_TX`. Die Aufnahme bleibt damit bei 0 dB und ist für Aktivierungswörter oder die Assist-Sprachsteuerung zu leise. Auf vom Eigentümer vorbereiteten `userdebug`-Installationen müssen `DEC1 Volume=108` und `DEC2 Volume=108` ergänzt werden, um eine brauchbare Verstärkung zu erzielen.
- **Unveränderte `tzdata` von 2021.** Die Originaldatei `/system/usr/share/zoneinfo/tzdata` verwendet Regeln von 2021. In Regionen mit späteren Änderungen der Sommerzeit kann die Uhr um eine Stunde abweichen, bis der Eigentümer die Daten aktualisiert.

<a id="webview-and-tls-trust"></a>

## WebView und TLS-Vertrauensspeicher

Der Userspace unterstützt ausschließlich 32-Bit-`armeabi-v7a`, und `config_webview_packages.xml` erlaubt auf API 27 nur `com.android.webview`. Das mitgelieferte AOSP-`com.android.webview` ist veraltet. Der System-Zertifikatsspeicher enthält `ISRG Root X1` (`6187b673.0`), und `ISRG Root X2` (`8794b4e3.0`) fehlt. Aktualisiere `com.android.webview` für `armeabi-v7a` und API 27 bis höchstens Chromium 138 oder verwende den integrierten Renderer für `armeabi-v7a`.

<a id="first-activation"></a>

## Erste Aktivierung

Befolge das [Verfahren im Community-Katalog](/de/reference/profiles/community/). Importiere `docs/profiles/unofficial/community-jbl-link-view.yaml` (in Panel Assistant 1.1), prüfe das Profil und aktiviere es, während jemand den Bildschirm sehen und berühren kann. Prüfe nach dem Neustart:

1. Bestätige auf der Seite **Profile**, dass `Unofficial JBL Link View (opal)` aktiv ist und das Profil nicht auf Generic zurückgesetzt wurde.
2. Prüfe das Dimmen, das Ausschalten per `brightness-zero` und das Aufwecken per Berührung in der Panel-Oberfläche und in Home Assistant.
3. Bestätige, dass die Messwerte auf Änderungen des Umgebungslichts reagieren. Prüfe dabei, dass `com.google.android.things.sparrow.oem` aktiviert bleibt.
4. Teste das **Zurücksetzen**, bevor du dich unbeaufsichtigt auf das Profil verlässt.
