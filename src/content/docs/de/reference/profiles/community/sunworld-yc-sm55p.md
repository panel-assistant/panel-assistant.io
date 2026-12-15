---
title: Sunworld YC-SM55P
description: Hinweise zur Beleglage des Community-Profils für das 5,5-Zoll-Sunworld YC-SM55P eines Mitwirkenden mit der Portworld P76S01-Platine.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::caution
Dies ist ein ausschließlich importierbares Community-Profil, das auf dem Diagnosebericht eines Mitwirkenden und einem über GitHub [#129](https://github.com/panel-assistant/android/issues/129) bereitgestellten Hersteller-Firmware-Image basiert. Es wird vom Projekt weder mitgeliefert noch automatisch ausgewählt oder validiert.
:::

Das gemeldete Panel wird als 5,5-Zoll-Sunworld YC-SM55P verkauft und verwendet die Portworld YC-P76S01-Platine. Es läuft mit Android 14 auf einem Rockchip RK3576S und wurde von seinem Eigentümer mit Magisk gerootet. Das eingereichte Hersteller-Image bestätigt die Platinen-, Display-, Touch- und Tastenhardware, ohne sich allein auf das laufende Android-System zu stützen.

|                               |                                                                                                                                                                |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profil-Fingerabdruck          | Modell `rk3576s_u`, Gerät `rk3576s_u` und Produktversion `1.0.0`                                                                                               |
| SoC                           | Rockchip RK3576S, vier Cortex-A72-Kerne plus vier Cortex-A53-Kerne                                                                                             |
| Android                       | Android 14 (API 34), userdebug                                                                                                                                 |
| Gemeldete Firmware            | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                              |
| Untersuchtes Hersteller-Image | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                  |
| Display                       | 720×1280, 5,5 Zoll; logische Dichte von 240 dpi beim gemeldeten Panel                                                                                          |
| RAM / Speicher                | 3,8 GB / 62,5 GB beim gemeldeten Panel                                                                                                                         |
| Root                          | Vom Eigentümer installiertes Magisk; ein für Apps zugängliches `su` nach Android-Art und der Root-Helfer von ha-paneld waren laut Bericht aktiv                |
| Touch / Tasten                | Kapazitiver CHSC-Touch und standardmäßige Android-Lautstärketasten                                                                                             |
| LED                           | Keine RGB-LED am Panel. Die eMMC-Aktivitäts-LED der Firmware ist keine für den Benutzer vorgesehene Panel-Leuchte und bleibt unangetastet                      |
| Bildschirm ausschalten        | `brightness-zero`; die PWM-Hintergrundbeleuchtung ist bestätigt, aber ein Weg zum tatsächlichen Abschalten der Panel-Stromversorgung wurde noch nicht getestet |

## Warum es nur importiert werden kann

Die Firmware identifiziert sich als `rk3576s_u` mit der Produktversion `1.0.0`. Das sind generische Rockchip-Build-Werte und kein eindeutiger Fingerabdruck des Handelsprodukts. Würde dieses Profil mitgeliefert, bestünde daher das Risiko, dass es auf einem anderen P76S01-Panel ausgewählt wird. Durch den manuellen Import bleibt diese Entscheidung bei einem Eigentümer, der das vor ihm befindliche Produkt bestätigen kann.

Das Profil deklariert bewusst keine physische Pixeldichte des Displays. Das Verkaufsangebot nennt eine Diagonale von 5,5 Zoll, doch die Panel-Abmessungen in der Firmware scheinen generische Platinendaten zu sein und keine zuverlässige Messung des fertigen Produkts.

## Noch zu bestätigende Hardware

Das Hersteller-Image enthält Device-Tree-Einträge für AHT20 zur Temperatur- und Luftfeuchtigkeitsmessung, EM3071x zur Licht- und Näherungserfassung sowie eine GC2145-Kamera. Entsprechende Einträge erscheinen auch auf den I2C-Bussen des laufenden Systems, aber ein Device-Tree-Knoten beweist nicht, dass eine Komponente verbaut, für Android zugänglich oder durch ha-paneld nutzbar ist. Laut dem Verfasser des Berichts hat das fertige Produkt weder eine Kamera noch einen Näherungssensor. Daher deklariert dieser Entwurf keines dieser optionalen Geräte.

Die Firmware enthält außerdem Dienstprogramme von Portworld für den Start beim Booten und für Personensensoren. Sie werden durch diese Revision nicht deaktiviert, weil ihr Zweck und ihre Auswirkungen auf genau dieses Produkt noch nicht geprüft wurden.

## Erste Aktivierung

Befolge das [Verfahren im Community-Katalog](/de/reference/profiles/community/) für deine installierte Version, um [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) zu prüfen und auszuprobieren. Sorge dafür, dass jemand am Panel ist, der es sehen und berühren kann. Wenn die Panel-App zurückkehrt:

1. Bestätige, dass `Unofficial Sunworld YC-SM55P (P76S01)` in der ausprobierten Revision das laufende Profil ist. Prüfe, dass die App nicht das vorherige Profil wiederhergestellt hat.
2. Prüfe Helligkeit, Bildschirmausschaltung und Aufwecken durch Berührung sowohl über die Bedienoberfläche des Panels als auch über Home Assistant.
3. Prüfe die Lautstärketasten, die Audiowiedergabe und das Mikrofon, sofern das verkaufte Gerät eines enthält.
4. Halte fest, ob Daten zu Umgebungslicht, Näherung, Temperatur, Luftfeuchtigkeit oder von der Kamera physisch verfügbar sind. Ein Geräteeintrag am I2C-Bus belegt nicht, dass es verbaut ist.
5. Prüfe und teste die Wiederherstellung, solange noch jemand am Panel ist, bevor du dich im unbeaufsichtigten Betrieb auf das Profil verlässt. Verwende in der veröffentlichten Panel-App 1.0 **<span lang="en">Rollback</span>** auf dem Tab **<span lang="en">Profile</span>**, sofern verfügbar. Wähle in Entwicklungsversionen von Panel Assistant 1.1 mit kompatibler Panel-App das Testpanel unter **<span lang="en">Panel tools</span>** und prüfe **<span lang="en">Recovery</span>**. Eine zentrale Zuweisung oder Richtlinie für das Standardprofil kann die Wiederherstellung außer Kraft setzen oder verhindern.

Nimm einen Firmwarebuild erst in `tested_firmware` auf, nachdem genau diese Revision auf diesem Build getestet und das Ergebnis festgehalten wurde. Deklariere ein optionales Gerät nur, wenn ein Test am laufenden Gerät bestätigt, dass es verbaut und nutzbar ist.
