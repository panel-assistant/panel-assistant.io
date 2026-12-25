---
title: Tuya T6E
description: 'Dane techniczne, warianty handlowe i ograniczenia profilu Panel Assistant dla 4-calowego panelu T6E z Androidem.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 cale, 480 × 480
support: Nie przetestowano
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 z Tuya Zigbee'
  - brand: Zemismart
    name: T6E
    note: '4-calowy panel na rynek UE'
  - brand: Avatto
    name: T6E
    note: 'Wariant z układem PX30 i Androidem'
  - brand: MOES
    name: T6E
    note: '4-calowy wariant z Androidem'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Przed zakupem sprawdź, czy w ofercie podano **Rockchip PX30** i **Android 8.1**. Działania Panel Assistant nie zweryfikowano jeszcze na żadnym panelu T6E.

Niektóre 4-calowe panele Tuya wyglądają identycznie, ale działają pod kontrolą Linuksa i nie można na nich uruchomić Panel Assistant. Sprzedawcy zamieszczają oba warianty w tych samych ofertach. Warianty z Linuksem zwykle mają oznaczenie `TPP01-Z` lub Smatek `P6EL`, układ Rockchip RK3308 i 256 MB pamięci RAM.

<a id="hardware"></a>

## Sprzęt

Smatek podaje poniższą specyfikację. Panele innych marek mogą się różnić.

- 4-calowy ekran podtynkowy o rozdzielczości 480 × 480
- 1 GB pamięci RAM i 8 GB pamięci masowej
- Wi-Fi 2,4 GHz, Bluetooth Low Energy (BLE) i bramka Tuya Zigbee
- Dwa **mikrofony** i **głośnik** o mocy 1 W. Obsługi głosowej nie przetestowano

Źródła: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Inne oznaczenia handlowe

- [Zemismart](https://www.zemismart.com/products/t6e): 4-calowy panel na rynek UE w wersji Tuya lub Alexa.
- Avatto: jeden z modeli T6E ma [układ PX30 i Androida 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Inny model T6E, [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), działa pod kontrolą Linuksa na układzie RK3308B-S.
- MOES: 4-calowy T6E z Androidem według [oferty sprzedawcy](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil Panel Assistant

Użyj Panel Assistant w wersji 1.1 lub nowszej. Aplikacja rozpoznaje te panele i stosuje jeden z dwóch eksperymentalnych profili, których nie zweryfikowano na rzeczywistych urządzeniach:

- `smatek-t6e-s6e`: Smatek T6E i pokrewny model [S6E](/pl/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M 4 cale, FX 6,8 cala i F7 7 cali

Profile te nie sterują przekaźnikami ani radiem Zigbee.

**Błędny profil:** wersje starsze niż 1.1 mogą przypisać panelowi T6E lub S6E nazwę i ustawienia Sonoff NSPanel Pro. Wersja 1.1 nadal to robi, jeśli wersja produktu zaczyna się od `s6_android_` lub zainstalowano oprogramowanie eWeLink. Zgłoszenia: [panel ze zmienionym oprogramowaniem układowym, być może S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [właściciel T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** obecne pulpity Home Assistant wymagają nowszej wersji `com.android.webview` niż fabrycznie zainstalowana na panelu. Najnowsza obsługiwana wersja to Chromium 138. Nie potwierdzono, czy na tym panelu można [zaktualizować WebView](/pl/hardware/guides/update-the-webview/).

**HTTPS:** łańcuch certyfikatu Let's Encrypt musi prowadzić do `ISRG Root X1`, ponieważ w oprogramowaniu układowym brakuje `ISRG Root X2`. [Napraw błąd certyfikatu](/pl/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Połączenia według zgłoszeń

| Element                      | S6E                                | Sznaner 86M, FX i F7                |
| ---------------------------- | ---------------------------------- | ----------------------------------- |
| Radio Zigbee                 | `/dev/ttyS5`                       | `/dev/ttyS3`                        |
| Przekaźniki                  | `gpio114` i `gpio115` (opcjonalne) | `/proc/vendor/relay_{first..forth}` |
| Czujnik parametrów otoczenia | CHT8305 na `twi.1` (opcjonalny)    | Brak danych                         |

Na panelu S6E trzeba zatrzymać `/oem/ember-host/bin/*` i `ty_launcher`, zanim inne oprogramowanie będzie mogło korzystać z radia Zigbee.

Na podstawie analizy oprogramowania układowego i zgłoszeń właścicieli: [port szeregowy Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [katalog bramki](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [przekaźniki S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [porównanie oprogramowania układowego T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
