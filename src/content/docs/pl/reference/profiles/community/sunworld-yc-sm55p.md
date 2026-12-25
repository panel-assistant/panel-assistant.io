---
title: Sunworld YC-SM55P
description: Jak wybrać profil dla 5,5-calowego panelu Sunworld YC-SM55P z płytą Portworld P76S01 i czego jeszcze nie potwierdzono.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Na panelu otwórz **Ustawienia → Informacje o tablecie** i odczytaj **Numer kompilacji**. Jeśli zaczyna się od `P76S01-`, aplikacja panelu w wersji 1.0.10 lub nowszej rozpoznaje panel bez potrzeby importowania profilu. Dołączony profil `sunworld-p76s01` obsługuje YC-SM55P i 8-calowy YC-SM08P.

Poniższy profil społecznościowy wymaga ręcznego importu. Zespół projektu go nie zweryfikował. Profil powstał na podstawie raportu jednego właściciela i obrazu oprogramowania układowego dostawcy ze zgłoszenia [#129](https://github.com/panel-assistant/android/issues/129) na GitHubie.

<a id="try-the-community-profile"></a>

## Wypróbuj profil społecznościowy

Najpierw wypróbuj dołączony profil. Przed importem upewnij się, że masz 5,5-calowy panel YC-SM55P. Profil społecznościowy może też pasować do innego panelu P76S01.

1. Pobierz plik dla swojej wersji:
   - Aplikacja panelu 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Aplikacja panelu 1.0: [rewizja `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Gdy przy panelu jest ktoś, kto go widzi i może go dotknąć, wykonaj [kroki bezpiecznego testowania profilu społecznościowego](/pl/reference/profiles/community/#trying-a-community-profile-safely).
3. Gdy aplikacja panelu znów się pojawi, sprawdź, czy korzysta z profilu `Unofficial Sunworld YC-SM55P (P76S01)` w testowanej rewizji.
4. Sprawdź jasność, wyłączanie ekranu i wybudzanie dotykiem zarówno z interfejsu panelu, jak i z Home Assistant.
5. Sprawdź przyciski głośności, dźwięk i mikrofon, jeśli panel go ma.
6. Zanim zostawisz panel bez nadzoru, przetestuj powrót do poprzedniego profilu.
   - Aplikacja panelu 1.0: użyj opcji **Przywróć poprzedni profil** na karcie **Profil**, jeśli jest dostępna.
   - Panel Assistant 1.1 z aplikacją panelu 1.1: znajdź panel w sekcji **Twoje panele**. Wybierz **Automatyczny** lub poprzednio używany profil.

<a id="motion-sensor"></a>

## Czujnik ruchu

W Panel Assistant 1.1 dołączony profil odczytuje sygnał z czujnika ruchu. Profil społecznościowy go nie odczytuje. Odczyty na żywo pochodzą z panelu YC-SM08P.

Aby wybrać, kiedy ekran ma się usypiać, zobacz [Usypianie ekranu](/pl/manage/adaptive-proximity/#screen-sleep).

Aplikacja `com.portworld.humansensor` firmy Portworld również może sterować ekranem. Przy ustawieniu `persist.sys.humansensor.switch=true` usypia ekran 30 sekund po ustaniu ruchu. Gdy ekranem steruje Panel Assistant, pozostaw tę właściwość ustawioną na `false` albo wyłącz aplikację firmy Portworld.

<a id="hardware-not-confirmed"></a>

## Niepotwierdzone wyposażenie

Według właściciela panel nie ma kamery ani czujnika zbliżenia. Oprogramowanie układowe dostawcy wymienia następujące elementy, których obecności nie potwierdzono i których nie uwzględnia profil społecznościowy:

- Czujnik temperatury i wilgotności AHT20
- Czujnik światła i zbliżenia EM3071x
- Kamera GC2145

<a id="panel-facts"></a>

## Dane panelu

|                                                |                                                                                                                                                               |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kryteria dopasowania profilu społecznościowego | Model `rk3576s_u`, urządzenie `rk3576s_u` i wersja produktu `1.0.0`                                                                                           |
| Płyta                                          | Portworld YC-P76S01                                                                                                                                           |
| Warianty                                       | 5,5-calowy `YC-SM55P` (`P76S01-…-55P-…`) i 8-calowy `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                           |
| YC-SM08P sprzedawany także jako                | Wiren Board „Wall panel 8 inches Portworld”, ALLNET „Touch Display Tablet 8 Zoll” i herry-24 „Android Panel 8 Zoll POR-Serie”                                 |
| SoC                                            | Rockchip RK3576S, cztery rdzenie Cortex-A72 oraz cztery rdzenie Cortex-A53                                                                                    |
| Android                                        | Android 14 (API 34), userdebug, wyłącznie `arm64-v8a`                                                                                                         |
| WebView                                        | Wyłącznie `com.google.android.webview`                                                                                                                        |
| Zgłoszone oprogramowanie układowe              | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                             |
| Zbadany obraz oprogramowania dostawcy          | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                 |
| Wyświetlacz                                    | 720×1280, 5,5 cala; logiczna gęstość 240 dpi na zgłoszonym panelu                                                                                             |
| RAM / pamięć masowa                            | 3,8 GB / 62,5 GB na zgłoszonym panelu                                                                                                                         |
| Root                                           | Magisk zainstalowany przez właściciela; według raportu aktywne były polecenie `su` dostępne dla aplikacji i program pomocniczy ha-paneld z uprawnieniami root |
| Dotyk / przyciski                              | Pojemnościowa obsługa dotyku CHSC i standardowe przyciski głośności systemu Android                                                                           |
| Wejście wykrywania ruchu                       | `/sys/ex_ctl/human`: `"0"` = wykryto ruch, `"1"` = brak ruchu. Surowe odczyty kończą się na `\n\0`. Usuń oba znaki                                            |
| LED                                            | Brak diody LED RGB na panelu                                                                                                                                  |
| Wyłączanie ekranu                              | Profil społecznościowy: `brightness-zero`. Potwierdzono podświetlenie sterowane PWM, nie przetestowano wyłączania zasilania panelu                            |

Aby zgłosić wyniki, postępuj zgodnie ze wskazówkami w sekcji [Co zanotować](/pl/reference/profiles/testing/#what-to-record).
