---
title: Lenovo Smart Display 7, 8 i 10
description: Profile społecznościowe dla urządzeń Lenovo Smart Display 7 (ivy), 8 (amber) i 10 (blueberry) przygotowanych przez właścicieli.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Te profile działają tylko na wyświetlaczach, na których właściciel zainstalował już Android Things 8.1 w kompilacji `userdebug`. Zablokowane oprogramowanie fabryczne nie jest obsługiwane i żaden z profili do niego nie pasuje. Panel Assistant nie odblokowuje tych wyświetlaczy ani nie wgrywa na nie oprogramowania układowego.

Profile powstały na podstawie analizy oprogramowania układowego i nie zostały przetestowane na sprzęcie. Aplikacja na panelu nigdy nie wybiera ich automatycznie.

<a id="import-the-profile"></a>

## Importowanie profilu

Oba profile wymagają Panel Assistant 1.1.

1. Porównaj dane urządzenia na panelu z wierszem **Wszystkie warunki muszą być spełnione** poniżej, ignorując wielkość liter. Przycisk **Sprawdź** w kroku 3 nie sprawdza tej zgodności.

   Na [stronie profili społecznościowych](/pl/reference/profiles/community/#trying-a-community-profile-safely) znajdziesz wskazówki, gdzie szukać najważniejszych danych. Aby odczytać `oem_product_name`, uruchom `adb shell getprop ro.oem.product.name`.

2. Pobierz plik dla swojego modelu z [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Zaimportuj go zgodnie z [instrukcją dla profili społecznościowych](/pl/reference/profiles/community/#trying-a-community-profile-safely).
4. Aktywuj profil tylko wtedy, gdy widzisz panel i możesz go dotknąć.

<a id="models-and-match-rules"></a>

## Modele i reguły dopasowania

|                                       | Smart Display 8 (`amber`) i 10 (`blueberry`)                                                                                                                                                                         | Smart Display 7 (`ivy`)                                                                                                                                    |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Plik profilu                          | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                           | `community-lenovo-smart-display-7.yaml`                                                                                                                    |
| Numery modeli                         | `SD-8501F` (8 cali), `SD-X701B` / `SD-X701F` (10 cali)                                                                                                                                                               | `CD-17302F` (7 cali)                                                                                                                                       |
| Wszystkie warunki muszą być spełnione | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` lub `sd-x701f` + `build_display` zaczyna się od `oimk` + `build_type: userdebug` lub `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` zaczyna się od `oimc` + `build_type: userdebug` lub `eng` |
| Układ                                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8 rdzeni Cortex-A53                                                                                                                                                 | MediaTek `MT8167S` (płyta `mt8516`)                                                                                                                        |
| Android                               | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                  | Android Things 8.1 (`OIMC`, API 27)                                                                                                                        |
| Wyświetlacz                           | 800×1280 (8,0 cala) lub 1200×1920 (10,1 cala)                                                                                                                                                                        | 600×1024 (7,0 cala)                                                                                                                                        |

Wszystkie trzy modele:

- **Aplikacje:** tylko 32-bitowe `armeabi-v7a`.
- **Czujnik światła:** `TYPE_LIGHT` przez `com.google.android.things.sparrow.oem` (VCNL4200 w modelu 7).
- **Wyłączanie ekranu:** oprogramowanie układowe nie pozwala na standardowe uśpienie, więc profil używa `brightness-zero`. Podświetlenie całkowicie gaśnie. Dotknij ekranu, aby go wybudzić. W modelach 8 i 10 odłączenie zasilania ekranu zamiast wygaszenia podświetlenia wyłącza też wybudzanie dotykiem.
- **WebView:** tylko `com.android.webview`, do Chromium 138.

Urządzenie 8-calowe może zgłaszać nazwę `Lenovo Smart Display 10`. Ten sam profil obsługuje oba rozmiary.

Dwie wersje nie pasują do profili:

- **Japoński wariant M10 (`SD-X501F`):** nie może odtwarzać dźwięku przez głośnik.
- **Smart Display 7 z `ivy-aosp81`:** potrzebujesz własnej kopii profilu. Dostosuj w niej reguły dopasowania, sposób wyłączania ekranu, zalecenia dotyczące pakietów i limit wersji WebView. Ta kompilacja obsługuje standardowe usypianie Androida.

<a id="packages-you-can-disable"></a>

## Pakiety, które możesz wyłączyć

Nigdy nie wyłączaj `com.google.android.things.sparrow.oem`. Bez tego pakietu czujnik światła i przyciski głośności przestają działać. W modelach 8 i 10 pozostaw też włączony `com.google.assistant.gallium.client.androidthingshost`.

Na wszystkich trzech modelach możesz bezpiecznie wyłączyć:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Tylko na niektórych modelach możesz bezpiecznie wyłączyć:

- **Smart Display 8 i 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` i `com.google.assistant.core`

<a id="known-problems"></a>

## Znane problemy

- **Przestarzały WebView:** [zaktualizuj WebView](/pl/hardware/guides/update-the-webview/). Korzysta z niego również wbudowany renderer aplikacji. W poradniku nie ma kompilacji, której działanie potwierdzono na tych wyświetlaczach.
- **Certyfikaty Let's Encrypt:** w systemie brakuje `ISRG Root X2`. Odwrotne proxy powinno podawać domyślny certyfikat z łańcuchem prowadzącym do `ISRG Root X1`.
- **Zbyt cichy mikrofon do sterowania głosowego w modelach 8 i 10:** edytuj `/system/etc/mixer_paths.xml`. Dodaj `DEC1 Volume=108` i `DEC2 Volume=108` do `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Brak klawiatury ekranowej:** na 10-calowym `SD-X701B` z `OIMK` klawiatura Lenovo może się nie pojawić. Użyj innej klawiatury ekranowej lub skonfiguruj Wi-Fi przez ADB.
- **Zegar myli się o godzinę:** system może błędnie uwzględniać czas letni, dopóki nie zaktualizujesz `/system/usr/share/zoneinfo/tzdata`.
