---
title: Lenovo Smart Display 7, 8 und 10
description: Hinweise zur Beleglage der separaten Community-Profile für vom Eigentümer vorbereitete Lenovo Smart Display 7 (ivy), 8 (amber) und 10 (blueberry).
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Diese ausschließlich importierbaren Community-Profile basieren auf einer statischen Firmwareanalyse von Android Things 8.1 (`OIMK` / `OIMC`) mit vom Eigentümer eingerichteten `userdebug`-Builds. Sie gehören ausschließlich zur separaten Community-Kategorie. Das Projekt liefert sie weder mit noch wählt es sie automatisch aus oder validiert sie auf Hardware. Panel Assistant enthält keine Werkzeuge zum Entsperren des Bootloaders, für EDL oder zum Flashen. Vorbereitung, Wiederherstellung und ROM-Pflege liegen außerhalb des Projektumfangs.
:::

Die Lenovo-Smart-Displays mit Android Things, deren Cloud-Dienste eingestellt wurden, teilen sich in zwei Gerätefamilien auf. Die 8- und 10-Zoll-Modelle (`amber` und `blueberry`) nutzen den Qualcomm Snapdragon 624, das 7-Zoll-Modell (`ivy`) den MediaTek MT8167S. Gemeinsam sind ihnen ein reiner `armeabi-v7a`-32-Bit-Userspace unter Android 8.1 (API 27) und die Ansteuerung von Peripheriegeräten über Android Things.

|                        | Smart Display 8 (`amber`) und 10 (`blueberry`)                                                                                                                                         | Smart Display 7 (`ivy`)                                                                                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profildatei            | `community-lenovo-smart-display-8-10.yaml` (in Panel Assistant 1.1 unter [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (in Panel Assistant 1.1 unter [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Modellnummern          | `SD-8501F` (8″), `SD-X701B` / `SD-X701F` (10″), `SD-X501F` (M10 für Japan, ohne Lautsprecherverstärker)                                                                                | `CD-17302F` (7″)                                                                                                                                                                    |
| Profil-Fingerabdruck   | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                         | `model: iot_mt8167s_xl` + `device: mt8167s_xl` oder `oem_product_name: cd-17302f` oder `model: cd-17302f`                                                                           |
| SoC                    | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                         | MediaTek `MT8167S` (Platine `mt8516`)                                                                                                                                               |
| Android / ABI          | Android Things 8.1 (`OIMK`, API 27, `userdebug`), nur `armeabi-v7a`                                                                                                                    | Android Things 8.1 (`OIMC`, API 27, `userdebug`) oder Community-Build `ivy-aosp81`, nur `armeabi-v7a`                                                                               |
| Display                | 800×1280 (8,0″, `amber`) oder 1200×1920 (10,1″, `blueberry`)                                                                                                                           | 600×1024 (7,0″, `ivy`)                                                                                                                                                              |
| Umgebungslicht         | Android-`TYPE_LIGHT` über `com.google.android.things.sparrow.oem`                                                                                                                      | VCNL4200-`TYPE_LIGHT` über `com.google.android.things.sparrow.oem` (`OIMC`) oder den `ivy-aosp81`-Treiber                                                                           |
| Bildschirm ausschalten | `brightness-zero` (Hintergrundbeleuchtung auf 0 und schwarze Überlagerung mit Aufwecken per Berührung)                                                                                 | `brightness-zero` auf `OIMC`, regulärer Android-Ruhezustand auf `ivy-aosp81` verfügbar                                                                                              |
| WebView / TLS          | Nur `com.android.webview` (`armeabi-v7a`, bis Chromium 138) oder integrierter Renderer. `ISRG Root X1` vorhanden, `ISRG Root X2` fehlt                                                 | Nur `com.android.webview` (`armeabi-v7a`, bis Chromium 138) oder integrierter Renderer. `ISRG Root X1` vorhanden, `ISRG Root X2` fehlt                                              |

<a id="scope-and-owner-provisioned-boundary"></a>

## Voraussetzungen und Vorbereitung durch den Eigentümer

Panel Assistant entsperrt keine Bootloader, führt keine EDL-Loader aus und flasht keine Systempartitionen. Diese Profile setzen voraus, dass der Eigentümer auf seiner eigenen Hardware bereits Android Things 8.1 als `userdebug`-Build (`OIMK` / `OIMC`) oder ein vollständiges AOSP-System aus der Community (`ivy-aosp81`) eingerichtet hat. Gesperrte Originalfirmware wird nicht unterstützt.

<a id="screen-off-and-wake-behaviour"></a>

## Bildschirm ausschalten und aufwecken

In den Android-Things-Builds `OIMK` und `OIMC` lehnt `PowerManagerService` alle Anforderungen zum Wechsel in den Ruhezustand ab (`goToSleep()` und `lockNow()`). Wenn das Himax-MIPI-DSI-Panel von `amber` und `blueberry` stromlos ist, lässt es sich auch nicht per Berührung aufwecken. Beide Community-Profile verwenden daher `brightness-zero`. Die Hintergrundbeleuchtung geht bei Helligkeit `0` vollständig aus, während eine schwarze bildschirmfüllende Überlagerung Berührungen zum Aufwecken annimmt. Wer auf dem 7-Zoll-Modell das vollständige Community-AOSP (`ivy-aosp81`) nutzt, kann den Weg vor Ort auf den regulären Android-Ruhezustand umstellen.

<a id="keep-list-and-package-disable-recommendations"></a>

## Beizubehaltende und deaktivierbare Pakete

Beide Profile führen optionale und empfohlene Deaktivierungen für ungenutzte Google- und Android-Things-Pakete für Oberfläche und Telemetrie auf. Der OEM-Dienst für Peripheriegeräte bleibt aktiv.

- **`com.google.android.things.sparrow.oem` immer aktiviert lassen.** Bei Android Things `OIMK` und `OIMC` stellt `sparrow.oem` den Android-Things-PIO-Treiber im Userspace für Umgebungslichtsensor (einschließlich VCNL4200 auf `ivy`) und physische Lautstärketasten bereit. Beim Deaktivieren fallen die Messung des Umgebungslichts und die Lautstärketasten aus. Lass auf `OIMK` auch `com.google.assistant.gallium.client.androidthingshost` aktiv.
- **Auf `amber` / `blueberry` (`OIMK`) deaktivierbar.** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` und `com.google.android.things.customcheckin`.
- **Auf `ivy` (`OIMC`) deaktivierbar.** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` und `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Hardwarehinweise und bekannte Besonderheiten

- **8 Zoll (`amber`) und 10 Zoll (`blueberry`) unterscheiden.** Eigentümer nutzen häufig das 10-Zoll-`OIMK`-Image für `blueberry` auf 8-Zoll-`amber`-Geräten. Deshalb meldet `ro.oem.product.model` auf beiden `Lenovo Smart Display 10`. Das Profil prüft `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` und `ro.oem.product.brand=Lenovo`, um `iot_msm8x53_som`-Geräte anderer Hersteller auszuschließen. Es unterscheidet die beiden Displaygrößen anhand der physischen Auflösung (800×1280 bzw. 1200×1920).
- **Japanische M10-Variante ohne Lautsprecherwiedergabe.** Der `SD-X501F` (M10 für Japan) kombiniert die `blueberry`-Platine mit einem 8-Zoll-Panel. Da der Lautsprecherverstärker fehlt, ist keine Lautsprecherwiedergabe möglich.
- **Mikrofonverstärkung auf `amber` / `blueberry` (`mixer_paths.xml`).** Die Originaldatei `/system/etc/mixer_paths.xml` setzt für `speaker-dmic-endfire-TERT_MI2S_TX` weder `DEC1 Volume` noch `DEC2 Volume`. Die voreingestellten 0 dB sind für Aktivierungswörter oder Sprachaufnahmen mit Assist zu leise. Eigentümer, die Sprachaufnahmen unter `userdebug` nutzen wollen, müssen `DEC1 Volume=108` und `DEC2 Volume=108` in `/system/etc/mixer_paths.xml` ergänzen.
- **Reiner 32-Bit-Userspace mit `armeabi-v7a` und TLS-Vertrauen.** `ro.product.cpu.abilist64` ist bei allen drei Modellen leer. 64-Bit-`arm64-v8a`-APKs und native Pakete laufen deshalb nicht. System-WebView-Updates sind unter Android 8.1 (API 27) auf `com.android.webview`-Builds für `armeabi-v7a` bis Chromium 138 beschränkt. Alternativ steht der integrierte Renderer für `armeabi-v7a` zur Verfügung. Der System-Zertifikatsspeicher enthält `ISRG Root X1` (`6187b673.0`), und `ISRG Root X2` (`8794b4e3.0`) fehlt. Reverse-Proxys mit Let's-Encrypt-Zertifikaten sollten deshalb das Standardzertifikat mit der Zertifikatskette zu `ISRG Root X1` ausliefern.
- **Tastatur und Zeitzonendaten.** Auf dem 10-Zoll-Modell `SD-X701B` mit `OIMK` erscheint die Lenovo-Bildschirmtastatur möglicherweise nicht. Verwende eine andere Eingabemethode (IME) oder richte das WLAN über ADB ein. Die Original-Builds `OIMK` (2021) und `OIMC` (2019) enthalten unveränderte Dateien unter `/system/usr/share/zoneinfo/tzdata`. Dadurch kann die angezeigte Uhrzeit bei der Sommerzeit um eine Stunde abweichen, solange der Eigentümer die Daten nicht aktualisiert.

<a id="first-activation"></a>

## Erste Aktivierung

Befolge das [Verfahren im Community-Katalog](/de/reference/profiles/community/), um `community-lenovo-smart-display-8-10.yaml` oder `community-lenovo-smart-display-7.yaml` aus [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) zu importieren (in Panel Assistant 1.1 verfügbar). Stelle sicher, dass die Vorschau mit den Gerätedaten übereinstimmt, und aktiviere das Profil, während du das Panel sehen und berühren kannst.
