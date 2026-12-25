---
title: Tuya T6E
description: Date despre componente, variante comerciale și limitele profilului Panel Assistant pentru panoul Android T6E de 4 inchi.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 inchi, 480 × 480
support: Netestat
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 cu Zigbee Tuya
  - brand: Zemismart
    name: T6E
    note: Panou de 4 inchi pentru UE
  - brand: Avatto
    name: T6E
    note: Versiunea cu PX30 și Android
  - brand: MOES
    name: T6E
    note: Versiunea de 4 inchi cu Android
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Înainte de a cumpăra, verifică dacă în ofertă apar **Rockchip PX30** și **Android 8.1**. Panel Assistant nu a fost încă verificat pe niciun T6E.

Unele panouri Tuya de 4 inchi arată identic, dar rulează Linux și nu pot rula Panel Assistant. Comercianții vând ambele variante în aceleași anunțuri. Cele cu Linux sunt de obicei etichetate `TPP01-Z` sau Smatek `P6EL` și au un cip Rockchip RK3308 și 256 MB RAM.

## Hardware

Smatek indică următoarele componente. Acestea pot diferi la alte mărci.

- Ecran de 4 inchi, 480 × 480, încastrat în perete
- 1 GB RAM și 8 GB de stocare
- Wi-Fi la 2,4 GHz, Bluetooth Low Energy (BLE) și un gateway Zigbee Tuya
- Două **microfoane** și un **difuzor** de 1 W. Funcțiile vocale nu au fost testate

Surse: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Alte denumiri comerciale

- [Zemismart](https://www.zemismart.com/products/t6e): panou de 4 inchi pentru UE, ediția Tuya sau Alexa.
- Avatto: un model T6E are [PX30 și Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Un alt T6E, [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), rulează Linux pe un RK3308B-S.
- MOES: T6E de 4 inchi cu Android, conform [ofertei unui comerciant](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profilul Panel Assistant

Folosește Panel Assistant 1.1 sau o versiune mai nouă. Aplicația recunoaște aceste panouri și aplică unul dintre cele două profiluri experimentale, încă neverificate pe panouri reale:

- `smatek-t6e-s6e`: Smatek T6E și modelul înrudit [S6E](/ro/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M de 4 inchi, FX de 6,8 inchi și F7 de 7 inchi

Aceste profiluri nu controlează releele sau modulul radio Zigbee.

**Profil greșit:** versiunile anterioare versiunii 1.1 pot atribui unui T6E sau S6E numele și setările Sonoff NSPanel Pro. Versiunea 1.1 face în continuare acest lucru dacă versiunea produsului începe cu `s6_android_` sau dacă este instalat software-ul eWeLink. Rapoarte: [panou cu firmware înlocuit, posibil un S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [proprietar de T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** tablourile de bord Home Assistant actuale necesită o versiune de `com.android.webview` mai nouă decât cea preinstalată pe panou. Cea mai nouă versiune compatibilă este Chromium 138. [Actualizarea WebView](/ro/hardware/guides/update-the-webview/) nu a fost confirmată pe acest panou.

**HTTPS:** lanțul de certificare al unui certificat Let's Encrypt trebuie să se încheie la `ISRG Root X1`, deoarece firmware-ul nu include `ISRG Root X2`. [Remedierea unei erori de certificat](/ro/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Conexiuni raportate

| Componentă         | S6E                                | Sznaner 86M, FX și F7               |
| ------------------ | ---------------------------------- | ----------------------------------- |
| Modul radio Zigbee | `/dev/ttyS5`                       | `/dev/ttyS3`                        |
| Relee              | `gpio114` și `gpio115` (opționale) | `/proc/vendor/relay_{first..forth}` |
| Senzor de climă    | CHT8305 pe `twi.1` (opțional)      | Fără date                           |

Pe S6E, trebuie oprite procesele din `/oem/ember-host/bin/*` și `ty_launcher` înainte ca alte programe să poată folosi modulul radio Zigbee.

Din analiza firmware-ului și rapoartele proprietarilor: [portul serial Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [directorul gateway-ului](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [releele S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparația firmware-ului T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
