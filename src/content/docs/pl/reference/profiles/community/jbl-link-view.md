---
title: JBL Link View (opal)
description: Informacje o sprzęcie i konfiguracji profilu społecznościowego dostępnego tylko przez import dla urządzeń JBL Link View (opal) z Android Things 8.1 przygotowanych przez właściciela.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Ten profil społecznościowy jest dostępny tylko przez import. Powstał na podstawie statycznej analizy firmware JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) przygotowanego przez właściciela. Projekt nie dołącza profilu do aplikacji, nie wybiera go automatycznie i nie zweryfikował go na sprzęcie. Panel Assistant nie dostarcza narzędzi do odblokowywania bootloadera, EDL ani flashowania.
:::

JBL Link View (`opal`) to 8-calowy inteligentny ekran do ustawienia na blacie. Ma dwa głośniki stereo po 10 W oraz przednią kamerę 5 MP osłoniętą fizyczną przesuwaną przesłoną. Działa na Android Things 8.1.0 (`OIMK.211005.001`) z układem Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) i wyłącznie 32-bitową przestrzenią użytkownika `armeabi-v7a`.

|                             |                                                                                                                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sygnatura profilu           | model `iot_msm8x53_som`, urządzenie `msm8x53_som` i `ro.oem.product.brand` `jbl`                                                                                                                      |
| SoC                         | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), osiem rdzeni Cortex-A53                                                                                                                              |
| Android                     | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                      |
| ABI przestrzeni użytkownika | Wyłącznie 32-bitowy `armeabi-v7a` (`ro.product.cpu.abilist64` jest puste)                                                                                                                             |
| Wyświetlacz                 | 800×1280 MIPI-DSI, poziomo, 8 cali, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                                        |
| Root                        | Niewymagany (`su_form: none`, `app_can_su: false`)                                                                                                                                                    |
| Czujniki                    | Pomiar oświetlenia otoczenia Androida (`TYPE_LIGHT`) przez `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                        |
| Kamera / dźwięk             | Przednia kamera 5 MP z przesłoną prywatności w ramce, dwa mikrofony cyfrowe i dwa głośniki stereo po 10 W (profil nie deklaruje obsługi przechwytywania do czasu weryfikacji na działającym sprzęcie) |
| Przekaźniki / radia         | Brak wbudowanych przekaźników i radia Zigbee lub Thread                                                                                                                                               |
| Wyłączanie ekranu           | `brightness-zero` (jasność `0` i pełnoekranowa czarna nakładka z wybudzaniem dotykiem)                                                                                                                |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Rozróżnianie marek na `iot_msm8x53_som`

JBL Link View ma te same wartości `ro.product.model=iot_msm8x53_som` i `ro.product.device=msm8x53_som` co Lenovo Smart Display 8 i 10 (`amber` / `blueberry`). Profil oprócz obu podstawowych właściwości wymaga `ro.oem.product.brand=JBL`, więc nigdy nie dopasuje się do Lenovo Smart Display ani do płyty `iot_msm8x53_som` bez oznaczenia marki.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Zachowanie Android Things `OIMK` i pakiety, które trzeba zachować

- **Wyłączanie ekranu:** `OIMK.211005.001` odrzuca standardowe wywołania Androida `PowerManager.goToSleep()` i `lockNow()`. Ekran wyłącza się przez ustawienie jasności podświetlenia na `0`, z pełnoekranową czarną nakładką i wybudzaniem dotykiem (`brightness-zero`).
- **Pozostaw `com.google.android.things.sparrow.oem`.** Ten pakiet zawiera sterownik PIO Android Things działający w przestrzeni użytkownika, który obsługuje czujnik oświetlenia otoczenia i fizyczne przyciski. Nigdy go nie wyłączaj, ponieważ wyłączenie `sparrow.oem` unieruchamia czujnik oświetlenia.
- **Wzmocnienie dwóch mikrofonów cyfrowych w `mixer_paths.xml`:** Fabryczny plik `/system/etc/mixer_paths.xml` pomija `DEC1 Volume` i `DEC2 Volume` w `speaker-dmic-endfire-TERT_MI2S_TX`. Wzmocnienie pozostaje więc na poziomie 0 dB, zbyt niskim do rozpoznawania hasła aktywacyjnego lub sterowania głosowego Assist. Na instalacji `userdebug` przygotowanej przez właściciela trzeba dodać `DEC1 Volume=108` i `DEC2 Volume=108`, aby przywrócić użyteczny poziom wzmocnienia.
- **Niezaktualizowany `tzdata` z 2021 r.:** Fabryczny plik `/system/usr/share/zoneinfo/tzdata` stosuje reguły z 2021 r. W regionach, które później zmieniły zasady czasu letniego, wyświetlana godzina może się różnić o godzinę, dopóki właściciel nie zaktualizuje pliku.

<a id="webview-and-tls-trust"></a>

## WebView i zaufanie TLS

Przestrzeń użytkownika obsługuje wyłącznie 32-bitowy `armeabi-v7a`, a `config_webview_packages.xml` na API 27 dopuszcza tylko `com.android.webview`. Fabryczny AOSP `com.android.webview` jest przestarzały. Systemowy magazyn CA zawiera `ISRG Root X1` (`6187b673.0`), ale nie `ISRG Root X2` (`8794b4e3.0`). Zaktualizuj `com.android.webview` dla `armeabi-v7a` i API 27 (do Chromium 138) lub użyj wbudowanego renderera dla `armeabi-v7a`.

<a id="first-activation"></a>

## Pierwsza aktywacja

Użyj [procedury z katalogu społecznościowego](/pl/reference/profiles/community/), aby zaimportować, zweryfikować i aktywować `docs/profiles/unofficial/community-jbl-link-view.yaml` (w Panel Assistant 1.1), gdy ktoś może zobaczyć i dotknąć wyświetlacza. Po ponownym uruchomieniu:

1. Potwierdź, że strona profili pokazuje `Unofficial JBL Link View (opal)` jako aktywny profil i że aplikacja nie wraca do profilu Generic.
2. Sprawdź przyciemnianie, wyłączanie ekranu przez `brightness-zero` i wybudzanie dotykiem w interfejsie panelu oraz w Home Assistant.
3. Sprawdź, czy odczyty reagują na zmiany oświetlenia otoczenia. W ten sposób potwierdzisz, że `com.google.android.things.sparrow.oem` pozostaje włączony.
4. Przetestuj **Cofnij**, zanim pozostawisz profil bez nadzoru.
