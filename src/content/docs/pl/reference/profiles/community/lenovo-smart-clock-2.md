---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Jak wypróbować profil społecznościowy dla Lenovo Smart Clock 2 (CD-24502F, Helios) z fabrycznym Androidem 10 Go.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Użyj tego profilu społecznościowego na samodzielnie przygotowanym zegarze Lenovo Smart Clock 2 (`LenovoCD-24502F`, płyta `Helios`). Profil powstał na podstawie fabrycznego oprogramowania układowego `1.2.2`. Zespół projektu nie przetestował go na rzeczywistym zegarze.

Panel Assistant nie dostarcza narzędzi do odblokowywania zegara ani wgrywania oprogramowania układowego. Dane USB są przesyłane przez styki magnetycznej stacji dokującej. Zegar nie ma portu USB. Nie ma też dostępu do roota, przedniej kamery, przekaźników ani radia Zigbee lub Thread.

<a id="first-activation"></a>

## Pierwsza aktywacja

1. Mając zegar w zasięgu ręki, wykonaj [procedurę z katalogu społecznościowego](/pl/reference/profiles/community/#trying-a-community-profile-safely), aby zaimportować, sprawdzić i aktywować `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Profil wymaga Panel Assistant 1.1. W [katalogu](/pl/reference/profiles/community/#catalogue) znajdziesz link do folderu z plikiem.
2. Po ponownym uruchomieniu sprawdź, czy na stronie Profile jako aktywny widnieje profil `Unofficial Lenovo Smart Clock 2 (CD-24502F)`, a nie Ogólny.
3. Sprawdź przyciemnianie, wyłączanie ekranu i wybudzanie w interfejsie panelu oraz w Home Assistant.
4. Sprawdź, czy odczyty oświetlenia i zbliżenia się zmieniają, a następnie wypróbuj przyciski głośności i tylny suwak wyciszania mikrofonu.
5. Zanim pozostawisz zegar bez nadzoru, przećwicz powrót do poprzedniego ustawienia. Na stronie Profile w sekcji **Twoje panele** wybierz **Automatycznie**, sprawdź, czy profil się zmienił, a następnie ponownie wybierz ten profil.

Opcja **Przywróć ostatni działający profil** w sekcji **Odzyskiwanie** jest niedostępna, gdy dla zegara wybrano profil. Zamiast niej wybierz **Automatycznie**.

<a id="webview-and-memory"></a>

## WebView i pamięć

Zaktualizuj systemowy WebView (`com.android.webview`), używając 32-bitowej kompilacji `armeabi-v7a`. Fabryczna wersja jest przestarzała. Unikaj starszych kompilacji Bromite ze względu na regresje w obsłudze odwrotnego proxy.

Wbudowany renderer korzysta z tego samego WebView, więc również wymaga tej aktualizacji. Zespół projektu nie zweryfikował na tym zegarze żadnej kompilacji ani metody instalacji.

Korzystaj z lekkich pulpitów, na przykład zegara nocnego lub kompaktowych kart kafelkowych dopasowanych do ekranu 480×800. Przy 1 GB RAM rozbudowany pulpit lub jednoczesne wyświetlanie pulpitu i transmisji z kamery mogą sprawić, że Android zamknie aplikacje.

<a id="vendor-packages"></a>

## Pakiety producenta

Jeśli używasz Panel Assistant jako programu uruchamiającego, możesz bezpiecznie wyłączyć następujące pakiety fabryczne:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (odbiornik Cast)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) i `com.tonly.helios.ota` (`AsseccoryOTA`, aktualizacje OTA stacji dokującej)

Pozostaw `com.google.oem` włączony, chyba że upewnisz się, że zegar go nie używa.

<a id="hardware-and-software"></a>

## Sprzęt i oprogramowanie

|                              |                                                                                                                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sygnatura profilu            | model `lenovocd-24502f`                                                                                                                                                                        |
| SoC                          | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                                               |
| Android                      | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                                                       |
| ABI przestrzeni użytkownika  | Wyłącznie 32-bitowy `armeabi-v7a` (`ro.product.cpu.abilist64` jest puste). Aplikacje `arm64-v8a` się nie uruchomią                                                                             |
| Wyświetlacz                  | 480×800 WVGA, 4,0 cala, `ro.sf.lcd_density=240`                                                                                                                                                |
| RAM                          | 1 GB (`low_ram`)                                                                                                                                                                               |
| Root                         | Brak (`su_form: none`, `app_can_su: false`)                                                                                                                                                    |
| Czujniki                     | Pomiar natężenia światła otoczenia i wykrywanie zbliżenia w Androidzie z dwóch źródeł (`stk3x1x` / `ltr559`) oraz akcelerometr do wykrywania stuknięć i włączania drzemki (`mc3416` / `da213`) |
| Fizyczne elementy sterujące  | Zwiększanie i zmniejszanie głośności oraz tylny suwak wyciszania mikrofonu aktywny w stanie niskim (`KEY_MICMUTE`, kod klawisza 248)                                                           |
| Kamera / przekaźniki / radia | Brak przedniej kamery (`camera: false`), wbudowanych przekaźników oraz radia Zigbee lub Thread                                                                                                 |
| Wyłączanie ekranu            | Domyślnie `brightness-zero` (fabryczny Android 10 Go obsługuje także standardowe usypianie)                                                                                                    |

Systemowy magazyn certyfikatów zawiera `ISRG Root X1` (`6187b673.0`), ale brakuje w nim `ISRG Root X2` (`8794b4e3.0`).
