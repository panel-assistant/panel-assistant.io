---
title: Smatek S9E
description: Conectează un Smatek S9E, un panou de 10,1 inchi încastrat în perete cu Rockchip RK3566, două relee pentru tensiunea de rețea, patru butoane iluminate, Zigbee, Ethernet și RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 inchi, 1920 × 1200
support: Testat de comunitate
root: Relee, LED-urile butoanelor, proximitate (s-a raportat că su funcționează din aplicație)
webview_ships_with: 'Chromium 83 pe firmware-ul din 2024-07; 131 pe firmware-ul din 2025-12'
webview_can_reach: 'Nestabilit — accesul root și userdebug nu sunt suficiente pentru a confirma că înlocuirea funcționează'
released: 'nu înainte de 2021 (estimare, SoC RK3566)'
sold_as_note: 'Versiune Zigbee (Tuya) cu două relee pentru tensiunea de rețea, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versiune Android fără gateway Zigbee: RS485, patru butoane, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Ca S9E-NZ, dar alimentat prin Ethernet (PoE) sau la 9-24 V c.c. în loc de alimentarea de la rețeaua electrică'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Accesul inițial pentru depanare

1. Conectează panoul la Wi-Fi sau Ethernet.
2. Află adresa IP a panoului din Setările Android.
3. În [Panel Assistant](/ro/install/installing-ha-paneld/#over-the-network), alege **Adaugă un panou din rețea** și introdu adresa fără port.

Versiunile de firmware 1.0.2 și 1.1.0 activează automat ADB prin rețea pe portul TCP 5555 la fiecare pornire. Panel Assistant încearcă automat acest port.

Dacă nu reușești să te conectezi prin rețea, încearcă prin USB. Conectarea prin USB nu a fost confirmată pe un S9E real, iar poziția portului USB nu este documentată.

1. Deschide **Setări → Despre tabletă** și apasă de șapte ori pe **Numărul versiunii**.
2. Activează **Sistem → Opțiuni pentru dezvoltatori → Depanare USB**.
3. Deconectează panoul de la rețeaua electrică înainte de a conecta un computer. Nu este documentat dacă panoul se poate alimenta doar prin USB.
4. Conectează un cablu care poate transfera date și urmează instrucțiunile din [programul de instalare prin USB](/ro/install/install-over-usb/).

Dacă panoul nu mai răspunde, vezi [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Ce funcționează în Home Assistant

Un proprietar a comutat releele și LED-urile butoanelor din Home Assistant pe firmware 1.1.0. Un proprietar raportează și că senzorul de lumină și semnalul brut de proximitate funcționează.

Profilul S9E din aplicație este experimental, iar compatibilitatea nu este confirmată pentru toate panourile S9E sau toate versiunile de firmware.

Releele comută **sarcini la tensiunea rețelei**. Testează-le pe propriul S9E înainte de a te baza pe ele. Nu au fost verificate pe un panou real cu firmware 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Comandă                           | În Home Assistant                                                                              |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| Relee                             | `switch.<panel>_relay_1` și `_relay_2`                                                         |
| Butoanele F1 până la F4           | `event.<panel>_button`: `KEYCODE_F1` până la `KEYCODE_F4`, fiecare cu un eveniment `_RELEASED` |
| LED-urile butoanelor              | `light.<panel>_button_led_1` până la `_button_led_4`, aprinse sau stinse                       |
| Proximitate                       | `binary_sensor.<panel>_proximity` și `sensor.<panel>_proximity_level`                          |
| Lumină                            | `sensor.<panel>_illuminance`                                                                   |
| Temperatura și umiditatea camerei | `sensor.<panel>_room_temperature` și `_room_humidity`, citite de serviciul auxiliar root       |
| Ecran oprit                       | Iluminarea de fundal se oprește, Android rămâne pornit                                         |

- Toate funcțiile de mai sus, cu excepția senzorului de lumină, folosesc accesul root.
- Butoanele necesită versiunea 1.0.0 sau mai nouă a aplicației panoului.
- Pentru proximitate, trebuie să parcurgi mai întâi [configurarea ghidată](/ro/manage/adaptive-proximity/#guided-setup).
- Aplicația nu expune LED-ul de stare RGB, motorul de vibrații sau LED-urile de activitate Ethernet.

## Hardware

|                |                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566** (patru nuclee Cortex-A55)                                                                                                 |
| RAM și stocare | **2 GB** RAM, **16 GB** eMMC                                                                                                                  |
| Afișaj         | **10,1 inchi**, **1920×1200**, multitactil                                                                                                    |
| Android        | 11                                                                                                                                            |
| Conectivitate  | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485**                                                                                    |
| Senzori        | **Radar** de proximitate, **lumină** ambientală, **temperatură și umiditate**                                                                 |
| Audio          | **Patru microfoane** și două **difuzoare** de 2 W fiecare. Nu este documentat niciun test vocal                                               |
| Root           | Un proprietar raportează că `su` funcționează din aplicație pe firmware 1.1.0. Funcționarea nu a fost verificată pe alte versiuni de firmware |

Specificațiile provin din prezentarea Smatek.

<a id="dashboard-looks-broken"></a>

## Tabloul de bord nu se afișează corect

Verifică WebView, componenta care afișează tabloul de bord. Firmware-ul 1.0.2 include Chromium 83, iar 1.1.0 include Chromium 131. Pe acest model nu a fost verificată nicio înlocuire a WebView. Vezi [Actualizarea WebView de sistem](/ro/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Vândut și sub denumirile

Smatek S9, S9E-NZ (fără gateway Zigbee), S9PE și S9PE-NZ (PoE). Android raportează `Build.MODEL` `S9` și `Build.DEVICE` `rk3566_r`.

<a id="firmware-versions"></a>

## Versiuni de firmware

Nu au fost găsite note de lansare ale producătorului pentru aceste două versiuni de firmware. Pentru a afla ce versiune ai, rulează `adb shell getprop ro.product.version`.

| Imagine                            | `ro.product.version` | Număr de compilare           | Clasa releelor        |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Ambele imagini includ același driver pentru relee și o funcție de restaurare a stării releelor la pornire. Nici driverul, nici funcția de restaurare nu au fost testate pe un panou real cu firmware 1.0.2. Aplicația verifică ambele nume de clasă ale releelor.

Linkurile de descărcare originale de la Smatek nu mai funcționează. Pentru o copie, contactează serviciul de asistență Smatek sau [proprietarul care a partajat imaginile](https://github.com/panel-assistant/android/issues/3).

:::caution
Firmware-ul 1.1.0 poate șterge datele de pe panou. Șterge conținutul partiției `/data` dacă spațiul liber de pe aceasta scade sub 100 MB și pornirea nu se termină în 180 de secunde.
:::

Firmware-ul 1.0.2 declanșează recuperarea după cinci porniri întrerupte. Versiunea 1.1.0 elimină această funcție. Pentru niciuna dintre versiuni nu este documentată o combinație a butoanelor de alimentare și volum pentru recuperare. Citește [Copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes) înainte de orice intervenție la nivelul partițiilor.

<a id="sources"></a>

## Surse

- [Raportul Smatek S9E pe GitHub](https://github.com/panel-assistant/android/issues/3): cele două imagini de firmware.
- [Releele și LED-urile butoanelor funcționează pe firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) și [proximitatea prin GPIO 18](https://github.com/panel-assistant/android/issues/5): rapoarte ale proprietarilor.
- [Sesizarea 98 din seaky/nspanel_pro_tools_apk, „Adăugarea suportului pentru Smatek S9E”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): căile de control.
- [Comunitatea Home Assistant: „Panoul tactil Smatek S9E”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Pagina produsului Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Varianta Smatek S9E-NZ alimentată de la rețea](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Varianta Smatek S9PE-NZ PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Fișa de specificații Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
