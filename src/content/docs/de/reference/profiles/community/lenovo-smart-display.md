---
title: Lenovo Smart Display 7, 8 und 10
description: Community-Profile für vom Eigentümer vorbereitete Lenovo Smart Display 7 (ivy), 8 (amber) und 10 (blueberry).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Diese Profile funktionieren nur auf Displays, auf denen der Eigentümer bereits einen `userdebug`-Build von Android Things 8.1 installiert hat. Die gesperrte Originalsoftware wird nicht unterstützt. Keines der beiden Profile passt dazu. Panel Assistant entsperrt oder flasht diese Displays nicht.

Die Profile basieren auf einer Firmwareanalyse und wurden nicht auf Hardware getestet. Die Panel-App wählt sie nie automatisch aus.

<a id="import-the-profile"></a>

## Profil importieren

Beide Profile erfordern Panel Assistant 1.1.

1. Vergleiche die Gerätedaten deines Panels mit den Angaben unter **Alle Angaben müssen übereinstimmen** weiter unten. Ignoriere dabei die Groß- und Kleinschreibung. Die Schaltfläche **Prüfen** in Schritt 3 führt diesen Vergleich nicht durch.

   Auf der [Community-Seite](/de/reference/profiles/community/#trying-a-community-profile-safely) erfährst du, wo du die wichtigsten Angaben findest. Führe für `oem_product_name` den Befehl `adb shell getprop ro.oem.product.name` aus.

2. Lade die Datei für dein Modell aus [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) herunter.
3. Befolge die [Schritte zum Import eines Community-Profils](/de/reference/profiles/community/#trying-a-community-profile-safely).
4. Aktiviere das Profil nur, wenn du das Panel sehen und berühren kannst.

<a id="models-and-match-rules"></a>

## Modelle und Abgleichregeln

|                                    | Smart Display 8 (`amber`) und 10 (`blueberry`)                                                                                                                                                                      | Smart Display 7 (`ivy`)                                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profildatei                        | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                          | `community-lenovo-smart-display-7.yaml`                                                                                                                  |
| Modellnummern                      | `SD-8501F` (8″), `SD-X701B` / `SD-X701F` (10″)                                                                                                                                                                      | `CD-17302F` (7″)                                                                                                                                         |
| Alle Angaben müssen übereinstimmen | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` oder `sd-x701f` + `build_display` beginnt mit `oimk` + `build_type: userdebug` oder `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` beginnt mit `oimc` + `build_type: userdebug` oder `eng` |
| Chip                               | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                      | MediaTek `MT8167S` (Platine `mt8516`)                                                                                                                    |
| Android                            | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                 | Android Things 8.1 (`OIMC`, API 27)                                                                                                                      |
| Display                            | 800×1280 (8,0″) oder 1200×1920 (10,1″)                                                                                                                                                                              | 600×1024 (7,0″)                                                                                                                                          |

Für alle drei Modelle gilt:

- **Apps:** Nur 32-Bit-Apps für `armeabi-v7a`.
- **Lichtsensor:** `TYPE_LIGHT` über `com.google.android.things.sparrow.oem` (VCNL4200 beim 7-Zoll-Modell).
- **Bildschirm ausschalten:** Die Firmware lässt den normalen Ruhezustand nicht zu. Daher verwendet das Profil `brightness-zero`. Die Hintergrundbeleuchtung geht vollständig aus. Tippe zum Aufwecken auf den Bildschirm. Wenn du beim 8- oder 10-Zoll-Modell stattdessen die Stromversorgung des Bildschirms abschaltest, funktioniert auch das Aufwecken per Berührung nicht mehr.
- **WebView:** Nur `com.android.webview`, bis Chromium 138.

Ein 8-Zoll-Gerät meldet sich möglicherweise als `Lenovo Smart Display 10`. Dasselbe Profil gilt für beide Größen.

Zwei Varianten passen nicht zu den Profilen:

- **M10 für Japan (`SD-X501F`):** Kann keinen Ton über einen Lautsprecher wiedergeben.
- **Smart Display 7 mit `ivy-aosp81`:** Du brauchst eine eigene Kopie des Profils. Passe die Abgleichregeln, die Methode zum Ausschalten des Bildschirms, die Paketempfehlungen und die WebView-Versionsgrenze an. Dieser Build unterstützt den regulären Android-Ruhezustand.

<a id="packages-you-can-disable"></a>

## Pakete, die du deaktivieren kannst

Deaktiviere niemals `com.google.android.things.sparrow.oem`. Ohne dieses Paket funktionieren der Lichtsensor und die Lautstärketasten nicht mehr. Lass beim 8- und 10-Zoll-Modell auch `com.google.assistant.gallium.client.androidthingshost` aktiv.

Diese Pakete kannst du auf allen drei Modellen bedenkenlos deaktivieren:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Diese Pakete kannst du nur auf bestimmten Modellen bedenkenlos deaktivieren:

- **Smart Display 8 und 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` und `com.google.assistant.core`

<a id="known-problems"></a>

## Bekannte Probleme

- **Veraltete WebView:** [Aktualisiere die WebView](/de/hardware/guides/update-the-webview/). Auch der integrierte Renderer der App verwendet sie. Die Anleitung nennt keinen für diese Displays bestätigten Build.
- **Zertifikate von Let's Encrypt:** Im System fehlt `ISRG Root X2`. Ein Reverse-Proxy sollte das Standardzertifikat mit der Zertifikatskette zu `ISRG Root X1` ausliefern.
- **Mikrofon beim 8- und 10-Zoll-Modell zu leise für die Sprachsteuerung:** Bearbeite `/system/etc/mixer_paths.xml`. Ergänze unter `speaker-dmic-endfire-TERT_MI2S_TX` die Einträge `DEC1 Volume=108` und `DEC2 Volume=108`.
- **Keine Bildschirmtastatur:** Auf dem 10-Zoll-Modell `SD-X701B` mit `OIMK` erscheint die Lenovo-Bildschirmtastatur möglicherweise nicht. Verwende eine andere Tastatur-App oder richte das WLAN über ADB ein.
- **Uhrzeit weicht um eine Stunde ab:** Die Sommerzeit kann falsch berechnet werden, bis du `/system/usr/share/zoneinfo/tzdata` aktualisierst.
