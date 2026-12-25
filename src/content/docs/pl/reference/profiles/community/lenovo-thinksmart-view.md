---
title: Lenovo ThinkSmart View (LineageOS)
description: Skonfiguruj profil społecznościowy dla urządzenia Lenovo ThinkSmart View z wgranym LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Zaimportuj ten profil społecznościowy, aby Home Assistant mógł całkowicie wyłączać i włączać ekran. Samo ustawienie jasności na zero nie wygasza ekranu całkowicie. Profil jest przeznaczony wyłącznie dla urządzenia ThinkSmart View z już wgranym LineageOS 15.1 (Android 8.1), a nie z fabrycznym oprogramowaniem Lenovo.

Zespół projektu nie zweryfikował tego profilu, a aplikacja panelu nigdy nie wybiera go automatycznie. Jeden ze współtwórców [zgłosił ten profil](https://github.com/panel-assistant/android/issues/130) i [potwierdził](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655), że Home Assistant może przyciemnić panel, całkowicie go wyłączyć i wybudzić. Test przeprowadzono na oprogramowaniu układowym podanym w sekcji [Dane sprzętowe](#hardware-details).

<a id="first-activation"></a>

## Pierwsza aktywacja

Przez cały czas pozostań przed panelem.

1. Usuń kod PIN, wzór lub hasło i nie ustawiaj ich później. Jeśli któreś z tych zabezpieczeń jest aktywne, wyłączenie opcji **Ekran** tylko przyciemnia panel, ponieważ po wybudzeniu mógłby on utknąć na ekranie blokady.
2. Dla aplikacji panelu w wersji 1.1.0-rc1 lub nowszej pobierz [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml). Jeśli używasz aplikacji panelu w wersji 1.0, pobierz [starszą wersję roboczą `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), która nie sprawdza obecności LineageOS.
3. Zaimportuj, sprawdź i aktywuj plik zgodnie z [instrukcją dla profili społecznościowych](/pl/reference/profiles/community/#trying-a-community-profile-safely).
4. Po ponownym uruchomieniu upewnij się, że aktywny profil to `Unofficial Lenovo ThinkSmart View (LineageOS)`, a nie Generic. Przyciemnianie działa tylko wtedy, gdy aplikacja panelu ma [uprawnienie **Modyfikowanie ustawień systemu**](/pl/home-assistant/repairs/#panel-permissions).
5. Wyłącz **Ekran** z poziomu Home Assistant i upewnij się, że panel przechodzi w pełny stan uśpienia. Dotyk nie powinien go wybudzać.
6. Włącz **Ekran** i upewnij się, że pulpit powraca bez ekranu blokady. Jeśli ekran pozostaje wyłączony, naciśnij dowolny z dwóch przycisków głośności.
7. Sprawdź, czy odczyty czujników oświetlenia otoczenia i zbliżenia reagują na rzeczywiste zmiany.
8. Zanim pozostawisz panel bez nadzoru, przetestuj powrót do poprzedniego profilu. To ostatni krok instrukcji dla profili społecznościowych.

<a id="which-firmware-matches"></a>

## Zgodne oprogramowanie układowe

Profil dostępny pod powyższym linkiem jest przeznaczony dla aplikacji panelu w wersji 1.1 lub nowszej i pasuje do `lenovo starview` / `starfire` tylko wtedy, gdy ustawiono `ro.lineage.device=starfire`. Fabryczne oprogramowanie Lenovo nigdy nie pasuje do tego profilu. Starsza wersja robocza `0.3.0` dla aplikacji panelu w wersji 1.0 nie sprawdza tego warunku.

Aby sprawdzić swoją kompilację, uruchom `adb shell getprop ro.lineage.device`. Polecenie musi zwrócić `starfire`.

<a id="hardware-details"></a>

## Dane sprzętowe

|                                   |                                                                                                                                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identyfikacja w systemie Android  | model `lenovo starview`, urządzenie `starfire`                                                                                                                                              |
| SoC                               | Qualcomm Snapdragon 624 / MSM8953, osiem rdzeni Cortex-A53 (wyłącznie 32-bitowa przestrzeń użytkownika `armeabi-v7a`)                                                                       |
| Android                           | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux w trybie permissive                                                                                                                |
| Zgłoszone oprogramowanie układowe | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                     |
| Wyświetlacz                       | 1280×800, 8,0 cala (`ro.sf.lcd_density=260`), około 189 ppi                                                                                                                                 |
| RAM / pamięć masowa               | 1,8 GB / 7,8 GB na opisanym panelu                                                                                                                                                          |
| Root                              | Według raportu aplikacje miały dostęp do `su`, a proces pomocniczy ha-paneld działał z uprawnieniami roota                                                                                  |
| Czujniki                          | Oświetlenia otoczenia i zbliżenia, bez kalibracji ani progów właściwych dla tego urządzenia. Nie potwierdzono reakcji na rzeczywiste zmiany                                                 |
| LED                               | Brak obsługiwanych diod LED                                                                                                                                                                 |
| Wyłączanie ekranu                 | `keyevent`: `KEYCODE_SLEEP` wprowadza system Android w rzeczywisty stan uśpienia. Przy `brightness-zero` (zerowej jasności) ekran nadal emituje widoczne światło                            |
| Wybudzanie                        | Home Assistant lub dowolny z dwóch przycisków głośności. Dotyk ani samo polecenie `KEYCODE_WAKEUP` nie wybudzają panelu                                                                     |
| Kamera i mikrofon                 | Lenovo wymienia oba urządzenia, ale ich działania tutaj nie potwierdzono i profil ich nie obejmuje. Ustawienia **Kamera** i **Asystent głosowy**, jeśli są dostępne, są domyślnie wyłączone |
