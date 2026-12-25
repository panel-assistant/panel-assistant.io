---
title: Sunworld YC-SM55P
description: So wählst du ein Profil für das Sunworld YC-SM55P (5,5 Zoll) mit der Platine Portworld P76S01 aus und erfährst, was noch unbestätigt ist.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Öffne auf dem Panel **Einstellungen → Über das Tablet** und lies die **Build-Nummer** ab. Beginnt sie mit `P76S01-`, erkennt die Panel-App ab Version 1.0.10 das Panel ohne Import. Das mitgelieferte Profil `sunworld-p76s01` deckt das YC-SM55P und das 8-Zoll-Modell YC-SM08P ab.

Das folgende Community-Profil musst du manuell importieren. Das Projekt hat es nicht validiert. Es basiert auf dem Bericht eines Eigentümers und einem Firmware-Image des Herstellers aus dem GitHub-Issue [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Community-Profil ausprobieren

Probiere zuerst das mitgelieferte Profil aus. Vergewissere dich vor dem Import, dass dein Panel das 5,5-Zoll-Modell YC-SM55P ist. Das Community-Profil kann auch auf ein anderes P76S01-Panel zutreffen.

1. Lade die Datei für deine Version herunter:
   - Panel-App 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Panel-App 1.0: [Revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Sorge dafür, dass jemand am Panel ist, der es sehen und berühren kann, und befolge die [Schritte zum sicheren Ausprobieren eines Community-Profils](/de/reference/profiles/community/#trying-a-community-profile-safely).
3. Wenn die Panel-App wieder läuft, vergewissere dich, dass `Unofficial Sunworld YC-SM55P (P76S01)` in der ausprobierten Revision aktiv ist.
4. Prüfe die Helligkeit, das Ausschalten des Bildschirms und das Aufwecken durch Berührung sowohl am Panel als auch über Home Assistant.
5. Prüfe die Lautstärketasten, die Audiowiedergabe und das Mikrofon, sofern vorhanden.
6. Teste die Rückkehr zum vorherigen Profil, bevor du das Panel unbeaufsichtigt lässt.
   - Panel-App 1.0: Verwende auf dem Tab **Profil** die Option **Zurück zum vorherigen Profil**, sofern verfügbar.
   - Panel Assistant 1.1 mit der Panel-App 1.1: Suche das Panel unter **Deine Panels**. Wähle **Automatisch** oder das zuvor verwendete Profil.

<a id="motion-sensor"></a>

## Bewegungssensor

In Panel Assistant 1.1 liest das mitgelieferte Profil den Bewegungseingang aus. Das Community-Profil tut das nicht. Die Live-Messwerte stammen von einem YC-SM08P.

Wie du festlegst, wann der Bildschirm in den Ruhezustand wechselt, erfährst du unter [Bildschirmruhezustand](/de/manage/adaptive-proximity/#screen-sleep).

Auch die Portworld-App `com.portworld.humansensor` kann den Bildschirm steuern. Bei `persist.sys.humansensor.switch=true` versetzt sie den Bildschirm 30 Sekunden nach Ende der Bewegung in den Ruhezustand. Wenn Panel Assistant den Bildschirm steuert, belasse diese Eigenschaft auf `false` oder deaktiviere die App.

<a id="hardware-not-confirmed"></a>

## Unbestätigte Hardware

Laut dem Eigentümer hat das Panel weder eine Kamera noch einen Näherungssensor. Die Hersteller-Firmware führt folgende Komponenten auf, die unbestätigt und nicht im Community-Profil enthalten sind:

- AHT20-Temperatur- und Luftfeuchtigkeitssensor
- EM3071x-Licht- und Näherungssensor
- GC2145-Kamera

<a id="panel-facts"></a>

## Panel-Daten

|                                          |                                                                                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Erkennungsmerkmale des Community-Profils | Modell `rk3576s_u`, Gerät `rk3576s_u` und Produktversion `1.0.0`                                                                |
| Platine                                  | Portworld YC-P76S01                                                                                                             |
| Varianten                                | 5,5 Zoll `YC-SM55P` (`P76S01-…-55P-…`) und 8 Zoll `YC-SM08P` (`P76S01-…-SM08P-…`)                                               |
| YC-SM08P auch verkauft als               | Wiren Board „Wall panel 8 inches Portworld“, ALLNET „Touch Display Tablet 8 Zoll“ und herry-24 „Android Panel 8 Zoll POR-Serie“ |
| SoC                                      | Rockchip RK3576S, vier Cortex-A72-Kerne plus vier Cortex-A53-Kerne                                                              |
| Android                                  | Android 14 (API 34), userdebug, nur `arm64-v8a`                                                                                 |
| WebView                                  | Nur `com.google.android.webview`                                                                                                |
| Gemeldete Firmware                       | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                               |
| Untersuchtes Hersteller-Image            | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                   |
| Display                                  | 720×1280, 5,5 Zoll; logische Dichte von 240 dpi beim gemeldeten Panel                                                           |
| RAM / Speicher                           | 3,8 GB / 62,5 GB beim gemeldeten Panel                                                                                          |
| Root                                     | Vom Eigentümer installiertes Magisk; ein für Apps zugängliches `su` und der Root-Helfer ha-paneld waren laut Bericht aktiv      |
| Touch / Tasten                           | Kapazitiver CHSC-Touch und standardmäßige Android-Lautstärketasten                                                              |
| Bewegungseingang                         | `/sys/ex_ctl/human`: `"0"` = Bewegung, `"1"` = keine Bewegung. Rohwerte enden auf `\n\0`. Entferne beide Zeichen                |
| LED                                      | Keine RGB-LED am Panel                                                                                                          |
| Bildschirm ausschalten                   | Community-Profil: `brightness-zero`. PWM-Hintergrundbeleuchtung bestätigt, Abschalten der Stromversorgung des Panels ungetestet |

Wie du deine Ergebnisse meldest, erfährst du unter [Was du festhalten solltest](/de/reference/profiles/testing/#what-to-record).
