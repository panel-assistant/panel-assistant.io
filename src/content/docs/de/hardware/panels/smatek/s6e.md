---
title: Smatek S6E
description: 'Hardwaredaten des Smatek S6E und der Varianten S6EPro-NZ und S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 Zoll, 480 × 480
support: Ungetestet
sold_as_note: 'Tuya-Zigbee-Gateway und zwei fest verdrahtete Relais'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, Wechselstromversorgung, Ethernet, RS485 und zwei Relais'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 und Stromversorgung über Ethernet'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bisher hat niemand bestätigt, dass sich Panel Assistant auf diesem Panel installieren lässt oder dass sich die Relais damit schalten lassen.

[Achte vor dem Kauf auf ähnlich aussehende Modelle](/de/hardware/panels/tuya/t6e/). Auf `TPP01-Z`-Panels (RK3308) läuft Linux. Panel Assistant kann darauf nicht ausgeführt werden. Ignoriere beim S6EPro-NZ und S6PE-NZ die auf der verlinkten Seite beschriebene Prüfung auf Android 8.1. Beide laufen mit Android 11.

[Smatek nennt für das S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) folgende Ausstattung:

- einen 4-Zoll-Bildschirm, Android 8.1, 2 GB RAM und 8 GB Speicher
- ein Tuya-Zigbee-Gateway und zwei fest verdrahtete Relais
- zwei **Mikrofone** und einen **Lautsprecher** mit 1 W. Die Sprachfunktion ist ungetestet.

<a id="related-models"></a>

## Verwandte Modelle

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, Netzstromversorgung, Ethernet, RS485 und zwei Relais.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, Stromversorgung über Ethernet.

<a id="panel-assistant-profile"></a>

## Panel Assistant-Profil

Panel Assistant 1.1 führt das Profil `smatek-t6e-s6e` für das S6E ein. Es steuert die Relais nicht.

Version 1.0 kann [ein `px30_evb`-Panel mit einem Sonoff verwechseln](/de/hardware/panels/tuya/t6e/#panel-assistant-profile). In Version 1.1 passiert das weiterhin, wenn die Produktversion des Panels mit `s6_android_` beginnt.

<a id="owner-reports"></a>

## Berichte von Besitzern

- Ein Besitzer, der in seinem Panel eine S6E-Platine vermutete, [meldete `px30_evb` und `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) nach dem Flashen eines Firmware-Images.
- Ein S6E-Besitzer [meldete Relaisleitungen](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) an `gpio114` und `gpio115`.
