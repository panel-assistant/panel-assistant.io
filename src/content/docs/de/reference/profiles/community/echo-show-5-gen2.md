---
title: Echo Show 5 Gen 2 (LineageOS)
description: Hinweise zur Beleglage für das Community-Profil eines Amazon Echo Show 5 Gen 2, den ein Mitwirkender mit LineageOS 18.1 neu geflasht hat.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

:::caution
Dieses Community-Profil ist nur per Import verfügbar. Es beruht auf dem Diagnosebericht eines Mitwirkenden im GitHub-Issue [#28](https://github.com/panel-assistant/android/issues/28). Die Angaben beziehen sich auf das Gerät des Nutzers, auf das LineageOS 18.1 geflasht wurde. Für das handelsübliche Gerät im Auslieferungszustand gelten sie nicht. Unter dem vorinstallierten Fire OS läuft ha-paneld nicht. Das Projekt liefert das Profil nicht mit, wählt es nicht automatisch aus und validiert es nicht.
:::

Das im Bericht genannte Gerät aus dem Jahr 2021 ist ein Smart-Display mit 5,5 Zoll. Die darauf geflashte Firmware meldet den Geräte-Codenamen `cronos` und das Modell `Amzn Echo Show 5 (2nd Generation)`. Das Community-Profil verlangt, dass beide beobachteten Werte in derselben Übereinstimmungsgruppe zutreffen. Der Abgleich darf erst erweitert werden, wenn ein weiterer Diagnosebericht eine tatsächliche Firmware-Variante nachweist.

|                       |                                                                                     |
| --------------------- | ----------------------------------------------------------------------------------- |
| Profil-Fingerabdruck  | Gerät `cronos` plus Modell `Amzn Echo Show 5 (2nd Generation)`                      |
| SoC                   | MediaTek MT8163, vier Kerne                                                         |
| Android               | LineageOS 18.1 / Android 11 (API 30), userdebug                                     |
| ABI                   | armeabi-v7a (32-Bit-Userspace)                                                      |
| Display               | 960×480 bei 195 dpi, 5,5 Zoll                                                       |
| RAM / Speicher        | 1 GB / 8 GB                                                                         |
| Root                  | für Apps zugängliches `su` im Android-Stil auf dem einen gemeldeten LineageOS-Build |
| Sensoren              | Umgebungslicht gemeldet; kein Android-Näherungssensor gemeldet                      |
| LED / Relais / Zigbee | keine gemeldet                                                                      |
| System-WebView        | LineageOS WebView 146 gemeldet                                                      |

## Umfang des Profils

Das Profil [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) wählt ausschließlich vorhandene, kompilierte Android-Mechanismen aus: die gewöhnliche helligkeitsbasierte Bildschirmabschaltung, die Android-Umgebungslichterfassung und die gemeldete `su`-Form im Android-Stil. Es deklariert kein Verhalten für RGB-LEDs, Relais, Funk, Hardwaretasten, CPU-Governor oder Pixeldichte.

Die Root-Deklaration dokumentiert Befunde aus einem einzigen Firmware-Image. Sie erteilt keine Berechtigungen. Nach Aktivierung und Neustart muss der laufende Treiber prüfen, ob der Zugriffsweg zur Laufzeit verfügbar ist. Ein fehlender oder blockierter Zugriffsweg bleibt nicht verfügbar. Das ist kein Beleg für die Kompatibilität mit einem anderen geflashten Firmware-Image.

## Einschränkungen

- Entsperren, erneutes Flashen, Wiederherstellung und Pflege des Community-Images von LineageOS liegen außerhalb des ha-paneld-Projekts. Hier werden weder Installationsanleitungen noch Wiederherstellungs-Images bereitgestellt.
- Das Profil beschreibt weder den Echo Show 5 der ersten Generation noch irgendeine Generation des Echo Show 8.
- Der gemeldete Knoten `/sys/class/leds/lcd-backlight` ist kein Beleg für eine unterstützte Ansteuerung der Hardware-Hintergrundbeleuchtung über diese Schnittstelle. Die Bildschirmsteuerung erfolgt weiterhin über die reguläre Helligkeitssteuerung von Android.
- Die gemeldete Mindesthelligkeit von 10 entspricht der allgemeinen Untergrenze von ha-paneld, die ein vollständiges Abdunkeln verhindert, und weist keine Hardwaregrenze nach.

Verwende das [Verfahren im Community-Katalog](/de/reference/profiles/community/), um die YAML zu importieren und zu validieren. Prüfe einen aktuellen, auf dem Panel erstellten Diagnosebericht und bestätige nach dem Neustart jede erwartete Fähigkeit, bevor du dich im unbeaufsichtigten Betrieb darauf verlässt.
