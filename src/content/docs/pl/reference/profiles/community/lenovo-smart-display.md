---
title: Lenovo Smart Display 7, 8 i 10
description: Ustalenia dotyczące oddzielnych profili społecznościowych dla urządzeń Lenovo Smart Display 7 (ivy), 8 (amber) i 10 (blueberry) przygotowanych przez właściciela.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Te profile społecznościowe są dostępne tylko przez import. Powstały na podstawie analizy statycznej kompilacji `userdebug` Android Things 8.1 (`OIMK` / `OIMC`) przygotowanych przez właścicieli. Należą wyłącznie do oddzielnej grupy profili społecznościowych. Projekt nie dołącza ich do aplikacji, nie wybiera automatycznie i nie zweryfikował ich na sprzęcie. Panel Assistant nie dostarcza narzędzi do odblokowywania bootloadera, EDL ani flashowania. Przygotowanie urządzeń, odzyskiwanie i utrzymywanie ROM-ów wykraczają poza zakres projektu.
:::

Inteligentne wyświetlacze Lenovo z Android Things, których usługi chmurowe nie są już utrzymywane, dzielą się na dwie rodziny sprzętowe. Obie mają wyłącznie 32-bitową przestrzeń użytkownika `armeabi-v7a` na Androidzie 8.1 (API 27) i takie samo zachowanie urządzeń peryferyjnych w Android Things. Modele 8- i 10-calowe (`amber` i `blueberry`) mają układ Qualcomm Snapdragon 624, a model 7-calowy (`ivy`) ma MediaTek MT8167S.

|                       | Smart Display 8 (`amber`) i 10 (`blueberry`)                                                                                                                                       | Smart Display 7 (`ivy`)                                                                                                                                                         |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Plik profilu          | `community-lenovo-smart-display-8-10.yaml` (w Panel Assistant 1.1, w [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (w Panel Assistant 1.1, w [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Numery modeli         | `SD-8501F` (8 cali), `SD-X701B` / `SD-X701F` (10 cali), `SD-X501F` (M10 na rynek japoński, bez wzmacniacza głośnika)                                                               | `CD-17302F` (7 cali)                                                                                                                                                            |
| Sygnatura profilu     | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                     | `model: iot_mt8167s_xl` + `device: mt8167s_xl` albo `oem_product_name: cd-17302f`, albo `model: cd-17302f`                                                                      |
| SoC                   | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8 rdzeni Cortex-A53                                                                                                               | MediaTek `MT8167S` (płyta `mt8516`)                                                                                                                                             |
| Android / ABI         | Android Things 8.1 (`OIMK`, API 27, `userdebug`); tylko `armeabi-v7a`                                                                                                              | Android Things 8.1 (`OIMC`, API 27, `userdebug`) lub społecznościowy `ivy-aosp81`; tylko `armeabi-v7a`                                                                          |
| Wyświetlacz           | 800×1280 (8 cali, `amber`) lub 1200×1920 (10,1 cala, `blueberry`)                                                                                                                  | 600×1024 (7 cali, `ivy`)                                                                                                                                                        |
| Oświetlenie otoczenia | Android `TYPE_LIGHT` przez `com.google.android.things.sparrow.oem`                                                                                                                 | `TYPE_LIGHT` z VCNL4200 przez `com.google.android.things.sparrow.oem` (`OIMC`) lub sterownik `ivy-aosp81`                                                                       |
| Wyłączanie ekranu     | `brightness-zero` (podświetlenie 0 i czarna nakładka z wybudzaniem dotykiem)                                                                                                       | `brightness-zero` na `OIMC`. Standardowe usypianie Androida jest dostępne na `ivy-aosp81`                                                                                       |
| WebView / TLS         | Tylko `com.android.webview` (`armeabi-v7a`, do Chromium 138) lub wbudowany renderer. Obecny `ISRG Root X1`, brak `ISRG Root X2`                                                    | Tylko `com.android.webview` (`armeabi-v7a`, do Chromium 138) lub wbudowany renderer. Obecny `ISRG Root X1`, brak `ISRG Root X2`                                                 |

<a id="scope-and-owner-provisioned-boundary"></a>

## Zakres i wymagane przygotowanie przez właściciela

Panel Assistant nie odblokowuje bootloaderów, nie uruchamia loaderów EDL ani nie flashuje partycji systemowych. Profile można stosować dopiero wtedy, gdy właściciel przygotuje na swoim sprzęcie Android Things 8.1 w kompilacji `userdebug` (`OIMK` / `OIMC`) albo społecznościowy system oparty w całości na AOSP (`ivy-aosp81`). Zablokowany firmware fabryczny nie jest obsługiwany.

<a id="screen-off-and-wake-behaviour"></a>

## Wyłączanie i wybudzanie ekranu

W kompilacjach Android Things `OIMK` i `OIMC` usługa `PowerManagerService` odrzuca każde żądanie uśpienia (`goToSleep()` i `lockNow()`). Odłączenie zasilania panelu Himax MIPI-DSI na `amber` i `blueberry` wyłącza też wybudzanie dotykiem. Oba profile społecznościowe używają więc `brightness-zero`. Ustawienie jasności podświetlenia na `0` całkowicie je wygasza, a pełnoekranowa czarna nakładka utrzymuje aktywny dotyk do wybudzania ekranu. Na 7-calowym modelu ze społecznościowym systemem w całości opartym na AOSP (`ivy-aosp81`) dostępne jest standardowe usypianie Androida, jeśli właściciel woli lokalnie zmienić sposób usypiania.

<a id="keep-list-and-package-disable-recommendations"></a>

## Pakiety, które należy zachować lub można wyłączyć

Oba profile zawierają opcjonalne i zalecane wpisy wyłączające nieużywane pakiety powłoki i telemetrii Google i Android Things oraz chronią usługę producenta obsługującą urządzenia peryferyjne:

- **Nigdy nie wyłączaj `com.google.android.things.sparrow.oem`.** W kompilacjach Android Things `OIMK` i `OIMC` pakiet `sparrow.oem` zawiera sterownik PIO Android Things w przestrzeni użytkownika dla czujnika oświetlenia otoczenia (w tym VCNL4200 w `ivy`) i fizycznych przycisków głośności. Wyłączenie pakietu unieruchamia pomiar oświetlenia i przyciski głośności. Na `OIMK` pozostaw też włączony `com.google.assistant.gallium.client.androidthingshost`.
- **Można bezpiecznie wyłączyć na `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` i `com.google.android.things.customcheckin`.
- **Można bezpiecznie wyłączyć na `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` i `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Uwagi o sprzęcie i znane ograniczenia

- **Rozróżnianie modeli 8-calowych (`amber`) i 10-calowych (`blueberry`):** Właściciele często używają 10-calowego obrazu `blueberry` `OIMK` na 8-calowych urządzeniach `amber`. W obu przypadkach `ro.oem.product.model` zgłasza wtedy `Lenovo Smart Display 10`. Profil dopasowuje `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` i `ro.oem.product.brand=Lenovo`, wykluczając urządzenia `iot_msm8x53_som` innych producentów. Rozpoznaje wersje 8- i 10-calowe po fizycznej rozdzielczości obrazu (`800×1280` lub `1200×1920`).
- **Japoński wariant M10 bez nagłośnienia:** `SD-X501F` (M10 na rynek japoński) łączy płytę `blueberry` z 8-calowym wyświetlaczem i nie ma wzmacniacza głośnika. Ten wariant nie odtwarza dźwięku przez głośnik.
- **Wzmocnienie mikrofonu na `amber` / `blueberry` (`mixer_paths.xml`):** Fabryczny plik `/system/etc/mixer_paths.xml` nie ustawia `DEC1 Volume` ani `DEC2 Volume` w `speaker-dmic-endfire-TERT_MI2S_TX`. Domyślny poziom 0 dB jest zbyt niski do rozpoznawania hasła aktywacyjnego lub przechwytywania głosu przez Assist. Aby przechwytywać głos w kompilacjach `userdebug`, właściciel musi dodać `DEC1 Volume=108` i `DEC2 Volume=108` w `/system/etc/mixer_paths.xml`.
- **Wyłącznie 32-bitowa przestrzeń użytkownika `armeabi-v7a` i zaufanie TLS:** `ro.product.cpu.abilist64` jest puste na wszystkich trzech modelach, więc 64-bitowe pliki APK `arm64-v8a` i pakiety natywne nie zadziałają. Aktualizacje systemowego WebView na Androidzie 8.1 (API 27) są ograniczone do kompilacji `com.android.webview` dla `armeabi-v7a` do Chromium 138. Można też użyć wbudowanego renderera dla `armeabi-v7a`. Systemowy magazyn CA zawiera `ISRG Root X1` (`6187b673.0`), ale nie `ISRG Root X2` (`8794b4e3.0`). Odwrotne proxy udostępniające certyfikaty Let's Encrypt powinny więc podawać domyślny certyfikat z łańcuchem prowadzącym do `ISRG Root X1`.
- **IME i baza danych stref czasowych:** W 10-calowych urządzeniach `SD-X701B` z `OIMK` klawiatura ekranowa Lenovo może się nie pojawić. Użyj alternatywnego IME lub skonfiguruj urządzenie przez ADB przez Wi-Fi. Fabryczne kompilacje `OIMK` (2021) i `OIMC` (2019) zawierają nieaktualizowane pliki `/system/usr/share/zoneinfo/tzdata`, przez co wyświetlany czas może się różnić o godzinę przy zmianie czasu, dopóki właściciel nie zaktualizuje tych plików.

<a id="first-activation"></a>

## Pierwsza aktywacja

Zgodnie z [procedurą z katalogu społecznościowego](/pl/reference/profiles/community/) zaimportuj `community-lenovo-smart-display-8-10.yaml` lub `community-lenovo-smart-display-7.yaml` z [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (dostępne w Panel Assistant 1.1), potwierdź zgodność podglądu z danymi urządzenia i aktywuj profil, gdy możesz zobaczyć i dotknąć panelu.
