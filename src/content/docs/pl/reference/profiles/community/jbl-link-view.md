---
title: JBL Link View (opal)
description: Zaimportuj i sprawdź profil społecznościowy dla urządzeń JBL Link View (opal) z systemem Android Things 8.1, przygotowanych przez właściciela.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Użyj tego profilu społecznościowego na samodzielnie przygotowanym urządzeniu JBL Link View (`opal`). Obecność profilu w katalogu nie oznacza, że aplikacja panelu działa na urządzeniu w stanie fabrycznym. Panel Assistant nie dostarcza narzędzi do odblokowywania ani wgrywania oprogramowania układowego.

Profil powstał na podstawie statycznej analizy oprogramowania układowego `OIMK.211005.001`. Zespół projektu nie przetestował go na sprzęcie.

<a id="try-the-profile"></a>

## Wypróbuj profil

Wykonaj te czynności, gdy ktoś widzi ekran i może go dotknąć.

1. Postępuj zgodnie z [procedurą z katalogu społecznościowego](/pl/reference/profiles/community/#trying-a-community-profile-safely), aby zaimportować, zweryfikować i aktywować `community-jbl-link-view.yaml`. Pobierz plik z [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Profil wymaga Panel Assistant 1.1.
2. Aplikacja panelu uruchomi się ponownie. Sprawdź na stronie Profile, czy aktywny jest profil `Unofficial JBL Link View (opal)` i czy aplikacja nie wróciła do profilu Generic.
3. Sprawdź przyciemnianie, wyłączanie ekranu i wybudzanie dotykiem zarówno w interfejsie panelu, jak i w Home Assistant.
4. Sprawdź, czy odczyty czujnika zmieniają się wraz z oświetleniem. Nigdy nie wyłączaj `com.google.android.things.sparrow.oem`. Ten pakiet obsługuje czujnik oświetlenia i fizyczne przyciski.
5. Zanim pozostawisz panel bez nadzoru, sprawdź, czy możesz cofnąć zmianę. Na stronie Profile w sekcji **Twoje panele** wybierz **Automatycznie**, upewnij się, że profil się zmienił, a następnie ponownie wybierz ten profil.

<a id="update-webview"></a>

## Zaktualizuj WebView

Zaktualizuj przestarzałą fabryczną wersję WebView, z której korzysta również wbudowany renderer. Użyj wersji `com.android.webview` dla architektury `armeabi-v7a` i API 27. To oprogramowanie układowe nie akceptuje żadnego innego pakietu. Chromium 138 to najnowsza wersja dopuszczana przez ten profil.

Wśród certyfikatów systemowych jest `ISRG Root X1` (`6187b673.0`), ale nie ma `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Znane problemy

- **Zbyt ciche mikrofony:** przy ustawieniach fabrycznych mikrofony są zbyt ciche do rozpoznawania hasła aktywacyjnego lub sterowania głosowego w Assist. W instalacji `userdebug` dodaj `DEC1 Volume=108` i `DEC2 Volume=108` do sekcji `speaker-dmic-endfire-TERT_MI2S_TX` w pliku `/system/etc/mixer_paths.xml`.
- **Błędna godzina:** plik `/system/usr/share/zoneinfo/tzdata` pochodzi z 2021 r. Jeśli od tego czasu w Twoim regionie zmieniły się zasady przechodzenia na czas letni, zaktualizuj ten plik. W przeciwnym razie zegar może się mylić o godzinę.

<a id="hardware-and-profile-facts"></a>

## Informacje o sprzęcie i profilu

|                              |                                                                                                                                                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sygnatura profilu            | model `iot_msm8x53_som`, urządzenie `msm8x53_som` i `ro.oem.product.brand` `jbl`                                                                                                                                       |
| Profil nie pasuje do         | Lenovo Smart Display 8 i 10 (`amber` / `blueberry`) ani do płyty `iot_msm8x53_som` bez oznaczenia marki                                                                                                                |
| SoC                          | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), osiem rdzeni Cortex-A53                                                                                                                                               |
| Android                      | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                                       |
| ABI przestrzeni użytkownika  | Wyłącznie 32-bitowy `armeabi-v7a` (`ro.product.cpu.abilist64` jest puste)                                                                                                                                              |
| Wyświetlacz                  | 800×1280 MIPI-DSI, poziomo, 8,0 cala, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                                                       |
| Root                         | Niewymagany (`su_form: none`, `app_can_su: false`)                                                                                                                                                                     |
| Czujniki                     | Pomiar oświetlenia otoczenia w Androidzie (`TYPE_LIGHT`) przez `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                     |
| Kamera / dźwięk              | Przednia kamera 5 MP z przesłoną prywatności, dwa mikrofony, dwa głośniki stereo po 10 W (do czasu testów na działającym sprzęcie profil nie deklaruje obsługi rejestrowania obrazu z kamery ani dźwięku z mikrofonów) |
| Przekaźniki / moduły radiowe | Brak przekaźników, Zigbee i Thread                                                                                                                                                                                     |
| Wyłączanie ekranu            | `brightness-zero`: jasność podświetlenia ustawiona na `0` i nakładka umożliwiająca wybudzanie dotykiem, ponieważ oprogramowanie układowe nie pozwala na uśpienie przez Androida                                        |
